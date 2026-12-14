// Psychology chapter 2 question set. From the Chapter 2 slides and their notes.
window.registerChapter({
  "num": 2,
  "title": "Psychological Research",
  "source": "From the Chapter 2 slides and their notes.",
  "parts": [
    "Science and theories",
    "Descriptive research",
    "Correlation",
    "Experiments",
    "Checking the results",
    "Ethics and bias"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "What does the scientific method usually begin with?",
      "a": "Observing the world and noticing something you want to explain.",
      "right": "Observing something that makes you curious",
      "wrong": [
        "Analyzing the data from an experiment",
        "Sharing the conclusions of a study",
        "Testing a prediction with a group"
      ],
      "word": "OBSERVE",
      "clue": "The first step of the scientific method is to ___ a behavior or event",
      "keywords": [
        "observ|obsrev|notic|watch|look at|look around|looking|see something|seeing|curious|curiosity|question|wonder|asking|obsrv|obser|obeserv|pay attention|problem"
      ],
      "also": [
        "OBSERVATION"
      ],
      "notWith": [
        9
      ],
      "reject": "^(?!(\\w+ ){0,3}(observ|obsr|obser|notic|question|curio|wonder|ask))(\\w+ ){0,3}(hypoth|conclu|experiment|data|analy|test|theor)|\\b(observ|look|watch)\\w*( (at|the|your|over))* (results|data|findings)|\\bquestionnaire"
    },
    {
      "id": 2,
      "video": 1,
      "q": "In science, what is a theory?",
      "a": "A broad explanation that ties many facts and observations together.",
      "right": "A broad explanation that ties facts together",
      "wrong": [
        "A specific prediction made for one study",
        "A personal opinion that has no support",
        "A single fact that has been observed"
      ],
      "word": "EXPLANATION",
      "clue": "A theory is a broad ___ that links many facts",
      "keywords": [
        "expla|explian|framework|broad|many facts|lots of facts|ties|facts|principles|evidence|well tested|well supported|make sense|organiz|account for|why something|why things|how something|how things|general idea|big idea"
      ],
      "reject": "^(?!.*\\b(not|isnt|more than|rather)\\b).*\\b(guess|hunch|opinion)\\b|\\b(specific|testable|single) (\\w+ )?prediction|\\b(without|no|lacks?|has no) (any )?(evidence|proof|support|facts)|\\bnot (supported|based|an? expla|backed|broad)|\\b(a|an|the) (proven|single) fact"
    },
    {
      "id": 3,
      "video": 1,
      "q": "A person in trouble is less likely to get help when many people are watching. How did Latané and Darley explain this?",
      "a": "Diffusion of responsibility: the more people there are, the less responsible each one feels.",
      "right": "Each person feels less responsible",
      "wrong": [
        "Each person feels more responsible",
        "Each person enjoys the excitement",
        "Each person is too tired to help"
      ],
      "word": "DIFFUSION",
      "clue": "___ of responsibility: with more bystanders, each person feels less need to help",
      "keywords": [
        "diffus|difus|difuss|defus|responsib|responsab|resposib|someone else|somebody else|someone will|others will|other people will|others would|else will|else would|bystander|by stander|is shared|gets shared|share the|spread out|spreads out|divided|everyone thinks|everybody thinks|assume|not my job|not their job"
      ],
      "reject": "(?<!\\bno )(?<!not )(?<!nt feel )(?<!no one feels )(?<!nobody feels )\\b(more|extra|greater|too|very|most) responsib|diffusion of (innovation|water|molecules)|assum\\w*( \\w+){0,3} (fake|safe|fine|ok)"
    },
    {
      "id": 4,
      "video": 1,
      "q": "What is a hypothesis?",
      "a": "A specific prediction that can be tested.",
      "right": "A specific prediction that can be tested",
      "wrong": [
        "A broad explanation of many facts",
        "The final conclusion of a study",
        "A summary of older research"
      ],
      "word": "PREDICTION",
      "clue": "A hypothesis is a specific, testable ___",
      "keywords": [
        "predict|perdict|prediciton|guess|testable|can be tested|can test|be tested|you test|to test|expect|what you think|what will happen|what might happen|if then|tentative|proposed|educated"
      ],
      "reject": "(?<!not )(?<!than )\\b(a|the|an?) (proven|final|broad)\\b|\\b(cant|cannot|cant be|not|never|isnt)( \\w+)? (tested|testable|a prediction|predict)|untest|\\bbroad expl|after (the|a) (study|experiment)"
    },
    {
      "id": 5,
      "video": 1,
      "q": "What does an operational definition do?",
      "a": "It spells out exactly how a variable will be measured or observed. For example, stress could be defined as heart rate.",
      "right": "It says exactly how a variable will be measured",
      "wrong": [
        "It gives the dictionary meaning of a word",
        "It explains why two variables are related",
        "It lists who is allowed to join a study"
      ],
      "word": "MEASURED",
      "clue": "An operational definition says exactly how a variable will be ___",
      "keywords": [
        "measur|mesur|meaur|observ|quantif|testable|how to test|how you test|how its tested|be tested|countable|can count|numbers|procedure|specific|concrete|exact"
      ],
      "reject": "\\b(not|cant|cannot|never|doesnt)( (be|say|tell|show))* (how |what )?(to )?(measur|observ|quantif|test)|dictionary|unmeasur"
    },
    {
      "id": 6,
      "video": 1,
      "q": "What does it mean if a research finding is reliable?",
      "a": "It is consistent: you get the same result when the study is repeated.",
      "right": "It comes out the same when repeated",
      "wrong": [
        "It measures what it claims to measure",
        "It was found by a famous scientist",
        "It is true for every person on Earth"
      ],
      "word": "CONSISTENT",
      "clue": "A reliable finding is ___: it comes out the same each time",
      "keywords": [
        "consist|consit|same|nt get different|not get different|nt give different|no different result|repeat|replicat|again|similar|dependable|over and over|every time|each time|stable|reproduc|multiple times"
      ],
      "notWith": [
        25
      ],
      "reject": "\\b(not|never|isnt|cant|cannot|doesnt|dont)( (be|always|get|give|the|very|give you|stay))* (consist|same|repeat|replicat|similar|reproduc|stable)|inconsist|(?<!nt get )(?<!not get )(?<!nt give )(?<!not give )(?<!never get )(?<!no )\\bdifferent (result|finding|answer|score|outcome)s? (every|each|when)|\\bsame as (the )?(valid|hypothesis|true)"
    },
    {
      "id": 7,
      "video": 1,
      "q": "What does it mean if a test is valid?",
      "a": "It really measures what it is supposed to measure.",
      "right": "It measures what it claims to measure",
      "wrong": [
        "It gives the same score every time",
        "It is quick and cheap to give",
        "It has been used for many years"
      ],
      "word": "ACCURATE",
      "clue": "A valid test is ___: it captures what it claims to capture",
      "keywords": [
        "measur|mesur|meaur|suppose|supose|claim|accura|acura|intend|meant to|actually test|really test|tests what|what it says|truth|correct|right thing|acurat|acccura"
      ],
      "reject": "^(?!.*\\b(what|suppos\\w*|accura\\w*|claim\\w*|intend\\w*|meant|right thing|correct\\w*)\\b).*\\b(consist\\w*|same|repeat\\w*|every time|again|reproduc\\w*)|\\b(not|doesnt|dont|isnt|never|cant)( (really|actually|be))* (measur|accura|correct)|inaccura|measur\\w* (the same|consist|something else|the wrong)"
    },
    {
      "id": 8,
      "video": 2,
      "q": "A researcher tests an idea using old census records instead of collecting new data. What method is this?",
      "a": "Archival research: it uses data that already exist.",
      "right": "Archival research",
      "wrong": [
        "Survey research",
        "A case study",
        "Naturalistic observation"
      ],
      "word": "ARCHIVAL",
      "clue": "___ research uses existing records instead of new data",
      "keywords": [
        "archiv|archiev|archeiv|arhciv|archieval|archival|secondary|existing data|existing record|already exist"
      ],
      "reject": "\\bnot (archiv|secondary)"
    },
    {
      "id": 9,
      "video": 2,
      "q": "A researcher sits in a park and quietly writes down how children share toys, without stepping in. What method is this?",
      "a": "Naturalistic observation: watching behavior where it normally happens, without changing anything.",
      "right": "Naturalistic observation",
      "wrong": [
        "An experiment",
        "Archival research",
        "Survey research"
      ],
      "word": "OBSERVATION",
      "clue": "Watching people in everyday places without stepping in is naturalistic ___",
      "keywords": [
        "natural|naturl|observ|obsrev"
      ],
      "notWith": [
        1,
        11
      ],
      "reject": "^(?!.*\\bnot\\b).*(\\blab\\b|laborator|experiment|survey|participant observ|archiv)|\\bnot (an? )?(natural|observ)"
    },
    {
      "id": 10,
      "video": 2,
      "q": "Why should the people in a survey be a representative sample?",
      "a": "So the answers can be applied to the larger population, not just the people who were asked.",
      "right": "So the answers fit the larger population",
      "wrong": [
        "So the survey can prove cause and effect",
        "So people will answer more honestly",
        "So the survey is cheaper to repeat"
      ],
      "word": "POPULATION",
      "clue": "A representative sample lets you estimate how the larger ___ would answer",
      "keywords": [
        "general|genral|population|popluation|everyone|everybody|larger|bigger group|whole|apply|applies|applied|reflect|accura|acura|entire|bias|match|all people|skew|infer|fair|diverse|all groups|different groups|all types|different types"
      ],
      "notWith": [
        13
      ],
      "reject": "\\b(cause|honest|cheap)\\w*|random(ly)? assign|\\bso (that )?(it|the results|they)( \\w+)? (doesnt|dont|cant|cannot|not|wont) (be )?(general|appl|reflect|match)"
    },
    {
      "id": 11,
      "video": 2,
      "q": "A researcher lives in a village for a year to learn its people's values and customs in depth. What method is this?",
      "a": "Ethnographic research: studying a culture in depth, in its own setting.",
      "right": "Ethnographic research",
      "wrong": [
        "Archival research",
        "Survey research",
        "Experimental research"
      ],
      "word": "ETHNOGRAPHY",
      "clue": "Living with a group to study its culture in depth is called ___",
      "keywords": [
        "ethnog|ethnag|ethonog|enthnog|ethnogr|enthog|etnog|ethongr|ethngr|ethnographic|ethnography|participant observ|field work|fieldwork|immersi"
      ],
      "notWith": [
        9
      ],
      "reject": "\\bnot ethno"
    },
    {
      "id": 12,
      "video": 2,
      "q": "What is a case study?",
      "a": "An in-depth look at one person or a small group.",
      "right": "An in-depth look at one person or small group",
      "wrong": [
        "A review of old public records",
        "A survey of thousands of people",
        "A comparison of two treatments"
      ],
      "word": "INDIVIDUAL",
      "clue": "A case study looks closely at one ___ or a small group",
      "keywords": [
        "one|single|individ|induvid|in depth|indepth|depth|small group|few people|detailed|intensive|close look|a person|specific person|particular person"
      ],
      "notWith": [
        13
      ],
      "reject": "^(?!.*\\b(not|rather|instead|than|one|individual|small|single|few)\\b).*\\b(large|many people|many groups|big|thousands)\\b|\\bnot( an?)? (one|in depth|detailed|single|individual)|surveys? |one (variable|treatment|culture|country|city|topic|question)"
    },
    {
      "id": 13,
      "video": 2,
      "q": "What is the main weakness of a case study?",
      "a": "You can't safely generalize from one person or a few people to everyone.",
      "right": "The results may not apply to other people",
      "wrong": [
        "It gives only shallow information",
        "It must be done inside a lab",
        "It relies on old public records"
      ],
      "word": "GENERALIZE",
      "clue": "You can't safely ___ from one unusual person to everyone",
      "keywords": [
        "general|genral|generaliz|apply|applies|applied|everyone|everybody|one person|only one|just one|small|unique|population|represent|others|other people|not typical|few|sample|typical|wouldnt be true|not be true|isnt true for|different from|too specific"
      ],
      "notWith": [
        12,
        10
      ],
      "reject": "\\bcan (also )?(be )?(easily |safely |still )?(general|appl|represent)|\\b(is|are|it|results?|they|findings?) (easily |always )?(generali[sz]e|apply|applies|apply|represents?)\\b|too (large|big|many)|no detail|not( \\w+)? (detail|depth|deep)|shallow"
    },
    {
      "id": 14,
      "video": 3,
      "q": "What two things does a correlation coefficient (r) tell you about two variables?",
      "a": "How strong their relationship is, and its direction (positive or negative).",
      "right": "The strength and direction of their relationship",
      "wrong": [
        "Which one is the cause and which is the effect",
        "The average and the range of each variable",
        "How many people were studied and for how long"
      ],
      "word": "STRENGTH",
      "clue": "A correlation coefficient shows the direction and ___ of a relationship",
      "keywords": [
        "streng|strength|strenth|stregth|strong|weak|how close|how much|magnitude|degree|intensity|how related|powerful",
        "direct|dirction|positiv|negativ|sign|which way|inverse|plus|minus|up|opposite"
      ],
      "reject": "^(?!.*\\b(not|doesnt|isnt|never|cant|without)\\b).*\\bcaus|\\bnot (the )?(strength|direction)"
    },
    {
      "id": 15,
      "video": 3,
      "q": "As hours of study go up, test grades tend to go up too. What type of correlation is this?",
      "a": "A positive correlation, because both variables move in the same direction.",
      "right": "A positive correlation",
      "wrong": [
        "A negative correlation",
        "A zero correlation",
        "An illusory correlation"
      ],
      "word": "POSITIVE",
      "clue": "When two variables rise together, the correlation is ___",
      "keywords": [
        "positiv|postiv|possitiv|postitiv|postive|positve|plus|direct"
      ],
      "reject": "^(?!.*\\bnot\\b).*(negativ|inverse|indirect)|\\bnot (an? )?(positiv|direct)|\\bindirect"
    },
    {
      "id": 16,
      "video": 3,
      "q": "What happens to two variables in a negative correlation?",
      "a": "They move in opposite directions: as one goes up, the other goes down.",
      "right": "As one goes up, the other goes down",
      "wrong": [
        "Both of them go up together",
        "They have no relationship at all",
        "One changes and one stays the same"
      ],
      "word": "OPPOSITE",
      "clue": "In a negative correlation, two variables move in ___ directions",
      "keywords": [
        "opposit|oposite|oppisite|invers|decreas|down|lower|goes less|less of|gets less|get less|smaller|reverse|falls|drops|fall|drop|reduc|other way|different direction|different ways|declin|not the same dir|nt go in the same|nt move in the same|not in the same|not go in the same|not move in the same|nt go the same|is low|are low|low val|low level"
      ],
      "reject": "\\bboth( (of|them|variables|go|going|goes|will|are|get|move))* (up|down|low|increas|decreas|ris|fall|drop|lower)|(?<!not )(?<!not the )(?<!not in the )(?<!nt in the )(?<!nt go in the )(?<!not go in the )(?<!nt move in the )(?<!not move in the )(?<!nt go the )\\bsame (way|direction)|(?<!not )(?<!nt go )(?<!nt move )together|\\bno (relation|correl|link)|not related|unrelated|\\bdown( \\w+){0,4} down|decreas\\w*( \\w+){0,4} (decreas|down|drops?|lower)|\\bdown( \\w+){0,4} (decreas|drops?)|lower correlation|\\bnot (opposite|inverse)"
    },
    {
      "id": 17,
      "video": 3,
      "q": "Which shows the stronger relationship, r = -.85 or r = +.40?",
      "a": "r = -.85, because it is farther from zero. The sign shows only the direction.",
      "right": "r = -.85, because it is farther from zero",
      "wrong": [
        "r = +.40, because it is positive",
        "Neither, they are equally strong",
        "You can't compare the two numbers"
      ],
      "word": "ZERO",
      "clue": "The farther r is from ___, the stronger the relationship",
      "keywords": [
        "85|negative|negitive|minus|first|farther|further|closer to 1"
      ],
      "reject": "^(?!.*\\b(85|minus|farther|further|first)\\b).*\\b40\\b|\\b(40|positive)\\b( (one|is|was|has|a|the|r))* (strong|big|high|larg|great|better)|\\b40 (because|since|bc)|\\b(negative|85|first)( (one|is|are|was|a|the|r|means|correlations?))* (weak|less|worse|lower|small|below)|^(the )?(r )?(positive|plus)\\b(?!( \\w+)* (weak|less))|^(r )?(0 )?40\\b(?!( \\w+)* (weak|closer|less))|\\bnot (the )?(r )?(0 )?85|85 and (0 )?40 (are )?(equal|the same)"
    },
    {
      "id": 18,
      "video": 3,
      "q": "Ice cream sales and drownings rise at the same time of year. Why doesn't this prove that ice cream causes drowning?",
      "a": "Correlation does not prove causation. A third factor, hot weather, can raise both.",
      "right": "A third factor, hot weather, can raise both",
      "wrong": [
        "Drownings make people buy more ice cream",
        "Ice cream sales can't be measured well",
        "Too many people took part in the study"
      ],
      "word": "CAUSATION",
      "clue": "Correlation does not prove ___",
      "keywords": [
        "third|3rd|other factor|another factor|other variable|another variable|something else|weather|summer|heat|hot|warm|temperature|correlation|corellation|corelation|correlat|coincid|confound|lurking|swim|season|outside factor|other reason|other things|other cause|another reason"
      ],
      "reject": "\\bcorrelations? (is|means|equals|proves|shows|does mean|always)( (the|same|as|always|equal|to))* (caus)|\\b(no|not|isnt a|arent|zero|negative) (a )?(correlat|third)"
    },
    {
      "id": 19,
      "video": 4,
      "q": "What can an experiment show that a correlational study cannot?",
      "a": "Cause and effect: that changing one variable changes another.",
      "right": "Cause and effect",
      "wrong": [
        "The strength of a link",
        "How people act at home",
        "What most people think"
      ],
      "word": "EFFECT",
      "clue": "Only an experiment can show cause and ___",
      "keywords": [
        "cause and|cause an|cause effect|cause something|cause the|causes|caused|causat|causal|causing|causation|the cause|cause of|prove cause|show cause|can cause|casu|affects|makes another|makes the other|leads to|one changes the other|changes another|changes the other|effect of|cuas|cuse|makes something|make something|made something|why something|what makes|affect another|affects another"
      ],
      "reject": "\\bexperiments?( (cant|cannot|dont|doesnt|do not|does not|only|can not))+( (show|prove|tell))* (the )?(caus|corr)|\\bno caus|\\bnot (the )?caus|^correlation\\b(?!.*(not|cant|only|doesnt))|^because"
    },
    {
      "id": 20,
      "video": 4,
      "q": "What is the independent variable in an experiment?",
      "a": "The variable the experimenter changes on purpose to see what it does.",
      "right": "The variable the experimenter changes",
      "wrong": [
        "The variable measured at the end",
        "The variable kept the same for all",
        "The variable nobody knows about"
      ],
      "word": "MANIPULATED",
      "clue": "The independent variable is the one ___ by the experimenter",
      "keywords": [
        "chang|chagn|manip|minip|control|alter|varied|varies|vary|adjust|the cause|causes|affects the|affects another|influences|set by|treatment|choose|chosen|being tested|introduc|modif|tweak"
      ],
      "reject": "\\b(is|gets?|are|being|be|you|they|researchers?|experimenters?|scientists?|what|thats) (being )?(measur\\w*|record\\w*)(?!.*\\bnot\\b)(?<!not (the )?(one |thing )?(you|that is|thats|being) (being )?measur\\w*)|\\bmeasured (variable|outcome|result)|by the (dependent|other|independent)|\\b(stay|stays|kept|keep|remain|remains|held)( (the|exactly))? (same|constant)|\\b(not|never|isnt|doesnt|dont|cant)( (get|be|really|ever|being))* (chang|manip|alter|var|control)|unchang|control (group|variable)|\\bchang\\w* (because|due|in response|as a result|based|when|depending)|\\b(no|without|any) treatment|\\bthe (control |experimental )?group (that|with|who)\\b"
    },
    {
      "id": 21,
      "video": 4,
      "q": "One group drinks coffee and another drinks water. Then everyone takes a memory test. What is the dependent variable?",
      "a": "Their memory test scores, because that is what gets measured.",
      "right": "The memory test scores",
      "wrong": [
        "The type of drink",
        "The size of each group",
        "The age of the people"
      ],
      "word": "MEMORY",
      "clue": "If coffee is the independent variable and you test recall, the dependent variable is ___",
      "keywords": [
        "memor|memroy|memeory|score|test|recall|remember|result|grade"
      ],
      "reject": "\\bnot (the |their )?(memor|test|score|recall|result)|^(its |it is |the )*(coffee|caffeine|type of drink|drinks?|water|whether they drank|which drink)\\b(?!s? (effect|affect))(?!.*\\b(is|was) (the )?independent)|group that|before (the|taking)"
    },
    {
      "id": 22,
      "video": 4,
      "q": "What is a control group?",
      "a": "The group that gets no treatment, so it can be compared with the group that does.",
      "right": "The group that gets no treatment",
      "wrong": [
        "The group that gets the new treatment",
        "The researchers who run the study",
        "The people who quit the study early"
      ],
      "word": "COMPARISON",
      "clue": "A control group gets no treatment and is used for ___",
      "keywords": [
        "no treat|no treatment|not get|doesnt get|dont get|didnt get|without|compar|compair|not rec|doesnt rec|dont rec|didnt rec|untreated|baseline|not given|isnt given|arent given|wasnt given|placebo|no drug|nothing|normal|not treated|not expos|isnt expos|unchang|not chang|doesnt chang|isnt chang|arent treated|isnt treated|not manip|isnt manip|standard|not experiment|isnt experiment|receives no|gets no|given no|stays the same|stay the same|no change|not have the|doesnt have|left alone|dosent|dosnt get|doesent|nt receive|not receive|nt recieve"
      ],
      "reject": "experimenters\\b|researchers? (who|that|run|control)|in charge|group (that |who )?(is |are )?(being )?(tested on|manipulated|changed)|\\bgets? the (treatment|drug)( \\w+)* (not|without) (the )?(placebo|compar)"
    },
    {
      "id": 23,
      "video": 4,
      "q": "In an experiment, what is random assignment?",
      "a": "Putting participants into groups by chance, like flipping a coin for each person.",
      "right": "Putting participants into groups by chance",
      "wrong": [
        "Picking participants out of the population",
        "Letting participants choose their groups",
        "Sorting participants into groups by age"
      ],
      "word": "GROUPS",
      "clue": "Random assignment sorts participants into ___ by chance alone",
      "keywords": [
        "chance|random|radom|randon|coin|flip|draw|lottery|equal|no pattern|luck|out of a hat"
      ],
      "also": [
        "CHANCE"
      ],
      "notWith": [
        24
      ],
      "reject": "^(?!.*\\b(groups?|conditions?|control|treatments?|not|placed|assigned)\\b).*\\b(population|sampl\\w*|survey\\w*|select\\w*|pick\\w*|choos\\w*|recruit\\w*)\\b|\\b(let|lets|letting|allow\\w*)( \\w+){0,2} (choose|pick)|\\bthey want|volunteer|\\bnot( \\w+)? (random|chance)|nonrandom|from the population|^ask\\w* |on the street"
    },
    {
      "id": 24,
      "video": 5,
      "q": "What does it mean if a result is statistically significant?",
      "a": "It is unlikely to have happened by chance alone.",
      "right": "It is unlikely to be due to chance",
      "wrong": [
        "It is very important in daily life",
        "It has been proven beyond all doubt",
        "It came from a very large sample"
      ],
      "word": "CHANCE",
      "clue": "A significant result is unlikely to be due to ___ alone",
      "keywords": [
        "chance|chace|luck|random|coincid|5|05|five|fluke|accident|meaningful|real effect|real result|real differ|real relation|likely real|is real|its real|p value|95"
      ],
      "notWith": [
        23
      ],
      "reject": "^(?!.*\\b(not|unlikely|unlikly|isnt|wasnt|less|low|small|smaller|5|05|five|rare\\w*|didnt|no|arent|cant|cannot|couldnt|wouldnt|never|doubt\\w*|more than|rather|instead|hardly|rule\\w*|ruling|little|wont|under|below|beyond|without|doesnt)\\b).*\\b(due to|because of|by|from|just|was|is|likely|caused by|were)( \\w+){0,2} (chance|luck|random\\w*|accident|coincid\\w*|fluke)|^(?!.*\\b(not|didnt|wouldnt|unlikely|couldnt|probably not|doubt\\w*|rather|instead)\\b).*\\b(happened|occurred|happens|occurs) (random|accident)|(more|greater|higher|over) than (a )?(5|05|five)|over (5|five) |(not|isnt|un)( \\w+)? ?(meaningful|real)|real life"
    },
    {
      "id": 25,
      "video": 5,
      "q": "Doing a study over again to see whether its results hold up is called what?",
      "a": "Replication. It builds confidence in earlier findings.",
      "right": "Replication",
      "wrong": [
        "Meta-analysis",
        "Debriefing",
        "Manipulation"
      ],
      "word": "REPLICATION",
      "clue": "Repeating a study to see if the results hold up is called ___",
      "keywords": [
        "replicat|replic|repliac|relpicat|repicat|reproduc"
      ],
      "notWith": [
        6,
        26
      ],
      "reject": "\\bnot replic"
    },
    {
      "id": 26,
      "video": 5,
      "q": "What is a meta-analysis?",
      "a": "A method that puts the results of many studies together to reach one bigger answer.",
      "right": "Combining the results of many studies",
      "wrong": [
        "Repeating one study with new people",
        "Studying one person in great depth",
        "Checking a study for ethics problems"
      ],
      "word": "COMBINE",
      "clue": "A meta-analysis will ___ the results of many studies",
      "keywords": [
        "combin|conbin|many stud|many diff|multiple|several|lots of|a lot of|pool|together|other studies|different stud|various|of studies|across studies|many experiments|many papers|numerous|bunch of|merg|summariz|group of stud|all the stud|all the research|previous studies|past studies"
      ],
      "notWith": [
        25
      ],
      "reject": "\\b(repeat|replicat|redo)\\w*|\\bagain\\b|(many|multiple|several|lots of|a lot of|different|various) (people|participants|times|patients|questions)(?!.*stud)|\\bnot (combin|many)|\\b(one|single) study\\b(?!.*\\b(many|multiple|several|combin\\w*)\\b)"
    },
    {
      "id": 27,
      "video": 6,
      "q": "What is informed consent?",
      "a": "People are told what a study involves, and then they agree to take part.",
      "right": "People learn about the study, then agree to join",
      "wrong": [
        "People hear what the study was about once it ends",
        "A panel reviews the study before it can start",
        "People's names and answers are kept private"
      ],
      "word": "AGREE",
      "clue": "Informed consent: people learn what a study involves, then ___ to take part",
      "keywords": [
        "agree|agre|permission|permision|sign|told|tell|know what|knowing|knows what|know about|aware|accept|say yes|saying yes|approv|voluntar|informed about|informed of|inform them|inform the|understand|allow"
      ],
      "reject": "\\bafter (the (study|experiment|research)|a study|it (is|ends|s)|its over|they (took|take|finish))|afterwards?|at the end|when it ends|\\b(without|not|dont|doesnt|never|didnt|no)( (their|being|getting|any|having|really|giving|give|have))* (told|know|permission|consent|agree|aware|sign|inform|tell|understand)(?<!\\b(cant|cannot|illegal|unethical|shouldnt|not allowed)\\b.*)|panel|\\bboard\\b|committee|\\birb\\b|tricked|\\b(researchers?|experimenters?|scientists?) (who )?(agree|sign|consent|give permission)"
    },
    {
      "id": 28,
      "video": 6,
      "q": "What happens in a debriefing?",
      "a": "After the study, participants get an explanation of what it was about and what was done.",
      "right": "The study is explained after it ends",
      "wrong": [
        "People sign a form before they begin",
        "People are put into groups by chance",
        "The data are checked for mistakes"
      ],
      "word": "AFTER",
      "clue": "Debriefing happens ___ a study, when its purpose is explained to participants",
      "keywords": [
        "expla|explian|told|tell|inform|reveal|after|purpose|truth|learn|discuss|go over|goes over|going over|find out|let them know|talk|what it was about|what the study was"
      ],
      "reject": "^(?!.*(\\bafter|\\bend|\\bover\\b|finish|\\bdone\\b|was about|purpose|truth|didnt know)).*\\b(before|sign\\w*|agree\\w*|prior|begin\\w*|starts?)\\b|\\b(not|never|dont|arent|without)( (get|be|being))* (told|tell|expla|inform)|\\bsign\\w*|analy[sz]|consent"
    },
    {
      "id": 29,
      "video": 6,
      "q": "What is a placebo?",
      "a": "A fake treatment with no active ingredient, such as a sugar pill.",
      "right": "A fake treatment, such as a sugar pill",
      "wrong": [
        "A drug with strong side effects",
        "The real drug that is being tested",
        "A form that participants must sign"
      ],
      "word": "FAKE",
      "clue": "A placebo is a ___ treatment, such as a sugar pill",
      "keywords": [
        "fake|sugar|suger|false|no active|inactive|no real|not real|not a real|not the real|isnt real|isnt actually|not actual|dummy|doesnt do|doesnt really|not have any|no medicine|but isnt|but its not|isnt medic|does nothing|do nothing|doesnt work|doesnt actually|doesnt have|no effect|nothing in it|pretend|no medic|saline|harmless|no drug|empty|inert|no chemical|sham|without any"
      ],
      "reject": "side effect|fake (data|result|name|stud|group|test)|\\bnot (a )?(fake|sugar)|sugar (intake|level|diet)"
    },
    {
      "id": 30,
      "video": 6,
      "q": "In a double-blind study, who does not know which people got the real treatment?",
      "a": "Neither the participants nor the experimenters know. This lowers bias from both.",
      "right": "Both participants and experimenters",
      "wrong": [
        "Only the participants",
        "Only the experimenters",
        "Only the ethics reviewers"
      ],
      "word": "BOTH",
      "clue": "In a double-blind study, ___ the participants and the experimenters are kept in the dark",
      "keywords": [
        "both|niether|neither|nobody|no one|noone|everyone|everybody|participant|particpant|subject|patient|volunteer|people getting|people taking|people who get|people in the|person getting|person taking|test taker|pepole|poeple|pople|partisip|partcip|paticip|subjets|people in it|people being test",
        "both|niether|neither|nobody|no one|noone|everyone|everybody|experimenter|experimentor|researcher|reseacher|scientist|doctor|tester|staff|person giving|people giving|the people who give|administrator|reserch|resercher|resarch|expiriment|experimentr|people running|person running|people doing|person doing"
      ],
      "reject": "^(?!.*\\b(both|neither|niether|nor)\\b).*((?<!not )\\b(only|just)\\b|but not|\\bexcept|\\bnot the (part|exp|res|sub|pat)|(researchers?|experimenters?|scientists?|doctors?|participants?|patients?|subjects?) (do |does )?knows?\\b)|\\bboth (groups(?! of people)|the control)|\\bnot both"
    },
    {
      "id": 31,
      "video": 1,
      "q": "After the data are collected and analyzed, what is the last step of the scientific method?",
      "a": "Draw conclusions and share them, which helps build or improve theories.",
      "right": "Draw conclusions and share them",
      "wrong": [
        "Write a prediction to test",
        "Choose people for the study",
        "Come up with a question"
      ],
      "word": "CONCLUSION",
      "clue": "Last step of the scientific method: draw a ___ and share it with others",
      "keywords": [
        "conclu|accept|reject the|reject or|conlcu|concul|conclsuion|share|sharing|publish|communicat|report|refine|revise|present|write up|write it up|tell others|tell people|tell other|decide if|decide whether|see if your|see if the|what you found|what you learned|what the results mean|what the data mean|what it means|interpret|create a theory|make a theory|build a theory|create theor|update the theor|improve the theor|supports the hypo|support the hypo|supported the hypo"
      ],
      "notWith": [
        1
      ],
      "reject": "^(?!.*(conclu|share|publish|communicat|report|refine|revise|see if|whether|support|decide)).*\\b(make|write|form|create|develop|generate)\\w* (a |the |new )?(hypothes\\w*|prediction\\w*|question\\w*)|\\bbefore (the|you)|\\bnot (a |the )?conclu"
    },
    {
      "id": 32,
      "video": 2,
      "q": "Even with a good sample, why might the answers people give in a survey be wrong?",
      "a": "People may not tell the truth, or may not know how they really feel.",
      "right": "People may not tell the truth",
      "wrong": [
        "The people were picked by chance",
        "The answers come from old records",
        "The survey can't reach many people"
      ],
      "word": "HONEST",
      "clue": "Survey answers can be wrong because people are not always ___",
      "keywords": [
        "lie|lying|lied|liar|truth|honest|dishonest|fake|embar|ashamed|look good|look better|look bad|sound good|sounds good|make themsel|know how|know their|know there|know what they|know the answer|dont even know|dont really know|dont remember|remember wrong|memory|forg|unaware|not aware|arent aware|understand|desirab|exaggerat|real feel|really feel|true feel|real opin|true att|judged|judge|impress|pretend|hide|hiding|sure how|guess|confus|false|serious|rush|careless|wording|worded|leading|bias|private|uncomfort|what they think you want|what the researcher wants|want to hear"
      ],
      "notWith": [
        10
      ],
      "reject": "^(?!.*\\b(not|dont|arent|isnt|might|may|less|never|without|wont|doesnt|cant|lie|lying|unaware|rather|instead|nobody|hard|too|enough|afraid|scared)\\b).*\\b(truth\\w*|honest\\w*)|\\bplacebo|\\bcause and"
    },
    {
      "id": 33,
      "video": 2,
      "q": "What is a drawback of naturalistic observation?",
      "a": "The researcher can't control the things that might affect the behavior.",
      "right": "The researcher can't control what happens",
      "wrong": [
        "It can only be done inside a lab",
        "It relies on old public records",
        "It looks at only one unusual person"
      ],
      "word": "CONTROL",
      "clue": "In naturalistic observation, the researcher has no ___ over what happens",
      "keywords": [
        "control|controll|contol|cause and|the cause|what cause|causes|show cause|prove cause|causal|causat|causin|interven|interfer|change anything|change things|manipul|being watched|are watched|notice you|notice the|see you|see the researcher|observer|bias|wait|takes a long|take a long|time consum|takes time|variables|other factors|outside factors|repeat|replicat|may not happen|might not happen|may never happen|might never happen|not see the behav|act different|why people|why they|why the|why some|interpret|privacy|unpredict"
      ],
      "notWith": [
        19
      ],
      "reject": "\\b(has|have|gives?|too much|more|full|total|easy to|can|able to)( (too much|more|full|total|a lot of|complete))? control|\\bunlike (an )?experiment.*(?<!no )control group|\\bcan (show|prove)( \\w+)? caus|natural (setting|environment)$"
    },
    {
      "id": 34,
      "video": 3,
      "q": "What does a correlation close to zero tell you about two variables?",
      "a": "They have little or no relationship. Knowing one tells you almost nothing about the other.",
      "right": "They have little or no relationship",
      "wrong": [
        "One of them must cause the other",
        "They move in opposite directions",
        "They are almost exactly the same"
      ],
      "word": "UNRELATED",
      "clue": "When r is close to 0, two variables are ___",
      "keywords": [
        "not relat|arent relat|arent really relat|not really relat|unrelat|no relat|not connect|arent connect|no connect|unconnect|no link|not link|arent link|no correl|not correl|arent correl|no assoc|not assoc|arent assoc|uncorrel|weak|nothing|no pattern|nt affect|nt effect|not affect|not effect|no effect|no affect|independent|no real|little|not have|nt have|barely|hardly|isnt a relat|isnt any|isnt much|isnt a link|not much|no strong|lack|not strong|systematic|cant predict|nt predict|nt tell|not tell|no corel|no corr|not predict|nothing in common|not similar"
      ],
      "notWith": [
        14,
        16
      ],
      "reject": "^(?!.*\\b(not|no|isnt|arent|without|lack|dont|doesnt|hardly|never|barely|weak|little)\\b).*\\b(strong|perfect|negative|positive|opposite)|\\b(have|is|are) (a )?(strong|negative|opposite|perfect)"
    },
    {
      "id": 35,
      "video": 4,
      "q": "Why do researchers put people into groups by chance in an experiment?",
      "a": "So the groups start out about the same. Then a difference at the end should come from the treatment.",
      "right": "So the groups are alike at the start",
      "wrong": [
        "So the sample matches the population",
        "So nobody knows they are in a study",
        "So every group gets the treatment"
      ],
      "word": "SIMILAR",
      "clue": "Random assignment makes the groups ___ at the start",
      "keywords": [
        "same|alike|similar|simular|equal|even|balanc|fair|bias|confound|other variab|other factor|outside factor|other differ|characterist|personal trait|traits|rule out|caused|causes|the cause|causing|its the treatment|treatment that|treatment is what|treatment made|third var|compar|spread|mixed|individual differ|preexist|pre exist|only difference|only thing|skew|one group isnt|one group doesnt|all the smart|on one side|in one group|rig"
      ],
      "notWith": [
        10,
        23,
        24
      ],
      "reject": "\\bsame treatment|get the same|\\bpopulation\\b|generaliz|placebo|\\bnot (be )?(the same|equal|fair|similar|alike)|\\b(un|not )(equal|fair) groups$|\\bless fair"
    },
    {
      "id": 36,
      "video": 6,
      "q": "Before a study with people can begin, who has to review and approve it?",
      "a": "An independent ethics panel. In the U.S. it is often called an IRB.",
      "right": "An independent ethics panel",
      "wrong": [
        "The scientist running the study",
        "The journal that will print it",
        "The family doctors of the volunteers"
      ],
      "word": "PANEL",
      "clue": "An independent ___ must review a study before it starts",
      "keywords": [
        "panel|pannel|panal|board|irb|committee|comittee|commitee|committe|comitee|commity|commitie|council|ethics|ethic|institution|independent|independant|outside group|outside people|outside expert|review group|reviewers"
      ],
      "reject": "\\bpeer|\\bjournal|^(the )?(researchers?|scientists?|experimenters?|participants?)$|\\bnot (an? |the )?(panel|board|ethic|irb|committee)"
    },
    {
      "id": 37,
      "video": 6,
      "q": "Why do some psychologists study animals instead of people?",
      "a": "They can control more of the experiment and do things that would not be ethical with people.",
      "right": "They can control more of the experiment",
      "wrong": [
        "Animals think exactly as people do",
        "Animals can't feel any pain at all",
        "No rules protect research animals"
      ],
      "word": "ETHICAL",
      "clue": "Some animal studies do things that would not be ___ to do with people",
      "keywords": [
        "control|ethic|etical|moral|allowed|illegal|legal|cant do|cant be done|cant test|cant use|cannot do|cannot be done|cant experiment|couldnt|could not|not possible|wouldnt be|would not be|harm|danger|risk|unsafe|safe|safer|cruel|similar|simular|shorter|faster|breed|quick|life span|lifespan|live short|hurt|wrong to do|different question|easier|simpler|simple|brains like|like ours|like us|related to|in common|share our|share gen|share a lot"
      ],
      "reject": "\\banimals? (dont|cant|never|wont|arent|doesnt|cannot|do not)( \\w+){0,2} (feel|hurt|harm|pain|care|matter|ethic|right)|\\bno (rules|laws|ethics)|\\bthink (just |exactly )?(like|the same|as)|\\b(dont|doesnt|not) (matter|care)|\\b(less|no) control|\\b(its|is) (ok|okay|fine|ethical|not wrong|legal) to (hurt|harm)|^(?!.*\\b(not|isnt|un\\w+|cant|couldnt|wouldnt|more|less)\\b).*\\bmore cruel"
    },
    {
      "id": 38,
      "video": 6,
      "q": "When may researchers cause distress to animals in a study?",
      "a": "Only when no other method would work and the research is important enough.",
      "right": "When there is no other way and it is worth it",
      "wrong": [
        "When the animals were bred in a lab",
        "When it makes the study cheaper",
        "When the researcher owns the animals"
      ],
      "word": "OTHER",
      "clue": "Distress to animals is allowed only when there is no ___ way to do the study",
      "keywords": [
        "no other|alternat|altern|only way|no better|not another|no way around|necessar|neccess|necces|neces|neses|nesses|nessec|needed|need to|have to|has to|must be done|last resort|cant be avoid|unavoid|worth|justif|benefit|beneft|important|importent|valuable|value|outweigh|out weigh|good reason|good cause|cure|curing|help people|help human|helps people|helps human|save lives|save people|no choice|isnt another|isnt any other|nt any other|nothing else|not possible any|cant be done any|cant do it any"
      ],
      "reject": "\\bcheap|\\bfaster|\\bwhenever|^never\\b(?!.*\\b(unless|if|except))|\\balways\\b|\\bany ?time\\b|\\b(doesnt|dont) (matter|need|have)|(?<!if )(?<!when )\\b(not|isnt|arent) (really |that )?(necess|import|worth|justif|benefi|needed)|\\bno (reason|benefit|value)|animals? (are|is) not important"
    },
    {
      "id": 39,
      "video": 6,
      "q": "How can an experimenter's expectations change the results of a study?",
      "a": "The experimenter may give small hints without meaning to, and people then act the way that was expected.",
      "right": "By giving people hints without meaning to",
      "wrong": [
        "By telling people about the study afterward",
        "By giving every group the same treatment",
        "By picking people for the study by chance"
      ],
      "word": "CUES",
      "clue": "Without meaning to, an experimenter can give ___ that change how participants act",
      "keywords": [
        "cue|clue|hint|signal|tip off|tips off|body lang|tone|unconsc|subconsc|without meaning|without realiz|without know|without notic|accident|unintent|not on purpose|bias|treat them|treat p|treat some|treat one|treat the|treats p|treats the|treating th|treating p|act different|influenc|give away|gives away|giving away|lead|steer|what they expect|what he expect|what she expect|they expect|expected|want to see|want to find|wants to see|wants to find|want to happen|they want|nudge|facial|smil|favor|sway|interpret|look for|looking for|only notice|self fulfil|encourag|pressure|see what"
      ],
      "notWith": [
        30,
        40
      ],
      "reject": "\\b(cant|doesnt|dont|wont|not|never)( \\w+)? (change|affect|influence|matter|bias)|\\bplacebo|(?<!not )\\bon purpose|\\bmake (the|up) data|\\bsame treatment"
    },
    {
      "id": 40,
      "video": 6,
      "q": "How can participants' own expectations affect a study?",
      "a": "They may act the way they think they are supposed to, not the way they normally would.",
      "right": "They may act how they think they should",
      "wrong": [
        "They may forget to sign the consent form",
        "They may be too few for a good sample",
        "They may be placed in the wrong group"
      ],
      "word": "SUPPOSED",
      "clue": "Participants may act the way they think they are ___ to act",
      "keywords": [
        "suppos|supose|should|placebo|think they|think its|think it |thinking it|thinking a|thinking the|think the|think a|act different|behave different|act the way|act how|acting how|act like|behave how|behave the way|behave like|change how|change their|changes how|changes their|please|bias|what the researcher|what the experimenter|researcher want|experimenter want|expected|they expect|feel better|believe|beleive|demand char|not natural|nt be natural|act natur|act normal|behave norm|go along|guess|fake|faking|pretend|try to|trying to|self fulfil|feel the effect|influenc|answer how|answer the way"
      ],
      "notWith": [
        29,
        30,
        39
      ],
      "reject": "^(?!.*\\b(not|nt|dont|less|isnt|wont|instead|rather|arent|stop|doesnt|than|cant|unnatural\\w*|wouldnt)\\b).*\\b(act|behave|acting|behaving)( more)? (natural|normal)|\\b(wont|doesnt|dont|cant|not|never|no)( \\w+)? (affect|effect|change|influence|matter)\\w*( (the|a))? (study|results?|anything|it)|\\bconsent|\\bforget|\\bwrong group|^(?!.*\\b(not|dont|instead|than|arent|isnt|wont|less)\\b).*(like|be) themselves"
    }
  ]
});
