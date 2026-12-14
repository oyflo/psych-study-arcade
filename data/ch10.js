// Chapter 10 questions, written from the professor's slides. Format: SCHEMA.md
window.registerChapter({
  "num": 10,
  "title": "Social Psychology",
  "source": "From the Chapter 10 slides and their notes.",
  "parts": [
    "Attitudes and persuasion",
    "Judging other people",
    "Prejudice",
    "Attraction and love",
    "Groups and conformity",
    "Compliance and obedience",
    "Aggression and helping"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "What are the three components (parts) of an attitude?",
      "a": "Cognitive (what you believe), affective (what you feel), and behavioral (how you act).",
      "right": "Beliefs, feelings, and actions",
      "wrong": [
        "Passion, intimacy, and commitment",
        "Speaker, message, and audience",
        "Stereotype, prejudice, and bias"
      ],
      "word": "FEELINGS",
      "clue": "An attitude is made of beliefs, ___, and actions",
      "keywords": [
        "cognit|cognat|belief|believ|beleif|belive|think|thought|idea|mental|mind|opinion|head|thout|thot|thougt",
        "affect|affact|effectiv|emotion|feel",
        "behav|behaiv|act|doing|what you do|what we do"
      ],
      "also": [
        "BELIEF"
      ],
      "reject": "\\bcognit\\w*( part| component)? (is|are|means) (your |the |how you )?(feel|emotion|act)|\\baffect\\w*( part| component)? (is|are|means) (your |the |what you |how you )?(belie|think|thought|act)"
    },
    {
      "id": 2,
      "video": 1,
      "q": "In Leon Festinger's theory, what is cognitive dissonance?",
      "a": "The uncomfortable feeling you get when your beliefs and your behavior do not match.",
      "right": "Discomfort from beliefs and actions that clash",
      "wrong": [
        "Comfort from beliefs and actions that agree",
        "Liking something more because you see it often",
        "Blaming a person and not the situation"
      ],
      "word": "DISCOMFORT",
      "clue": "Cognitive dissonance is the ___ you feel when your actions go against your beliefs",
      "keywords": [
        "conflict|clash|contradict|contredict|inconsist|match|against|agree|line up|fit|oppos|consisten|hypocri|holding two|hold two|two belie|two idea|two thought|two differ|discomfort|uncomfort|tension|uneas|one thing|but do|do something else|dont believe|know is|know its|align|odds with|of sync|in sync|feel bad about|feel bad because|and feel bad|guilt|torn"
      ],
      "reject": "^(?!.*(\\bnot\\b|\\bdont|\\bdoesnt|\\barent|\\bdidnt|\\bisnt|uncomf|discomf|mismatch|conflict|unpleas|fail|tension|want|never)).*\\b(match\\w*|agree\\w*|fits?|line\\w* up|comfort\\w*|consisten\\w*|align\\w*|in sync)\\b|\\bagainst each other\\b|\\b(between|with) (two |other |different |some |your )?(people|person|groups?|friends?|someone)|\\b(repress\\w*|memor(y|ies)|forget\\w*)\\b|\\b(two|other|some) (people|persons|friends|groups)\\b|^(a |the )?(conflict|disagreement)s?$"
    },
    {
      "id": 3,
      "video": 1,
      "q": "Maya believes smoking is harmful, but she smokes anyway and it bothers her. What is one way she could reduce this dissonance?",
      "a": "She could quit smoking, change her belief, or add a new belief that makes smoking seem okay.",
      "right": "Quit, or change what she believes about smoking",
      "wrong": [
        "Keep smoking and dwell on how harmful it is",
        "Smoke more and hide it from her friends",
        "Remind herself daily that she is doing harm"
      ],
      "word": "QUIT",
      "clue": "To make her actions fit her belief, Maya could ___ smoking",
      "keywords": [
        "quit|stop|give up|giving up|gave up|chang|smoke less|smoking less|cut down|cut back|cutting|convinc|justif|excuse|rationali|tell herself|telling herself|say|believe it|believe that it|believing|think its|smoking is|thinking its|that bad|not bad|isnt bad|so bad|not harmful|isnt harmful|wont hurt|doesnt hurt|not hurt|new belief|reason|match|downplay|persuad|dont smoke|not smoke|get rid|vape|patch|switch|deny|denial|healthy in|worth it|throw|threw|decide|the way she believes|like she believes|not really|never smoke"
      ],
      "reject": "change nothing|^smoking is (bad|harmful)|chang\\w* her (friends|clothes)|\\b(not|dont|doesnt|never|without) (chang|quit|stop)\\w*|(keep|continue) (smoking )?(believing|thinking)( that)? (its|it is|smoking is) (bad|harmful)|\\b(believ\\w*|say\\w*|decid\\w*|remind\\w* herself|tell\\w* herself) (its|it is|that its|that it is|that smoking is|smoking is) (very |really |so )?(bad|harmful|wrong|unhealthy|deadly)\\b(?!.*(stop|quit))"
    },
    {
      "id": 4,
      "video": 1,
      "q": "An ad shows a famous singer and catchy music but gives no real facts, and you buy the product anyway. Which route to persuasion worked on you?",
      "a": "The peripheral route. Surface cues won you over, not careful thinking about the arguments.",
      "right": "The peripheral route",
      "wrong": [
        "The central route",
        "The normative route",
        "The informational route"
      ],
      "word": "PERIPHERAL",
      "clue": "Being won over by looks and music, not facts, is the ___ route",
      "keywords": [
        "periph|perph|perpih|pheriph|perifer|parif|pariph|preiph|preriph|perriph|peripri|perheral|superficial|surface cue"
      ],
      "reject": "^(the |a |its |it is |it was )*central|\\b(not|isnt|wasnt) (the )?p[ae]r|^(?!.*\\b(not|instead|rather|no|unlike|than|would|is when|needs?|means)\\b).*\\bcentral"
    },
    {
      "id": 5,
      "video": 2,
      "q": "What is the difference between a trait attribution and a situational attribution?",
      "a": "A trait attribution says the cause is the person's own qualities. A situational attribution says the cause is the circumstances around them.",
      "right": "Trait blames the person; situational blames the circumstances",
      "wrong": [
        "Trait blames the circumstances; situational blames the person",
        "Trait is about groups; situational is about one individual",
        "Trait explains good acts; situational explains bad acts"
      ],
      "word": "ENVIRONMENT",
      "clue": "A situational attribution points to the ___ as the cause",
      "keywords": [
        "person|charact|inside|in you|in them|intern|within|who they are|who you are|who someone is|abilit|qualit|themsel|yoursel|inner|disposition|self|natur|the individual|what theyre like|about them|about you|how they are|how someone is|just like that|that way",
        "outside|extern|enviro|enviorn|envirn|circumstan|surround|happen|around|context|event|condition|going on|situation|setting|outer"
      ],
      "reject": "\\btrait((?!situat|\\bnot\\b|rather|instead|\\bvs\\b|other|second|intern|person|while|charact).){0,60}(outside|external|environment|circumst|surround)|\\bsituat\\w*((?!trait|\\bnot\\b|rather|instead|\\bvs\\b|other|outside|extern|environ|around|circum|while|setting|happen).){0,40}(internal|inside|personality|within|character)|^(extern\\w*|outside|environment\\w*)( and| vs| versus)? (intern|inside|person)|\\bsame thing\\b"
    },
    {
      "id": 6,
      "video": 2,
      "q": "What is the fundamental attribution error?",
      "a": "Explaining other people's behavior by their personality and overlooking the situation they are in.",
      "right": "Blaming someone's personality and overlooking the situation",
      "wrong": [
        "Blaming the situation and overlooking someone's personality",
        "Taking credit for success and blaming others for failure",
        "Thinking that all members of another group are alike"
      ],
      "word": "PERSONALITY",
      "clue": "We blame someone's ___ and forget about the situation",
      "keywords": [
        "person|trait|charact|who they are|who someone is|internal|disposition|kind of|situation|circumst|environ|external|outside factor|context|going through|whats going on|what is going on|what happened|without knowing|jerk|lazy|rude|clumsy"
      ],
      "notWith": [
        5
      ],
      "reject": "\\b(blam|credit|rely|attribut|overestimat|overus|focus|explain|judg|point|weight|emphasi\\w|overemphasi\\w)\\w*\\b(?! error)((?!person|trait|charact|\\bnot\\b|instead|rather|over|\\bthan\\b|ignor|under|who |forget|without|intern|dispos|and ).){0,45}(situation|circumst|environ|outside|external|weather)|\\b(success\\w*|succeed\\w*|failures?|fail)\\b(?! to)|\\b(ignor|overlook|underestimat|forget)\\w*((?!situat|circum|environ|context).){0,25}(personality|trait|charact)|\\b(all|everyone)( \\w+){0,5} (alike|the same)\\b|\\b(situation|environment)\\w*( \\w+){0,4} (instead of|rather than|not|over|more than)( \\w+){0,3} (person|trait|charact)"
    },
    {
      "id": 7,
      "video": 2,
      "q": "You say you sped because you were late, but you say a stranger sped because he is reckless. Which bias describes judging yourself and others this differently?",
      "a": "The actor-observer bias. We notice the situation for our own actions but blame other people's traits for theirs.",
      "right": "Actor-observer bias",
      "wrong": [
        "In-group bias",
        "Confirmation bias",
        "Out-group homogeneity bias"
      ],
      "word": "OBSERVER",
      "clue": "Judging your own acts by the situation but others by traits: actor-___ bias",
      "keywords": [
        "actor|acter|observer|obsever|observor"
      ],
      "notWith": [
        6,
        8
      ],
      "reject": "\\bnot (the )?actor"
    },
    {
      "id": 8,
      "video": 2,
      "q": "A student says she aced one test because she is smart, but failed the next one because it was unfair. Which bias is this?",
      "a": "The self-serving bias. We credit ourselves for successes and blame the situation for failures, which protects self-esteem.",
      "right": "Self-serving bias",
      "wrong": [
        "Actor-observer bias",
        "In-group bias",
        "Fundamental attribution error"
      ],
      "word": "SERVING",
      "clue": "Taking credit for wins but not for losses: self-___ bias",
      "keywords": [
        "serving|self serv|selfserv|self surv"
      ],
      "reject": "\\bnot (the )?self"
    },
    {
      "id": 9,
      "video": 3,
      "q": "What is the difference between prejudice and discrimination?",
      "a": "Prejudice is an attitude: judging people by their group. Discrimination is the action: treating them unfairly because of it.",
      "right": "Prejudice is an attitude; discrimination is an action",
      "wrong": [
        "Prejudice is an action; discrimination is an attitude",
        "Prejudice is learned; discrimination is inborn",
        "Prejudice is about race; discrimination is about gender"
      ],
      "word": "ACTION",
      "clue": "Prejudice is an attitude; discrimination is an ___",
      "keywords": [
        "attitude|atitude|belie|beleif|think|thought|feel|judg|opinion|mind|idea|mental|bias|view|stereotyp|emotion|assum|dislik|hate|head|act on prej|acting on prej|because of prej|because of a prej|because of their prej|discrimination is prejudice in",
        "act|behav|treat|treet|doing|what you do|do something|exclu|deny|denying|showing it|carry|let them|leaving out"
      ],
      "reject": "(?<!\\bis )(?<!\\bmeans )\\bprejudic\\w*((?!discrim|\\bnot\\b|\\bbelie|attitud|think|thought|feel|judg|opinion|idea|bias|view|before).){0,40}(action|acting|\\bacts?\\b|behav|treat|what (you|we|they|people) do)|\\bdiscriminat\\w*((?!prejud|\\bnot\\b|\\bacti|\\bacts?\\b|behav|treat).){0,40}(attitude|belief|believing|feeling|thought|thinking|opinion)(?!.*(\\bact|treat|behav))|\\bdiscriminat\\w* (is |means )?((?!prejud|\\bacti|\\bacts?\\b|behav|treat).){0,40}(attitude|belief|feeling|thought|thinking|opinion)\\w* (and |while |but )?prejud"
    },
    {
      "id": 10,
      "video": 3,
      "q": "What is stereotype threat?",
      "a": "The fear of proving a negative stereotype about your own group true. The stress can make you perform worse.",
      "right": "Fear of confirming a bad stereotype about your own group",
      "wrong": [
        "Fear of people from a group you know little about",
        "A threat made against someone because of their group",
        "Seeing all the members of another group as alike"
      ],
      "word": "CONFIRM",
      "clue": "Worry that you will ___ a bad stereotype about your own group",
      "keywords": [
        "confirm|conferm|prove|proving|live up|living up|fulfil|perform|fit the stereo|fit a stereo|fitting|match the stereo|worse|come true|comes true|coming true|making it true|make it true|stereotype true|be judged|being judged|get judged|judged by|fear|worr|anxi|nervous|afraid|scared|pressure|stress|become the stereo|becoming the stereo|mess up|messes up|messing up|do bad|does bad|doing bad|do poor|does poor|doing poor|choke|hurts your|hurts their|self fulfil"
      ],
      "reject": "\\b(fear|afraid|scared|nervous|worr\\w*|anxi\\w*)( \\w+)? (of|about|around) (the )?(people|a group|groups|strangers|(other|another|different|certain) (people|groups?|races?|cultures?))(?!.*(judg|think|stereotyp|see |view))|\\b(do|does|doing|perform\\w*) better\\b|\\bbeliev\\w* (that )?(the |a |in )?stereotyp|\\b(improv|boost)\\w*|\\b(threaten\\w*|attack\\w*) (someone|people|others|a person)|^(?!.*(confirm|prov|fit|worr|anxi|perform|judg)).*\\bviolen"
    },
    {
      "id": 11,
      "video": 3,
      "q": "Teacher Jane Elliott told her class that children with one eye color were better than the others. What did this exercise show about prejudice?",
      "a": "Prejudice can be taught, and it can form fast. Within hours the children were treating each other badly.",
      "right": "It can be taught, and it can form very quickly",
      "wrong": [
        "It is inborn and cannot be changed",
        "It takes many years to develop",
        "It is found only in adults, not children"
      ],
      "word": "TAUGHT",
      "clue": "Elliott's eye color exercise showed that prejudice can be ___",
      "keywords": [
        "learn|lern|taught|tought|teach|quick|fast|hours|easy|easi|creat|form|made|rapid|one day|a day|soon|anyone|anybody|arbitrar|random|small differ|no reason|for nothing|meaningless|environment|influenc|develop|instill|started|starts|not born|arent born|isnt natural|not natural|social|pick up|picked up|picks up|are told|were told|when told|from what|from others|from adults|from parents|not from birth|not something|isnt inborn|not inborn|nt take long|not take long"
      ],
      "reject": "^(?!.*\\b(not|isnt|arent|no one|nobody|rather|instead|nobodys)\\b).*\\b(born|inborn|innate|genetic\\w*|instinct\\w*|natural)\\b|(?<!nt )(?<!not )takes? (many |a lot of |several )?(years|time|long|a long)|\\bslow|\\b(cannot|cant|never|dont|doesnt|didnt|not|isnt|wont)( be| really| actually)? (learn|teach|taught|form|creat|develop|easy|easily|quick|made|influenc)|\\b(hard|difficult) to (creat|form|teach|learn|start)|\\b(is|are) (found )?only in adults|\\bonly adults"
    },
    {
      "id": 12,
      "video": 3,
      "q": "What is in-group bias?",
      "a": "Favoring the groups you belong to over other groups.",
      "right": "Favoring your own group over others",
      "wrong": [
        "Favoring other groups over your own",
        "Seeing all members of another group as alike",
        "Blaming another group when things go wrong"
      ],
      "word": "FAVOR",
      "clue": "In-group bias: we ___ the groups we belong to",
      "keywords": [
        "our own|own group|their own|ones own|prefer|perfer|favor|favour|belong|we are in|were in|youre in|you are in|theyre in|they are in|youre a part|youre part|are part|their group|my group|ur group|better|us vs|us versus|us over|us and them|loyal|side with|similar to|same group|like you|than the other|own team|our team"
      ],
      "reject": "\\b(all|everyone)( \\w+){0,5} (alike|the same)\\b|\\b(prefer|perfer|favou?r|lik|lov)\\w* (the |people (in|from) |members of )*(other|another|different|out ?group|outsiders)|\\b(own|your|our|their) group (is|are|as) (worse|inferior|less|bad)|\\b(other|out) ?(groups?|schools?|teams?|people|countr\\w*)( \\w+){0,3} (are|is|as) better|\\bagainst (your|our|their) own|\\bscapegoat|^(?!.*(favor|favour|prefer|better)).*\\bblam"
    },
    {
      "id": 13,
      "video": 3,
      "q": "In Sherif's Robbers Cave study, what made two groups of boys at a summer camp turn against each other?",
      "a": "Competition. The groups had to compete against each other for prizes.",
      "right": "Competing against each other for prizes",
      "wrong": [
        "Working together on shared problems",
        "Being told lies about the other group",
        "Being kept apart for the whole summer"
      ],
      "word": "COMPETITION",
      "clue": "In the Robbers Cave study, ___ for prizes led to prejudice",
      "keywords": [
        "compet|compit|compat|conflict over|fight over|fighting over|fought over|prize|troph|contest|games|tourn|resource|rival|against each other for|scarce|limited|win|battl|pitted|reward|sports"
      ],
      "reject": "^(?!.*(compet|compit)).*(cooperat|shared goal|work\\w* together|common goal|superordinate)|\\b(no|without|not|lack of) (any )?compet|\\bnot (the )?compet"
    },
    {
      "id": 14,
      "video": 3,
      "q": "What is a superordinate goal, and why can it reduce prejudice?",
      "a": "A goal that both groups want but can reach only by working together. It turns two groups into one team.",
      "right": "A goal that two groups can reach only by working together",
      "wrong": [
        "A prize that two groups must compete to win",
        "A goal that matters to only one of the groups",
        "A rule that keeps two rival groups apart"
      ],
      "word": "TOGETHER",
      "clue": "A superordinate goal makes rival groups work ___",
      "keywords": [
        "both|togeth|cooperat|coperat|coopor|share|common|team|each other|eachother|mutual|same goal|joint|everyone|everybody|all want|collab|unite|unit|help of|become one|as one|into one|need the other|help from|work with"
      ],
      "reject": "^(?!.*(cooperat|together|instead|rather|\\bnot\\b|common|shared|share|team)).*(compet|against each|\\bbeat)|\\b(both|two|all|groups?)( \\w+){0,3} (compete|fight|battle)\\b|\\b(beat\\w*|defeat\\w*) (the |an )?other|\\b(keeps?|keeping) (\\w+ ){0,4}apart|\\bonly one\\b"
    },
    {
      "id": 15,
      "video": 4,
      "q": "You did not care for a new song at first, but after hearing it every day you start to like it. What is this effect called?",
      "a": "The mere exposure effect. Meeting something again and again tends to make us like it better.",
      "right": "The mere exposure effect",
      "wrong": [
        "The matching hypothesis",
        "The bystander effect",
        "Balance theory"
      ],
      "word": "EXPOSURE",
      "clue": "Liking something more just because you meet it often: the mere ___ effect",
      "keywords": [
        "expouser|expos|familiar"
      ],
      "reject": "expos\\w* therap|\\bnot (the )?(mere )?expos"
    },
    {
      "id": 16,
      "video": 4,
      "q": "What are the three components of love in Sternberg's triangular theory?",
      "a": "Passion (physical longing), intimacy (closeness), and commitment (deciding to stay).",
      "right": "Passion, intimacy, and commitment",
      "wrong": [
        "Similarity, proximity, and attraction",
        "Beliefs, feelings, and actions",
        "Trust, honesty, and respect"
      ],
      "word": "PASSION",
      "clue": "Sternberg's triangle of love: intimacy, commitment, and ___",
      "keywords": [
        "passion|pashion|passon|physical|attraction|lust|arous|sexual|desire",
        "intim|intam|intem|itim|close|bond|emotional support|emotional connect|friendship|sharing",
        "commit|comit|staying|loyal|dedicat"
      ],
      "also": [
        "INTIMACY"
      ]
    },
    {
      "id": 17,
      "video": 4,
      "q": "An older couple feel very close and are committed for life, but the passion has faded. Which type of love is this in Sternberg's theory?",
      "a": "Companionate love: intimacy plus commitment, without passion.",
      "right": "Companionate love",
      "wrong": [
        "Consummate love",
        "Romantic love",
        "Fatuous love"
      ],
      "word": "INTIMACY",
      "clue": "Companionate love = commitment + ___, with no passion",
      "keywords": [
        "compan|comanion|compnion|copanion|conpanion|campan|componion"
      ],
      "reject": "\\bnot (a )?compan"
    },
    {
      "id": 18,
      "video": 5,
      "q": "In Asch's line study, everyone else in the room gave an answer that was clearly wrong. What did many of the real subjects do?",
      "a": "They conformed and gave the same wrong answer, at least some of the time.",
      "right": "Went along with the group and gave the wrong answer",
      "wrong": [
        "Told the others that they were wrong",
        "Refused to answer any more questions",
        "Asked to give their answers in private"
      ],
      "word": "CONFORMED",
      "clue": "Many of Asch's subjects ___ to the group's wrong answer",
      "keywords": [
        "conform|comform|confirm|went along|go along|goes along|going along|gone along|agreed|agree with|follow|same wrong|same answer|same incorrect|same thing|same line|same one|gave the wrong|gave a wrong|gave wrong|wrong answer too|wrong answer as well|also|chose the wrong|choose the wrong|picked the wrong|pick the wrong|said the wrong|copied|copy|fit in|with the group|with everyone|with them|with the others|matched|gave in|give in|caved|pressure|changed their|said what everyone|wrong one|went with the|went with what|the same as|incorrect answer|incorrect one|said it too|wrong thing|influenced"
      ],
      "reject": "\\b(did not|didnt|dont|do not|never|refused to|refuse to|wouldnt|would not) (\\w+ )?(conform|agree|go along|follow|copy|give in|cave|match|change)\\w*(?!.*(but|went along|still|anyway|conform|gave the))|\\bignored\\b|\\b(stuck|stayed|stood) (with|by|to|up)(?! the (group|wrong))|\\b(gave|said|chose|picked) the (right|correct)(?!.*(but|alone))|^(they )?(told|corrected|argued|disagreed|spoke up|refused)\\b"
    },
    {
      "id": 19,
      "video": 5,
      "q": "What is the difference between normative and informational conformity?",
      "a": "Normative: you go along to fit in and be liked. Informational: you go along because you think the group is right.",
      "right": "Normative is to be liked; informational is to be right",
      "wrong": [
        "Normative is to be right; informational is to be liked",
        "Normative is for children; informational is for adults",
        "Normative is by force; informational is by choice"
      ],
      "word": "LIKED",
      "clue": "Normative conformity: you go along because you want to be ___",
      "keywords": [
        "liked|be like|like you|fit|accept|approv|belong|reject|left out|popular|get along|stand out|standing out|odd one|outcast|be part|embarras|peer pres|social|acept|judged|cool|weird|made fun|please|dont really|dont agree|dont actually|pretend",
        "right|correct|accura|knows more|know more|knows better|know better|unsure|not sure|uncertain|dont know|doesnt know|not know|isnt sure|arent sure|truly|actual|believ|belive|convinc|think|evidence|confus|the answer|expert|really agree|knowledge|facts|attitude change|need info|for info"
      ],
      "reject": "\\bnormative((?!inform|\\bnot (?!sure)|\\beven\\b|\\bfit|liked|accept|wrong|belong|approv|please).){0,60}(right|correct|unsure|not sure|uncertain|truly|actually believe|knows? (more|better|the))|\\binformational((?!norm|right|correct|unsure|\\bnot |wrong|know|believ|think|answer|\\bsure).){0,60}(\\bfit|liked|accepted|approval|belong|popular)"
    },
    {
      "id": 20,
      "video": 5,
      "q": "In Zimbardo's prison study, students acting as guards seemed to stop being themselves and treated prisoners cruelly. What is it called when people in a group lose their sense of who they are?",
      "a": "Deindividuation. People in a group lose their sense of self and stop following their own inner rules.",
      "right": "Deindividuation",
      "wrong": [
        "Groupthink",
        "Pluralistic ignorance",
        "Diffusion of responsibility"
      ],
      "word": "IDENTITY",
      "clue": "Deindividuation: losing your sense of personal ___ in a group",
      "keywords": [
        "deindiv|de indiv|deindav|diindiv|dindivid|dehindiv|deinduv|deinvid|deindv|individuation|individuality|unindivid"
      ],
      "reject": "\\bnot (a )?deindiv"
    },
    {
      "id": 21,
      "video": 5,
      "q": "What is groupthink?",
      "a": "When a group cares more about agreeing than about making a good choice, so it does not weigh other options.",
      "right": "A group wants agreement so much that it decides badly",
      "wrong": [
        "A group weighs every option and decides well",
        "A group gets so large that no one offers help",
        "A group decides by having its members compete"
      ],
      "word": "AGREEMENT",
      "clue": "In groupthink, the group wants ___ more than it wants a good decision",
      "keywords": [
        "agree|harmon|consensus|concensus|same page|the boat|unity|cohes|along|other option|alternativ|bad decision|poor decision|bad choice|poor choice|worse decision|dumb decision|decides bad|one speaks|nobody speaks|question|speak up|speaks up|say anything|one decision|one idea|peace|conform|unanim|other idea|other view|think the same|thinks the same|thinking the same|think alike|critical|weigh|speak out|speaks out|same idea|doubt|stop thinking|all options|all the options|objection|dissent|consider|wanting to fit|same way|fixat|quiet"
      ],
      "reject": "^(?!.*\\b(not|instead|than|without|rather|dont|doesnt|less|poor|bad|over|worse|fail\\w*|no)\\b).*\\b(better|smart\\w*|great|good|best) (decision|idea|choice|solution)|^(?!.*\\b(not|without|dont|doesnt|fail\\w*|never|instead|stop\\w*|no|no one|rather|didnt|than)\\b).*\\b(weigh|consider|discuss|look|share)\\w* (at )?(all|every|many|both|each|different|other|pros|the pros|lots)\\b|\\b(cant|cannot|unable to|never|dont|doesnt|not)( all| ever)? agree(?!.*(quiet|silent|pretend|along|speak|say|even))(?<!even if they dont agree)(?<!even though they dont agree)|brainstorm|^disagree|\\b(lots|tons|a lot|plenty) of (\\w+ )?ideas|\\b(no one|nobody) agrees"
    },
    {
      "id": 22,
      "video": 6,
      "q": "What is the difference between compliance and obedience?",
      "a": "Compliance is saying yes to a request. Obedience is following an order, often from someone in authority.",
      "right": "Compliance follows a request; obedience follows an order",
      "wrong": [
        "Compliance follows an order; obedience follows a request",
        "Compliance is done in groups; obedience is done alone",
        "Compliance is inborn; obedience is learned in school"
      ],
      "word": "REQUEST",
      "clue": "Compliance is giving in to a ___; obedience is giving in to a demand",
      "keywords": [
        "ask|favor|choice|optional|want|volunt|suggest|agree|choose|say no|refuse|willing|reques",
        "order|command|comand|demand|authori|athori|boss|told|have to|must|in charge|power|instruct|force|rule"
      ],
      "reject": "\\b(compliance|complying|comply)((?!obe|request|\\bask|\\bnot\\b|favor|choice|agree|want|volun|suggest|willing|choos).){0,50}(order|demand|command|authority|have to|force)|\\b(obedience|obeying|obey)((?!compl|order|demand|command|author|\\bnot\\b|told|have to|must|force|boss|rule).){0,50}(request|asked|asks|favor|choice|suggest)(?!.*(author|order|demand))|\\bsame thing\\b"
    },
    {
      "id": 23,
      "video": 6,
      "q": "A salesperson gets you to agree to a small request first, then asks for a much bigger one. What is this technique called?",
      "a": "The foot-in-the-door technique. People like to act consistently, so one yes leads to another.",
      "right": "Foot-in-the-door",
      "wrong": [
        "Door-in-the-face",
        "Mere exposure",
        "Central route"
      ],
      "word": "FOOT",
      "clue": "Small request first, then a big one: ___-in-the-door",
      "keywords": [
        "foot|feet in"
      ],
      "reject": "foot (in|to) (the |your |ur )?face|\\bnot (the )?foot|^(the |its |it is )*door (in|to)"
    },
    {
      "id": 24,
      "video": 6,
      "q": "A friend asks to borrow $500. You say no, so she asks for $20 and you say yes. Which compliance technique is this?",
      "a": "The door-in-the-face technique. After a huge request, a smaller one seems reasonable.",
      "right": "Door-in-the-face",
      "wrong": [
        "Foot-in-the-door",
        "Mere exposure",
        "Central route"
      ],
      "word": "FACE",
      "clue": "Huge request first, then a small one: door-in-the-___",
      "keywords": [
        "face"
      ],
      "reject": "foot (in|to) (the |your |ur )?face|\\bnot (the )?door in|^(?!.*\\b(not|unlike|instead|opposite)\\b).*\\bfoot in|^(the |its |it is )*foot|\\bface to face"
    },
    {
      "id": 25,
      "video": 6,
      "q": "In Milgram's study, an experimenter told people to give a learner stronger and stronger electric shocks. What did most of them do?",
      "a": "They obeyed. About 65% went all the way to the highest level, though the shocks were not real.",
      "right": "Obeyed all the way to the highest level",
      "wrong": [
        "Refused to give even the first shock",
        "Stopped as soon as the learner complained",
        "Asked to trade places with the learner"
      ],
      "word": "OBEYED",
      "clue": "About 65% of Milgram's subjects ___ all the way to the end",
      "keywords": [
        "obey|obei|obay|obed|nt stop|not stop|nt refuse|not refuse|nt quit|kept going|keep going|kept on|continu|all the way|65|450|highest|max|kept shock|keep shock|kept giving|keep giving|follow|listen|did it|did so|went along|did what|do what|comply|complie|gave the shock|gave them|gave shock|give the shock|shocked the|to the end|high level|went through|increas|turned it up|higher|did as|lethal|deadly|did everything|pressing|pushing|stronger shock|as told|were told"
      ],
      "reject": "^(most |they |people |the |many |majority |of |them |participants |subjects |almost |all |everyone |just |quickly )*(refus|stopp|stop\\b|quit|disobey|walked|said no|left|would not|wouldnt)|^(most |they |people |the |many |majority |of |them |participants |subjects |almost |all )*(didnt|did not) (?!(\\w+ )?(stop|refus|quit|question|hesitat|disob|want|like|feel|say no|fight))|\\bdisobey|\\b(few|no one|nobody|none|hardly any|almost none)( \\w+){0,4} (obey|continu|went all|kept|follow)|\\brefused to (obey|follow|listen|continu|give|shock|do)(?<!few refused to \\w+)"
    },
    {
      "id": 26,
      "video": 7,
      "q": "What is the difference between instrumental and hostile aggression?",
      "a": "Instrumental aggression harms someone as a way to get something else. Hostile aggression comes from anger and is meant to hurt.",
      "right": "Instrumental is to reach a goal; hostile is to cause pain",
      "wrong": [
        "Instrumental is to cause pain; hostile is to reach a goal",
        "Instrumental uses weapons; hostile uses only words",
        "Instrumental is in groups; hostile is by one person"
      ],
      "word": "GOAL",
      "clue": "Instrumental aggression is a way to reach a ___; hostile aggression is only meant to hurt",
      "keywords": [
        "goal|get|gain|want|purpose|reward|achiev|means to|money|obtain|something else|benefit|reason|planned|objective|tool|result|getting|calculated|strateg|accomplish",
        "anger|angry|hurt|harm|mad|rage|emotion|pain|injur|hate|upset|to be mean|impuls|out of spite|damage|cruel|hatred"
      ],
      "reject": "\\binstrumental((?!hostil|goal|\\bget|gain|want|achiev|reward|\\bnot\\b|something|purpose|money|obtain|reason|means to|planned|accompl|benefit|isnt|doesnt|arent).){0,50}(anger|angry|\\bmad\\b|rage|hate|emotion|to hurt|pain)(?! (is|are|would be) hostile)|\\bhostile((?!instrum|hurt|harm|anger|angry|\\bmad\\b|pain|\\bnot\\b|no |without|rage|emotion|hate).){0,50}(goal(?!.{0,15}(hurt|harm|pain))|get something|gain|reward|money|obtain)"
    },
    {
      "id": 27,
      "video": 7,
      "q": "In Bandura's Bobo doll study, children saw an adult hit a doll. What did the study show about aggression?",
      "a": "Children can learn aggression just by watching someone else and then copying it.",
      "right": "Children can learn it by watching others",
      "wrong": [
        "Children are born with a fixed amount of it",
        "Children learn it only if they are rewarded",
        "Children lose it after watching it happen"
      ],
      "word": "IMITATE",
      "clue": "Bandura's study: children ___ the aggression they see",
      "keywords": [
        "learn|lern|imitat|immitat|copy|copi|copp|model|observ|watch|seeing|see it|see others|they see|mimic|monkey see|repeat|did the same|do the same|act like|acted like|influenc|taught|same thing|how adults|way adults|act how|act the way"
      ],
      "reject": "^(?!.*\\b(not|isnt|arent|rather|instead)\\b).*\\b(born|inborn|innate|genetic\\w*|instinct\\w*|natural)\\b|\\b(dont|doesnt|didnt|does not|do not|did not|never|cant|cannot) (learn|imitat|copy|mimic|affect|influenc|repeat)|\\bnot (learned|imitat|copied|influenc|affect)|\\bless aggress|\\b(lose|lost) (it|aggress|their)|\\bcalm|got it out|cathar|\\bonly( \\w+){0,4} (reward|punish|reinforc)|^(?!.*(watch|observ|imitat|copy|copi|model|see|without|\\bnot\\b)).*(reward|reinforc|classical|operant|condition)"
    },
    {
      "id": 28,
      "video": 7,
      "q": "What is the bystander effect?",
      "a": "The more people who are around, the less likely any one of them is to help.",
      "right": "More people watching makes each person less likely to help",
      "wrong": [
        "More people watching makes each person more likely to help",
        "People help members of their own group the most",
        "People copy the aggression that they see in others"
      ],
      "word": "HELP",
      "clue": "Bystander effect: the more people present, the less likely each is to ___",
      "keywords": [
        "less likely|no one|nobody|noone|nt help|less help|fewer|someone else|somebody else|else will|else would|else is|stand by|stands by|standing|just watch|only watch|stand around|just stand|nothing|unlikely|decreas|lower|not to help|not act|not interven|dont interven|doesnt interven|do anything|ignore|reduc|fail to help|not step|less chance|diffus|assume|not likely|goes down|go down|drops|stops people|others will|others would|without help|dont step|no help|chances of help|help less|helps less|less people help|less willing|less inclined|alone|less responsib|inhibit|discourag|hinder|from helping"
      ],
      "notWith": [
        29
      ],
      "reject": "^(?!.*(alone|fewer|less|yourself|smaller|no one)).*more likely (to |they |you |people |someone |will |are |that |somebody |for )*(help|interven|act|step|get help)|\\b(fewer|less) (people|bystanders|witness\\w*)( \\w+){0,5} (less|fewer|not|dont) (likely|help)|\\bgroups? (always|usually) helps?\\b|^(?!.*more likely).*(no one|nobody) (else )?(is )?(around|there)\\b"
    },
    {
      "id": 29,
      "video": 7,
      "q": "The bystander effect happens partly because each person assumes that someone else will take charge. What is this idea called?",
      "a": "Diffusion of responsibility. The duty to help feels spread out over everyone there.",
      "right": "Diffusion of responsibility",
      "wrong": [
        "Pluralistic ignorance",
        "Reciprocity",
        "Deindividuation"
      ],
      "word": "DIFFUSION",
      "clue": "When everyone shares the duty to act, it is a ___ of responsibility",
      "keywords": [
        "diffus|difus|defus|deffus|diffution|spread of respon|shared respon|sharing respon|responsibility diff|spreading of respon"
      ],
      "reject": "\\bnot (the )?dif"
    },
    {
      "id": 30,
      "video": 7,
      "q": "What is altruism?",
      "a": "Helping others without expecting anything back for yourself.",
      "right": "Helping others with no thought of personal gain",
      "wrong": [
        "Helping others so that they will owe you later",
        "Going along with others in order to be liked",
        "Doing what a person in authority tells you to"
      ],
      "word": "REWARD",
      "clue": "Altruism is helping others without expecting a ___",
      "keywords": [
        "help|selfless|unselfish|un selfish|not selfish|sacrific|good deed|others first|put others|putting others|generos|generous|kindness|being kind|caring|care about others|good of others|for others|giving|something nice|something good|nice thing|good thing|doing good|do good|nice to|nice for|good for|for no reward|nothing in return|without expecting|without wanting|expecting nothing|wanting nothing"
      ],
      "reject": "^(?!.*\\b(without|not|no|dont|doesnt|nothing|never|isnt|free|regardless|even|wout|w o|unselfish\\w*|selfless\\w*)\\b).*(reward|to get|(?<!their )(?<!others )(?<!others for their )benefit|\\bpaid\\b|\\bpay|expect|in return|look good|credit|\\bowe|something back|favor back|so (that )?(people|others|they|you) (will |can )?(like|owe|help|think|respect|look|get)|gain something|to gain|for money|want something|feel better about (your|them|one|him|her)sel|you feel good)|\\bonly( \\w+){0,2} (family|friends|your|yourself)|\\b(not|refus\\w*( to)?|never|dont|doesnt) (help|car)(?!.*(expect|reward))|\\b(being|is|are|very) selfish"
    },
    {
      "id": 31,
      "video": 1,
      "q": "Before buying a car, you compare safety ratings, prices, and repair costs and think it all through. Which route to persuasion are you using?",
      "a": "The central route. You weigh the facts and arguments instead of going by looks or mood.",
      "right": "The central route",
      "wrong": [
        "The peripheral route",
        "The normative route",
        "The emotional route"
      ],
      "word": "CENTRAL",
      "clue": "Thinking hard about the facts and arguments is the ___ route to persuasion",
      "keywords": [
        "central|centeral|centrel|sentral|centrl|cental"
      ],
      "reject": "\\b(not|isnt|wasnt) (the )?cent|^(?!.*\\b(not|instead|rather|no|unlike|than)\\b).*\\bp[ae]r\\w*ph"
    },
    {
      "id": 32,
      "video": 3,
      "q": "What is a stereotype?",
      "a": "A general belief about what the people in a group are like. It skips over how different they really are.",
      "right": "A general belief about what people in a group are like",
      "wrong": [
        "Unfair treatment of people because of their group",
        "A goal that two groups can reach only as a team",
        "A rule for how the members of a group should act"
      ],
      "word": "BELIEF",
      "clue": "A stereotype is a general ___ about what people in a group are like",
      "keywords": [
        "belie|belei|beleif|shortcut|generali|idea|assum|think|thought|generaliz|generalis|generlize|schema|judg|label|expect|view|image|opinion|picture|perception|preconce|notion|put people|putting people|put someone|putting someone|lump|categor|saying|see everyone|see people|seeing",
        "group|race|gender|every|all |people|ppl|someone|somebody|certain|type|kind|culture|religion|women|categ|ethnic|same|class|stereotyping|where they are from|others"
      ],
      "reject": "^(?!.*(belie|belei|idea|assum|think|thought|general|expect|label)).*\\b(treat|attack|exclud)|\\b(one|single) person\\b(?!.*(group|every|all|others))|\\btrue (fact|for everyone)|\\b(seeing|see|judg\\w*) (people |everyone |others |each person )?(as |like )?(individual|unique)"
    },
    {
      "id": 33,
      "video": 3,
      "q": "What is out-group homogeneity?",
      "a": "Seeing the people in another group as all alike, even though they are not.",
      "right": "Seeing all the members of another group as alike",
      "wrong": [
        "Seeing your own group as better than all others",
        "Seeing two rival groups come together as one team",
        "Seeing another group as a danger to your own"
      ],
      "word": "ALIKE",
      "clue": "Out-group homogeneity: the people in another group all seem ___ to us",
      "keywords": [
        "alike|all like that|one type|one kind|same|similar|similer|simlar|identical|no differ|not differ|not unique|interchang|cant tell|clones|carbon cop|just like each|stereotyp",
        "other|out|another|they|them|group|people|ppl|members|those|differ"
      ],
      "notWith": [
        32
      ],
      "reject": "^(?!.*(other|out ?group|outsid|another|\\bnot in\\b|\\bthem\\b|\\bthey\\b|arent in|different group)).*\\b(own|your|our|in|my) ?group|\\bbe (the same|alike|similar)|\\btreat\\w*( \\w+)? (groups|everyone|people)( \\w+)? (equal|the same)|\\b(not|arent|isnt|never) (all )?(the same|alike|similar)(?!.*(but|even|think|see))|\\bsame (goal|group as)"
    },
    {
      "id": 34,
      "video": 3,
      "q": "According to the contact hypothesis, what kind of contact between two groups lowers prejudice?",
      "a": "Cooperative contact, where the groups work together. Just being near each other is not enough.",
      "right": "Contact where the two groups cooperate",
      "wrong": [
        "Contact where the two groups compete",
        "Contact that is short and rare",
        "Any contact at all, even hostile"
      ],
      "word": "COOPERATE",
      "clue": "Contact between groups lowers prejudice when they ___ with each other",
      "keywords": [
        "cooperat|coperat|coopor|cooporat|co op|cooprat|work together|working together|worked together|works together|work as|working as|act as one|do something together|play together|doing things together|things together|project|task together|goal|toward|teamwork|team up|teaming up|teams up|same team|one team|help each|helping each|help one another|helping one another|working with|work with|collab|joint|superordinate|jigsaw|partner|depend on each|need each|rely on each"
      ],
      "notWith": [
        14
      ],
      "reject": "^(?!.*(instead|\\bnot\\b|rather|without|\\bno\\b|cooperat)).*(compet|fight|against each|opposite goal)|\\b(dont|not|never|without) (have to |need to )?(work|cooperat|collab|help)"
    },
    {
      "id": 35,
      "video": 4,
      "q": "According to the matching hypothesis, how do the looks of the two people in a couple usually compare?",
      "a": "They are about equal. We tend to pair up with people who are about as attractive as we are.",
      "right": "They are about equally good-looking",
      "wrong": [
        "One is usually much better looking",
        "Both are usually far below average",
        "They differ more and more over time"
      ],
      "word": "EQUALLY",
      "clue": "Matching hypothesis: the two people in a couple are often about ___ attractive",
      "keywords": [
        "same|similar|similer|simlar|equal|match|alike|league|level|comparable|evenly|pretty even|close to|as attractive|as good|as pretty|as hot|like each|like them|on par|not that differ|not very differ|not too differ|arent that differ|not much differ|both attract|both good|both be"
      ],
      "reject": "\\b(not|arent|isnt|dont|never|rarely|less) (\\w+ )?(the same|similar|equal\\w*|match|alike)|(?<!not )\\b(one|guy|man|woman|girl|men|women|he|she)\\b( \\w+){0,4} (more|better|hotter|prettier|uglier|less)\\b|\\bopposite|(?<!not )(?<!not too )(?<!not very )(?<!not that )(?<!arent that )(?<!not much )\\bdifferent\\b(?! from each other is)"
    },
    {
      "id": 36,
      "video": 4,
      "q": "In Sternberg's triangular theory, which type of love has all three parts of the triangle?",
      "a": "Consummate love. It is the most complete kind of love.",
      "right": "Consummate love",
      "wrong": [
        "Companionate love",
        "Romantic love",
        "Fatuous love"
      ],
      "word": "CONSUMMATE",
      "clue": "The most complete love, with all three parts, is ___ love",
      "keywords": [
        "consum|consomm|consomat|consim|consem|consam|consom|constum|consuam|complete love|conssum"
      ],
      "reject": "\\b(not|isnt) (a )?cons|^(?!.*\\b(not|unlike|than|instead|without)\\b).*\\b(companion\\w*|romantic|fatuous|empty)\\b"
    },
    {
      "id": 37,
      "video": 5,
      "q": "What are the norms of a group?",
      "a": "The shared rules, often unwritten, for how members should act.",
      "right": "Shared rules for how members should act",
      "wrong": [
        "The goals a leader sets for the members",
        "The number of people who belong to it",
        "The ways its members differ from others"
      ],
      "word": "RULES",
      "clue": "Group norms are ___, often unwritten, for how members should act",
      "keywords": [
        "rule|expect|expact|standard|standerd|guideline|guidline|supposed to|suppose to|should|custom|accept|aceptable|normal|appropriate|code of|law|unwritten|okay to|ok to|allowed|proper|guide|usual|typical|tradition|most people do|everyone does|everybody does"
      ],
      "reject": "^(the )?leaders?\\b|\\b(members|people|person|leaders?) (who|that) (\\w+ )?(make|makes|set|sets|break|breaks|enforce|enforces|decide|decides)\\b|^(people |when |you |someone )*break\\w*|\\bnormal (people|members|person|ones)\\b|\\b(people|members) who are (normal|accepted|typical)|\\b(not|arent|isnt) (the )?(rules?|accepted|allowed|normal)(?! written)|\\bno rules"
    },
    {
      "id": 38,
      "video": 5,
      "q": "In Asch's line study, what happened to conformity when just one other person in the room gave the right answer?",
      "a": "It dropped. With even one ally, people found it easier to give the right answer.",
      "right": "It went down",
      "wrong": [
        "It went up",
        "It stayed about the same",
        "It turned into obedience"
      ],
      "word": "DROPPED",
      "clue": "When one ally gave the right answer in Asch's study, conformity ___",
      "keywords": [
        "drop|decreas|decres|less|down|lower|fell|fewer|reduc|declin|shrank|shrink|shrunk|fall|falls|nt conform|not conform|stopped conform|nt go along|not go along|weaken|diminish|deminish|gave the right|give the right|gave the correct|give the correct|said the right|say the right|resist|stood up|stand up|speak up|spoke up|stuck to|stick to|stick with|easier|brave|confiden|courage|minimi|cut |broke|went away|disappear|not as much|not as many|nt as much"
      ],
      "reject": "^(?!.*(drop|decreas|down|less|lower|fell|fewer|reduc|declin)).*(increas|\\brose\\b|went up|goes up|higher|more conform|conform\\w* more|stayed|didnt change|no change|the same)|\\b(didnt|not|never|doesnt|did not) (go down|drop|decreas\\w*|reduc\\w*|lower)|less likely to (give|say|pick|choose) (the )?(right|correct)|\\bno less"
    },
    {
      "id": 39,
      "video": 7,
      "q": "A driver stuck in traffic gets so annoyed that he screams at a stranger. Which hypothesis explains aggression this way?",
      "a": "The frustration-aggression hypothesis. Being blocked from what we want makes us more ready to lash out.",
      "right": "The frustration-aggression hypothesis",
      "wrong": [
        "The contact hypothesis",
        "The matching hypothesis",
        "The realistic-conflict theory"
      ],
      "word": "FRUSTRATION",
      "clue": "Being blocked or annoyed can make us lash out: the ___-aggression hypothesis",
      "keywords": [
        "frustrat|fustrat|frusterat|frustat|flustrat|frustr|frusrat|furstrat|frutrat"
      ],
      "reject": "\\b(not|isnt) (the )?fr?ust"
    },
    {
      "id": 40,
      "video": 7,
      "q": "Smoke drifts into a room. Each person sees that nobody else is reacting and decides there is no emergency. What is this cause of the bystander effect called?",
      "a": "Pluralistic ignorance. People take each other's calm as a sign that nothing is wrong.",
      "right": "Pluralistic ignorance",
      "wrong": [
        "Diffusion of responsibility",
        "Deindividuation",
        "Social categorization"
      ],
      "word": "IGNORANCE",
      "clue": "Nobody reacts, so everyone thinks it is fine: pluralistic ___",
      "keywords": [
        "plural|pluris|pluras|plurel|pleural|pluarl|purali|ignoranc|ignorenc"
      ],
      "notWith": [
        28,
        29
      ],
      "reject": "\\b(not|isnt) (the )?(plur|ignor)"
    }
  ]
});
