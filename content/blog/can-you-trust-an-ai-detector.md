+++
title = 'Can you trust an AI detector?'
date = 2026-12-20T10:00:00+05:45
draft = false
categories = ["Technology"]
description = "AI detectors say a text or picture is made by AI, with a percentage. The evidence shows these scores are not reliable, and they are unfair to non-native writers."
+++

A teacher pastes a student's essay into a website. The site answers **"87% AI-written"**. Is that proof? No. This short note explains why, with the evidence, and what to do instead.

## What the detectors claim

An AI text detector reads your writing and gives a score. Most of them work by measuring how **predictable** the words are. Text written by a language model tends to use the likely next word, so it looks smooth and regular. A second kind of detector is a classifier, a small model trained on examples of human and AI text.

The idea sounds sensible. The problem is that careful human writing can look just as predictable.

## Evidence 1: they are unfair to people who write English as a second language

A Stanford study led by James Zou tested detectors on two sets of essays. For essays by US-born eighth-graders the detectors were close to perfect. For essays by non-native English students (the TOEFL exam) they marked **more than half, 61%, as written by AI**, although every one was written by a person. The researchers link this to the predictability measure: simpler word choice and shorter sentences look "AI-like" to the detector. See the [Stanford report](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers) and [The Markup's article](https://themarkup.org/machine-learning/2023/08/14/ai-detection-tools-falsely-accuse-international-students-of-cheating).

If you study or write in English as a second language, as most students in Nepal do, you are exactly the person these tools get wrong most often.

## Evidence 2: different detectors give very different answers

A 2026 research preprint compared 13 detectors on more than 135,000 pairs of documents from a professional editing service. The share of human-written texts wrongly flagged as AI ran from **0% to 100% depending on the tool**. The same edit raised the AI score in some detectors and lowered it in others. A score from one tool tells you very little about what another tool would say. See the [preprint](https://arxiv.org/pdf/2608.26710).

## Evidence 3: even the makers say the score is not proof

The best-known open-source detector is a RoBERTa model released by OpenAI, with the MIT licence. It was trained to spot text from GPT-2, a much older model than the chatbots people use today. Its own model card says its accuracy is not high enough to use alone, and that it should be combined with other methods and human judgment. See the [model card](https://huggingface.co/openai-community/roberta-base-openai-detector).

## What about pictures?

Picture detectors have the same weakness. They are trained on pictures from certain generators, and they lose accuracy on newer ones and on pictures that were cropped, resized or saved again ([overview](https://apidog.com/blog/why-ai-image-detection-fails/)). A better clue is **provenance**: some tools now attach a signed record, called content credentials (C2PA), saying how a picture was made. It is strong evidence when it is there. But screenshots and most re-uploads remove it, so a picture with no record proves nothing ([Sightengine's guide](https://sightengine.com/c2pa-and-metadata-tools-for-image-forensics)).

You can look at this hidden information yourself with the [Picture Checker](/picture-checker/) on this site. It shows camera data, location, traces of AI tools and any content credentials. It does not give an "AI or real" score, for the reasons above.

## What to do instead

**For teachers**
- Never treat a detector score as proof. A false accusation harms a student.
- Ask for the process: drafts, notes, version history, the sources used.
- Talk to the student about the work. Someone who wrote an essay can explain it.
- Use some short, supervised writing so you know each student's own voice.

**For students**
- Keep your drafts and your document history. They are your best defence.
- If a tool flags your work, show how it was made, and mention the Stanford result.

**For anyone checking a picture**
- Find the original source and who published it first.
- Do a reverse image search.
- Look at the content credentials and the hidden data, and remember that missing data proves nothing.

## The short answer

An AI detector gives a number that looks scientific and is not. Use it as a prompt for a conversation, never as the verdict.

*Sources: [Stanford HAI](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers) · [The Markup](https://themarkup.org/machine-learning/2023/08/14/ai-detection-tools-falsely-accuse-international-students-of-cheating) · [arXiv 2608.26710](https://arxiv.org/pdf/2608.26710) · [roberta-base-openai-detector](https://huggingface.co/openai-community/roberta-base-openai-detector) · [Why AI image detection fails](https://apidog.com/blog/why-ai-image-detection-fails/) · [Sightengine: C2PA and metadata tools](https://sightengine.com/c2pa-and-metadata-tools-for-image-forensics)*
