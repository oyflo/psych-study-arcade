// Chapter 8 study questions, written in our own words from the professor's slides and notes.
window.registerChapter({
  "num": 8,
  "title": "Cognition and Language",
  "source": "From the Chapter 8 slides and notes.",
  "parts": ["Thinking and concepts", "Reasoning and shortcuts", "Problem solving", "Language", "Intelligence tests", "Theories of intelligence"],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "What is metacognition?",
      "a": "Being aware of your own thinking. It is thinking about how you think.",
      "right": "Thinking about your own thinking",
      "wrong": [
        "Thinking about other people's feelings",
        "Thinking in pictures instead of words",
        "Thinking of many answers to one problem"
      ],
      "word": "THINKING",
      "clue": "___ about how you think is called metacognition",
      "keywords": [
        "think|thought|thoght|mind|mental|cognit|learn|understand|know",
        "about|aware|own|monitor|reflect|examin|notic|observ|how you|how we|how i|how one|your|what you know|control|analy|understand|evaluat|conscious"
      ],
      "reject": "^(?!.*(think|thought|thoght|mind|mental|cognit|learn|understand|know|process|brain).*(think|thought|thoght|mind|mental|cognit|learn|understand|know|process|brain))(?!.*\\b(own|your|our|their|his|her|one|ones|yourself|self|how)\\b)|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(other people|others|someone else|feelings|pictures|many answers)"
    },
    {
      "id": 2,
      "video": 1,
      "q": "In psychology, what is a concept?",
      "a": "A mental group for similar things, such as \"dogs\" or \"fruit\".",
      "right": "A mental category for similar things",
      "wrong": [
        "The single best example of a category",
        "A rule that always gives the right answer",
        "A clear picture of one exact object"
      ],
      "word": "CATEGORY",
      "clue": "A concept is a mental ___ for similar things",
      "keywords": [
        "group|grup|categor|catagor|catego|class of|a class|classify|file|filing|bucket|sort|box|cluster|set of|similar|simular|organiz|organis|type of|types of|kinds of|kind of|label|alike|in common|idea about|ideas about|idea of|idea that help|understand the world"
      ],
      "notWith": [
        3,
        4
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\b(best|typical|perfect|first) (example|member)|prototyp|framework|\\brule|guarante|always (gives|works))|exact object"
    },
    {
      "id": 3,
      "video": 1,
      "q": "When you hear the word \"bird\", a robin pops into your head first. For you, what is the robin?",
      "a": "A prototype. It is your best, most typical example of a bird.",
      "right": "A prototype",
      "wrong": [
        "A schema",
        "An algorithm",
        "A heuristic"
      ],
      "word": "PROTOTYPE",
      "clue": "The most typical example of a category is its ___",
      "keywords": [
        "prototyp|protoype|protype|prototipe|protatype|proto type|typical example|best example|most typical|typical bird|exemplar|ideal example|perfect example|main example"
      ],
      "notWith": [
        2
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(schema|algorithm|heuristic|stereotyp)|\\bnot (a |the |my )?proto"
    },
    {
      "id": 4,
      "video": 1,
      "q": "What is a schema?",
      "a": "A mental framework that organizes what you know and how ideas fit together.",
      "right": "A mental framework that organizes what you know",
      "wrong": [
        "The first example that comes to mind for a word",
        "A step-by-step rule that always solves a problem",
        "The smallest unit of sound in a language"
      ],
      "word": "FRAMEWORK",
      "clue": "A schema is a mental ___ that organizes what you know",
      "keywords": [
        "framework|frame work|map|blueprint|blue print|outline|structure|organiz|organis|organz|web of|network|pattern|connect|relat|script|mental model|model of|template|filing|mental plan|fit together|idea about|ideas about|how things work|how the world works|how something works|expect|knowledge|guide|lens"
      ],
      "notWith": [
        2
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(prototyp|(best|first|typical) example|always (solves|gives|works)|guarante|unit of (sound|speech))"
    },
    {
      "id": 5,
      "video": 1,
      "q": "Water cannot exist without oxygen. For water, is oxygen a necessary or a sufficient condition?",
      "a": "Necessary. Water needs oxygen, but oxygen alone is not enough to make water.",
      "right": "Necessary",
      "wrong": [
        "Sufficient",
        "Both",
        "Neither one"
      ],
      "word": "NECESSARY",
      "clue": "Water cannot exist without oxygen, so oxygen is a ___ condition",
      "keywords": [
        "necessar|neccessar|necesar|neccesar|neccecar|nessesar|nessecar|necissar|necesser|nessasar|nesesar|needed|required|essential|must have|must be"
      ],
      "reject": "^(its |it is |oxygen is |it would be )?(an? )?suff|^(?!.*\\b(not|isnt|but|alone|enough|than|while|never)\\b).*suff|\\bnot (a )?(nec|nes|need|requir)|\\bisnt (nec|nes|need|requir)|\\bunnec|\\b(both|neither)\\b"
    },
    {
      "id": 6,
      "video": 1,
      "q": "In the ABCs of psychology (affect, behavior, cognition), what does \"affect\" mean?",
      "a": "Emotions, or how you feel.",
      "right": "Emotions and feelings",
      "wrong": [
        "Actions you can see",
        "Thoughts and ideas",
        "The cause of an action"
      ],
      "word": "EMOTIONS",
      "clue": "In the ABCs, B is what you do, C is what you think, and A is your ___",
      "keywords": [
        "emotion|emotoin|emmotion|emoti|feel|mood"
      ],
      "reject": "think(ing)? and feel|thoughts? and (feel|emot)|(feelings?|emotions?) and (thoughts?|behav|action)|\\bnot (\\w+ )?(emot|feel|mood)|^(your |the )?(thoughts?|behaviou?rs?|actions?|cognitions?)\\b"
    },
    {
      "id": 7,
      "video": 2,
      "q": "What is the difference between deductive and inductive reasoning?",
      "a": "Deductive reasoning goes from a general rule to a specific case. Inductive reasoning goes from specific cases to a general rule.",
      "right": "Deductive goes from general to specific; inductive goes from specific to general",
      "wrong": [
        "Deductive goes from specific to general; inductive goes from general to specific",
        "Deductive uses emotions to decide; inductive uses logic and facts to decide",
        "Deductive means guessing the answer; inductive means looking up the answer"
      ],
      "word": "SPECIFIC",
      "clue": "Deductive reasoning goes from a general rule to a ___ case",
      "keywords": [
        "general|genral|broad|big|rule|theor|whole|wide|large|narrow|top down|bottom up",
        "specific|specfic|pacific|particular|case|example|instance|small|detail|narrow|single|one thing|top down|bottom up|observ|conclusion|facts"
      ],
      "reject": "\\bd[ei]d[ua]c((?!\\bind[ua]c).)*(from ((?!to |(general|broad|\\bbig|rule|theor))\\w+ ){0,3}(specific|particular|small|detail|exampl|case|observ)|broaden|bottom up)|\\bd[ei]d[ua]c((?!\\bind[ua]c|from).)*\\b(specific|particular|small|detail|exampl|case|observ)\\w* ((?!from|based|using|with|by|out|ind|ded)\\w+ ){0,6}(general|broad|\\bbig|rule|theor)(?!\\w* (is|for|are) ind)|\\bd[ei]d[ua]c\\w*( reasoning)?( is| goes)? (\\w+ )?mak\\w+ (a |broad )*general|\\bind[ua]c((?!\\bd[ei]d[ua]c).)*(from ((?!to |(specific|particular|small|detail|exampl|case|observ))\\w+ ){0,3}(general|broad|\\bbig|rule|theor)|narrow(?! to)|top down)|\\bind[ua]c((?!\\bd[ei]d[ua]c|from).)*(general|broad|\\bbig|rule|theor)\\w* ((?!from|based|using|with|by|out|ind|ded)\\w+ ){0,6}(specific|particular|small|detail|exampl|case|observ)(?!\\w* (is|for|are) ded)|^(from )?(general|broad|\\bbig|rule|theor)\\w* to (specific|particular|small|detail|exampl|case|observ)\\w* (is|for) ind|^(from )?(specific|particular|small|detail|exampl|case|observ)\\w* to (general|broad|\\bbig|rule|theor)\\w* (is|for) ded|\\bemotion"
    },
    {
      "id": 8,
      "video": 2,
      "q": "How is a heuristic different from an algorithm?",
      "a": "A heuristic is a quick mental shortcut that can be wrong. An algorithm is a set of steps that always gives the right answer.",
      "right": "A heuristic is a shortcut; an algorithm always works",
      "wrong": [
        "A heuristic always works; an algorithm is a shortcut",
        "A heuristic is for math; an algorithm is for words",
        "A heuristic is inborn; an algorithm is learned"
      ],
      "word": "SHORTCUT",
      "clue": "A heuristic is a quick mental ___ that can be wrong",
      "keywords": [
        "shortcut|short cut|rule of thumb|rules of thumb|quick|fast|guess|estimat|error|mistake|wrong|always|guarante|garant|gurant|garuant|step by step|set of steps|formula|every time|exact|not perfect|might not|may not|doesnt always|not always|educated|correct|right answer|accura"
      ],
      "reject": "^((?!he?ur|huer|al[gr]|short ?cut|rule of thumb|quick|fast|guess|error|mistake|\\bwrong|always|g\\w*r\\w*nte|step by step|set of steps|formula|\\bexact|every time|slow|perfect).)*((he?ur|huer)((?!he?ur|huer|al[gr]|short ?cut|rule of thumb|quick|fast|guess|error|mistake|\\bwrong|always|g\\w*r\\w*nte|step by step|set of steps|formula|\\bexact|every time|slow|perfect|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(always|g\\w*r\\w*nte|step by step|set of steps|formula|\\bexact|every time|slow|perfect)|(al[gr])((?!he?ur|huer|al[gr]|short ?cut|rule of thumb|quick|fast|guess|error|mistake|\\bwrong|always|g\\w*r\\w*nte|step by step|set of steps|formula|\\bexact|every time|slow|perfect|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(short ?cut|rule of thumb|quick|fast|guess|error|mistake|\\bwrong))|\\b(are|mean) the same\\b"
    },
    {
      "id": 9,
      "video": 2,
      "q": "After seeing plane crashes on the news, a man decides that flying is riskier than driving. Which mental shortcut is he using?",
      "a": "The availability heuristic. Crashes come to mind easily, so they seem more common than they are.",
      "right": "Availability heuristic",
      "wrong": [
        "Representativeness heuristic",
        "Familiarity heuristic",
        "Means-end analysis"
      ],
      "word": "AVAILABLE",
      "clue": "Plane crashes are so easily ___ in memory that they seem common",
      "keywords": [
        "availab|availib|avalib|avaliab|avalab|availabl|avaib|availbil|avaiabil|comes to mind|come to mind|easy to remember|easily remember|easily recall|easy to recall"
      ],
      "notWith": [
        10
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(represent|familiar|means end|confirmation)"
    },
    {
      "id": 10,
      "video": 2,
      "q": "A quiet man loves books, so people assume he is a librarian, even though far more men work in sales. Which mental shortcut is this?",
      "a": "The representativeness heuristic. He is judged by how well he matches a picture of a group.",
      "right": "Representativeness heuristic",
      "wrong": [
        "Availability heuristic",
        "Familiarity heuristic",
        "Means-end analysis"
      ],
      "word": "REPRESENTS",
      "clue": "We guess his job by how well he ___ our picture of a librarian",
      "keywords": [
        "represent|representitiv|reprasent|repersent|repesent|represant|reperesent|repres"
      ],
      "notWith": [
        9
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(avail|avalab|familiar|means end|confirmation)"
    },
    {
      "id": 11,
      "video": 3,
      "q": "What do you do in a means-end analysis?",
      "a": "Keep comparing where you are with where you want to be, and take steps to close the gap.",
      "right": "Compare where you are with your goal and close the gap",
      "wrong": [
        "Try random answers until one happens to work",
        "Stop and wait for the answer to come to you",
        "Use a formula that always gives the right answer"
      ],
      "word": "GOAL",
      "clue": "Means-end analysis: compare where you are now with your ___",
      "keywords": [
        "gap|differen|diffrence|compar|closer|distance|where you are|where you want|where i am|where i want|current|the goal|your goal|their goal|my goal|desired|end result|end goal|subgoal|sub goal|small steps|steps to|steps toward|smaller steps|work toward|end state|how far|final|smaler|small goal|little goals|subgoals|break it down|breaking it down|break the problem|breaking the problem|break down|break into"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\brandom|different (things|ideas|ways|answers|solutions|stuff|methods)|trial and error|all at once|sudden|\\bformula|\\bguess)"
    },
    {
      "id": 12,
      "video": 3,
      "q": "You need to pound in a nail and only have a heavy wrench, but it never crosses your mind to use it. What is this called?",
      "a": "Functional fixedness. You think only of an object's normal job, so you miss other ways to use it.",
      "right": "Functional fixedness",
      "wrong": [
        "Mental set",
        "Confirmation bias",
        "Belief perseverance"
      ],
      "word": "FIXEDNESS",
      "clue": "Seeing a wrench only as a wrench is functional ___",
      "keywords": [
        "functional fix|function fix|fixed|fixedness|fixidness|fixat|functional|funtional|fuctional|functionally"
      ],
      "notWith": [
        13
      ],
      "reject": "mind ?set|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(mental set|confirmation|belief)|fixed (ratio|interval)"
    },
    {
      "id": 13,
      "video": 3,
      "q": "What is a mental set?",
      "a": "Sticking with an old way of solving problems, even when a better way exists.",
      "right": "Sticking with an old way of solving problems",
      "wrong": [
        "Seeing just one normal use for an object",
        "Looking only for facts that agree with you",
        "Being too sure of your own skills"
      ],
      "word": "WORKED",
      "clue": "A mental set keeps you using a method that ___ in the past",
      "keywords": [
        "old|same way|same method|same strateg|same approach|same solution|same thing|same pattern|same type|same kind|the past|in past|past exp|past sol|before|previous|used to|habit|stuck|stick|familiar|usual way|worked|persist|always done|always do|keep using|keep doing|rut|repeat|prior|always have|always did|always used"
      ],
      "notWith": [
        12,
        15
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\b(objects?|items?|tools?|beliefs?|believe|confirm\\w*)\\b|agrees? with|(usual|typical|normal) (use|purpose|function))|habitua|\\b(not|dont|never|stop) (\\w+ )?(stick|keep|use|using) (\\w+ )?(old|same)|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})\\b(tr(y|ying)|find\\w*|us(e|ing)) (a |many |some )?(new|different)(?!.*(\\bnot|instead))"
    },
    {
      "id": 14,
      "video": 3,
      "q": "A man believes a diet works, so he reads only stories from people it helped. What is this called?",
      "a": "Confirmation bias. He looks for facts that support what he already believes.",
      "right": "Confirmation bias",
      "wrong": [
        "Belief perseverance",
        "Overconfidence",
        "Functional fixedness"
      ],
      "word": "CONFIRMS",
      "clue": "He looks only for information that ___ what he already believes",
      "keywords": [
        "confirm|confermation|comfirm|confrimation|conformation|confimation|confirmaton|confir"
      ],
      "notWith": [
        15
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(persever|overconf|fixed)|\\bconformity|\\bnot confirm"
    },
    {
      "id": 15,
      "video": 3,
      "q": "What is belief perseverance?",
      "a": "Holding on to a belief even after facts show it is wrong.",
      "right": "Keeping a belief even after facts show it is wrong",
      "wrong": [
        "Changing a belief as soon as new facts appear",
        "Being too sure that you will do well",
        "Judging a risk by how easily it comes to mind"
      ],
      "word": "EVIDENCE",
      "clue": "Belief perseverance means keeping a belief in spite of the ___ against it",
      "keywords": [
        "keep|kept|hold|hang|stick|cling|refus|still beli|still think|continu|persist|maintain|stay|ignor|reject|wont change|not chang|dont change|doesnt change|wont let go|not let|not letting|dont let|rationaliz|explain away|dismiss|deny|denying|stubborn|even when|even if|even though|even after|despite|in spite|unwilling|resist|cant change|not giv|wont give|wont accept|not accept|dont accept|stil|proven|facing proof",
        "belie|beleif|belif|beleiv|idea|opinion|view|think|thought|mind|evidence|evidance|fact|wrong|proof|info|false|true|truth|rong"
      ],
      "notWith": [
        13,
        14
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\b(seek|search\\w*|look\\w* for)\\b|overconfid|too sure)|^(when )?(you|people|someone|they|a person|i) (chang\\w*|let go|giv\\w* up)\\b|^(the )?(chang\\w*|let\\w* go|giv\\w* up|easily)\\b|\\bpositive|keep (on )?going|never giv\\w* up|^(?!.*(wrong|false|evidence|fact|proof|not true|info|incorrect)).*\\b(goals?|hard times|yourself|work hard)"
    },
    {
      "id": 16,
      "video": 3,
      "q": "What is divergent thinking?",
      "a": "Coming up with many different or unusual ideas for one problem.",
      "right": "Coming up with many unusual ideas for a problem",
      "wrong": [
        "Using logic to narrow down to one best answer",
        "Thinking about your own way of thinking",
        "Using the same method that worked last time"
      ],
      "word": "UNUSUAL",
      "clue": "Divergent thinking gives many different or ___ ideas for a problem",
      "keywords": [
        "many|multiple|multipl|several|alot of|a lot of|differen|diffrent|unusual|unique|creativ|creatve|original|new idea|new way|new sol|novel|lots of|outside the box|out of the box|out side the box|variety|brainstorm|more than one|all sorts|all kinds|possib|branch|numerous|open ended|alternativ|various"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})((?<!more than )(only |just |the |to )(one|a single|1) (\\w+ )?(answer|solution|idea)|single (\\w+ )?(answer|solution)|\\bnarrow|\\blogic)|^(?!.*(diverg|many|unlike|opposite|not)).*\\bconverg"
    },
    {
      "id": 17,
      "video": 4,
      "q": "In language, what is the difference between syntax and semantics?",
      "a": "Syntax is how words are put in order to make sentences. Semantics is what the words and sentences mean.",
      "right": "Syntax is word order; semantics is meaning",
      "wrong": [
        "Syntax is meaning; semantics is word order",
        "Syntax is speech sounds; semantics is spelling",
        "Syntax is for speaking; semantics is for writing"
      ],
      "word": "MEANING",
      "clue": "Syntax is about word order, but semantics is about ___",
      "keywords": [
        "order|arrang|structur|struture|combin|put together|put words|puts words|putting words|gramm|grammer|organiz|mean|definition|form sentence|form a sentence|make sentence|make a sentence|construct|build"
      ],
      "reject": "^((?!s[yi]n?t[ae]x|s[eyi]m\\w?[ae]?n?t|\\border|arrang|structur|combin|put together|organiz|gramm|build|construct|\\bmean|definit).)*((s[yi]n?t[ae]x)((?!s[yi]n?t[ae]x|s[eyi]m\\w?[ae]?n?t|\\border|arrang|structur|combin|put together|organiz|gramm|build|construct|\\bmean|definit|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(\\bmean|definit)|(s[eyi]m\\w?[ae]?n?t)((?!s[yi]n?t[ae]x|s[eyi]m\\w?[ae]?n?t|\\border|arrang|structur|combin|put together|organiz|gramm|build|construct|\\bmean|definit|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(\\border|arrang|structur|combin|put together|organiz|gramm|build|construct))|\\bboth (\\w+ )?mean|(are|mean) the same"
    },
    {
      "id": 18,
      "video": 4,
      "q": "A toddler says \"want juice\" instead of \"I want some juice.\" What is this kind of speech called?",
      "a": "Telegraphic speech. Only the most important words are said.",
      "right": "Telegraphic speech",
      "wrong": [
        "Babbling",
        "Overgeneralization",
        "Holophrastic speech"
      ],
      "word": "TELEGRAPHIC",
      "clue": "Short speech with only the key words is called ___ speech",
      "keywords": [
        "telegra|telegrph|telagra|teligra|telegrap|telligra|telegrahic|telegarph"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(babbl|overgen)|\\bnot tele"
    },
    {
      "id": 19,
      "video": 4,
      "q": "A child says \"I goed to the park.\" What is this kind of mistake called?",
      "a": "Overgeneralization. The child uses a grammar rule (add -ed) where it does not fit.",
      "right": "Overgeneralization",
      "wrong": [
        "Telegraphic speech",
        "Babbling",
        "Functional fixedness"
      ],
      "word": "RULE",
      "clue": "\"I goed\" happens because the child uses a grammar ___ where it does not fit",
      "keywords": [
        "overgeneral|over general|overgenral|overgenerl|overregular|over regular|generaliz|generalis|overgen|over gen|genralization"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(telegra|babbl|\\bunder ?gen)|\\bnot over"
    },
    {
      "id": 20,
      "video": 4,
      "q": "What does the nativist approach say about how children learn language?",
      "a": "Children are born ready for it. The brain has a built-in ability to learn language.",
      "right": "Children are born with a built-in ability for it",
      "wrong": [
        "They learn it through rewards and praise",
        "They learn it only by copying adults",
        "They need both genes and the right environment"
      ],
      "word": "INNATE",
      "clue": "The nativist view: the ability to learn language is ___, or inborn",
      "keywords": [
        "born|innate|inate|inborn|in born|built in|builtin|genetic|genes|natural|natrual|biolog|from nature|hardwired|hard wired|prewired|wired|instinct|inherit|universal grammar|chomsky|by nature|preprogram|programmed|dna|evol|already have"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(reinforc|reward|imitat|copying|\\bcopy|prais)|\\bboth\\b|combination|mix of|(genes?|genetics?|nature|biology|born\\w*|innate|inborn) (and|plus) (the |their )?(environment|experience|nurture|learn)|\\b(not|isnt|arent|wasnt|never) (\\w+ )?(born|innate|inborn|genetic|natural|inherit|built)|blank slate|born (without|with no)"
    },
    {
      "id": 21,
      "video": 4,
      "q": "What does the linguistic-relativity hypothesis say?",
      "a": "The language you speak shapes how you think about and see the world.",
      "right": "The language you speak shapes how you think",
      "wrong": [
        "All languages share the same basic grammar",
        "Children learn language only through rewards",
        "Animals can learn language as well as people"
      ],
      "word": "SHAPES",
      "clue": "Linguistic relativity: the language you speak ___ the way you think",
      "keywords": [
        "languag|langauge|langage|lanuage|langua|words|speak|talk|linguist|spoken|tongue|vocab|it shape|it affect|it influence",
        "think|thought|thougt|thnk|world|percep|percie|percei|view|understand|cognit|mind|realit|experienc|how you see|how we see|how people see|how they see|the way you see|way people see|way we see|see things",
        "shape|shaping|affect|effect|influen|influance|determin|control|chang|depend|based on|impact|mold|mould|limit|guide|decid|differen|make|through|frame|alter|connect|relat|play a role|according"
      ],
      "reject": "^(how |the way |what |your |our )*(you |we |people )?(think\\w*|thoughts?|see the world|perception|worldview|culture)( \\w+){0,2} (shape|affect|influence|determine|control|change|decide|impact|mold)s? (\\w+ ){0,3}(langu|speak|talk|words)|(doesnt|does not|dont|do not|isnt|cant) (\\w+ ){0,2}(affect|shape|influence|change|determine|control|impact|depend|relat)|no (effect|influence|impact|relation)|all languages|same (basic )?grammar|universal grammar|languag\\w* (is|are) (\\w+ )?(shaped|influenced|determined|affected|controlled|limited) by|\\bregardless"
    },
    {
      "id": 22,
      "video": 5,
      "q": "Who made the first modern intelligence test, to find French schoolchildren who needed extra help?",
      "a": "Alfred Binet.",
      "right": "Alfred Binet",
      "wrong": [
        "Lewis Terman",
        "David Wechsler",
        "Francis Galton"
      ],
      "word": "BINET",
      "clue": "The first modern intelligence test was made in France by Alfred ___",
      "keywords": [
        "binet|binnet|binay|bine|benet|binett|binnay|beinet|binette"
      ],
      "reject": "^((?!bin|benet).)*(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(terman|we[cs]h?[sc]ler|galton|spearman|gardner)|\\bnot (alfred )?bin|combine"
    },
    {
      "id": 23,
      "video": 5,
      "q": "A 10-year-old has a mental age of 12. What is the child's IQ, using mental age divided by real age, times 100?",
      "a": "120. Divide 12 by 10, then multiply by 100.",
      "right": "120",
      "wrong": [
        "83",
        "100",
        "112"
      ],
      "word": "TWENTY",
      "clue": "12 divided by 10, times 100, gives an IQ of one hundred ___",
      "keywords": [
        "120|one twenty|one hundred twenty|one hundred and twenty|hundred twenty|hundred and twenty|onetwenty|1 twenty|hundred twenny"
      ],
      "reject": "\\bnot (120|one)|(120 or|or 120|\\d to 120|120 to)\\b"
    },
    {
      "id": 24,
      "video": 5,
      "q": "On modern IQ tests the average is 100. About 68% of people score between which two numbers?",
      "a": "85 and 115. That is 15 points below and above the average of 100.",
      "right": "85 and 115",
      "wrong": [
        "70 and 130",
        "90 and 110",
        "100 and 130"
      ],
      "word": "FIFTEEN",
      "clue": "About two thirds of people score between 85 and one hundred ___",
      "keywords": [
        "85|eighty five|eightyfive|15 points|15 above|15 below|15 either|15 on each|15 each|within 15|plus or minus 15|fifteen",
        "115|one fifteen|fifteen|one hundred fifteen|15"
      ],
      "reject": "\\b(70|130|90|110|145|55|75|125)\\b"
    },
    {
      "id": 25,
      "video": 5,
      "q": "What is the difference between a reliable test and a valid test?",
      "a": "A reliable test gives consistent scores each time. A valid test measures what it is supposed to measure.",
      "right": "Reliable means consistent; valid means it measures the right thing",
      "wrong": [
        "Reliable means it measures the right thing; valid means consistent",
        "Reliable means it is easy to take; valid means it is hard to take",
        "Reliable means it is fair to all groups; valid means it is short"
      ],
      "word": "CONSISTENT",
      "clue": "A reliable test gives ___ scores each time you take it",
      "keywords": [
        "consist|consiten|consitan|constant|same|each time|every time|repeat|stable|similar|simular|over time|over and over|suppose|meant to|accura|acurat|designed|intend|claims|says it|what it|actual|right thing"
      ],
      "reject": "^((?!reli|relai|relli|\\bvalid|\\bvaild|consis|consit|constant|\\bsame|(each|every) time|repeat|stable|similar|over time|over and over|suppose|meant to|designed|intend|claims|right thing|measures what).)*((reli|relai|relli)((?!reli|relai|relli|\\bvalid|\\bvaild|consis|consit|constant|\\bsame|(each|every) time|repeat|stable|similar|over time|over and over|suppose|meant to|designed|intend|claims|right thing|measures what|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(suppose|meant to|designed|intend|claims|right thing|measures what)|(\\bvalid|\\bvaild)((?!reli|relai|relli|\\bvalid|\\bvaild|consis|consit|constant|\\bsame|(each|every) time|repeat|stable|similar|over time|over and over|suppose|meant to|designed|intend|claims|right thing|measures what|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(consis|consit|constant|\\bsame|(each|every) time|repeat|stable|similar|over time|over and over))|\\b(mean|are) (both )?the same( thing)?( as|$)|no difference|\\bboth (\\w+ ){0,2}(accura|consis)"
    },
    {
      "id": 26,
      "video": 6,
      "q": "What did Charles Spearman mean by \"g\"?",
      "a": "General intelligence. It is one overall ability behind all your mental skills.",
      "right": "One general ability behind all mental skills",
      "wrong": [
        "The genes that decide how smart you are",
        "A set of seven separate mental abilities",
        "The speed at which knowledge grows with age"
      ],
      "word": "GENERAL",
      "clue": "Spearman's \"g\" stands for ___ intelligence",
      "keywords": [
        "general|generel|genral|genaral|overall|over all|one intellig|single|one abil|one factor|one level|one underlying|one mental|one kind|one type|underl|core|common factor|one main|one basic|one thing"
      ],
      "notWith": [
        28
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bgenes?\\b|\\bgenetic\\w*|\\bseven\\b|\\bgenius|\\bgrades?\\b|multiple intel|(many|several|multiple) (kinds|types|different|separate))(?<!underl.{0,40})(?<!behind.{0,40})|not (one|general|a single)|generali[sz]a"
    },
    {
      "id": 27,
      "video": 6,
      "q": "Which kind of intelligence is quick thinking and solving brand new problems, and tends to drop as people get older?",
      "a": "Fluid intelligence. Crystallized intelligence (stored knowledge) holds up much better with age.",
      "right": "Fluid intelligence",
      "wrong": [
        "Crystallized intelligence",
        "Emotional intelligence",
        "Practical intelligence"
      ],
      "word": "FLUID",
      "clue": "Solving brand new problems quickly uses ___ intelligence",
      "keywords": [
        "fluid|fluied|flued|flud|fliud|flewid"
      ],
      "reject": "^((?!\\bfl).)*(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(cr[yi]s\\w*l|emotional)|\\bnot fl|fl\\w+( intelligence)? (or|and) crys\\w*( intelligence)?$"
    },
    {
      "id": 28,
      "video": 6,
      "q": "What is Howard Gardner's main idea about intelligence?",
      "a": "There are many separate kinds of intelligence, such as musical, spatial, and social, not just one.",
      "right": "There are many different kinds of intelligence",
      "wrong": [
        "One general ability explains all intelligence",
        "Intelligence is set fully by a person's genes",
        "Intelligence is what school tests measure"
      ],
      "word": "MULTIPLE",
      "clue": "Gardner's theory is called ___ intelligences",
      "keywords": [
        "many|multipl|mutipl|mulitpl|multi|several|different|differnt|diffrent|diferent|various|more than one|more than 1|types|kinds|not just one|not one|nine|8|9|eight|variety|lots of|musical|smart at|smart in|forms of"
      ],
      "notWith": [
        26
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\b(one|single|1|general) (general |overall |main )?(kind|type|general|single|form|intel|abil|factor))(?!.*but)|\\b(three|3|triarchic|analytic\\w*) |\\bnot (many|multiple|different)|no different|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})fluid"
    },
    {
      "id": 29,
      "video": 6,
      "q": "A woman did poorly in school but handles everyday problems very well. In Sternberg's theory, which of the three intelligences is this?",
      "a": "Practical intelligence. Sternberg's other two kinds are analytical and creative.",
      "right": "Practical intelligence",
      "wrong": [
        "Analytical intelligence",
        "Creative intelligence",
        "Crystallized intelligence"
      ],
      "word": "PRACTICAL",
      "clue": "Being good at everyday problems is Sternberg's ___ intelligence",
      "keywords": [
        "practic|practis|pratic|practal|practial|prackti|practicle|parctic|pracit|street smart|streetsmart|common sense"
      ],
      "reject": "^(the |its |it is )?(analy|creat)|practic\\w* (intelligence )?(analy|creat|and analy|and creat|or )|\\bnot pract|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})emotional"
    },
    {
      "id": 30,
      "video": 6,
      "q": "What do twin studies suggest about where intelligence comes from?",
      "a": "Genes and environment both play a part.",
      "right": "Both genes and environment",
      "wrong": [
        "Genes, not the environment",
        "The environment, not genes",
        "Mostly luck and birth order"
      ],
      "word": "BOTH",
      "clue": "Twin studies suggest that intelligence comes from ___ genes and environment",
      "keywords": [
        "gene|nature|natur|hered|inherit|both|mix|combin|dna|biolog|interact|born|herit",
        "environment|enviroment|enviorment|enviornment|envirnoment|nurture|nuture|experienc|upbringing|both|mix|combin|interact|raised|surround|home|grow up|learn"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(?<!not )\\b(only|just|all|entirely|completely|fully|solely|100) (\\w+ )?(genes?|genetic\\w*|environment\\w*|nature|nurture|inherited|learned|heredity|born)\\b|(genes?|genetics?|nature|environment|nurture|heredity|dna) (and )?(not (?!just|only)|instead of|rather than|over )|\\bnot (?!just|only|all)(the )?(genes?|genetics?|nature|environment|nurture) (its |it is |but )?(the )?(genes?|genetics?|nature|environment|nurture)|\\bneither\\b|no (role|effect)|doesnt (matter|affect)|nothing to do"
    },
    {
      "id": 31,
      "video": 2,
      "q": "You pick a soup brand you have seen many times because it seems better than one you have never heard of. Which mental shortcut is this?",
      "a": "The familiarity heuristic. Things you already know seem better than things that are new to you.",
      "right": "Familiarity heuristic",
      "wrong": [
        "Availability heuristic",
        "Representativeness heuristic",
        "Means-end analysis"
      ],
      "word": "FAMILIAR",
      "clue": "We often think that ___ things are better than things we have never seen",
      "keywords": [
        "famil|famal|fimil|fammil|recognition|recogniz"
      ],
      "notWith": [
        9
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(avail|avalab|represent|means end|confirmation)"
    },
    {
      "id": 32,
      "video": 3,
      "q": "A student barely studied but is certain that he will ace the test. He does poorly. What is this thinking error called?",
      "a": "Overconfidence. He was too sure of his own skills.",
      "right": "Overconfidence",
      "wrong": [
        "Confirmation bias",
        "Belief perseverance",
        "Functional fixedness"
      ],
      "word": "SURE",
      "clue": "Overconfidence means being too ___ of your own skills",
      "keywords": [
        "overconf|over conf|overcon|too confident|to confident|overly conf|overly sure|too sure|overestimat|over estimat|confidence|confident|dunning"
      ],
      "notWith": [
        14
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(confirm|persever|\\bfixed|underconf|under conf)|\\b(not|lack\\w*|low|no|less) (of )?(\\w+ )?confiden|\\bnot over"
    },
    {
      "id": 33,
      "video": 3,
      "q": "What is convergent thinking?",
      "a": "Using facts and logic to find the one best answer.",
      "right": "Using logic to find the one best answer",
      "wrong": [
        "Coming up with many unusual ideas",
        "Thinking about your own thoughts",
        "Judging things by how familiar they feel"
      ],
      "word": "LOGIC",
      "clue": "Convergent thinking uses facts and ___ to find the one best answer",
      "keywords": [
        "one|single|singel|1|logic|narrow|correct|right answer|right solution|best answer|best solution|best option|facts|knowledge|what you know|what you already know|zero in|focus"
      ],
      "notWith": [
        16
      ],
      "reject": "\\bones? own\\b|about (your|how you) (own )?think|^(?!.*(narrow|\\bfrom\\b|out of|among|instead|\\bnot\\b|isnt|rather|unlike|diverg|opposite|\\bother\\b|while|single|best|correct|right|\\b(to|get|into|for|find) (just |only |the )?(one|1)\\b(?! (problem|question|thing|topic)))).*\\b(many|multiple|several|lots|different|unusual|creativ\\w*|brainstorm\\w*)\\b|\\b(many|multiple|several|more than one) (\\w+ )?(right |correct )(answers|solutions)(?!.*(narrow|to one|diverg))|\\bnot (one|just one|a single)"
    },
    {
      "id": 34,
      "video": 4,
      "q": "What are phonemes?",
      "a": "The smallest units of sound in a language, like the \"b\" sound in \"bat\".",
      "right": "The smallest units of sound in a language",
      "wrong": [
        "The smallest units of meaning in a language",
        "The rules for putting words in order",
        "The first full sentences a child says"
      ],
      "word": "SOUND",
      "clue": "A phoneme is the smallest unit of ___ in a language",
      "keywords": [
        "sound|soud|soung|noise|unit of speech|units of speech|unit of spoken|units of spoken|parts of speech|part of speech|piece of speech|pieces of speech|bits of speech|speech unit"
      ],
      "notWith": [
        17
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(units? of meaning|\\bsmallest (\\w+ )?meaning|\\bbab(y|ies|bl\\w*)\\b|\\binfants?\\b|\\bmeaningless|\\bgramm|word order|\\bstudy of|sound(s|ing)? (the same|alike)|\\brhym)|\\bnot (a )?sound"
    },
    {
      "id": 35,
      "video": 4,
      "q": "A baby says \"ba ba ba\" and \"da da da\" without meaning anything by it. What is this early step in language called?",
      "a": "Babbling. Babies make speechlike sounds that have no meaning yet.",
      "right": "Babbling",
      "wrong": [
        "Telegraphic speech",
        "Overgeneralization",
        "Universal grammar"
      ],
      "word": "BABBLE",
      "clue": "Before they say real words, babies ___, making sounds like \"ba ba ba\"",
      "keywords": [
        "babbl|babl|babel|bable|babb|babling"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(telegra|overgen|\\bgrammar)|\\bnot bab"
    },
    {
      "id": 36,
      "video": 4,
      "q": "In the learning theory approach, how do children learn to talk?",
      "a": "Through rewards. Sounds and words that get praise or attention are used more often.",
      "right": "Through rewards such as praise and attention",
      "wrong": [
        "Through a grammar skill they are born with",
        "Through genes and environment working together",
        "Through quiet thinking before they ever speak"
      ],
      "word": "REWARDS",
      "clue": "The learning approach says children talk more when their words bring ___, such as praise",
      "keywords": [
        "reinforc|renforc|reenforc|rienforc|reinf|reward|rewrd|prais|condition|operant|consequen|positive|attention|encourag|imitat|copy|mimic|get what they want|feedback|treat|say it again|says it again|excited|smile|cheer|clap"
      ],
      "notWith": [
        20
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bborn|innate|inborn|\\bgenes?\\b|genetic|built in|nativis|hard ?wired|brain)|\\b(not|without|no|dont need) (\\w+ )?(reinforc|reward|prais)"
    },
    {
      "id": 37,
      "video": 4,
      "q": "What does the interactionist approach say about how children learn language?",
      "a": "Genes and environment work together. Children are born ready for language, but they also need to hear it and use it.",
      "right": "Genes and environment work together",
      "wrong": [
        "Rewards from parents do all of the work",
        "Children are born with it and need no help",
        "Language shapes how children see the world"
      ],
      "word": "TOGETHER",
      "clue": "The interactionist view says genes and environment work ___ as a child learns language",
      "keywords": [
        "gene|nature|natur|hered|inherit|both|mix|combin|dna|biolog|born|innate|inate|inborn|built in|predispos|wired|nativis",
        "environment|enviroment|enviorment|enviornment|envirnoment|nurture|nuture|experienc|upbringing|both|mix|combin|raised|surround|around them|reward|reinforc|social|hear|taught|teach|learning|learned|from people|from others|other people|parents|practice|interact with|exposure|exposed|expose|talk to|people talk|around people|around other"
      ],
      "notWith": [
        20,
        30
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(?<!not )\\b(only|just|all|entirely|completely|fully|solely|100) (\\w+ )?(genes?|genetic\\w*|environment\\w*|nature|nurture|inherited|learned|heredity|born|innate|rewards?|reinforcement)\\b|(genes?|genetics?|nature|environment|nurture|heredity|born with it) (and )?(not (?!just|only)|instead of|rather than|over )|\\bneither\\b|no (role|effect|help|need)|doesnt (matter|affect)|nothing to do|(dont|doesnt) need"
    },
    {
      "id": 38,
      "video": 5,
      "q": "Who revised Binet's test for use in the United States, making the Stanford-Binet test?",
      "a": "Lewis Terman.",
      "right": "Lewis Terman",
      "wrong": [
        "David Wechsler",
        "Charles Spearman",
        "Howard Gardner"
      ],
      "word": "TERMAN",
      "clue": "The Stanford-Binet, an American version of Binet's test, was made by Lewis ___",
      "keywords": [
        "terman|turman|thurman|therman|termon|tirman|termin"
      ],
      "notWith": [
        22
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(we[cs]h?[sc]?h?ler|wexler|spearman|gardner|galton|sternberg)|\\bnot (lewis )?ter|\\bdetermin"
    },
    {
      "id": 39,
      "video": 5,
      "q": "Who made a set of intelligence tests with separate versions for preschoolers, older children, and adults?",
      "a": "David Wechsler. His tests score you against the average person, not by mental age.",
      "right": "David Wechsler",
      "wrong": [
        "Lewis Terman",
        "Alfred Binet",
        "Robert Sternberg"
      ],
      "word": "WECHSLER",
      "clue": "The best-known intelligence test for adults is named after David ___",
      "keywords": [
        "wechsler|weschler|weshler|wechler|wexler|wecksler|wecsler|weckler|wescler|wecheler|wechs|wesch|wechlser|weksler"
      ],
      "notWith": [
        22,
        38
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(terman|\\bbinet|sternberg|gardner|spearman|galton|cattell)|\\bnot (david )?we"
    },
    {
      "id": 40,
      "video": 6,
      "q": "A manager notices how her workers feel and stays calm when she is upset. Daniel Goleman said this kind of intelligence matters for success too. What is it called?",
      "a": "Emotional intelligence. It means understanding and handling feelings, your own and other people's.",
      "right": "Emotional intelligence",
      "wrong": [
        "Fluid intelligence",
        "Crystallized intelligence",
        "Analytical intelligence"
      ],
      "word": "EMOTIONAL",
      "clue": "Understanding and handling feelings well is called ___ intelligence",
      "keywords": [
        "emotion|emotoin|emmotion|emoti|emoshun|eq|ei"
      ],
      "reject": "^(?!.*(emot|emmot|emosh|\\beq\\b|\\bei\\b))|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(fluid|cr[yi]stal|analytic|\\bcreative|\\bpractical)|\\bnot emot"
    }
  ]
});
