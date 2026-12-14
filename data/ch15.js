// Chapter 15 question set, based on the professor's Chapter 15 slides. Wording is our own.
window.registerChapter({
  "num": 15,
  "title": "Psychological Disorders",
  "source": "From the Chapter 15 slides.",
  "parts": [
    "Abnormality and perspectives",
    "The DSM and labels",
    "Anxiety and OCD",
    "Somatic and dissociative",
    "Mood disorders",
    "Schizophrenia",
    "Other disorders"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "Being unusual is not a disorder by itself. What else does abnormal behavior usually do to a person?",
      "a": "It causes distress and makes everyday life hard to handle.",
      "right": "Causes distress and gets in the way of daily life",
      "wrong": [
        "Makes them more creative than other people",
        "Makes them a danger to everyone around them",
        "Makes them break rules at work or school"
      ],
      "word": "DISTRESS",
      "clue": "Abnormal behavior usually causes ___ and gets in the way of daily life",
      "keywords": [
        "distress|distres|function|daily life|day to day|daily|everyday|interfer|interupt|interrupt|suffer|in the way|disrupt|discomfort|uncomfort|impair|upset|trouble coping|cope|hurts them|harms them|harm them|hurt them|harm to them|pain|normal life|live|living|affects their life|affect their life|their life|your life|stress|problem|feel bad|normal things|stops them|keeps them from"
      ],
      "reject": "\\b(not|doesnt|dont|never|no) (\\w+ )?(interfer|distress|harm|affect|impair|disrupt|hurt|suffer|bother|stress|discomfort)|\\b(helps?|improves?|better|easier) (\\w+ ){0,3}(function|cope|live|daily|life)|(harm|hurt|danger\\w*)( to)? (others|other people|everyone)|\\b(normal|well|fine) in (daily|everyday)",
      "notWith": [
        17
      ]
    },
    {
      "id": 2,
      "video": 1,
      "q": "Where does the medical perspective look for the cause of a psychological disorder?",
      "a": "In the body: for example, a brain injury, a hormone problem, or a chemical imbalance.",
      "right": "In the body, such as a brain injury or hormone problem",
      "wrong": [
        "In rewards and punishments from other people",
        "In childhood conflicts a person is not aware of",
        "In a person's own thoughts and beliefs"
      ],
      "word": "BODY",
      "clue": "The medical perspective looks for the cause in the ___",
      "keywords": [
        "body|brain|physic|physcial|phyiscal|biolog|physio|chemical|hormon|injur|tumor|gene|illness|disease|medical|bodily|neuro|organ"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:childhood|rewards?|punish\\w*|beliefs?|thoughts?|thinking|society|culture|unconscious)|\\bnot (in |from )?(the |a )?(body|brain|physical|biolog|medical)",
      "notWith": [
        23
      ]
    },
    {
      "id": 3,
      "video": 1,
      "q": "A therapist says a man's fear grew because people kept rewarding him for avoiding things. Which perspective on disorders is this?",
      "a": "The behavioral perspective. It sees abnormal behavior as learned through rewards and punishments.",
      "right": "Behavioral perspective",
      "wrong": [
        "Psychoanalytic perspective",
        "Medical perspective",
        "Humanistic perspective"
      ],
      "word": "BEHAVIORAL",
      "clue": "The ___ perspective says disorders are learned through rewards and punishments",
      "keywords": [
        "behav|behaiv|bahav|beahv|bevah|behva|learning|conditioning|operant|reinforc"
      ],
      "reject": "\\bnot (the )?(behav|learning)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:cognit\\w*|psycho ?(anal\\w*|dynam\\w*)|humanis\\w*|medical|socio\\w*|biolog\\w*)",
      "also": [
        "LEARNED"
      ]
    },
    {
      "id": 4,
      "video": 1,
      "q": "What does the cognitive perspective say is at the center of psychological disorders?",
      "a": "A person's thoughts and beliefs.",
      "right": "A person's thoughts and beliefs",
      "wrong": [
        "A person's brain chemistry",
        "Rewards and punishments",
        "Pressure from family and society"
      ],
      "word": "THOUGHTS",
      "clue": "The cognitive perspective focuses on a person's ___ and beliefs",
      "keywords": [
        "thought|thougt|thoght|think|belie|beleif|belif|beleive|mind|percep|perciev|perceiv|cognition|mental process|mindset|interpret|view of"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:unconscious|childhood|hormon\\w*|chemi\\w*|brain|rewards?|punish\\w*|society|culture|environment)|\\bnot (a |their |the |your |persons |about |in )*(though?t|belie|think)",
      "also": [
        "THINKING"
      ]
    },
    {
      "id": 5,
      "video": 1,
      "q": "A psychologist blames a rise in eating disorders on pressure from ads, family, and community. Which perspective on disorders is this?",
      "a": "The sociocultural perspective. It says that society and culture shape behavior.",
      "right": "Sociocultural perspective",
      "wrong": [
        "Medical perspective",
        "Cognitive perspective",
        "Psychoanalytic perspective"
      ],
      "word": "SOCIETY",
      "clue": "The sociocultural perspective says that family, culture, and ___ shape behavior",
      "keywords": [
        "sociocult|socio|social|cultur|societ|soical|scoio|culteral"
      ],
      "reject": "\\bnot (the )?(socio|social|cultur)|\\bsocial (cognit|learn)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:cognit\\w*|psycho ?(anal\\w*|dynam\\w*)|humanis\\w*|medical|behavio\\w* persp\\w*)"
    },
    {
      "id": 6,
      "video": 2,
      "q": "What do mental health professionals use the DSM-5-TR for?",
      "a": "To sort and describe psychological disorders, so everyone uses the same terms for them.",
      "right": "To sort and describe psychological disorders",
      "wrong": [
        "To choose the best drug for each disorder",
        "To explain how childhood causes each disorder",
        "To decide if a person is legally insane"
      ],
      "word": "CLASSIFY",
      "clue": "Professionals use the DSM-5-TR to ___ and describe disorders",
      "keywords": [
        "diagnos|dignos|diagnoz|diaganos|classif|clasif|defin|categor|catagor|identif|label|list|describ|descri|organiz|name|naming|manual|guide|book|dictionar|symptom|criteria|figure out|tell what|tell which|determin|sort|communicat|look up|recogn|know what|group|same language|common language|agree on|figuring out|what mental|what disorder|which disorder|what illness|whats wrong"
      ],
      "reject": "^(?!.*(diagn|dignos|clas+if|defin|categor|catagor|identif|describ|label)).*(treat|cure|medic(ine|ation)|drug|prescri|insan|therap|childhood|cause)|(defin|identif|describ|explain|determin|diagnos)\\w* (the )?(childhood )?(cause|treatment|cure|medic)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(physical|medical|bodily) (illness\\w*|disease\\w*|condition\\w*|disorder\\w*)|insan\\w*)"
    },
    {
      "id": 7,
      "video": 2,
      "q": "In David Rosenhan's study, healthy people faked one symptom to enter mental hospitals and then acted normally. What was the study's main message?",
      "a": "Once people are labeled with a disorder, others see everything they do through that label.",
      "right": "A diagnosis label changes how others see a person",
      "wrong": [
        "Hospital staff can quickly spot people who are faking",
        "Acting sick for a week can cause a real disorder",
        "Most hospital patients have no real disorder"
      ],
      "word": "LABEL",
      "clue": "Rosenhan's study showed how a ___ can change the way staff see a person",
      "keywords": [
        "label|lable|diagnos|stigma|bias|expect|see them as|saw them as|see you as|see them diff|see you diff|see people diff|couldnt tell|cant tell|could not tell|cannot tell|easily tell|hard to tell|tell who|didnt notice|did not notice|didnt realize|not realize|overlook|misinterpret|misjudg|assum|mistak|treated like|treat you diff|treat them diff|treated diff|viewed|seen as|didnt know they were|stereotyp|wrongly|call you|called crazy|treats you|treats them|treat people diff|treated like|see you like"
      ],
      "reject": "(?<!\\b(not|couldnt|cant|cannot|didnt|never|dont|doesnt|hard to|unable to|failed to) (\\w+ ){0,2})\\b((quick|eas[iy]|immediat|correct|always)\\w* (\\w+ )?(spot|tell|told|caught|catch|saw|notic|knew|find|found|figur|recogn|identif|detect)|could tell|can tell|spotted|caught|(is|are|was|were|very) (always |very |usually )?(accurate|reliable|correct|right))|\\b(label\\w*|diagnos\\w*) (dont|doesnt|do not|does not|have no|has no|never|didnt)|\\b(become|became|get|got|made them|gave them) (really |actually )?(sick|ill|insane|mentally|a disorder)"
    },
    {
      "id": 8,
      "video": 3,
      "q": "What is a specific phobia?",
      "a": "A very strong fear of one thing, such as spiders or heights, that does not match the real danger.",
      "right": "A strong, irrational fear of a certain object or situation",
      "wrong": [
        "Constant worry about many everyday things",
        "Sudden attacks of panic that have no clear trigger",
        "Unwanted thoughts that keep coming back"
      ],
      "word": "FEAR",
      "clue": "A specific phobia is a strong, irrational ___ of one thing",
      "keywords": [
        "fear|feer|afraid|scare|terrif|frigh|terror|dread|phobi",
        "object|thing|situation|something|specific|certain|particular|one|spider|height|dog|animal|snake|irrational|irational|intense|extreme|unreasonable|strong|clown|flying|needle|storm|water|place|rational"
      ],
      "reject": "\\bevery ?thing|\\b(no|without) (a |any )?(clear |specific |known |obvious )?(trigger|object)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:escap\\w*|(being|getting) sick|illness|health|being judged|social|many things|all things|lots of things|worry\\w*|(reasonable|rational|normal|mild|slight|healthy) fear)|\\bnot (afraid|scared|a fear)",
      "notWith": [
        10
      ]
    },
    {
      "id": 9,
      "video": 3,
      "q": "What is panic disorder?",
      "a": "Sudden attacks of intense fear that come without a clear trigger.",
      "right": "Repeated panic attacks with no clear trigger",
      "wrong": [
        "Lasting fear of one object, such as snakes",
        "Constant, low-level worry about daily life",
        "Repeated acts done to calm unwanted thoughts"
      ],
      "word": "ATTACKS",
      "clue": "Panic disorder brings sudden ___ of intense fear with no clear trigger",
      "keywords": [
        "attack|attck|atack|sudden|suden|no trigger|without trigger|without a|without any|no clear|no specific|no reason|out of nowhere|out of no where|random|unexpected|intense|burst|episode|for no|without warning|any time|anytime"
      ],
      "reject": "^(a |having |have |getting |when you have )*(heart|asthma) attack|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:specific (object|trigger|thing)|spiders?|(certain|one) (object|thing)|constant\\w*|long term|all the time|free floating|always|hallucin\\w*|rituals?|asthma)|\\b(with|has|caused by|due to) (a |an )?(clear|specific|known|obvious|certain)",
      "also": [
        "SUDDEN"
      ]
    },
    {
      "id": 10,
      "video": 3,
      "q": "What is agoraphobia?",
      "a": "Fear of being somewhere that is hard to escape, or where help might not be there if you need it.",
      "right": "Fear of places where escape or help may be hard to get",
      "wrong": [
        "Fear of being judged or embarrassed by others",
        "Fear of heights, storms, or deep water",
        "Fear of having a serious illness"
      ],
      "word": "ESCAPE",
      "clue": "Agoraphobia is fear of places that are hard to ___",
      "keywords": [
        "escap|excape|open space|public|crowd|leav|help|trap|get out|outside|unfamiliar|get away|open place|open area|out of the house|out in the open|stuck|your house|the house|their house|their home|your home|no way out|exit|busy place"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:judg\\w*|embarras\\w*|spiders?|heights?|social|(small|tight|closed|enclosed|narrow|confined) (space|place|area|room)\\w*|claustro\\w*|illness|speaking)|fear of (being |staying )?(stuck )?(at |in |inside )?(the |your )?(home|house)\\b",
      "notWith": [
        8
      ]
    },
    {
      "id": 11,
      "video": 3,
      "q": "How is generalized anxiety disorder different from a phobia?",
      "a": "It is long-lasting worry that is not tied to one object or situation.",
      "right": "The worry is constant and not tied to one thing",
      "wrong": [
        "The fear is tied to one object or place",
        "The worry lasts only a few minutes at a time",
        "It involves seeing things that are not there"
      ],
      "word": "CONSTANT",
      "clue": "Generalized anxiety is ___ worry that is not tied to one thing",
      "keywords": [
        "long|constant|persist|presist|all the time|always|everything|every thing|many things|lots of|not tied|no specific|not specific|isnt specific|general worry|about general|free float|about one|not one|not just one|isnt tied|arent tied|isnt focus|a lot of|no clear|chronic|no particular|not a specific|without a specific|no certain|most of the time|everyday|every day|daily|ongoing|no trigger|not focused|not linked|not about|never goes away|multiple|different things|nonspecific|broad|nothing specific|phobia is specific|phobias are|phobias have|phobia has|doesnt have a"
      ],
      "reject": "^((?!phob|\\bnot\\b|nt\\b|\\bno\\b|never|without|constant|long|always|every|many|all the|chronic|persist|lots|a lot).)*\\b(one|specific|certain|single|particular) (\\w+ )?(thing|things|object|objects|situation|trigger|fear|place|something)|\\b(one|specific|certain|single) (thing|object|fear|situation)\\b(?!.*(phob|gad\\b|gener|constant|every|many|all the time|always|long|lots))(?<!\\b(not|isnt|no|without|never) .*)(?<!phob.*)|\\bphob\\w*((?!gener|\\bgad|\\bnot\\b|less|short|\\bno\\b|\\bits?\\b|anxiety|\\bis about|one|specific|certain).)*\\b(constant|everything|long|all the time|always|many)\\b|^(?!.*phob)(?=.*(?<!\\b(not|no|isnt|without|never) (\\w+ ){0,2})\\b(short|brief|few minutes|sudden|panic attack|seeing things|hearing))",
      "notWith": [
        8
      ]
    },
    {
      "id": 12,
      "video": 3,
      "q": "In OCD, what is the difference between an obsession and a compulsion?",
      "a": "An obsession is an unwanted thought that keeps coming back. A compulsion is a strong urge to repeat an act.",
      "right": "An obsession is a repeated thought; a compulsion is a repeated act",
      "wrong": [
        "An obsession is a repeated act; a compulsion is a repeated thought",
        "An obsession is a deep fear; a compulsion is a sad mood",
        "An obsession is a false belief; a compulsion is a false sound"
      ],
      "word": "ACTION",
      "clue": "An obsession is a thought; a compulsion is an ___",
      "keywords": [
        "thought|thougt|thoght|think|idea|mind|mental|head|image|worr",
        "act|behav|behaiv|urge|ritual|repeat|physical|habit|doing|perform|impuls|do it|have to do|do something|must do|you do|to do|they do|carry out"
      ],
      "reject": "\\bcompuls\\w*((?!obses|\\bact|behav|urge|ritual|\\bdo\\b|doing|perform|impuls|habit|physical|repeat).)*\\b(thought\\w*|think\\w*|ideas?)\\b|\\bobses\\w*((?!compuls|thought|thougt|thoght|think|idea|mind|worr|mental|image).)*\\b(act|action|actions|acts|behav\\w*|ritual\\w*|urge|urges|doing)\\b|\\bno differen"
    },
    {
      "id": 13,
      "video": 4,
      "q": "What is illness anxiety disorder?",
      "a": "Worrying all the time that you are sick or will get sick, even when there is little or nothing wrong.",
      "right": "Constant fear of being or getting sick",
      "wrong": [
        "Getting sick from too much stress",
        "Losing movement with no medical cause",
        "Faking a sickness to get attention"
      ],
      "word": "HEALTH",
      "clue": "Illness anxiety disorder is constant worry about one's ___",
      "keywords": [
        "fear|worr|afraid|anxi|anixous|scare|preoccup|think|obsess|belie|beleiv|convinc|hypochond|hypocond|concern|panic|paranoi|freak|focus",
        "sick|ill|disease|diesease|health|hypochond|hypocond|dying|medical|cancer|germ|symptom|ailment"
      ],
      "reject": "^(the |an |its )*illness anxiety( disorder)?$|\\b(anxi\\w*|stress|worry\\w*|fear) (that |which |it |so bad it |so much it |can |actually |will )*(mak|caus|giv|lead)\\w*|\\b(sick|ill|illness|disease) (that (is |are )?|is |are )?(from|because of|due to|caused by|by) (\\w+ )?(anxi|stress|worry)|\\banxi\\w* (because|from|when|due to) (you |they |someone )?(are |is |being )?(actually )?(sick|ill)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:fak\\w*|preten\\w*|on purpose|numb\\w*|paraly\\w*)|\\b(sick\\w*|illness|disease) that (gives?|causes?|makes?)|\\b(no|not|never|without) (\\w+ )?(fear|worr|afraid|scared|anxi)"
    },
    {
      "id": 14,
      "video": 4,
      "q": "What is functional neurologic disorder (once called conversion disorder)?",
      "a": "A real physical problem, such as numbness or not being able to move an arm, that has a psychological cause.",
      "right": "A physical problem, such as numbness, with a psychological cause",
      "wrong": [
        "A constant fear of getting sick, with no real symptoms",
        "Faking an injury on purpose to get attention",
        "A physical problem caused by damaged nerves"
      ],
      "word": "PHYSICAL",
      "clue": "Functional neurologic disorder is a ___ problem with a psychological cause",
      "keywords": [
        "physic|physcial|phyiscal|body|bodi|numb|paraly|move|blind|arm|leg|limb|symptom|sens|see|hear|motor|feeling in|sight|walk|voice|neurol",
        "psych|pysch|phsyc|mental|mind|no medical|no physical|no biolog|no real|stress|not medical|without a medical|without medical|emotion|no cause|nothing wrong|nothing medically|nothing physically|no known|in your head|in their head|cant explain|unexplain|no explan|not caused|without a physical|no actual|without any|no damage|anxi|trauma|medically|no nerve|isnt medical|not physical|doctors cant|cant find|nothin|organic|identifiable|nothing is wrong|isnt anything wrong|not anything wrong"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:nerve damage|damaged nerves?|brain damage|brain injury|nerve injury|fak\\w*|preten\\w*|on purpose|lying)|^(a |the |constant |intense |its )*(fear|worry|worries)\\b|\\b(psycholog\\w*|mental) (problem|symptom|disorder|issue|illness)\\w* (with|caused by|from|due to|that has|that comes from) (a |an |the )?(physical|medical|body|injury)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:hear\\w* voices|personalit\\w*|halluc\\w*)|^(?!.*\\b(no|not|without|isnt|nothing|cant|never)\\b).*\\borganic"
    },
    {
      "id": 15,
      "video": 4,
      "q": "What is dissociative identity disorder?",
      "a": "A person shows two or more separate personalities. It was once called multiple personality disorder.",
      "right": "Having two or more distinct personalities",
      "wrong": [
        "Hearing voices that other people cannot hear",
        "Swinging between great highs and deep lows",
        "Having an inflated sense of self-importance"
      ],
      "word": "PERSONALITY",
      "clue": "Dissociative identity disorder was once called multiple ___ disorder",
      "keywords": [
        "personalities|personalites|personalties|multiple person|multiple per|two person|more than one person|more then one person|more than 1|more then 1|different person|split person|many person|several person|2 person|distinct person|separate person|seperate person|other person|alternate person|2 or more person|two or more person|identities|alters|split identi|multiple ident|different ident|two ident|more than one ident|multiple self|multiple selves|different selves|different people|more than one self|two selves"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:schizo\\w*|bipolar|(only|just) one)|^hear",
      "notWith": [
        16,
        39
      ]
    },
    {
      "id": 16,
      "video": 4,
      "q": "What happens in dissociative fugue?",
      "a": "A person suddenly travels away and may start a new life as someone else. Later they cannot remember that time.",
      "right": "A person suddenly travels away and starts life as someone new",
      "wrong": [
        "A person loses feeling in one hand for no medical reason",
        "A person switches between several personalities",
        "A person becomes too afraid to go outside"
      ],
      "word": "IDENTITY",
      "clue": "In dissociative fugue, a person leaves home and takes on a new ___",
      "keywords": [
        "leav|left|travel|wander|runs away|run away|ran away|running away|runs off|run off|new identity|new life|goes away|go away|moves away|move away|new name|different place|move to|moves to|strange place|somewhere|take off|takes off|new place|disappear|new ident|another ident|flee|different ident|walk away|new person|someone new|another place|another city|another town|new city|new town"
      ],
      "reject": "\\b(afraid|scared|fear\\w*|refus\\w*|cant|cannot|never|unable|wont|too anxious)( \\w+){0,2} (leav\\w*|travel\\w*|go out)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(switch\\w*|several|multiple|alternat\\w*|two or more|split) (\\w+ )?(\\w+ )?(personalit\\w*|identit\\w*|people)|identities|personalities)",
      "notWith": [
        15,
        35
      ],
      "also": [
        "MEMORY"
      ]
    },
    {
      "id": 17,
      "video": 5,
      "q": "How is major depressive disorder different from normal sadness?",
      "a": "It is stronger, lasts longer, and gets in the way of daily life. It may also have no clear trigger.",
      "right": "It is stronger, lasts longer, and disrupts daily life",
      "wrong": [
        "It always follows a clear loss and fades within days",
        "It includes periods of wild energy and joy",
        "It includes seeing or hearing things that are not real"
      ],
      "word": "LONGER",
      "clue": "Major depression is stronger and lasts ___ than normal sadness",
      "keywords": [
        "longer|long|prolonged|intens|sever|strong|deeper|interfer|interupt|daily|function|lasts|lasting|worse|no reason|no clear|no trigger|no cause|without a|persist|weeks|months|every day|everyday|constant|chronic|extreme|disrupt|doesnt go away|dont go away|wont go away|not go away|never goes|doesnt just go|hard to|in the way|disab|all the time|concentrat|cant get over|doesnt end|temporary|just get over|keeps you from|keep you from|stays|stops you|affects your|affects you|sadness goes|sadness will|sadness pass|sadness fade|sadness gets better|sad goes|goes away but|dont get over|doesnt pass"
      ],
      "reject": "\\b(less|not as|not) (intens|sever|strong|long|serious)|(?<!\\b(normal|sadness|regular|sad|ordinary|not|no|isnt|never|everyday)\\b( \\w+){0,4} )\\b(short\\w*|brief|temporary|milder|weaker|fades|(?<!(longer|more) than (just )?(a )?)few (days|hours|minutes)|goes away (fast|quick\\w*|soon|on))|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:worry|worries|phobias?|panic attacks?|fear of|mania|manic|euphor\\w*|joy|wild|(extreme|great|high) happiness|very happy|halluc\\w*|voices|hearing|seeing)|(?<!\\b(unlike|than|with|from|to|as) (normal |regular |just |being )?)\\b(normal sadness|sadness|being sad) (is |lasts? |feels |can )*(more|much|longer|worse|stronger|intense|severe|long)",
      "notWith": [
        1
      ]
    },
    {
      "id": 18,
      "video": 5,
      "q": "What is bipolar disorder?",
      "a": "A person goes back and forth between mania, an extreme high, and depression.",
      "right": "Switching between mania and depression",
      "wrong": [
        "Switching between two or more personalities",
        "Feeling deeply sad for months with no high periods",
        "Having false beliefs and hearing voices"
      ],
      "word": "MANIA",
      "clue": "Bipolar disorder swings between depression and ___",
      "keywords": [
        "mani|one extreme|high|euphor|elat|happy|happi|extreme mood|mood swing|mood change|up|hyper|energ|excite|joy|two extreme|opposite mood|extreme emotion|mood disorder where you switch|swing|mood shift|emotions change|moods change|mood episodes",
        "depres|deppres|low|sad|down|mood|swing|extreme"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:personalit\\w*|identit\\w*|voices|halluc\\w*)|\\b(no|without|never|not) (any |having )?(mani|highs?|happy|swing)|\\b(without|no|never) (any |being )?(depress|sad|lows?\\b)",
      "notWith": [
        36
      ]
    },
    {
      "id": 19,
      "video": 5,
      "q": "About how many times as likely are women as men to have major depression?",
      "a": "About twice as likely.",
      "right": "About twice as likely",
      "wrong": [
        "About half as likely",
        "Equally likely",
        "About ten times as likely"
      ],
      "word": "TWICE",
      "clue": "Women are about ___ as likely as men to have major depression",
      "keywords": [
        "twice|two|2|double|doub|2x|x2|200|twise|twic|2 times"
      ],
      "reject": "^(about |its |around |they are |women are )*half|(?<!\\b(than|as|to|with|over|vs|versus) )\\bmen (\\w+ ){0,3}(twice|double|2|two)\\b|\\b(10|ten|three|four|4|five|5)\\b|\\b2 percent|personalit|disorders|\\bnot (twice|double|two|2)\\b|\\b(twice|two times|2 times|double) (as )?(less|unlikely)"
    },
    {
      "id": 20,
      "video": 6,
      "q": "What happens in schizophrenia spectrum disorder?",
      "a": "A person's sense of reality is badly distorted, often with hallucinations, delusions, and confused thinking.",
      "right": "A severe break from reality, often with hallucinations",
      "wrong": [
        "A split into two or more separate personalities",
        "Strong mood swings from great highs to deep lows",
        "A loss of memory about who you are"
      ],
      "word": "REALITY",
      "clue": "Schizophrenia spectrum disorder distorts a person's sense of ___",
      "keywords": [
        "realit|realiy|halluc|halus|haluc|hallic|hallus|hulluc|delus|voices|not real|isnt real|arent real|whats real|is real|from real|not there|arent there|isnt there|distort|psychosis|psychotic|hear things|see things|seeing things|hearing things|imagin|detach|disorganiz|paranoi|false belief"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(split|multiple|two or more|two|different|several|many|separate) (\\w+ )?(personalit\\w*|identit\\w*)|mood swings)|\\b(doesnt|dont|no|not|never|without) (have |having |cause |any |lose |losing |distort )*(halluc|delus|touch with|realit)|\\b(keep|keeps|stay|stays) in touch",
      "notWith": [
        21,
        22
      ]
    },
    {
      "id": 21,
      "video": 6,
      "q": "What is the difference between a hallucination and a delusion?",
      "a": "A hallucination is sensing something that is not there. A delusion is a false belief.",
      "right": "A hallucination is a false perception; a delusion is a false belief",
      "wrong": [
        "A hallucination is a false belief; a delusion is a false perception",
        "A hallucination is a bad dream; a delusion is a false memory",
        "A hallucination comes from drugs; a delusion comes from stress"
      ],
      "word": "BELIEF",
      "clue": "A hallucination is a false perception; a delusion is a false ___",
      "keywords": [
        "see|hear|sens|percep|perciev|perceiv|feel|sight|voice|vision|seing|saw|visual|smell|image",
        "belie|beleif|belif|beleive|beleiv|belive|think|thought|idea|convinc|mind"
      ],
      "reject": "\\bhal\\w*(?!((?!\\bdel).)*\\b(see|seeing|seing|hear\\w*|sens\\w*|percep\\w*|feel\\w*|vision\\w*|voice\\w*|sight|visual\\w*|saw|perc\\w*|smell\\w*|image\\w*))((?!\\bdel).)*\\b(belie\\w*|bele?i\\w*|think\\w*|thought\\w*|ideas?|convinc\\w*)|\\bdel[ua]\\w*((?!\\bhal|belie|bele?i|think|thought|idea|convinc).)*\\b(see|seeing|hear\\w*|sensing|percep\\w*|voices|visions?|sight)\\b|\\bno differen|\\bboth (mean|are|is)|\\bthey both\\b|\\bsame thing",
      "notWith": [
        22
      ]
    },
    {
      "id": 22,
      "video": 6,
      "q": "In schizophrenia, what is the difference between positive and negative symptoms?",
      "a": "Positive symptoms add something, like hallucinations or delusions. Negative symptoms take away something, like normal emotion.",
      "right": "Positive symptoms add unusual experiences; negative ones take away normal ones",
      "wrong": [
        "Positive symptoms take away normal behavior; negative ones add unusual experiences",
        "Positive symptoms help a person; negative ones harm a person",
        "Positive symptoms come early in life; negative ones come later"
      ],
      "word": "AWAY",
      "clue": "Positive symptoms add something; negative symptoms take something ___",
      "keywords": [
        "add|halluc|halus|haluc|hallic|delus|extra|gain|presen|take|taking|tak away|lack|loss|los|absen|abscen|remov|missing|less|withdraw|flat|disrupt|decreas|reduc|subtract|excess|without|go away|goes away|hearing|voices|seeing things|no emotion|no feel|not show|gone|shouldnt be"
      ],
      "reject": "\\bpositiv\\w*((?!negativ|\\badd|halluc|hal|delus|extra|gain|presen|excess|more|\\bnot\\b|doesnt|dont|new).)*\\b(tak\\w* (\\w+ )?(\\w+ )?away|taking|takes?|lack\\w*|los\\w*|absen\\w*|remov\\w*|missing|less|flat|withdraw\\w*|decreas\\w*|reduc\\w*)|\\bnegativ\\w*((?!positiv|\\btak|lack|\\blos|absen|abscen|remov|missing|less|flat|withdraw|\\bnot\\b|doesnt|dont|decreas|reduc|disrupt|subtract|away).)*\\b(adds?|adding|added|halluc\\w*|delus\\w*|extra|gain\\w*|excess)|\\bpositiv\\w*( symptoms?| ones?)?( is| are| means?| feels?)? (good|help\\w*|nice|happy|benef\\w*)|\\bpositiv\\w*((?!negativ).)*\\bgone\\b|\\bnegativ\\w*((?!positiv|\\bnot\\b|gone|should be|missing).)*\\bshouldnt be|\\bpositiv\\w*((?!negativ).)*\\b(no|less|flat|without) (emotion|feeling|motiv)|\\bnegativ\\w*((?!positiv|\\bnot\\b|\\bno\\b).)*\\b(voices|hearing|seeing)"
    },
    {
      "id": 23,
      "video": 6,
      "q": "What does the dopamine hypothesis say about schizophrenia?",
      "a": "Too much dopamine activity in the brain may play a part in causing it.",
      "right": "It may come from too much dopamine activity in the brain",
      "wrong": [
        "It may come from too little dopamine activity in the brain",
        "It may come from low serotonin caused by stress",
        "It may come from families that criticize too much"
      ],
      "word": "EXCESS",
      "clue": "The dopamine hypothesis blames ___ dopamine activity in the brain",
      "keywords": [
        "too much|to much|too many|excess|exess|high|over|extra|elevated|more dopamine|surplus|increas|overload|lots of|hyper|abundance|large amount|alot|a lot of|more active|more activity|heightened"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:fear|health|mania|attention|too little|not enough|lack|low|deficien\\w*|decreas\\w*|under ?activ\\w*|less dopamine|serotonin|famil\\w*|shortage)|\\b(not|isnt|no) (from |by |caused by |due to |related to )?(too much|excess|high|extra|over)|\\bneeds?\\b",
      "notWith": [
        2
      ]
    },
    {
      "id": 24,
      "video": 6,
      "q": "If one identical twin has schizophrenia, the other has about a 48% chance of getting it, not 100%. What does this suggest about the cause?",
      "a": "Genes matter, but they are not the whole story. The environment plays a part too.",
      "right": "Genes matter, but so does the environment",
      "wrong": [
        "Genes are the only cause",
        "Genes have nothing to do with it",
        "Twins pass it to each other by contact"
      ],
      "word": "GENES",
      "clue": "Identical twins share their ___, yet both do not always get schizophrenia",
      "keywords": [
        "genes|genet|gentic|a gene|gene |gene play|gene and|hered|inherit|dna|environ|enviro|envior|biolog|nature|runs in|both|other factor|predispos|nurture"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(only|entirely|completely|100|100 percent|purely|totally|all|solely|just|fully) (\\w+ )?(gene|genes|genetic\\w*|inherit\\w*|hered\\w*|environ\\w*|dna|biolog\\w*))|\\bgenes? (is|are) (the )?(only|sole|whole|everything)|\\bnot (a |in the |due to |caused by |from |related to |in |about )*(gene|inherit|hered)\\w*(?! (alone|only|entirely|factors? alone|completely))|\\b(genes?|genetics?) (have|has|had) nothing|\\b(genes?|genetics?) (dont|do not|doesnt|does not)(?! (explain|tell|cause|account|decide|determine|fully|completely|entirely|always|guarantee))|\\bno (genetic|genes)|\\bnothing to do with (gene|hered)|^(?!.*(share|not|isnt|arent|\\bno\\b)).*\\b100\\b|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:contag\\w*|catch\\w*)"
    },
    {
      "id": 25,
      "video": 7,
      "q": "What is antisocial personality disorder?",
      "a": "A person ignores other people's rights and the basics of right and wrong, and feels little guilt.",
      "right": "Ignoring others' rights and feeling little guilt",
      "wrong": [
        "Being shy and staying away from social events",
        "Having unstable moods and relationships",
        "Having two or more separate personalities"
      ],
      "word": "GUILT",
      "clue": "A person with antisocial personality disorder feels little ___ about hurting others",
      "keywords": [
        "guilt|guit|remors|rights|moral|conscience|concience|rules|sociopath|psychopath|law|manipulat|regard|care about|care for|caring|empath|right and wrong|right or wrong|right from wrong|ethic|deceiv|decepti|disrespect|lie|lying|hurt other|hurting|harm other|regret|feel sorry|say sorry|be sorry|feels sorry|concern for|feel bad|consequen|doesnt care|dont care|dosent care|not care|not caring|no care|criminal|crime|without caring|hurts p|hurt p"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:rewards?|shy|introver\\w*|quiet|anxious|avoid\\w* (people|social|others|parties|being|social events)|(likes?|wants?|prefers?) (to be |being )?alone)|\\b(dont|doesnt|not) (like|want to be around|enjoy|being|talk|talking|want) (to )?(people|others|social|being social|socializ\\w*|around)|\\bnot (being )?social\\b|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(strong|lots? of|too much|extreme|deep|very) (guilt\\w*|remorse|empathy)|follow\\w* (the |all )?(rules|laws?))|(?<!\\b(not|never|no|without|doesnt|dont|cant|cannot|little|rarely|lack of|unable to|less|doesn) (\\w+ ){0,2})\\b(feels?|feeling) (very |too |so |really )?(guilt\\w*|remors\\w*|bad|sorry)|\\bcar(e|es|ing) (\\w+ ){0,3}(social\\w*|parties|friends|events|too much)"
    },
    {
      "id": 26,
      "video": 7,
      "q": "What are the main signs of borderline personality disorder?",
      "a": "Unstable emotions and relationships, impulsive behavior, and an unsure sense of self.",
      "right": "Unstable emotions, relationships, and sense of self",
      "wrong": [
        "No regard for others' rights and little guilt",
        "An inflated sense of self-importance",
        "Two or more separate personalities"
      ],
      "word": "UNSTABLE",
      "clue": "Borderline personality disorder involves ___ emotions and relationships",
      "keywords": [
        "unstable|unstabel|instab|emotion|relationship|realtionship|impuls|mood|reckless|identity|sense of self|abandon|who they are|volatil|self destruct|regulat|self harm|self image|clingy|up and down|hot and cold|dont know who"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:inattent\\w*|hyperactiv\\w*|focus\\w*|multiple|two or more|separate personal\\w*|identities|personalities|self import\\w*|better than|halluc\\w*|schizo\\w*|mania|manic|alters)|^(very |having )?stable|\\b(have|has|are|with) (very )?stable|\\b(no|without|lack of) (any )?emotion"
    },
    {
      "id": 27,
      "video": 7,
      "q": "Leo thinks he is more important than everyone, expects special treatment, and cannot feel for others. Which personality disorder fits best?",
      "a": "Narcissistic personality disorder.",
      "right": "Narcissistic",
      "wrong": [
        "Antisocial",
        "Borderline",
        "Obsessive-compulsive"
      ],
      "word": "NARCISSISM",
      "clue": "An exaggerated sense of self-importance is a sign of ___",
      "keywords": [
        "narcis|narsis|narcas|narsas|narccis|narcc|narciss|narcist|narcass|narss|narsic|narcis|nacis|narisi"
      ],
      "reject": "\\bnot (a )?nar|\\bvulnerab"
    },
    {
      "id": 28,
      "video": 7,
      "q": "What are the main signs of ADHD?",
      "a": "Trouble paying attention, acting on impulse, and being overly active.",
      "right": "Inattention, impulsiveness, and too much activity",
      "wrong": [
        "Trouble communicating and relating to others",
        "Unwanted thoughts and repeated rituals",
        "Periods of mania and periods of depression"
      ],
      "word": "ATTENTION",
      "clue": "A person with ADHD may have trouble paying ___",
      "keywords": [
        "attent|attenion|inatten|atention|attetion|focus|impuls|hyper|fidget|distract|concentrat|sit still|sitting still|stay still|restless|too much energy|lots of energy|high energy|overactiv|over activ|overly activ|too active|very active"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:good (at )?(focus\\w*|attention|concentrat\\w*|paying)|calm|very focused|(can|able to) (easily )?(focus|concentrate|sit still|pay attention)|too much (focus|attention)|relationships?|sense of self|abandon\\w*|rituals?|mania|manic|depress\\w*|halluc\\w*)|\\b(want|seek|need|crav|lov|lik)\\w* (\\w+ )?attention|attention seek|\\b(no|not|isnt|arent|never) (hyper|impuls|distract)|(?<!\\b(not|no|trouble|cant|doesnt|dont|difficulty|hard|hard time|problems?|struggles?|lack of|unable|never|bad at|issues|poor) (\\w+ ){0,2})\\bpay\\w* (close |good |great |full )?attention (well|easily|very)",
      "also": [
        "ENERGY"
      ]
    },
    {
      "id": 29,
      "video": 7,
      "q": "How does autism spectrum disorder mainly affect a child?",
      "a": "It makes it harder to communicate and connect with other people.",
      "right": "It is harder to communicate and relate to others",
      "wrong": [
        "It is harder to sit still and wait for a turn",
        "It causes sudden attacks of intense fear",
        "It causes blackouts and loss of memory"
      ],
      "word": "COMMUNICATE",
      "clue": "Autism spectrum disorder can make it harder to ___ with others",
      "keywords": [
        "communic|comunic|commun|social|relat|interact|connect|talk|speech|speach|languag|speak|eye contact|understand others|understand other people|understand people|reading people|read people|make friends|making friends"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(better|easier|good|great|improv\\w*) (at |to |with )?(\\w+ )?(communicat\\w*|social\\w*|relat\\w*|talk\\w*|speak\\w*))|\\b(no|not|doesnt|dont|isnt|never) (have )?(trouble|problems?|affect|change|impact|effect|harder)|vaccin|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:unstable|sense of self|impulsiv\\w*)|\\b(more social|very social|too social|makes? (it )?easier)"
    },
    {
      "id": 30,
      "video": 7,
      "q": "What does comorbidity mean?",
      "a": "Having two or more psychological disorders at the same time.",
      "right": "Having two or more disorders at the same time",
      "wrong": [
        "Passing a disorder from parent to child",
        "Having a disorder that returns after treatment",
        "Dying because of a psychological disorder"
      ],
      "word": "MULTIPLE",
      "clue": "Comorbidity means having ___ disorders at the same time",
      "keywords": [
        "more than one|more then one|two|multiple|mutiple|several|both|same time|at once|same time|together|another disorder|many|2|simultan|co occur|cooccur|coexist|co exist|along with|alongside|other disorder|another one|additional|another illness|another condition"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:two (people|parents|doctors|personalit\\w*)|only one|just one|death|dying|dies?|mortal\\w*|one after|multiple personalit\\w*|both parents|personalities|identities)|\\bnot (at |having |have )?(the |together|simult|more|two|multiple|several)|\\b(came|comes|come|coming) back|\\bmany times|\\bmany people"
    },
    {
      "id": 31,
      "video": 1,
      "q": "What does the psychoanalytic perspective say causes psychological disorders?",
      "a": "Conflicts from childhood that a person may not be aware of, often about sex or aggression.",
      "right": "Hidden conflicts that began in childhood",
      "wrong": [
        "Rewards and punishments from other people",
        "A problem in the body, such as a tumor",
        "Pressure from society and culture"
      ],
      "word": "CHILDHOOD",
      "clue": "The psychoanalytic perspective traces disorders to conflicts from ___",
      "keywords": [
        "child|unconsc|unconc|uncons|subcon|conflict|hidden|hiden|repress|early life|early exper|early year|sex|aggress|agress|grew up|growing up|kid|the past|your past|their past|persons past|young|when little|were little|was little|id and|inner|upbring"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:rewards?|punish\\w*|brain|hormon\\w*|chemical\\w*|tumou?rs?|body|society|culture|irrational|genes?|genetic\\w*|beliefs?)\\b|^(?!.*(child|conflict|uncons|repress|hidden|past)).*\\bdepress"
    },
    {
      "id": 32,
      "video": 1,
      "q": "What does the humanistic perspective say about people with psychological disorders?",
      "a": "They are responsible for their own behavior, even when it is abnormal. They can make choices and grow.",
      "right": "They are responsible for their own behavior",
      "wrong": [
        "They are driven by conflicts from childhood",
        "They learned to act that way through rewards",
        "They have a medical problem in the brain"
      ],
      "word": "RESPONSIBLE",
      "clue": "The humanistic perspective says people are ___ for their own behavior",
      "keywords": [
        "respons|repsons|resposn|choice|choos|chose|free will|freewill|own action|own behav|own life|in control|control over|can control|control their|accountab|power to change|can change|charge of|self actual|potential|to grow|can grow|growth|decide|decision|their own|in charge|their fault|up to them"
      ],
      "reject": "\\b(not|isnt|arent|never) (\\w+ )?(respons|their fault|accountab|in control|in charge|up to them|their own fault)|\\b(no|cant|cannot|dont have|without|lack|out of their|not have) (\\w+ )?(control|choice|free ?will|respons)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:unconscious|rewards?|punish\\w*|brain|chemical\\w*|genes?|genetic\\w*|childhood|society|culture)\\b"
    },
    {
      "id": 33,
      "video": 3,
      "q": "What do people with social phobia fear?",
      "a": "Being judged or embarrassed by other people. They may stay away from social situations.",
      "right": "Being judged or embarrassed by others",
      "wrong": [
        "Being stuck where no help is near",
        "Touching animals, such as dogs or spiders",
        "Having a serious illness"
      ],
      "word": "JUDGED",
      "clue": "People with social phobia are afraid of being ___ by others",
      "keywords": [
        "judg|juge|juding|embarr|embaras|embaress|embarass|humiliat|social situ|social event|social setting|social gath|social inter|socializ|being social|other people|around people|around ppl|with people|to people|talking|talk to|speaking|in public|others|criticiz|critisiz|criticis|reject|laugh|look stupid|looking stupid|look dumb|parties|what people think|made fun|make fun|making fun|makes fun"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:spiders?|animals?|dogs?|snakes?|escap\\w*|trapped|illness|sick|germs|heights?|flying|(small|tight|closed) spaces?|being alone|hurt\\w* others|harm\\w* others|leav\\w* (the|their) (house|home))\\b"
    },
    {
      "id": 34,
      "video": 3,
      "q": "How does the behavioral perspective explain anxiety disorders?",
      "a": "Anxiety is learned. After bad experiences, a person learns to meet stress with anxiety.",
      "right": "Anxiety is a learned reaction to stress",
      "wrong": [
        "Anxiety comes from an overactive nervous system",
        "Anxiety comes from false thoughts about the world",
        "Anxiety comes from hidden wishes and conflicts"
      ],
      "word": "LEARNED",
      "clue": "The behavioral perspective says that anxiety is a ___ response to stress",
      "keywords": [
        "learn|lern|condition|reinforc|reward|punish|experience|expirience|environ|enviro|envior|associat|taught|teach|consequence|pairing|paired|pick it up|pick up|picked up|picking up|copy|copied|modeling|avoidance|bad event|something bad|bit by|things that happen|connect"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:genes?|genetic\\w*|inherit\\w*|brain|nervous system|thoughts?|beliefs?|thinking|unconscious|childhood conflicts?|chemical\\w*|born with|hormon\\w*)\\b|\\b(not|isnt|never|cant be) (\\w+ )?(learn|condition)|\\bunlearned"
    },
    {
      "id": 35,
      "video": 4,
      "q": "What is dissociative amnesia?",
      "a": "Not being able to recall important memories, with no physical cause. The memories are still there, but they are blocked.",
      "right": "Important memories are blocked but still there",
      "wrong": [
        "Names and faces fade because of old age",
        "Two or more personalities take turns",
        "One hand goes numb with no medical cause"
      ],
      "word": "MEMORY",
      "clue": "In dissociative amnesia, a person has a gap in ___ with no physical cause",
      "keywords": [
        "memor|memmor|forget|forgot|forgeting|remember|rember|remeber|recall|blank|blocks out|block out|blocked out|blocking out|blocks stuff|blocks it|blocks thing|blocks bad|blocks the"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?<!not because of )(?<!not because of a )(?:old age|ag(e)?ing|(are|is|get|gets|getting|got|being) (old|older)|alzheimer\\w*|dementia|brain damage|brain injury|head injury|concussion|(hit|hits|hitting|hurt) (your|their|his|her) head|personalities|identities|new identity|new life|travel\\w*|wander\\w*|leav\\w* home|mov\\w* away|runs? away)\\b|\\b(good|great|perfect|better) memor|\\bremembers? (everything|too much)|\\bnot (forget|losing|lose)|\\b(permanent\\w*|gone forever|erased)\\b",
      "notWith": [
        16
      ]
    },
    {
      "id": 36,
      "video": 5,
      "q": "What is mania?",
      "a": "A long period of extreme joy and energy. A person may also act in reckless ways.",
      "right": "A lasting state of extreme joy and energy",
      "wrong": [
        "A lasting state of deep sadness and tiredness",
        "A short attack of intense fear",
        "A strong urge to repeat the same act"
      ],
      "word": "ENERGY",
      "clue": "During mania, a person feels extreme joy and has a lot of ___",
      "keywords": [
        "high|happy|happi|energ|joy|elat|euphor|excite|exite|hyper|reckless|wild|racing|on top of the world|invincib|overactiv|little sleep|less sleep|no sleep|dont sleep|need sleep|unstoppable|great mood|good mood|amped|opposite of dep|feeling great|feel great|feels great"
      ],
      "reject": "\\b(no|low|lack of|without|less|loss of) (\\w+ )?(energ|happ|joy|excite)|\\bnot (?!just|only|normal|the normal)(\\w+ )?(happ|energ|joy|excite|high)|\\bhigh (\\w+ )?(anxiety|fear|stress|blood)|\\b(switch\\w*|swing\\w*|between|alternat\\w*) .*\\b(lows?|sad\\w*|depress\\w*)|\\bhighs? and lows?|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:panic|rituals?|voices|deep sadness|multiple personalit\\w*)\\b|^(?!.*(high|joy|happ|energ|euph|hyper|excit)).*\\brelat",
      "notWith": [
        18
      ]
    },
    {
      "id": 37,
      "video": 5,
      "q": "What is learned helplessness, which can play a part in depression?",
      "a": "A person comes to believe that nothing they do will change things, so they stop trying.",
      "right": "Giving up because nothing you do seems to matter",
      "wrong": [
        "Acting sad in order to get attention",
        "Counting on parents for food and money",
        "Feeling guilty after hurting someone"
      ],
      "word": "TRYING",
      "clue": "With learned helplessness, a person stops ___ because nothing seems to work",
      "keywords": [
        "give up|gives up|giving up|gave up|given up|giveup|stop try|stops try|stopped try|quit|nothing|nothin|no control|no power|powerless|cant change|cannot change|cant do any|cannot do any|cant control|cant fix|not in control|no matter what|dont try|doesnt try|not try|no point|pointless|cant escape|useless|hopeless|unable to change|out of control|out of their control|out of your control|lack of control|lack control|no way out|wont matter|doesnt matter|dont matter|wont help|even try|not worth trying|dont make a diff|doesnt make a diff|just accept it|failed so many"
      ],
      "reject": "\\b(to get|for|want\\w*|seek\\w*) (attention|sympathy)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:preten\\w*|fak\\w*|lazy|(rely|relies|relying|depend|depends|depending|counts?|counting) on|numb|paraly\\w*)\\b|\\b(not|never|dont|doesnt|refus\\w* to|wont) (give|giving|gives|quit) ?(up|ting)?\\b"
    },
    {
      "id": 38,
      "video": 6,
      "q": "What is the difference between process and reactive schizophrenia?",
      "a": "In process schizophrenia, symptoms build up slowly. In reactive schizophrenia, they start suddenly.",
      "right": "Process starts slowly; reactive starts suddenly",
      "wrong": [
        "Process starts suddenly; reactive starts slowly",
        "Process is inherited; reactive is caused by drugs",
        "Process affects memory; reactive affects movement"
      ],
      "word": "SUDDEN",
      "clue": "Process schizophrenia builds up slowly, but the start of reactive schizophrenia is ___",
      "keywords": [
        "slow|gradual|gradul|graduel|over time|sudden|suden|suddn|quick|fast|rapid|all at once|at once|out of nowhere|abrupt|little by little|builds|build up|step by step|immediate|long time|bit by bit|right away|subtle|overnight|takes time|takes a while"
      ],
      "reject": "\\bprocess\\w*((?!react|\\bnot\\b|isnt|slow|gradu|over time|build|long|little|time|while|subtl).)*\\b(sud+en\\w*|quick\\w*|fast|rapid\\w*|all at once|at once|abrupt\\w*|right away|overnight|immediate\\w*|out of nowhere)(?! (\\w+ ){0,2}react)|\\breact\\w*((?!process|\\bnot\\b|isnt|sud+en|quick|fast|rapid|at once|abrupt|right away|overnight|immed|nowhere).)*\\b(slow\\w*|gradu\\w*|over time|builds?|long time|little by little|bit by bit|subtl\\w*|takes)(?! (\\w+ ){0,2}process)|(?<!\\bprocess.*)\\b(slow\\w*|gradu\\w*) (in|for|with) (the )?react|(?<!\\breact.*)\\b(sud+en\\w*|fast|quick\\w*|rapid\\w*) (in|for|with) (the )?process|\\bno differen|\\bsame thing"
    },
    {
      "id": 39,
      "video": 7,
      "q": "What is a personality disorder?",
      "a": "A fixed, unhealthy pattern of behavior that makes it hard for a person to fit into society.",
      "right": "A fixed way of acting that causes problems in life",
      "wrong": [
        "A split into two or more separate identities",
        "A short time of sadness after a big loss",
        "A sudden fear of one object or situation"
      ],
      "word": "PATTERN",
      "clue": "A personality disorder is a fixed, harmful ___ of behavior",
      "keywords": [
        "pattern|behav|behaiv|act|trait|way of|ways of|the way|inflexib|inflexab|rigid|fixed|stuck|personality|think|long term|lasting|habit|charact|maladap|unable to change|cant change",
        "function|society|societ|problem|harm|unhealth|relationship|maladap|trouble|hard|cant|other|get along|fit in|inflexib|inflexab|rigid|abnormal|norm|interfer|not flexible|doesnt fit|bad|life|lives|living|unable|difficult|distress|impair|weird|social|expect|people"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:multiple|identities|personalities|(two|2) (or more )?(\\w+ )?(person\\w*|ident\\w*|people)|(split|more than one|different person\\w*)|halluc\\w*|voices|fear of|phobia)\\b|\\b(no|without|not) (\\w+ )?(problem|harm|trouble)|\\bshort (time|period|term)|\\b(healthy|helpful|flexible) (pattern|way|behav)(?<!unhealthy \\w+)(?<!not \\w+ \\w+)",
      "notWith": [
        15
      ]
    },
    {
      "id": 40,
      "video": 7,
      "q": "What are neurocognitive disorders, such as Alzheimer's disease?",
      "a": "Disorders with a biological cause that harm memory, thinking, and behavior.",
      "right": "Brain problems that harm thinking and behavior",
      "wrong": [
        "Fears that are learned from bad experiences",
        "Fixed patterns of breaking society's rules",
        "Eating problems tied to worry about weight"
      ],
      "word": "THINKING",
      "clue": "Neurocognitive disorders have a biological cause and harm memory and ___",
      "keywords": [
        "brain|memor|memmor|forget|forgot|remember|rember|think|cognition|cognitive abil|cognitive func|cognitive decl|cognitive prob|cognitive skill|mental abil|mental func|mental decl|dementia|mind|confus|biolog|nerve|reasoning|learn"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:phobias?|fears?|voices|personalities|childhood|learned|weight|mood swings)\\b|\\b(better|good|great|improv\\w*|stronger) (\\w+ )?(memor|think|brain)|\\bmakes? (\\w+ ){1,3}better|\\b(dont|doesnt|not|never|no) (\\w+ )?(affect|harm|hurt|change|effect|involve)",
      "also": [
        "MEMORY"
      ]
    }
  ]
});
