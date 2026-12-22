/* AI Writing Signals: a catalogue of the habits chat models share, shown with their evidence and a fix. Everything runs in the browser.
 *
 * The method and the English rule pack are adapted from SignsOfAI (c) 2026 Pedro Hernandez, PeopleWorks, MIT licence
 * (https://github.com/peopleworks/SignsofAI): weighted word and phrase rules scored by density, sentence rhythm scored separately,
 * and rules that people use at ordinary rates marked and left out of the score. This is a JavaScript port written for this site.
 * It is NOT a detector: a low score tells you very little, and a high one only says the text shares habits with chat models.
 */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc, R = window.AISIG_RULES;
  document.body.classList.add('tool-compact');
  var MIN_WORDS = 80, READING_WORDS = 649, LINE = 30, WELL_ABOVE = 50;

  /* ====================== character scan ====================== */
  var LOOK = {};
  (function () {
    function add(from, to) { for (var i = 0; i < from.length; i++) LOOK[from[i]] = to[i]; }
    add('аеорсхуіјѕԁһ', 'aeopcxyijsdh'); add('АВЕКМНОРСТХІЈЅ', 'ABEKMHOPCTXIJS'); add('ονρι', 'ovpi'); add('ΑΒΕΖΗΙΚΜΝΟΡΤΥΧ', 'ABEZHIKMNOPTYX');
  })();
  var ZERO = { 0x200B: 1, 0x200C: 1, 0x200D: 1, 0x2060: 1, 0x2061: 1, 0x2062: 1, 0x2063: 1, 0x2064: 1, 0xFEFF: 1, 0x180E: 1, 0x034F: 1 };
  function kindOf(cp) {
    if (ZERO[cp]) return 'invisible';
    if (cp === 0x200E || cp === 0x200F || (cp >= 0x202A && cp <= 0x202E) || (cp >= 0x2066 && cp <= 0x2069)) return 'direction control';
    if (cp >= 0xE0000 && cp <= 0xE007F) return 'tag character';
    if ((cp >= 0xFE00 && cp <= 0xFE0F) || (cp >= 0xE0100 && cp <= 0xE01EF)) return 'variation selector';
    if (cp === 0x00AD) return 'soft hyphen';
    if ((cp >= 0xE000 && cp <= 0xF8FF) || (cp >= 0xF0000 && cp <= 0xFFFFD)) return 'private use';
    if (cp === 0x00A0 || cp === 0x202F || cp === 0x205F || cp === 0x3000 || cp === 0x1680 || (cp >= 0x2000 && cp <= 0x200A)) return 'unusual space';
    return '';
  }
  function isLatin(ch) { var o = ch.codePointAt(0); return /\p{L}/u.test(ch) && (o < 0x250 || (o >= 0x1E00 && o <= 0x1EFF)); }
  function joinerIsSpelling(prev) { return !!prev && /[\p{L}\p{M}]/u.test(prev) && !isLatin(prev); }
  var WORD = /\p{L}[\p{L}\p{M}'\u2019\-]*/gu;

  function scanAndClean(text) {
    var found = {}, out = [], line = 1, col = 0, prev = '';
    function add(kind, where) { var a = found[kind] || (found[kind] = { kind: kind, count: 0, examples: [] }); a.count++; if (a.examples.length < 5) a.examples.push(where); }
    var chars = Array.from(text || '');
    chars.forEach(function (ch) {
      col++;
      if (ch === '\n') { line++; col = 0; out.push(ch); prev = ch; return; }
      var cp = ch.codePointAt(0), k = kindOf(cp);
      if (k && !((cp === 0x200C || cp === 0x200D) && joinerIsSpelling(prev))) {
        add(k, 'line ' + line + ', column ' + col + ': U+' + cp.toString(16).toUpperCase().padStart(4, '0'));
        if (k === 'unusual space') out.push(' ');
      } else out.push(ch);
      prev = ch;
    });
    var joined = out.join(''), fixed = joined.replace(WORD, function (w, off) {
      var hasLook = false, hasLatin = false;
      Array.from(w).forEach(function (c) { if (LOOK[c]) hasLook = true; if (isLatin(c)) hasLatin = true; });
      if (!(hasLook && hasLatin)) return w;
      var before = joined.slice(0, off), ln = (before.match(/\n/g) || []).length + 1, cl = off - (before.lastIndexOf('\n') + 1) + 1;
      Array.from(w).forEach(function (c, i) { if (LOOK[c]) add('look-alike letter', 'line ' + ln + ', column ' + (cl + i) + ': U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') + ' inside “' + w + '”'); });
      return Array.from(w).map(function (c) { return LOOK[c] || c; }).join('');
    });
    var items = Object.keys(found).map(function (k) { return found[k]; }).sort(function (a, b) { return b.count - a.count; });
    return { text: fixed, artifacts: { total: items.reduce(function (s, i) { return s + i.count; }, 0), items: items } };
  }

  /* ====================== the engine ====================== */
  var LEX = {}, PATS = [], RATES = {};
  R.lexical.forEach(function (r) { r.terms.forEach(function (t) { LEX[t.toLowerCase()] = r; }); if (r.rate !== undefined) RATES[r.id] = r.rate; });
  R.patterns.forEach(function (r) { PATS.push([r, new RegExp(r.rx, r.fl)]); if (r.rate !== undefined) RATES[r.id] = r.rate; });
  var SENT = /[.!?\u2026]+[)"'\u201D\u2019\]]*(\s+|$)/g;
  var SEV = { High: 3, Medium: 2, Low: 1, Info: 0 };

  function mapDensity(d) { return d <= 0 ? 0 : 100 / (1 + Math.exp(-1.15 * (Math.log(1 + d) - 2.8))); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function scriptLatinShare(text) {
    var latin = 0, total = 0;
    Array.from(text).forEach(function (ch) { if (!/\p{L}/u.test(ch)) return; total++; var o = ch.codePointAt(0); if (o < 0x250 || (o >= 0x1E00 && o <= 0x1EFF)) latin++; });
    return total ? latin / total : 0;
  }
  function emDashes(text) {
    var count = 0, fenced = false;
    text.split('\n').forEach(function (line) {
      var s = line.trim();
      if (s.indexOf('```') === 0 || s.indexOf('~~~') === 0) { fenced = !fenced; return; }
      if (fenced) return;
      line = line.replace(/`[^`]*`/g, '');
      count += (line.match(/[\u2014\u2015]/g) || []).length + (line.match(/(?<!-)--(?!-)/g) || []).length;
    });
    return count;
  }
  function sentenceSpans(text) {
    var spans = [], start = 0, m;
    function add(a, b) { while (a < b && /\s/.test(text[a])) a++; if (a >= b) return; var n = (text.slice(a, b).match(WORD) || []).length; if (n) spans.push([a, b, n]); }
    SENT.lastIndex = 0;
    while ((m = SENT.exec(text))) { var end = m.index + m[0].length; add(start, end); start = end; if (m[0].length === 0) SENT.lastIndex++; }
    if (start < text.length) add(start, text.length);
    return spans;
  }

  function analyze(raw) {
    raw = raw || '';
    var sc = scanAndClean(raw), text = sc.text, res = { status: 'ok', score: null, band: null, reading: false, words: 0, sentences: 0, mean: 0, burst: 0, diversity: 0, lengths: [], findings: [], rules: [], artifacts: sc.artifacts, cautions: [], patternScore: 0, rhythmScore: 0, text: text };
    var words = text.match(WORD) || [];
    res.words = words.length;
    if (words.length && scriptLatinShare(text) < 0.7) { res.status = 'unsupported'; res.cautions.push('Most of this text is not in the Latin alphabet (for example Nepali, Hindi or Chinese). The rules were written for English, so no estimate is given.'); return res; }
    if (words.length < MIN_WORDS) { res.status = 'short'; return res; }

    var sents = sentenceSpans(text), lengths = sents.map(function (s) { return s[2]; });
    var mean = lengths.reduce(function (a, b) { return a + b; }, 0) / (lengths.length || 1);
    var sd = lengths.length > 1 ? Math.sqrt(lengths.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / lengths.length) : 0;
    var burst = mean ? sd / mean : 0;
    res.sentences = sents.length; res.lengths = lengths; res.mean = Math.round(mean * 100) / 100; res.burst = Math.round(burst * 1000) / 1000;
    var uniq = {}; words.forEach(function (w) { uniq[w.toLowerCase()] = 1; }); res.diversity = Math.round(Object.keys(uniq).length / words.length * 1000) / 1000;

    var found = [], m;
    WORD.lastIndex = 0;
    while ((m = WORD.exec(text))) {
      var rule = LEX[m[0].toLowerCase()];
      if (rule) found.push({ id: rule.id, cat: 'Lexical', sev: rule.sev, start: m.index, end: m.index + m[0].length, text: m[0], msg: '“' + m[0] + '” is heavily overused in AI writing.', fix: 'Consider: ' + rule.fix, ev: rule.ev || '', w: rule.w });
    }
    PATS.forEach(function (pr) {
      var rule = pr[0], rx = pr[1]; rx.lastIndex = 0;
      while ((m = rx.exec(text))) {
        if (!m[0]) { rx.lastIndex++; continue; }
        if (rule.id === 'rhet.rule-of-three' && [m[1], m[2], m[3]].every(function (g) { return (g === g.toUpperCase() && g !== g.toLowerCase()) || /^\d+$/.test(g); })) continue;
        found.push({ id: rule.id, cat: rule.cat, sev: rule.sev, start: m.index, end: m.index + m[0].length, text: m[0], msg: rule.msg, fix: rule.fix, ev: rule.ev || '', w: rule.w });
      }
    });
    var dashes = emDashes(text), per100 = dashes / words.length * 100;
    if (words.length >= 40 && dashes >= 3 && per100 >= 1.0) found.push({ id: 'rhet.em-dash', cat: 'Rhetorical', sev: per100 >= 3 ? 'High' : per100 >= 1.6 ? 'Medium' : 'Low', start: 0, end: 0, text: '', msg: 'Heavy use of dashes: ' + dashes + ' in ' + words.length + ' words (' + per100.toFixed(1) + ' per 100).', fix: 'Keep a few; turn the rest into commas, full stops or parentheses.', ev: 'A dash now and then is ordinary. The tell is density.', w: Math.round(Math.min(9, 2 + per100 * 2) * 10) / 10 });
    found.sort(function (a, b) { return a.start - b.start || a.end - b.end; });

    var hits = {}; found.forEach(function (f) { hits[f.id] = (hits[f.id] || 0) + 1; });
    found.forEach(function (f) { f.gated = RATES[f.id] !== undefined && hits[f.id] / words.length * 1000 <= RATES[f.id]; });
    res.findings = found;

    var floor = Math.max(words.length, 50), counted = found.filter(function (f) { return !f.gated; });
    res.patternScore = r1(mapDensity(counted.reduce(function (s, f) { return s + f.w; }, 0) / floor * 100));
    if (sents.length >= 4 && burst < 0.45) res.rhythmScore = r1(((0.45 - burst) / 0.45) * Math.min(1, sents.length / 8) * 75);
    res.score = r1(100 * (1 - (1 - res.patternScore / 100) * (1 - res.rhythmScore / 100)));

    var by = {};
    found.forEach(function (f) { (by[f.id] || (by[f.id] = [])).push(f); });
    Object.keys(by).forEach(function (id) {
      var fs = by[id], f0 = fs[0], ex = [], seen = {};
      fs.forEach(function (x) { var k = f0.cat === 'Lexical' ? x.text.toLowerCase() : x.text; if (x.text && !seen[k] && ex.length < 3) { seen[k] = 1; ex.push(k); } });
      res.rules.push({ id: id, cat: f0.cat, sev: f0.sev, count: fs.length, w: f0.w, scored: !f0.gated, msg: f0.msg, fix: f0.fix, ev: f0.ev, examples: ex });
    });
    res.rules.sort(function (a, b) { return (b.scored - a.scored) || (b.w * b.count - a.w * a.count); });

    res.reading = words.length >= READING_WORDS;
    if (res.reading) res.band = res.score >= WELL_ABOVE ? 'well' : res.score >= LINE ? 'above' : 'below';
    else res.cautions.push('Short text (' + words.length + ' words). The method was measured on texts of ' + READING_WORDS + ' words and more, so only the tells are shown and no reading is given. Short texts score higher by chance.');
    var letters = words.filter(function (w) { return /^\p{L}/u.test(w); }), plain = letters.reduce(function (s, w) { return s + w.length; }, 0) / (letters.length || 1);
    if (plain < 4.5 && mean < 17) res.cautions.push('The writing is plain, with short sentences. Detectors often wrongly flag this style, especially in work by people writing in a second language.');
    res.cautions.push('The line at 30 comes from the SignsOfAI authors’ measurement of their engine on 296 human texts (research articles, encyclopedia entries, learner essays). This port has not been re-measured, and other kinds of writing such as news, school essays or stories were not measured at all.');
    return res;
  }

  /* ====================== samples (written for this page; they show the tells, they are not a test) ====================== */
  var SAMPLE_HUMAN = [
    "I didn't plan to study civil engineering. My uncle runs a small tea shop near the bus park, and I thought I'd end up behind that counter forever, pouring milk tea for drivers who never remembered my name. Then the monsoon of 2019 washed out the bridge at Dhap, and for three weeks nobody could get anywhere. I watched a crew of eight men rebuild the approach with stones, wire and an old excavator. They argued the whole time. One of them, a quiet man called Bishnu, kept drawing in the mud with a stick until the others gave in and did it his way.",
    "That stuck with me. Why did his drawing win? He wasn't the boss. He just knew how water behaves, and he could show it in ten seconds.",
    "So here I am, third semester, failing fluid mechanics twice before it clicked. My notes are a mess. Half of them are in Nepali, because that's how I actually think. But last week I solved a backwater problem without looking at the book, and I laughed out loud in the library. A girl at the next desk stared at me. Worth it.",
    "My first site visit was a disaster, and I'm glad. We drove six hours to a river valley where a company wanted to build a weir, and I was told to count boulders. Count boulders! I had a clipboard, a borrowed helmet two sizes too big, and a lot of opinions about how seriously I was being taken. By noon I understood the point. The riverbed wasn't uniform at all. Near the left bank the cobbles were small and rounded; thirty metres on there were blocks the size of cars, jammed together as if someone had dumped them there on purpose. The engineer beside me, a man with a sunburnt neck and no patience for speeches, said only, \"Foundations don't care about your thesis.\"",
    "I wrote that on my hand so I wouldn't forget it. We argued about drilling, about what a single borehole can and can't tell you, and whether the geophysics people were overpromising again. (They often are.) I ended the day sunburnt too, hungry, and strangely happy.",
    "The landslide above our house came down at night. Nobody was hurt, thank goodness, but the path to the spring was gone, and my mother spent the next month carrying water from the neighbour's tap, muttering about the government. I was fifteen and furious. Everyone kept saying someone should do something, and nobody did.",
    "When I got to college I took a geology elective just to understand what had happened. The teacher, a tired woman who wore the same grey shawl every day, showed us a slide of the hillside near our village. Same slope. Same cracked soil. She asked, \"Who can tell me why it failed?\" I put my hand up before I could stop myself. I got it wrong, of course. It wasn't only the rain. The road cut at the bottom had removed the toe of the slope, and the water simply found its way in.",
    "I still don't have a tidy answer about what to do with all this. I know I want to measure things before they fall. Maybe that sounds naive; my supervisor thinks so. She says nobody can measure everything, and she's right, but she also stayed an extra hour last Thursday to show me how to read a resistivity section, so I don't think she's as hard as she pretends.",
    "Since then I've seen maybe a dozen sites. None looked like the textbook picture. That's the part nobody warns you about, really: the ground always has its own ideas. Next year I want to work on small hydropower, the kind that lights up one village. Not glamorous. Still, I can't think of anything better to spend a life on, honestly. My mother still asks when I'll get a proper office job, and I just smile and pour her more tea."
  ].join('\n\n');
  var SAMPLE_AI = [
    "In today's rapidly evolving world, hydropower plays a crucial role in the global transition to sustainable energy. It is important to note that hydropower is not only a reliable source of electricity but also a testament to human ingenuity. Furthermore, the multifaceted nature of hydropower projects underscores the importance of a comprehensive approach.",
    "Moreover, hydropower offers numerous benefits. It provides clean energy, supports economic growth, and fosters regional development. Additionally, it serves as a vital tool for flood control and irrigation. Overall, the advantages of hydropower are both significant and far-reaching.",
    "However, it is worth noting that hydropower also presents certain challenges. Environmental impacts, social considerations, and financial constraints must be carefully navigated. Therefore, stakeholders must leverage robust planning processes to ensure that projects are seamlessly integrated into the broader energy landscape. In conclusion, hydropower stands as a pivotal element of a sustainable future, and its potential should be harnessed responsibly.",
    "Geophysical investigation is a crucial component of modern engineering projects. In the realm of hydropower development, it plays a vital role in understanding subsurface conditions. Not only does it provide valuable insights, but it also helps to mitigate risks. Furthermore, a comprehensive geophysical survey fosters informed decision-making.",
    "There are several key methods that are commonly employed. Electrical resistivity tomography offers detailed images of the subsurface. Seismic refraction provides information about layer velocities. Ground penetrating radar delivers high-resolution data for shallow targets. Moreover, each method has its own strengths and limitations, underscoring the need for an integrated approach.",
    "It is important to note that results must be interpreted carefully. Additionally, calibration with borehole data is essential to ensure reliability. Ultimately, a well-designed investigation program can unlock significant value, streamlining the design process and empowering engineers to make confident choices. In summary, geophysics is an indispensable tool in the modern engineer's toolkit.",
    "Effective water management is paramount in the face of climate change. In the ever-evolving landscape of environmental challenges, communities must embrace innovative solutions. It is crucial to recognize that water resources are intricately connected to food security, public health, and economic stability. Firstly, rainwater harvesting offers a sustainable way to supplement supply. Secondly, efficient irrigation techniques can significantly reduce waste. Thirdly, community engagement fosters long-term stewardship.",
    "Moreover, policy frameworks play a pivotal role in guiding these efforts, highlighting the need for collaboration among governments, organizations, and individuals. Notably, technology also contributes to progress. Smart sensors, data analytics, and remote monitoring empower decision-makers to act proactively. Overall, a holistic strategy that leverages traditional knowledge and modern innovation will be instrumental in building resilience.",
    "Education is a cornerstone of sustainable development. In the ever-changing landscape of the modern world, learners must navigate a myriad of challenges. Furthermore, it is essential to foster critical thinking, creativity, and collaboration. Teachers play a vital role in shaping the next generation, and their contributions cannot be overstated. Additionally, technology offers transformative opportunities to enhance learning outcomes and unlock the potential of every student.",
    "In the realm of technology, digital transformation is reshaping how organizations operate. It is important to recognize that data-driven strategies play a crucial role in enhancing efficiency and fostering innovation. Furthermore, cloud computing, artificial intelligence, and automation offer a plethora of opportunities for growth. However, it is worth noting that leaders must navigate the complexities of cybersecurity, privacy, and ethics. Therefore, a robust governance framework is paramount. Overall, organizations that embrace change will be well positioned to thrive in an ever-evolving digital landscape.",
    "Ultimately, building a resilient future requires a comprehensive and multifaceted approach. By embracing innovation, fostering collaboration, and prioritizing sustainability, communities can embark on a journey toward lasting prosperity. In conclusion, the path forward is not only challenging but also full of promise, and it is a testament to what we can achieve together. Furthermore, by leveraging the strengths of every stakeholder, we can unlock a more inclusive, resilient, and prosperous world for all. Overall, it is crucial that we act now, together and with purpose."
  ].join('\n\n');

  /* ====================== page ====================== */
  root.innerHTML =
    '<div class="as">' +
    '<div class="tcard as-in"><div class="as-tools">' +
    '<button type="button" class="tbtn tbtn--small tbtn--primary" id="as-open">📂 Open a .txt or .md file</button>' +
    '<button type="button" class="tbtn tbtn--small" id="as-ex-ai">Try a sample full of tells</button>' +
    '<button type="button" class="tbtn tbtn--small" id="as-ex-hu">Try a human sample</button>' +
    '<button type="button" class="tbtn tbtn--small" id="as-clean" hidden>Remove hidden characters</button>' +
    '<button type="button" class="tbtn tbtn--small" id="as-clear">Clear</button>' +
    '<span class="as-gap"></span><span class="thint" id="as-count" aria-live="polite"></span></div>' +
    '<textarea id="as-text" class="tinput as-text" rows="12" spellcheck="false" aria-label="Paste your writing here" placeholder="Paste your writing here, or open a file. Nothing is uploaded: the check runs in your browser. At least 80 words are needed, and 649 or more for a reading."></textarea>' +
    '<input type="file" id="as-file" accept=".txt,.md,.markdown,text/plain,text/markdown" hidden></div>' +
    '<div id="as-out" aria-live="polite"></div><div id="as-bert" aria-live="polite"></div>' +
    '<details class="tcard as-local" id="as-local"><summary><b>Optional: add a trained model, running on your own computer</b></summary>' +
    '<p>Trained models are too big to run in this web page. Two can run on your computer: BERT from <a href="https://github.com/Imalwayshere/Open-Detector" target="_blank" rel="noopener">Open-Detector</a> (438 MB) and <a href="https://huggingface.co/desklib/ai-text-detector-v1.01" target="_blank" rel="noopener">desklib</a> (1.7 GB, slower, caught far more AI text in our test). ' +
    'If you install <a href="https://github.com/yogeshniu/Yo-AI-Detect" target="_blank" rel="noopener">Yo AI Detect</a> and start its small local server, this page can use it. Your text goes only to your own computer.</p>' +
    '<ol><li>Install once: <code>pip install "yo-ai-detect[bert] @ https://github.com/yogeshniu/Yo-AI-Detect/archive/refs/heads/main.zip"</code> (a model is downloaded the first time you run it).</li><li>Start it and leave the window open: <code>yo-detect serve</code></li><li>Press Connect below.</li></ol>' +
    '<div class="as-tools"><input class="tinput" id="as-url" type="text" value="" aria-label="Address of the local detector" style="max-width:260px"> <button type="button" class="tbtn tbtn--small" id="as-connect">Connect</button> ' +
    '<select class="tinput" id="as-model" aria-label="Model to run" style="max-width:120px"><option value="bert">BERT</option><option value="desklib">desklib</option></select> ' +
    '<button type="button" class="tbtn tbtn--small tbtn--primary" id="as-runbert" disabled>Run the model on this text</button><span class="thint" id="as-ls" aria-live="polite"></span></div></details>' +
    '<div class="tcard as-about"><h2>What this is, and what it is not</h2><ul>' +
    '<li><b>It is a writing check, not a detector.</b> It lists habits that chat models share: stock phrases, stacked linking words, very even sentence rhythm. Careful human writers have some of them too.</li>' +
    '<li><b>A low score tells you very little.</b> Most machine-written text slips through. A published benchmark found about three in four missed.</li>' +
    '<li><b>Use it on your own drafts</b>, to see which habits you want to change. Do not use it to accuse someone. Plain and second-language writing is often wrongly flagged by tools like this.</li>' +
    '<li>The rules and the scoring method are adapted from <a href="https://github.com/peopleworks/SignsofAI" target="_blank" rel="noopener">SignsOfAI</a> (MIT licence, Pedro Hernández / PeopleWorks), who also measured how often it wrongly flags human writing. Read <a href="/blog/can-you-trust-an-ai-detector/">Can you trust an AI detector?</a> for the reasons behind these limits.</li>' +
    '</ul></div></div>';
  var el = { text: $('#as-text'), out: $('#as-out'), count: $('#as-count'), clean: $('#as-clean') };

  var SEV_CLASS = { High: 'as-hi', Medium: 'as-md', Low: 'as-lo', Info: 'as-in2' };
  function chart(lengths, mean) {
    var n = Math.min(lengths.length, 140), max = Math.max.apply(null, lengths.slice(0, n).concat([10])), W = 640, H = 120, bw = Math.max(2, (W - 10) / n - 1.5), s = '';
    for (var i = 0; i < n; i++) { var h = lengths[i] / max * 92; s += '<rect x="' + (5 + i * (bw + 1.5)).toFixed(1) + '" y="' + (100 - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="1.5" fill="currentColor" opacity=".55"><title>Sentence ' + (i + 1) + ': ' + lengths[i] + ' words</title></rect>'; }
    var my = 100 - mean / max * 92;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="as-chart" role="img" aria-label="Sentence lengths, one bar for each sentence">' + s + '<line x1="0" x2="' + W + '" y1="' + my.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#e8590c" stroke-dasharray="5 4"/><text x="' + (W - 4) + '" y="' + (my - 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#e8590c">average ' + (Math.round(mean * 10) / 10) + ' words</text></svg>';
  }
  function highlighted(res) {
    var text = res.text, marks = res.findings.filter(function (f) { return f.end > f.start; }).slice().sort(function (a, b) { return a.start - b.start || (b.end - b.start) - (a.end - a.start); });
    var out = '', pos = 0;
    marks.forEach(function (f) {
      if (f.start < pos) return;
      out += esc(text.slice(pos, f.start)) + '<mark class="' + SEV_CLASS[f.sev] + (f.gated ? ' as-gated' : '') + '" title="' + esc(f.msg + ' ' + f.fix) + '">' + esc(text.slice(f.start, f.end)) + '</mark>';
      pos = f.end;
    });
    return out + esc(text.slice(pos));
  }
  function gauge(res) {
    var pos = Math.max(0, Math.min(100, res.score));
    return '<div class="as-gauge" role="img" aria-label="Index ' + Math.round(res.score) + ' out of 100"><div class="as-zones"><i style="width:' + LINE + '%"></i><i style="width:' + (WELL_ABOVE - LINE) + '%"></i><i style="width:' + (100 - WELL_ABOVE) + '%"></i></div>' +
      '<b class="as-pin' + (res.reading ? '' : ' as-dim') + '" style="left:' + pos + '%"></b></div><div class="as-scale"><span>0</span><span style="left:' + LINE + '%">line 30</span><span style="left:' + WELL_ABOVE + '%">50</span><span>100</span></div>';
  }
  var BAND = {
    below: ['Below the line', 'No clear signals. That tells you very little: most machine-written text also scores here.'],
    above: ['Above the line: worth a closer look', 'At most 5% of the human texts the SignsOfAI authors measured scored this high. That is a reason to look at the tells below, not a finding about anyone.'],
    well: ['Well above the line: many machine-like habits', 'Many of the habits chat models share. Careful writers can still produce them, so ask about drafts and sources before concluding anything.']
  };
  function render(res) {
    var h = '';
    if (res.status === 'unsupported') { h = '<div class="tcard"><h2>No estimate</h2><p>Most of this text is not in the Latin alphabet (for example Nepali, Hindi or Chinese). The rules were written for English, so this tool says nothing about it.</p></div>'; }
    else if (res.status === 'short') { h = res.words ? '<div class="tcard"><h2>A little more text, please</h2><p>' + res.words + ' words so far. At least ' + MIN_WORDS + ' are needed to show anything, and ' + READING_WORDS + ' or more for a reading.</p></div>' : ''; }
    else {
      var b = res.reading ? BAND[res.band] : ['No reading for a text this short', 'The method was measured on texts of ' + READING_WORDS + ' words and more. Below that, only the tells are shown.'];
      h += '<div class="tcard as-head"><div class="as-top"><div class="as-score' + (res.reading ? '' : ' as-dim') + '">' + Math.round(res.score) + '<small>/100</small></div><div><h2>' + esc(b[0]) + '</h2><p>' + esc(b[1]) + '</p></div></div>' + gauge(res) +
        '<p class="thint">Rules score ' + Math.round(res.patternScore) + ' · sentence rhythm scores ' + Math.round(res.rhythmScore) + ' · ' + res.words + ' words, ' + res.sentences + ' sentences, average ' + res.mean + ' words, rhythm variation ' + res.burst + ', word variety ' + res.diversity + '</p>' +
        '<ul class="as-cautions">' + res.cautions.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
      h += '<div class="tcard"><h2>Sentence rhythm</h2>' + chart(res.lengths, res.mean) + '<p class="thint">One bar for each sentence. Writers mix short and long sentences; machine text often has bars of similar height (variation below about 0.45 is even).</p></div>';
      h += '<div class="tcard"><h2>Tells found</h2>';
      if (!res.rules.length) h += '<p>No tells found.</p>';
      res.rules.forEach(function (r) {
        h += '<div class="as-rule' + (r.scored ? '' : ' as-gatedrule') + '"><div class="as-rhead"><span class="as-chip ' + SEV_CLASS[r.sev] + '">' + r.sev + '</span><b>' + esc(r.msg) + '</b> <span class="as-x">×' + r.count + '</span></div>' +
          (r.examples.length ? '<div class="as-ex">' + r.examples.map(function (e) { return '“' + esc(e) + '”'; }).join(', ') + '</div>' : '') +
          '<div class="as-fix"><b>Fix:</b> ' + esc(r.fix) + '</div>' + (r.ev ? '<div class="as-ev">' + esc(r.ev) + '</div>' : '') +
          (r.scored ? '' : '<div class="as-ev"><b>Not counted:</b> people use this at about this rate in ordinary writing.</div>') + '</div>';
      });
      h += '</div>';
      h += '<div class="tcard"><h2>Your text with the tells marked</h2><p class="thint">Hover over a mark for the reason and the fix. Dotted marks are not counted. Hidden characters, if any, were removed first.</p><div class="as-hl">' + highlighted(res) + '</div></div>';
    }
    if (res.artifacts.total) {
      h += '<div class="tcard"><h2>Hidden or look-alike characters</h2><p class="thint">A fact about the file, not about the writing. It does not change the score. Copying through other tools often adds these; some programs also add them on purpose.</p><ul>' +
        res.artifacts.items.map(function (a) { return '<li><b>' + esc(a.kind) + '</b> ×' + a.count + ' — first at ' + esc(a.examples[0]) + '</li>'; }).join('') + '</ul></div>';
    }
    el.out.innerHTML = h;
    el.clean.hidden = !res.artifacts.total;
  }
  var timer = null, last = null;
  function run() {
    var t = el.text.value, n = (t.match(WORD) || []).length;
    el.count.textContent = n ? n + ' word' + (n === 1 ? '' : 's') : '';
    if (!t.trim()) { el.out.innerHTML = ''; el.clean.hidden = true; return; }
    last = analyze(t); render(last);
  }
  el.text.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 250); });
  function load(t) { el.text.value = t; run(); window.scrollTo({ top: root.getBoundingClientRect().top + scrollY - 10, behavior: 'smooth' }); }
  $('#as-ex-ai').addEventListener('click', function () { load(SAMPLE_AI); });
  $('#as-ex-hu').addEventListener('click', function () { load(SAMPLE_HUMAN); });
  $('#as-clear').addEventListener('click', function () { el.text.value = ''; run(); el.text.focus(); });
  $('#as-clean').addEventListener('click', function () { el.text.value = scanAndClean(el.text.value).text; run(); });
  $('#as-open').addEventListener('click', function () { var f = $('#as-file'); f.value = ''; f.click(); });
  function readFile(f) { if (!/\.(txt|md|markdown)$/i.test(f.name) && f.type.indexOf('text/') !== 0) { el.out.innerHTML = '<div class="tcard"><p>Please choose a .txt or .md file. For a Word file, paste its text, or convert it first with the <a href="/word-to-markdown/">Word to Markdown tool</a>.</p></div>'; return; } f.text().then(load); }
  $('#as-file').addEventListener('change', function (e) { if (e.target.files[0]) readFile(e.target.files[0]); });
  window.addEventListener('dragover', function (e) { if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) e.preventDefault(); });
  window.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) { e.preventDefault(); readFile(e.dataTransfer.files[0]); } });

  /* ====================== optional: the BERT model on your own computer (yo-detect serve) ====================== */
  var LEAN = { leans_human: 'leans human-style', uncertain: 'uncertain', leans_ai: 'leans AI-style' };
  var local = { url: T.store.get('as-local-url', 'http://127.0.0.1:8765'), ok: false };
  $('#as-url').value = local.url;
  function lsay(t, bad) { var s = $('#as-ls'); s.textContent = t; s.style.color = bad ? '#c92a2a' : ''; }
  function withTimeout(ms) { var c = new AbortController(); setTimeout(function () { c.abort(); }, ms); return c.signal; }
  // Chrome and Edge ask before a website may talk to your own computer. 'granted', 'denied', 'prompt', or '' where unknown.
  function localPermission() {
    var names = ['loopback-network', 'local-network-access'];
    var ask = function (i) {
      if (i >= names.length || !navigator.permissions) return Promise.resolve('');
      return navigator.permissions.query({ name: names[i] }).then(function (p) { return p.state; }, function () { return ask(i + 1); });
    };
    return ask(0);
  }
  var BLOCKED = 'Your browser is blocking this page from reaching your computer. Click the icon left of the address bar, open “Site settings”, set “Apps on device” (or “Local network access”) to Allow, then reload the page.';
  function connect() {
    local.url = $('#as-url').value.trim().replace(/\/$/, '') || 'http://127.0.0.1:8765';
    T.store.set('as-local-url', local.url); lsay('Connecting…');
    return localPermission().then(function (state) {
      if (state === 'prompt') lsay('Your browser may ask whether this site can reach apps on this device. Press Allow.');
      // leave time to answer that question; otherwise give up quickly
      return fetch(local.url + '/health', { signal: withTimeout(state === 'prompt' ? 90000 : 5000) });
    }).then(function (r) { if (!r.ok) throw new Error('refused'); return r.json(); }).then(function (d) {
      local.ok = true; $('#as-runbert').disabled = false;
      var has = d.engines || [];
      Array.prototype.forEach.call($('#as-model').options, function (o) { o.disabled = o.value !== 'bert' && has.indexOf(o.value) < 0; });
      lsay('Connected: Yo AI Detect ' + d.version + '.' + (has.indexOf('desklib') < 0 ? ' Update it to use the desklib model.' : ''));
    }).catch(function () {
      local.ok = false; $('#as-runbert').disabled = true;
      return localPermission().then(function (state) {
        lsay(state === 'denied' ? BLOCKED : 'Could not connect. Is the “yo-detect serve” window still open? Safari blocks pages from reaching your computer.', true);
      });
    });
  }
  function agreement(s, b) {
    if (!s || s.status !== 'ok' || b.status !== 'ok') return '';
    if (!s.reading) return 'The signals engine gives no reading for a text this short, so there is nothing to compare.';
    var sAi = s.band === 'above' || s.band === 'well', sHu = s.band === 'below', bAi = b.leaning === 'leans_ai', bHu = b.leaning === 'leans_human';
    if ((sAi && bAi) || (sHu && bHu)) return 'The two engines point the same way. That is still not proof: they share blind spots.';
    if ((sAi && bHu) || (sHu && bAi)) return 'The two engines disagree. Treat the text as undecided, and do not pick the answer you prefer.';
    return 'At least one engine is undecided, so there is no clear reading.';
  }
  var NAMES = { bert: 'BERT', desklib: 'desklib', e5: 'e5 small' };
  // Plain facts about the text, shown beside a model's score. They are counted here, not taken from the model.
  var COMMON = {};
  ('about above after again also among because been before being below between both could does doing down during each from further have having here into itself just more most once only other ours over same should some such than that their theirs them then there these they this those through under until very were what when where which while whom will with would your yours').split(' ').forEach(function (w) { COMMON[w] = 1; });
  var LINKS = ['however', 'moreover', 'furthermore', 'additionally', 'therefore', 'thus', 'consequently', 'overall', 'ultimately', 'in addition', 'as a result', 'for example', 'for instance', 'in conclusion', 'in summary', 'on the other hand'];
  function styleFacts(raw) {
    var text = String(raw).replace(/[\u2018\u2019]/g, "'"), words = text.match(WORD) || [];
    if (words.length < 20) return '';
    var spans = sentenceSpans(text), lens = spans.map(function (s) { return s[2]; });
    if (!lens.length) return '';
    var mean = words.length / lens.length, low = words.map(function (w) { return w.toLowerCase(); });
    var count = {}; low.forEach(function (w) { if (w.length > 3 && !COMMON[w]) count[w] = (count[w] || 0) + 1; });
    var often = Object.keys(count).filter(function (w) { return count[w] >= 3; }).sort(function (a, b) { return count[b] - count[a]; }).slice(0, 6);
    var flat = ' ' + low.join(' ') + ' ', links = [];
    LINKS.forEach(function (l) { var n = flat.split(' ' + l + ' ').length - 1; if (n) links.push(l + (n > 1 ? ' ×' + n : '')); });
    // capital letters that do not start a sentence are a rough sign of names and places
    var names = {};
    spans.forEach(function (s) { (text.slice(s[0], s[1]).match(WORD) || []).slice(1).forEach(function (w) { if (/^\p{Lu}/u.test(w) && w !== 'I' && !/^I'/.test(w)) names[w] = 1; }); });
    names = Object.keys(names);
    var numbers = (text.match(/\d+(?:[.,]\d+)*/g) || []).length;
    var first = low.filter(function (w) { return /^(i|me|my|mine|we|us|our|ours)$/.test(w) || /^(i|we)'/.test(w); }).length;
    var rows = [
      ['Length', words.length + ' words in ' + lens.length + (lens.length === 1 ? ' sentence' : ' sentences')],
      ['Sentence length', 'average ' + Math.round(mean) + ' words, shortest ' + Math.min.apply(null, lens) + ', longest ' + Math.max.apply(null, lens)],
      ['Repeated words', often.length ? often.map(function (w) { return w + ' ×' + count[w]; }).join(', ') : 'none used three times or more'],
      ['Linking phrases', links.length ? links.join(', ') : 'none of the common ones'],
      ['Numbers', numbers ? String(numbers) : 'none'],
      ['Likely names and places', names.length ? names.slice(0, 8).join(', ') + (names.length > 8 ? '…' : '') : 'none found'],
      ['“I”, “my”, “we” and the like', first ? String(first) : 'none']
    ];
    return '<div class="tcard as-facts"><h2>Style facts about your text</h2><p><b>These are not the model’s reasons.</b> They are simple counts to help you read the text yourself. None of them shows who wrote it.</p>' +
      '<dl>' + rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl></div>';
  }
  function renderBert(b, s, text) {
    var h = '<div class="tcard"><h2>' + esc(NAMES[b.engine] || 'BERT') + ' model (running on your computer)</h2>';
    if (b.status === 'insufficient_text') h += '<p>No estimate: the text is too short.</p>';
    else if (b.status === 'unsupported_script') h += '<p>No estimate: the text is not mainly in the Latin alphabet, and the model only knows English.</p>';
    else {
      h += '<div class="as-top"><div class="as-score">' + Math.round(b.ai_probability * 100) + '<small>%</small></div><div><h2>' + esc(LEAN[b.leaning]) + '</h2><p>AI-style probability, averaged by words. ' +
        Math.round(b.share_ai_words * 100) + '% of the words sit in pieces scored 50% or higher.</p></div></div>';
      var pct = function (p) { return Math.round(p * 100) + '%'; };
      // why each flagged piece scored as it did: what happened to the score when one sentence at a time was taken out
      var why = function (c) {
        if (!c.explanation) return '';
        return '<p class="as-why' + (c.support === 'fragile' ? ' as-why--unsure' : '') + '">' + esc(c.explanation) + '</p>' +
          (c.reasons && c.reasons.length ? '<ul>' + c.reasons.map(function (r) { return '<li>Without “' + esc(r.sentence) + '” the score is <b>' + pct(r.score_without) + '</b></li>'; }).join('') + '</ul>' : '');
      };
      if (b.chunks.length > 1 || b.chunks.some(function (c) { return c.explanation; })) {
        h += '<ul class="as-pieces">' + b.chunks.map(function (c) { return '<li>piece ' + c.index + ' (' + c.words + ' words): <b>' + pct(c.ai_probability) + '</b> “' + esc(c.preview) + '”' + why(c) + '</li>'; }).join('') + '</ul>';
      }
      if (b.chunks.some(function (c) { return c.ai_probability >= 0.5 && c.explanation === undefined; })) {
        h += '<p class="thint">To see why a piece scored high, update Yo AI Detect on your computer and restart <code>yo-detect serve</code>.</p>';
      }
      var ag = agreement(s, b); if (ag) h += '<p><b>Together:</b> ' + esc(ag) + '</p>';
    }
    h += '<ul class="as-cautions">' + b.cautions.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
    $('#as-bert').innerHTML = h + styleFacts(text || '');
  }
  function runBert() {
    var text = el.text.value;
    if (!text.trim()) { lsay('Paste some text first.', true); return; }
    var name = $('#as-model').value;
    lsay('Running the model… the first time it downloads and loads, which can take several minutes.');
    $('#as-runbert').disabled = true;
    fetch(local.url + '/analyze', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text, engine: name, min_words: 40 }), signal: withTimeout(1800000) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || 'The local detector refused the request.'); return d; }); })
      .then(function (d) { renderBert(name === 'bert' ? d.bert : d.models[name], last, text); lsay('Done.'); })
      .catch(function (e) { lsay(e && e.name === 'AbortError' ? 'It took too long.' : (e && e.message) || 'The local detector did not answer.', true); })
      .then(function () { $('#as-runbert').disabled = !local.ok; });
  }
  $('#as-connect').addEventListener('click', connect);
  $('#as-runbert').addEventListener('click', runBert);
  $('#as-local').addEventListener('toggle', function () { if (this.open && !local.ok) connect(); });
  window.__aisig = { analyze: analyze, scanAndClean: scanAndClean };
})();
