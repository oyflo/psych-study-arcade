# Chapter data format

One file per chapter: data/chNN.js (two digits), containing exactly one call:

window.registerChapter({
  num: 6,                                   // the number on the professor's slides
  title: "Learning",                        // short chapter title
  source: "From the Chapter 6 slides.",     // one line on where the answers came from
  parts: ["What learning is", "Classical conditioning", ...],   // 3-7 short section names (28 characters or less), in slide order
  questions: [ /* up to 40 question objects */ ]
});

Question object:
  id        integer, 1..N in order
  video     integer, 1-based index into `parts` (the name is historical)
  q         the question, as a student would read it. Must stand alone: the order is shuffled, so never refer to another question
  a         SIMPLE correct answer, 1-2 short sentences, from the slides or their notes
  right     the correct choice for multiple choice, short
  wrong     exactly 3 wrong choices: plausible, about as long as `right`, and clearly wrong
  word      ONE key answer word, UPPERCASE A-Z only, 3-11 letters, unique within the chapter if possible
  clue      fill-in-the-blank clue with ___ where `word` goes; must not contain `word` itself
  keywords  array of lowercase groups a typed answer must contain; "a|b" = either; every group is required (1-3 groups)
  also      OPTIONAL array of other questions' `word`s from this chapter that are also correct answers to this question
  notWith   OPTIONAL array of ids whose answer is too similar or partly right for this question
  reject    OPTIONAL regex source (case-insensitive), tested on the normalized answer: a match is wrong even with the keywords
  rejectRaw OPTIONAL case-sensitive regex source, tested on the answer exactly as typed

Limits: q, a, clue and each choice 300 characters or less; a keyword group 600 or less; reject 1200 or less.

How typed answers are checked (norm and checkRecall in modes/custom.js): lowercase, apostrophes dropped (don't -> dont), all other punctuation
becomes a space. A keyword of 3 letters or less matches the START of a word ("id" also matches "identity"), a number matches a whole word, and a
longer keyword matches anywhere in the text ("encod" matches "encoding"). One-word keywords of 5+ letters forgive one typo.
