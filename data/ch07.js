// Chapter 7 questions, written from the professor's Chapter 7 slides.
window.registerChapter({
  "num": 7,
  "title": "Memory",
  "source": "From the Chapter 7 slides.",
  "parts": [
    "Memory basics",
    "Short-term memory",
    "Working and long-term",
    "Amnesia and retrieval",
    "Why we forget",
    "Memory errors",
    "Study tips and the brain"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "What are the three basic steps of memory?",
      "a": "Encoding (getting information in), storage (keeping it) and retrieval (getting it back out).",
      "right": "Encoding, storage and retrieval",
      "wrong": [
        "Sensing, sorting and deleting",
        "Recall, recognition and review",
        "Attention, emotion and reasoning"
      ],
      "word": "ENCODING",
      "clue": "Memory works in three steps: ___, storage and retrieval",
      "keywords": [
        "encod|incod|incode|encoad|get in|getting in|get it in|getting it in|get info|getting info|take in|taking in|take it in|input|put in|putting in|putting it in|receiv|reciev|record|acquir|absorb|take info|taking info|learn|put it in|put them in|puts in|puts it in",
        "stor|keep|hold|save|saving|retain|retention|maintain",
        "retriev|retreiv|retrev|retreav|recall|remember|get it out|getting it out|get out|it back|info out|information out|back out|bring back|bringing back|pull|access|taking out|take out|output"
      ],
      "reject": "^\\W*(retr\\w*|recall)\\b.*(encod|incod)"
    },
    {
      "id": 2,
      "video": 1,
      "q": "What is the difference between explicit and implicit memory?",
      "a": "Explicit memory is used on purpose, with conscious effort. Implicit memory works without you thinking about it.",
      "right": "Explicit is conscious; implicit is unconscious",
      "wrong": [
        "Explicit is unconscious; implicit is conscious",
        "Explicit is for sounds; implicit is for images",
        "Explicit lasts seconds; implicit lasts years"
      ],
      "word": "CONSCIOUS",
      "clue": "Explicit memory takes ___ effort, but implicit memory does not",
      "keywords": [
        "conscious|consious|concious|consc|aware|on purpose|purpose|effort|try|trying|think|intention|automatic|deliberat|subconsc|skill|facts|know you|dont know|without know|not know|realiz|actively|declar|procedur|search|naturally|u know|notice|noticing"
      ],
      "notWith": [
        16
      ],
      "reject": "\\bexplicit\\w*((?!\\bimplic|\\bnot\\b|\\bthan\\b|\\bisnt|\\bunlike|\\bother|\\bconsc|\\bconsi|\\bconci|\\bpurpose|\\btry|\\byou think|\\bthinking|\\beffort|\\bfacts|\\baware|\\bdeclar|\\bwhile).)*\\b(unconsc\\w*|unconci\\w*|automatic\\w*|without (think\\w*|conscious|effort|try\\w*|aware\\w*|know\\w*|realiz\\w*)|procedural|skills?|dont (think|try|know|have to)|no effort|effortless\\w*|subconsc\\w*|unaware)\\b|\\bimplicit\\w*((?!\\bexplic|\\bnot\\b|\\bnon\\b|\\bno\\b|\\bwithout|\\bless|\\bdont|\\bdoesnt|\\bisnt|\\bthan\\b|\\black|\\bother|\\bunconsc|\\bautomatic|\\bsubconsc|\\bunlike|\\bnever|\\bskill|\\bprocedur).)*\\b(conscious\\w*|consious\\w*|concious\\w*|on purpose|deliberat\\w*|aware|facts?|intentional\\w*|declarative|you (have to )?try|(takes?|needs?) effort|think about)\\b|\\bboth( are)? (conscious|unconscious|automatic)|^(i |you |we )*(really )?(dont|do not) know\\b.{0,8}$|\\bexplicit\\w*((?!\\bimplic|\\bunlike|\\bother).)*\\b(dont|doesnt|not|without) notic"
    },
    {
      "id": 3,
      "video": 1,
      "q": "What are the three stages in the traditional model of memory, in order?",
      "a": "Sensory memory, then short-term memory, then long-term memory.",
      "right": "Sensory, short-term, long-term",
      "wrong": [
        "Short-term, sensory, long-term",
        "Semantic, episodic, procedural",
        "Iconic, echoic, declarative"
      ],
      "word": "SENSORY",
      "clue": "The first of the three memory stages is ___ memory",
      "keywords": [
        "sensory|sensery|sense|sensor|sencory",
        "short|stm|shrt",
        "long|ltm|permanent"
      ],
      "reject": "\\b(long|ltm).*\\b(short|stm)|\\b(short|stm).*\\bsens|\\b(long|ltm).*\\bsens"
    },
    {
      "id": 4,
      "video": 1,
      "q": "What is the difference between iconic and echoic memory?",
      "a": "Iconic memory briefly holds what you see. Echoic memory briefly holds what you hear and lasts a little longer.",
      "right": "Iconic is for sights; echoic is for sounds",
      "wrong": [
        "Iconic is for sounds; echoic is for sights",
        "Iconic is for facts; echoic is for skills",
        "Iconic is permanent; echoic is brief"
      ],
      "word": "VISUAL",
      "clue": "Iconic memory holds ___ images; echoic memory holds sounds",
      "keywords": [
        "visual|vision|see|seen|saw|sight|image|picture|pics|eye|look|hear|heard|sound|audit|audio|listen|ears|noise|pic|photo"
      ],
      "reject": "\\bicon\\w*((?!\\becho|\\bnot\\b|\\bisnt|\\bdoesnt|\\bthan\\b|\\bother|\\bvis|\\bsee|\\bsight|\\bimage|\\bpictur|\\beye|\\blook|\\bsaw|\\bunlike|\\bone\\b).)*\\b(hear\\w*|sounds?|audit\\w*|audio|ears?|listen\\w*|noises?)\\b|\\becho\\w*((?!\\bicon|\\bnot\\b|\\bisnt|\\bdoesnt|\\bthan\\b|\\bother|\\bhear|\\bsound|\\baud|\\bear|\\blisten|\\bnoise|\\bunlike|\\bone\\b).)*\\b(visual\\w*|vision|see\\w*|saw|sights?|images?|pictures?|eyes?|look\\w*)\\b|\\bboth( are)?( for)? (visual|sound|audit|sight)|\\bicon\\w* (is not|isnt|not) (for )?(vis|sigh|see|imag|pict)|\\becho\\w* (is not|isnt|not) (for )?(aud|sound|hear)|\\becho\\w*((?!\\bicon|\\bnot\\b|\\bhear|\\bsound|\\bear).)*\\b(pics?|photos?)\\b"
    },
    {
      "id": 5,
      "video": 1,
      "q": "What must you do to move something from sensory memory into short-term memory?",
      "a": "Pay attention to it. Whatever you ignore is lost.",
      "right": "Pay attention to it",
      "wrong": [
        "Repeat it over and over",
        "Link it to something you know",
        "Sleep soon after seeing it"
      ],
      "word": "ATTENTION",
      "clue": "Information moves from sensory to short-term memory only if you pay ___",
      "keywords": [
        "attent|atten|atention|attetion|focus|notice|noticing|concentrat|attend|be aware|select"
      ],
      "reject": "^(dont|do not|not|without|ignor\\w*|stop|avoid)\\b"
    },
    {
      "id": 6,
      "video": 2,
      "q": "According to George Miller, about how many items can short-term memory hold?",
      "a": "About seven, plus or minus two, so five to nine items.",
      "right": "About seven items",
      "wrong": [
        "About two items",
        "About thirty items",
        "No limit at all"
      ],
      "word": "SEVEN",
      "clue": "Short-term memory holds about ___ items, plus or minus two",
      "keywords": [
        "7|seven|5 to 9|5 9|five to nine|7 2|5 and 9|five and nine|5 through 9|5 or 9"
      ],
      "reject": "seventeen|seventy|\\b(7|seven) (hundred|thousand|million|billion|seconds?|minutes?|days?|hours?|weeks?|months?|years?)|\\bnot (7|seven)"
    },
    {
      "id": 7,
      "video": 2,
      "q": "You remember 1-4-9-2-1-7-7-6 as two dates, 1492 and 1776. What is this memory trick called?",
      "a": "Chunking. Grouping items into meaningful units lets short-term memory hold more.",
      "right": "Chunking",
      "wrong": [
        "Masking",
        "Overlearning",
        "Dual coding"
      ],
      "word": "CHUNKING",
      "clue": "Grouping items into meaningful units is called ___",
      "keywords": [
        "chunk|chuck|chunc|chunck|chonk|group"
      ],
      "reject": "\\bnot chunk|\\bchunk\\w* or |\\bor chunk|\\bgroup (therapy|study)|\\bstudy group"
    },
    {
      "id": 8,
      "video": 2,
      "q": "About how long does information stay in short-term memory if you do not rehearse it?",
      "a": "About 30 seconds at most.",
      "right": "About 30 seconds",
      "wrong": [
        "About half a second",
        "About 30 minutes",
        "About two days"
      ],
      "word": "SECONDS",
      "clue": "Without rehearsal, short-term memory lasts only about 30 ___",
      "keywords": [
        "30|30s|20s|30ish|30sec|thirty|20|twenty|18|eighteen|15|half a min|half min|half of a min|seconds|second|sec|less than a min|under a min"
      ],
      "reject": "\\bhalf( of)? (a |1 )?sec|\\b(1|one|two|2|a|single|split|milli|0 5) ?sec|\\bmilli|\\bfraction|\\bper second|\\b(\\d+|thirty|twenty|fifteen|eighteen) ?(min|hour|hr|day|week|month|year)|\\b(hundred|thousand|[1-9]\\d\\d+) sec"
    },
    {
      "id": 9,
      "video": 2,
      "q": "How is elaborative rehearsal different from maintenance rehearsal?",
      "a": "Elaborative rehearsal links new information to things you already know. Maintenance rehearsal just repeats it.",
      "right": "Elaborative links ideas; maintenance only repeats",
      "wrong": [
        "Elaborative only repeats; maintenance links ideas",
        "Elaborative is for sounds; maintenance for images",
        "Elaborative is for skills; maintenance for facts"
      ],
      "word": "REPEATING",
      "clue": "Maintenance rehearsal is just ___ something; elaborative rehearsal links it to what you know",
      "keywords": [
        "link|connect|conect|associat|assosiat|relat|meaning|already know|you know|prior know|existing|deep|repeat|repeet|repeti|repitit|repea|over and over|over again|understand|real life|real world|think about|detail|what it means|what something means|again and again|saying it|rote"
      ],
      "notWith": [
        10
      ],
      "reject": "\\belabor\\w*((?!\\bmaint|\\bnot\\b|\\bthan\\b|\\bother|\\blink|\\bconnect|\\bconect|\\bassoc|\\bmeaning|\\brelat|\\bdeep|\\binstead|\\bmore than|\\bisnt|\\bdoesnt|\\bunderst|\\bthink|\\bexist|\\bwithout|\\bwhile).)*\\b(repeat\\w*|repetit\\w*|over and over|over again|shallow\\w*|again and again)\\b|\\bmainten\\w*((?!\\belab|\\bnot\\b|\\bthan\\b|\\bother|\\brepeat|\\brepet|\\brepit|\\bover|\\bwithout|\\bno\\b|\\bdoesnt|\\bisnt|\\bless|\\binstead|\\bwhile|\\bsay).)*\\b(link\\w*|connect\\w*|associat\\w*|relat\\w*|meaning\\w*|deep\\w*)\\b|\\bboth( just| only)? (repeat|connect|link)"
    },
    {
      "id": 10,
      "video": 2,
      "q": "What does the levels-of-processing model say about remembering?",
      "a": "The more deeply you think about what something means, the better you remember it.",
      "right": "Deeper thinking leads to better memory",
      "wrong": [
        "Faster reading leads to better memory",
        "Louder repetition leads to better memory",
        "Shorter lists lead to better memory"
      ],
      "word": "DEEPER",
      "clue": "The ___ you process information, the better you remember it",
      "keywords": [
        "deep|depth|meaning|elaborat|more you think|more you process|more you underst|more thought|more thinking|more effort|harder you think|think harder|well you process|deper|really think|really thought|skim|more u think"
      ],
      "notWith": [
        9
      ],
      "reject": "\\bdeep\\w*((?!\\bless|\\bnot\\b|\\bwont|\\bdont|\\bnever|\\bharder to forget|\\bcant|\\bbetter|\\bremember|\\bmore|\\bshallow|\\beasi).)*\\b(forget\\w*|forgot\\w*|worse|less(?! (likely )?(you |to |youll |you will )*forget))\\b|\\bdeep\\w*( \\w+){0,5} (the )?(worse|quicker you forget|more you forget|harder (it is )?to remember|less (you|likely to) (remember|recall))|\\bshallow\\w*( \\w+){0,3} (is |are |works? |leads? to |gives? )?(better|best|longer)|\\b(doesnt|does not|dont) (matter|help)|\\bdeep sleep|\\bworse (the|when|if) (you think |its |it is )?deep"
    },
    {
      "id": 11,
      "video": 2,
      "q": "You hear a long list of words once. According to the serial position effect, which words will you remember best?",
      "a": "The first ones (the primacy effect) and the last ones (the recency effect).",
      "right": "The ones at the beginning and at the end",
      "wrong": [
        "The ones in the middle of the list",
        "The ones that are longest to say",
        "The ones that rhyme with each other"
      ],
      "word": "PRIMACY",
      "clue": "Remembering the first words on a list best is the ___ effect",
      "keywords": [
        "first|begin|begg|beggin|start|primacy|primary|prim|front|early|earlier|earliest|opening|top|both ends|two ends",
        "last|end|ending|recen|final|latest|latter|bottom|back|finish"
      ],
      "reject": "^(?!.*\\b(not|forget\\w*|except|than|worst|less|least|lost|but|hard\\w*|dont|wont|skip\\w*|while|miss\\w*|worse|and forget|without)\\b).*\\bmiddle|\\b(forget|not|except|but not|worst|lose)( the)? (first|last|begin|start|end|primacy|recency)|\\b(only|just) the (first|last|end|begin)|^(the )?middle|\\bmiddle( \\w+){0,2} (best|most)"
    },
    {
      "id": 12,
      "video": 3,
      "q": "In Baddeley's model of working memory, what does the central executive do?",
      "a": "It is the manager. It directs attention and coordinates the parts that handle sounds and images.",
      "right": "Coordinates the other parts of working memory",
      "wrong": [
        "Stores facts and skills permanently",
        "Repeats sounds and words in your head",
        "Holds pictures and locations in mind"
      ],
      "word": "COORDINATES",
      "clue": "The central executive ___ the other parts of working memory",
      "keywords": [
        "coordinat|cordinat|co ordinat|coordnat|integrat|combin|manag|direct|control|organiz|organis|in charge|boss|supervis|oversee|run the|runs|leads|leader|attention|together|connect|decid|command|delegat|conduct|switch|focus|regulat|guide|monitor"
      ],
      "reject": "\\bpermanent|\\b(control|regulat|manag|direct)\\w* (the |your )?(heart\\w*|breath\\w*|movements?|hearing|balance|hunger|emotions?|hormones?)|^(it )?(only |just )?(control|manag|direct|organiz|coordinat)\\w* (the |only |just )?(sounds?|audio|images?|visuals?|pictures?|auditory|visual)( info| information)?$|\\b(doesnt|not|dont) (control|manag|direct|coordin)"
    },
    {
      "id": 13,
      "video": 3,
      "q": "You silently repeat a phone number in your head. Which part of working memory is doing this?",
      "a": "The phonological loop, which handles sounds and words.",
      "right": "The phonological loop",
      "wrong": [
        "The visuospatial sketchpad",
        "The central executive",
        "The episodic store"
      ],
      "word": "LOOP",
      "clue": "The phonological ___ repeats sounds and words in your head",
      "keywords": [
        "phonolog|phonalog|phonologic|fonolog|phonelog|phonal|phono|phonol|loop|phonic|phonoligical"
      ],
      "reject": "^(?!.*\\b(not|unlike|instead|while|rather)\\b).*(sketch|visuo|executive)|\\bnot (the )?phon"
    },
    {
      "id": 14,
      "video": 3,
      "q": "What is a schema?",
      "a": "A mental framework of what you know about something, built from experience. It tells you what to expect.",
      "right": "A mental framework for organizing knowledge",
      "wrong": [
        "A brain area that stores new memories",
        "A memory of one event in your life",
        "A trick for memorizing a long list"
      ],
      "word": "FRAMEWORK",
      "clue": "A schema is a mental ___ of what we know about something",
      "keywords": [
        "framework|frame|structure|mental|knowledge|organiz|organis|filing|file|files|concept|expect|idea|ideas|blueprint|pattern|categor|map|template|outline|mold|script|stereotyp|how things work|how the world|how something works|what you know|what we know|assum|general"
      ],
      "reject": "\\bno idea|\\bany idea|^(?!.*\\b(framework|structure|knowledge|concept)).*\\b(mental (illness|disorder|disease|health|breakdown|trick|block)|memory (loss|trick)|forget\\w*|vivid|trick|disorder)\\b|\\b(brain (part|structure|region|area|cell)|(part|structure|area|region) (of|in) (the |your )?brain)\\b|\\b(one|specific|single|certain|personal) (event|moment|experience)|\\bskeem|\\bevil|\\bplot\\b"
    },
    {
      "id": 15,
      "video": 3,
      "q": "What is the difference between semantic and episodic memory?",
      "a": "Semantic memory holds facts and general knowledge. Episodic memory holds events from your own life.",
      "right": "Semantic is for facts; episodic is for life events",
      "wrong": [
        "Semantic is for life events; episodic is for facts",
        "Semantic is for skills; episodic is for habits",
        "Semantic is for sounds; episodic is for images"
      ],
      "word": "FACTS",
      "clue": "Semantic memory stores ___; episodic memory stores events from your life",
      "keywords": [
        "fact|knowledge|knowlege|meaning|concept|event|experienc|expirienc|personal|happen|autobiog|life|lives|moments|general|definition|occasion|went through"
      ],
      "reject": "\\bs[ei]m\\w*((?!\\bepi|\\bnot\\b|\\bthan\\b|\\bother|\\bfact|\\bknow|\\bmean|\\bconcept|\\bgeneral|\\bunlike|\\bisnt|\\bdefin|\\bone\\b|\\bwords).)*\\b(events?|experienc\\w*|personal\\w*|things that happen\\w*|happen\\w*|autobiog\\w*|(your|my|our|own) (life|lives)|life)\\b|\\bep[ie]s\\w*((?!\\bs[ei]m|\\bnot\\b|\\bthan\\b|\\bother|\\bevent|\\bexper|\\bpersonal|\\bhappen|\\blife|\\blives|\\bautob|\\bunlike|\\bisnt|\\bone\\b|\\bmoment|\\bstor(y|ies)).)*\\b(facts?|knowledge|general|definitions?|meanings?|concepts?)\\b|\\bboth( are)? (facts|events|about facts)",
      "notWith": [
        34
      ]
    },
    {
      "id": 16,
      "video": 3,
      "q": "You have not ridden a bike in ten years, but you still know how. What type of long-term memory is this?",
      "a": "Procedural memory, which stores skills and how to do things.",
      "right": "Procedural memory",
      "wrong": [
        "Semantic memory",
        "Episodic memory",
        "Echoic memory"
      ],
      "word": "PROCEDURAL",
      "clue": "Knowing how to ride a bike is ___ memory",
      "keywords": [
        "procedur|proceedur|proced|prosedur|precedur|proceed|proceder|implicit|muscle memory|nondeclar|non declar|nondeclarative"
      ],
      "notWith": [
        2
      ],
      "reject": "^(?!.*\\b(not|unlike|rather|instead)\\b)(?!.*\\bnon).*(declarat|explicit|semantic|episodic)|\\bnot (proced|implic)"
    },
    {
      "id": 17,
      "video": 4,
      "q": "After brain surgery, the patient H.M. could no longer form new long-term memories. What type of amnesia is this?",
      "a": "Anterograde amnesia. He could not add new facts and events to long-term memory.",
      "right": "Anterograde amnesia",
      "wrong": [
        "Retrograde amnesia",
        "Childhood amnesia",
        "Proactive amnesia"
      ],
      "word": "ANTEROGRADE",
      "clue": "Being unable to form new memories is ___ amnesia",
      "keywords": [
        "antero|antrograde|anterio|antegrade|anterog|anterr|antiro|antro|anterag|antigrade|anterigrade|antograde|antirograde|intero"
      ],
      "reject": "\\b(and|or) (retr|ant)|^retro\\w*( amnesia)? ant|\\bant\\w*( amnesia)? retro\\w*( amnesia)?$|\\bnot ant"
    },
    {
      "id": 18,
      "video": 4,
      "q": "What is retrograde amnesia?",
      "a": "Losing memories from before an injury or illness. The person forgets parts of the past.",
      "right": "Losing memories from before the injury",
      "wrong": [
        "Being unable to form new memories",
        "Forgetting upsetting events on purpose",
        "Mixing up old and new memories"
      ],
      "word": "BEFORE",
      "clue": "Retrograde amnesia wipes out memories from ___ the injury",
      "keywords": [
        "past|before|befor|old memor|older|old|previous|prior|earlier|already|your life|their life|who you are|who they are|who you were|existing|long ago|childhood|backward"
      ],
      "reject": "\\b(forget\\w*|lose|losing) (the |your |any )?new|\\b(cant|cannot|can not|not (being )?able|unable|inability|trouble|couldnt|dont|doesnt|wont|fails?|failure|loss of|lose)( (?!can\\b|but\\b|old|past|before)\\w+){0,4} new\\b|\\b(cant|cannot|can not|not (being )?able|unable|inability|trouble|couldnt|dont|doesnt)( (?!can\\b|but\\b)\\w+){0,2} (make|form|create|encode|learn)\\b|(?<!cant )(?<!cannot )(?<!not )(?<!dont )(?<!couldnt )(?<!unable to )\\b(remember|recall|know)\\w*( \\w+){0,4} (past|old|before|childhood)( \\w+){0,4} but (not|cant|cannot|no|dont|couldnt)\\b|^(?!.*\\b(before|past|old|older|previous|prior)\\b).*\\b(memor\\w*|events?|things|happen\\w*|anything|everything) (from )?after\\b|\\bon purpose|\\bold (age|people)|\\bmix|\\bnaturally|\\binfantile"
    },
    {
      "id": 19,
      "video": 4,
      "q": "A multiple-choice question shows you the right answer among the choices. Does it test recall or recognition?",
      "a": "Recognition. You only have to spot the answer. An essay question tests recall, which gives you fewer cues.",
      "right": "Recognition, because the answer is shown to you",
      "wrong": [
        "Recall, because you search with few cues",
        "Both equally, because the cues are the same",
        "Neither, because you can simply guess"
      ],
      "word": "RECOGNITION",
      "clue": "Spotting the right answer in a list of choices is ___, not recall",
      "keywords": [
        "recogn|recogi|reconi|recong|recignit|recgon|recogintion"
      ],
      "reject": "\\bnot (a |testing )?reco?gn|^recall (not|instead|rather|over)\\b|\\bboth\\b|\\bneither\\b|recogn\\w* (and|or) recall|recall (and|or) recogn|\\brecogn\\w* (is|uses?|tests?|needs?)( \\w+){0,2} (essay|few|no )"
    },
    {
      "id": 20,
      "video": 5,
      "q": "What does decay theory say causes forgetting?",
      "a": "Memories fade over time if you do not use them.",
      "right": "Memories fade when they are not used",
      "wrong": [
        "New memories block the older ones",
        "Upsetting memories get pushed away",
        "The right cues are missing"
      ],
      "word": "FADE",
      "clue": "Decay theory: memories that are not used ___ over time",
      "keywords": [
        "fade|fading|fads|weak|not us|dont use|not being used|never us|unused|arent used|isnt used|use it or|over time|overtime|time|disappear|dissapear|wear|deterior|lack of use|didnt use|doesnt get used|not activat|isnt activat|arent activat|not access|dont access|not retriev|not recall|dont think about|dont recall|dont go over|erod|old|stop using|not review|not rehears|dont rehears|dont review|not practic|dont practic|dies|die out"
      ],
      "reject": "^(?!.*\\b(not|rather|instead|unlike)\\b).*\\b(interfer\\w*|block\\w*|repress\\w*|wrong cue\\w*|cues?|unconscious\\w*|injur\\w*|trauma\\w*|upset\\w*|emotion\\w*|get(s)? in the way|new(er)? (memor\\w*|info\\w*|things?))\\b|\\btime of day|\\bnot (time|decay)|\\b(never|dont|doesnt|not) (fade|weaken|disappear|decay)|brain (damage|cells)|\\b(stronger|strengthen)"
    },
    {
      "id": 21,
      "video": 5,
      "q": "You set a new password, but you keep typing the old one. The old memory blocks the new one. What type of interference is this?",
      "a": "Proactive interference. Old information gets in the way of new information.",
      "right": "Proactive interference",
      "wrong": [
        "Retroactive interference",
        "Retrograde interference",
        "Echoic interference"
      ],
      "word": "PROACTIVE",
      "clue": "When old memories block new ones, it is ___ interference",
      "keywords": [
        "proact|proac|pro active|pro act|proative|porac|proactve|pro interf|preactive|preoactive"
      ],
      "reject": "^retro\\w*( interference)? pro|\\bpro\\w*( interference)? retro\\w*( interference)?$|\\bnot pro|\\b(pro|retro)\\w* (and|or) (pro|retro)"
    },
    {
      "id": 22,
      "video": 5,
      "q": "You learn Spanish, and now you struggle to remember the French you learned years ago. The new memory blocks the old one. What type of interference is this?",
      "a": "Retroactive interference. New information gets in the way of old information.",
      "right": "Retroactive interference",
      "wrong": [
        "Proactive interference",
        "Anterograde interference",
        "Semantic interference"
      ],
      "word": "RETROACTIVE",
      "clue": "When new memories block old ones, it is ___ interference",
      "keywords": [
        "retroact|retroac|retro active|retro act|retractive|retoact|retroative|retro interf|retrative|retro"
      ],
      "reject": "^pro ?act\\w*( interference)? retro|\\bretro\\w*( interference)? pro ?act\\w*( interference)?$|\\bnot retro|\\b(pro|retro)\\w* (and|or) (pro|retro)|\\bretrograd|\\bretrospect"
    },
    {
      "id": 23,
      "video": 5,
      "q": "Why can it help to take a test in the same room where you studied?",
      "a": "The room gives you cues that were stored along with the memory, so it is easier to recall.",
      "right": "The room gives cues that help you recall",
      "wrong": [
        "A known room makes old memories fade",
        "The room stops new memories from forming",
        "A known room moves facts to sensory memory"
      ],
      "word": "CUES",
      "clue": "Studying and testing in the same place helps because the room gives you memory ___",
      "keywords": [
        "cue|cues|clue|context|trigger|remind|associat|assosiat|link|connect|same environment|same surround|same place|same condition|same setting|surrounding|encod|environment|jog|atmosphere|match|suround|reminds|familiar with the"
      ],
      "reject": "\\b(not|doesnt|dont|no|wont|without) (give |have |be )?(you )?(a |any )?(cue|trigger|remind|connect|link|help|context)|\\bdistract|\\bblock|\\b(stress|nervous|relax\\w*|quiet|comfortable)\\b(?!.*(cue|remind|trigger|context))|\\bcheat",
      "notWith": [
        35
      ]
    },
    {
      "id": 24,
      "video": 5,
      "q": "What is repression, as an explanation for forgetting?",
      "a": "Pushing upsetting memories out of awareness and into the unconscious. Whether this really happens is debated.",
      "right": "Pushing upsetting memories into the unconscious",
      "wrong": [
        "Losing old memories because you never use them",
        "Having old memories blocked by newer ones",
        "Losing memories after a blow to the head"
      ],
      "word": "UNCONSCIOUS",
      "clue": "Repression means upsetting memories are pushed into the ___ mind",
      "keywords": [
        "push|bury|buri|burr|block|hid|hide|hiding|unconsc|unconci|unconsi|subconsc|subconci|out of aware|out of mind|shut|lock|suppress|avoid|keep out|keeping out|forc|put away|putting away|away|forget|forgot|remov|stuff|dont remember|cant remember|not remember|keep|kept|repress|shov",
        "trauma|upset|threat|pain|bad|emotion|disturb|unpleas|scar|anxi|stress|unwanted|awful|terribl|horribl|negative|hurt|distress|difficult|uncomfort|unconsc|unconci|unconsi|subconsc|subconci|troubl|dont want|sad|abuse"
      ],
      "reject": "\\b(newer|older|new|old) (info|memor|things)\\w*( \\w+){0,2} block|blocked by (new|old)|\\bfad(e|es|ing)\\b|(?<!not )(?<!not doing it )\\b(on purpose|purposely|deliberately|intentionally)|\\bchildish|head injur|\\bnot (push|bury|block|hid|forget)|\\bnever forget|\\binto (the |your )?conscious|\\bbring\\w* (back|up)"
    },
    {
      "id": 25,
      "video": 6,
      "q": "You clearly picture where you were when you heard some shocking news. What is this kind of vivid, emotional memory called?",
      "a": "A flashbulb memory. It feels exact, but it can still be wrong.",
      "right": "Flashbulb memory",
      "wrong": [
        "Eidetic memory",
        "Iconic memory",
        "Semantic memory"
      ],
      "word": "FLASHBULB",
      "clue": "A vivid memory of a shocking event is a ___ memory",
      "keywords": [
        "flash|flashb|flahs|flsh|falshb"
      ],
      "reject": "\\bflash ?(back|card|light|drive)|\\bnot (a )?flash"
    },
    {
      "id": 26,
      "video": 6,
      "q": "Why do psychologists say memory is not like a video recording?",
      "a": "We store the gist and rebuild the rest, filling gaps with what we know and expect.",
      "right": "We store the gist and fill in the gaps",
      "wrong": [
        "We store every detail but lose the sound",
        "We store pictures only, never words",
        "We store memories in exact time order"
      ],
      "word": "GIST",
      "clue": "Long-term memory keeps the ___ of an event, not every detail",
      "keywords": [
        "rebuil|rebuild|reconstr|construct|gist|jist|fill|gap|main idea|main point|general idea|not exact|isnt exact|arent exact|inaccura|not accurate|isnt accurate|arent accurate|not always|change|changing|alter|mistake|error|wrong|distort|imperfect|perfect|exact|false|expect|every detail|every little detail|not all|dont remember every|details|forget|bias|piece|made up|make up|make things up|makes up|unreliab|not reliab|isnt reliab|accura|add things|adds things|didnt happen|never happen|bits and"
      ],
      "notWith": [
        27
      ],
      "reject": "^(?!.*\\b(not|isnt|arent|doesnt|dont|never|no|cant|without|lose|loses|forget|miss|leaves?|few|only some)\\b).*\\b(exact\\w*|perfect\\w*|(every|all)( the)?( single| little)? details?|accurate(ly)?)\\b|\\b(never|doesnt|dont|cant|not|wont) (ever |really )?(chang|alter|wrong|forget|makes? (a )?mistake|distort)\\w*|\\bdetails?( \\w+){0,3} (but|without|lose) ( \\w+)?(sound|color)|\\bbut (lose )?(the |no )?sound|\\bnot like (a )?(video|camera|recording)$"
    },
    {
      "id": 27,
      "video": 6,
      "q": "What did Elizabeth Loftus show about eyewitness memory?",
      "a": "It can be changed by things that happen after the event, such as leading questions. People can even form false memories.",
      "right": "It can be changed by what happens afterward",
      "wrong": [
        "It is accurate if the person feels sure",
        "It is stored as an exact copy of the event",
        "It gets more accurate as time goes by"
      ],
      "word": "CHANGED",
      "clue": "Loftus showed that eyewitness memories can be ___ by what happens after the event",
      "keywords": [
        "chang|alter|false|falsif|not reliab|nt reliab|inaccura|innacura|not accura|nt accura|not always|nt always|wrong|leading|mislead|misled|missled|manipulat|suggest|influenc|distort|fake|not trust|nt trust|nt be trust|untrust|implant|planted|error|mistake|malleab|flawed|made up|make up|not perfect|nt perfect|misinform|unrelia|bias|expect|how you ask|how questions|wording|faulty|tamper|imperfect|contaminat|reconstr|fooled|trick|as accura|less accura|never happen|didnt happen|not as reliab|not very relia|not relab|not relib|not realia|cant rely"
      ],
      "notWith": [
        26
      ],
      "reject": "\\b(cant|cannot|can not|never|not|doesnt|dont|isnt|arent|wont|didnt|rarely|hardly|hard to|impossible to)( (be|get|is|are|was|really|usually|easily|often|being|been))* (chang|alter|influenc|manipulat|distort|wrong|false|mislead|misled|inaccur|mistake|fake|implant|bias)|(?<!not )(?<!isnt )(?<!arent )(?<!isnt )\\balways (accurate|right|correct|reliable|true|trust)|\\b(no|without|few) (errors?|mistakes?|bias)|\\bgets? (better|more accurate)|\\bfalse memor\\w* (never|dont|cant|arent)"
    },
    {
      "id": 28,
      "video": 7,
      "q": "What is distributed practice?",
      "a": "Spreading your studying over several days instead of cramming it all at once.",
      "right": "Spreading study over several days",
      "wrong": [
        "Studying everything in one long session",
        "Studying after you already know it",
        "Studying with a group of friends"
      ],
      "word": "SPREADING",
      "clue": "Distributed practice means ___ your studying over several days",
      "keywords": [
        "spread|spred|space|spacing|spaced|several days|over days|multiple days|over time|few days|couple days|couple of days|different days|many days|more days|over several|over multiple|over a period|period of time|longer period|break|little by little|little at a time|little bit|bit by bit|bit at a time|bits|small|short session|every day|everyday|each day|daily|multiple session|several session|over weeks|few weeks|separate|not all at once|dont cram|not cram|instead of cram|no cram|split|multiple times|different times"
      ],
      "reject": "^(studying |study |doing )?(it |everything )?(all at once|cramming|in one)\\b(?! (is|isnt))|^(?!.*\\b(not|instead|rather|than|vs|versus|opposite|without|dont|avoid|unlike|no|never)\\b).*(all at once|\\bcram|one sitting|one session|one day|night before|last minute|\\bno breaks)|\\b(spread|split|separat|distribut)\\w*( \\w+){0,3} (to|with|among|between) (the |other |different |your )?(people|friends|group|students|class|others)|\\b(without|with no|no) (any |taking )?breaks?|^(one|a) (big |long |single )*(study )?session|\\bnot (spread|spac|split)"
    },
    {
      "id": 29,
      "video": 7,
      "q": "How do you use the method of loci to remember a list?",
      "a": "Picture each item at a spot along a familiar route, then walk the route in your mind.",
      "right": "Picture items along a familiar route",
      "wrong": [
        "Form a word from the first letters",
        "Pair the items with a counting rhyme",
        "Say the items aloud many times"
      ],
      "word": "ROUTE",
      "clue": "Method of loci: picture each item at a spot along a familiar ___",
      "keywords": [
        "place|places|location|route|path|walk|house|home|room|rooms|spot|building|landmark|palace|journey|locat|familiar|map|mansion|loction|road|street"
      ],
      "reject": "^(?!.*\\b(not|unlike|instead|rather)\\b).*(rhym|first letter|acronym|acrostic|\\bbun\\b|\\bsong|sentence|\\bchunk)|\\bsame (room|place|location)|\\b(room|place|where|spot) (you|where you|to) (stud|learn)|\\b(quiet|study) (place|room|spot)|\\bin place of|\\bplac\\w* (them |it |things |items )?(in|into) (groups?|order|categories)"
    },
    {
      "id": 30,
      "video": 7,
      "q": "Which brain structure is needed to form new memories of facts and events, but not of skills?",
      "a": "The hippocampus. Skills rely on other areas, such as the cerebellum.",
      "right": "Hippocampus",
      "wrong": [
        "Cerebellum",
        "Medulla",
        "Hypothalamus"
      ],
      "word": "HIPPOCAMPUS",
      "clue": "The ___ is needed for declarative memory but not for procedural memory",
      "keywords": [
        "hippoc|hipoc|hippoa|hippocamp|hypocamp|hyppoc|hippo"
      ],
      "reject": "\\bnot (the )?hip|\\b(hip|hyp+oc)\\w* (or|and) (the )?(amyg|hypoth|thal|medul|cereb)|\\b(amyg|hypoth|thal|medul|cereb)\\w* (or|and) (the )?hip"
    },
    {
      "id": 31,
      "video": 2,
      "q": "Short-term memory is said to use dual coding. What does that mean?",
      "a": "It can store things in two forms, as images and as sounds.",
      "right": "It stores both images and sounds",
      "wrong": [
        "It stores each item two times",
        "It stores both facts and skills",
        "It uses both halves of the brain"
      ],
      "word": "IMAGES",
      "clue": "Dual coding means short-term memory can hold sounds as well as ___",
      "keywords": [
        "visual|vision|image|imige|pictur|see|seen|sight|look|pic|photo|eye|vizual",
        "sound|audit|acoust|acous|verbal|hear|word|saying|audio|listen|ears|echo|language|speech|spoken|talk|noise"
      ],
      "reject": "\\b(only|not) (visual|images?|pictures?|sounds?|words?)(?!.*\\b(but|also)\\b)|\\b(but not|never|instead of|rather than) (visual|images?|pictures?|sounds?|words?)"
    },
    {
      "id": 32,
      "video": 3,
      "q": "You picture your bedroom in your mind to decide where a new desk would fit. Which part of working memory are you using?",
      "a": "The visuospatial sketchpad, which handles images and locations.",
      "right": "The visuospatial sketchpad",
      "wrong": [
        "The phonological loop",
        "The central executive",
        "The echoic store"
      ],
      "word": "SKETCHPAD",
      "clue": "The visuospatial ___ holds images and locations in mind",
      "keywords": [
        "sketch|scetch|skech|sketc|visuo|visio|viso|visual|visula|vizuo|spatial|spacial"
      ],
      "reject": "\\bvisual cortex|\\boccipital|^(?!.*\\b(not|unlike|instead|rather|while)\\b).*(phonolog|executive|echoic)|\\bnot (the )?(vis|sketch)"
    },
    {
      "id": 33,
      "video": 3,
      "q": "How much can long-term memory hold?",
      "a": "As far as anyone knows, it has no limit. It never fills up.",
      "right": "There is no known limit",
      "wrong": [
        "About seven items at a time",
        "About a thousand facts",
        "About ten years of events"
      ],
      "word": "LIMIT",
      "clue": "Long-term memory has no known ___ on how much it can hold",
      "keywords": [
        "no limit|limitless|unlimit|unlimt|unlimet|limitles|infinit|infinat|endless|no known|not limited|not a limit|no max|as much as|everything|never run|no end|never full|never fill|doesnt fill|cant fill|cant be fill|run out|no cap|isnt limit|isnt a limit|isnt any limit|isnt really a limit|not have a limit|not have limit|doesnt have a|doesnt have any|doesnt have limit|dont have a|boundless|without limit|without a limit|ever fill|ever use|of any limit|of a limit|huge|vast|enormous|unending|any amount|no set"
      ],
      "reject": "\\b(seven|7)\\b(?! (items? )?(is|for) (short|stm))(?!.*(unlimit|limitless|no limit|infinit))|\\bnot (unlimited|infinite|limitless|endless|everything|huge|vast)|\\bonly (a|about|so|\\d+)\\b|\\b(will|does|can|it) run out"
    },
    {
      "id": 34,
      "video": 3,
      "q": "Declarative memory is made up of which two kinds of memory?",
      "a": "Semantic memory, for facts, and episodic memory, for events in your life.",
      "right": "Semantic and episodic memory",
      "wrong": [
        "Iconic and echoic memory",
        "Implicit and procedural memory",
        "Sensory and short-term memory"
      ],
      "word": "EPISODIC",
      "clue": "Declarative memory includes semantic memory and ___ memory",
      "keywords": [
        "semant|sement|symant|simant|semen|sematic|fact|knowledge|knowlege|general info",
        "episod|epesod|epsod|episd|epizod|epsiod|epis|event|experienc|life|autobiog|happen|personal"
      ],
      "notWith": [
        15
      ],
      "reject": "^(?!.*\\b(not|unlike|while|nondeclarative|instead)\\b).*\\b(procedur\\w*|implicit|iconic|echoic|sensory|skills?)\\b"
    },
    {
      "id": 35,
      "video": 5,
      "q": "What does it mean to say that memory is state-dependent?",
      "a": "You remember something best when your mood or body feels the same as when you learned it.",
      "right": "You recall best in the same mood or condition",
      "wrong": [
        "You recall best in the same classroom",
        "You recall happy events the longest",
        "You recall better after a good night of sleep"
      ],
      "word": "MOOD",
      "clue": "State-dependent memory: recall is easier when you are in the same ___ as when you learned it",
      "keywords": [
        "mood|feel|felt|emotion|state|mind|mental|drunk|sober|tired|happy|sad|caffein|high|intox|headspace|body|physical|condition|drug",
        "same|match|again|similar|simular|depend|like when|as when|alike|both times|better drunk|how you were|back in|were in|was in"
      ],
      "notWith": [
        23
      ],
      "reject": "\\b(same|similar) (room|class\\w*|place|location|spot|building|environment|setting|surroundings?)\\b(?!.*\\b(mood|feel\\w*|mental|emotion\\w*|state)\\b)|\\b(country|geograph\\w*|live in|the state you are from)\\b|\\b(different|opposite) (mood|state|emotion|feeling)s?\\b(?!.*(harder|worse|forget|less|not|cant))"
    },
    {
      "id": 36,
      "video": 6,
      "q": "What is source misattribution?",
      "a": "You remember something but mix up where it came from, such as thinking a friend told you when you saw it on TV.",
      "right": "Mixing up where a memory came from",
      "wrong": [
        "Blocking out an upsetting memory",
        "Losing your memories after an injury",
        "Replacing an old memory with a new one"
      ],
      "word": "WHERE",
      "clue": "In source misattribution, you remember a fact but mix up ___ you learned it",
      "keywords": [
        "wher|were you|were it|were u|who told|who said|origin|from|wrong person|wrong place|wrong source|the source|credit|which person|how you know|how you learn|how you found|how you heard|real life|dream|it was really|it was actually|really saw|really heard|actually saw|actually heard"
      ],
      "reject": "\\bwho (you|they|i|he|she) (are|were|am|is|was)\\b|\\bwhere (you|they|i) (put|left|park|live)|^(it )?(its |is |it is |this is |thats )?(basically |like |just )?wh?ere? (you|u|someone|people|a person)( \\w+)? (forget|lose|cant remember|block|remember)\\w*\\b(?!.*\\b(from|who|got|learn\\w*|heard|hear|came|source|saw|read|where)\\b)|\\bfrom (before|the past|childhood|an? (injury|accident))|\\b(correctly|perfectly|clearly) rememb\\w* (where|who)|\\bupsetting|\\brepress"
    },
    {
      "id": 37,
      "video": 7,
      "q": "What is overlearning?",
      "a": "Studying something even after you already know it. The extra practice makes it easier to recall later.",
      "right": "Studying something even after you know it",
      "wrong": [
        "Studying so much that you start to forget",
        "Studying everything the night before a test",
        "Studying several subjects at the same time"
      ],
      "word": "ALREADY",
      "clue": "Overlearning means you keep studying something you ___ know",
      "keywords": [
        "already|alredy|allready|after you know|after u know|after knowing|know it|knew it|knowing it|even after|keep study|keep practic|keep learn|keep going|keep review|keep rehears|keeping|keeps|continu|past the point|past when|beyond|more after|extra|still study|still practic|still review|still go over|after youve|after learn|after mast|after its|after you learn|after you got|after you have|beyond mast|learn it more|learned more|more than you need|more than need|more than necess|over and over|repeated|restud|relearn|re learn|some more|automatic|though you know|tho you know|tho u know|though u know"
      ],
      "reject": "\\b(too much|too many)( \\w+){0,2} (at once|info\\w*|for your brain)|\\boverload|\\bburn|\\bcram|\\b(night|day) before|\\bat once|\\bat the same time|\\blast minute|^(?!.*\\b(not|dont|wont|never|cant|harder|less|doesnt|without)\\b).*\\bforget|\\b(stop|quit)\\w* (study|practic|when|once|after)"
    },
    {
      "id": 38,
      "video": 7,
      "q": "You use the word HOMES to remember the five Great Lakes, with one letter for each lake. What type of mnemonic is this?",
      "a": "An acronym, which is a word made from the first letters of the things on your list.",
      "right": "An acronym",
      "wrong": [
        "The method of loci",
        "The pegword method",
        "A number rhyme"
      ],
      "word": "ACRONYM",
      "clue": "HOMES, made from the first letters of the Great Lakes, is an ___",
      "keywords": [
        "acronym|acronim|acronyn|acromyn|acryonym|acronm|anacronym|accronym|akronym|acrynom|acronmy"
      ],
      "reject": "\\bnot (the |an? )?acr|\\bacr\\w* (or|and) (the |an? )?(loci|peg|rhym|acros|method|chunk)|\\b(loci|peg|rhym|acros|method|chunk)\\w* (or|and) (the |an? )?acr"
    },
    {
      "id": 39,
      "video": 7,
      "q": "How does the pegword method help you remember a list?",
      "a": "You learn a number rhyme, such as \"one is a bun, two is a shoe.\" Then you picture each item with one of the rhyme words.",
      "right": "You link each item to a word in a number rhyme",
      "wrong": [
        "You place each item along a familiar route",
        "You make a word out of the first letters",
        "You break the list into smaller groups"
      ],
      "word": "RHYME",
      "clue": "The pegword method links each item to a number ___ such as \"one is a bun\"",
      "keywords": [
        "rhym|ryhm|rime|ryme|rythm|rhythm|rhime|bun|shoe|number|counting|already memor|already know|premade|pre memor|memorized list|list of words|one is a"
      ],
      "reject": "^(?!.*\\b(not|unlike|instead|rather|rhym\\w*|rhyme|bun)\\b).*(route|\\bhouse|\\bhome\\b|\\bplaces?\\b|first letter|acronym|\\bgroups?\\b|\\bchunk)|\\bnumber(s|ing)? (the|each|your|all) (the )?(items?|things?|words?|lists?)(?!.*(rhym|bun|pictur|imag|link|associat|connect))|\\bphone number"
    },
    {
      "id": 40,
      "video": 7,
      "q": "What are the five steps of the SQ3R study method?",
      "a": "Survey, question, read, recite and review.",
      "right": "Survey, question, read, recite, review",
      "wrong": [
        "Study, quiz, read, repeat, relax",
        "Scan, quote, recall, rest, rewrite",
        "Sort, question, rhyme, rehearse, retell"
      ],
      "word": "RECITE",
      "clue": "The steps of SQ3R are survey, question, read, ___ and review",
      "keywords": [
        "survey|servey|survay|surv|skim|scan|preview|overview|look over|look through",
        "question|quesion|queston|questin|qustion|quest|ask",
        "recit|resit|reciet|reicte|retell|say it|say the|say what|aloud|out loud|own words|repeat|review|reveiw|reveiew|revew"
      ],
      "reject": "\\b(not|dont) (survey|question|read)"
    }
  ]
});
