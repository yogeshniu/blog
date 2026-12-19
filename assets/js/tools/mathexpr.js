/* A small, safe formula reader (no eval). ME.compile("x^2 + 2x - 5", ["x"]) returns a function f(x).
   Understands + - * / ^ ( ), 2x and 3(x+1) as multiplication, pi, e, and the usual functions. */
(function () {
  var FN = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2,
    sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign,
    min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot
  };
  var CONST = { pi: Math.PI, e: Math.E };
  function fail(m) { throw new Error(m); }
  function compile(src, vars) {
    vars = vars || ['x'];
    var s = String(src).replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\*\*/g, '^').replace(/\s+/g, ' ').trim();
    if (!s) fail('Type the formula.');
    var re = /\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+)|([A-Za-z_][A-Za-z_0-9]*)|(.))/gy, tok = [], m;
    while (re.lastIndex < s.length && (m = re.exec(s)) !== null) tok.push(m[1] !== undefined ? { t: 'n', v: parseFloat(m[1]) } : m[2] !== undefined ? { t: 'a', v: m[2] } : { t: 'o', v: m[3] });
    var p = 0;
    function peek() { return tok[p]; }
    function isOp(c) { var k = tok[p]; return k && k.t === 'o' && k.v === c; }
    function expr() {
      var a = term();
      while (peek() && (isOp('+') || isOp('-'))) { var o = tok[p++].v, b = term(); a = (function (a, b, o) { return o === '+' ? function (v) { return a(v) + b(v); } : function (v) { return a(v) - b(v); }; })(a, b, o); }
      return a;
    }
    function startsValue() { var k = peek(); return k && (k.t === 'n' || k.t === 'a' || (k.t === 'o' && k.v === '(')); }
    function term() {
      var a = unary();
      for (;;) {
        var k = peek();
        if (k && k.t === 'o' && (k.v === '*' || k.v === '/')) { p++; var b = unary(); a = (function (a, b, o) { return o === '*' ? function (v) { return a(v) * b(v); } : function (v) { return a(v) / b(v); }; })(a, b, k.v); }
        else if (startsValue()) { var c = unary(); a = (function (a, c) { return function (v) { return a(v) * c(v); }; })(a, c); }   // implicit multiplication: 2x, 3(x+1)
        else break;
      }
      return a;
    }
    function unary() {
      if (isOp('-')) { p++; var a = unary(); return function (v) { return -a(v); }; }
      if (isOp('+')) { p++; return unary(); }
      return power();
    }
    function power() {
      var a = primary();
      if (isOp('^')) { p++; var b = unary(); return function (v) { return Math.pow(a(v), b(v)); }; }
      return a;
    }
    function primary() {
      var k = tok[p++];
      if (!k) fail('The formula is not complete.');
      if (k.t === 'n') { var val = k.v; return function () { return val; }; }
      if (k.t === 'o' && k.v === '(') { var a = expr(); if (!isOp(')')) fail('A bracket is missing.'); p++; return a; }
      if (k.t === 'a') {
        var name = k.v, lower = name.toLowerCase();
        var vi = vars.indexOf(name);
        if (vi >= 0) return function (v) { return v[vi]; };
        if (FN[lower] && isOp('(')) {
          p++; var args = [];
          if (!isOp(')')) { args.push(expr()); while (isOp(',')) { p++; args.push(expr()); } }
          if (!isOp(')')) fail('A bracket is missing.'); p++;
          var f = FN[lower]; return function (v) { var xs = args.map(function (g) { return g(v); }); return f.apply(null, xs); };
        }
        if (FN[lower]) fail('Write functions with brackets, for example ' + lower + '(x).');
        if (CONST[lower] !== undefined) { var c = CONST[lower]; return function () { return c; }; }
        fail('Unknown name “' + name + '”. Use ' + vars.join(', ') + ', numbers, pi, e and functions like sin(x).');
      }
      fail('Unexpected “' + k.v + '”.');
    }
    var f = expr();
    if (p < tok.length) fail(tok[p].t === 'o' && tok[p].v === ')' ? 'There is an extra closing bracket.' : 'Could not read the formula near “' + tok[p].v + '”.');
    return function () { return f(Array.prototype.slice.call(arguments)); };
  }
  window.ME = { compile: compile, FN: FN };
})();
