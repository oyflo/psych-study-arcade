// Chapter 11 question set, based on the professor's Chapter 11 slides. Wording is our own.
window.registerChapter({
  "num": 11,
  "title": "Personality",
  "source": "From the Chapter 11 slides.",
  "parts": [
    "Personality and Freud",
    "Freud's stages",
    "Neo-Freudians",
    "Trait approach",
    "Social cognitive approach",
    "Humanistic approach",
    "Measuring personality"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "What is personality?",
      "a": "A person's own mix of thoughts, feelings, and habits. It shapes how they usually act across situations.",
      "right": "A person's own typical way of thinking, feeling, and acting",
      "wrong": [
        "The mood a person happens to be in at one moment",
        "How smart a person is compared with others their age",
        "The part a person is asked to play in a group"
      ],
      "word": "UNIQUE",
      "clue": "Personality is each person's ___ mix of thoughts, feelings, and habits",
      "keywords": [
        "thought|think|feeling|emotion|behav|act|attitude|habit|trait|character|charater|charachter|kind of person|type of person|quality|qualities|who you are|who we are|who a person is|who someone is|who they are|how a person is|how someone is|how you are|what makes you|makes a person|makes someone|makes us|makes people|carry yourself"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(at|in|for) (one|a single|that|this) (moment|situation)|temporar\\w*|right now)|^(a |the |your |an |someones |persons )*(mood|iq|intelligence|looks|appearance)\\b|(way|how) (you|someone|a person|they) looks?\\b(?! at)|\\bhow smart",
      "also": [
        "THOUGHTS"
      ]
    },
    {
      "id": 2,
      "video": 1,
      "q": "What is the difference between Freud's preconscious and unconscious levels of the mind?",
      "a": "The preconscious holds things you can easily bring to mind if you try. The unconscious holds things you are not aware of.",
      "right": "Preconscious thoughts are easy to bring to mind; unconscious ones are not",
      "wrong": [
        "Unconscious thoughts are easy to bring to mind; preconscious ones are not",
        "Preconscious thoughts come from dreams; unconscious ones come from daily life",
        "Preconscious thoughts are learned from parents; unconscious ones are learned at school"
      ],
      "word": "ACCESSIBLE",
      "clue": "Preconscious memories are easily ___, but unconscious ones are out of reach",
      "keywords": [
        "access|acess|reach|retriev|recall|remember|bring|aware|pull|easy|easi|hidden|hiden|buried|get to|not know about|dont know about|cant|cannot|think of|think about|locked|available|thinking about|could"
      ],
      "reject": "\\b(un|sub)\\s?cons\\w*((?!\\bpre|\\bnot?\\b|cant|cannot|never|\\bhard|difficult|dont|isnt|less|arent|unaware|without|more).)*\\b(eas\\w*|access\\w*|acess\\w*|can be|you can|could|aware of|available)\\b|\\b(awake|asleep|sleep\\w*|knocked)\\b|(?<!\\b(can|could|easy|easily|easier|able) (\\w+ ){0,2})\\bpre\\s?cons\\w*((?!\\bun\\s?con|\\bsub|\\bbut\\b|\\beas|\\bcan\\b).)*\\b(cant|cannot|never|hidden|hiden|buried|repress|hard to|impossible|inaccess|unaware)(?!((?!\\bun\\s?con).)*\\b(but|eas|until|unless|can)\\b)|(?<!\\b(not|cant|cannot|never|dont|hard to|unable to|difficult to|less) (\\w+ )?)\\b(access|reach|recall|retriev\\w*|remember|easy to (access|reach|recall|get)) (the |your )?(un|sub)\\s?cons\\w*\\b(?! (\\w+ )?(is|are|isnt|arent|you|u|cant|cannot)\\b)"
    },
    {
      "id": 3,
      "video": 1,
      "q": "In Freud's theory, what does the id want?",
      "a": "Pleasure right away. It is the part we are born with, and it pushes for basic urges without caring about rules.",
      "right": "Instant pleasure and basic urges",
      "wrong": [
        "A realistic plan that fits the rules",
        "To do what is morally right",
        "Approval and respect from others"
      ],
      "word": "PLEASURE",
      "clue": "The id follows the ___ principle",
      "keywords": [
        "pleasure|plesure|plessure|gratif|satisf|instinct|urge|desire|impuls|instant|immediate|right now|right away|feel good|feels good|fun|whatever it wants|what it wants|sex|food|basic need|basic needs|wants now|want now|want it now|everything|own way"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:moral\\w*|realis\\w*|realit\\w*|conscience|balanc\\w*|mediat\\w*|perfect\\w*|compromis\\w*)|\\b(not|no|avoid\\w*|against|control\\w*|block\\w*) (the |any )?(pleasure|gratif|urge|instinct|impuls)|(?<!\\b(not|doesnt|never|wont|without|no|cant|hates?|hate to) )\\bdelay"
    },
    {
      "id": 4,
      "video": 1,
      "q": "What is the ego's job in Freud's theory?",
      "a": "It is the go-between. It meets the id's wants in realistic ways that fit the rules of the real world.",
      "right": "To balance the id's urges with the real world",
      "wrong": [
        "To push for pleasure right away",
        "To judge what is morally right or wrong",
        "To store memories that were forgotten"
      ],
      "word": "REALITY",
      "clue": "The ego follows the ___ principle",
      "keywords": [
        "reality|realis|realality|real world|balanc|mediat|meadiat|negotiat|middle|referee|compromis|between|manage|control the id|controls the id|control id|keep the id|keeps the id|in check|rational|logic|peace|settle|moderat|practical|both the id|both sides|please both|satisfy the id|satisfies the id|decision|decid|keep id|keeps id|keeping id|id under control|id in line|id from"
      ],
      "reject": "\\b(is|its|be|as|act as|acts as|works as) (like )?(the |your |a |our )?(conscience|moral|judge)|(?<!\\b(not|doesnt|cant|dont|never) )\\b(ignor\\w*|avoid\\w*|escap\\w*|den(y|ies)\\w*|not|isnt) (the |be |in )?real|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(instant|immediate) (pleasure|gratif\\w*))",
      "notWith": [
        3
      ]
    },
    {
      "id": 5,
      "video": 1,
      "q": "Which part of personality, in Freud's theory, works like a conscience and judges right from wrong?",
      "a": "The superego.",
      "right": "The superego",
      "wrong": [
        "The id",
        "The ego",
        "The preconscious"
      ],
      "word": "SUPEREGO",
      "clue": "The ___ follows the morality principle",
      "keywords": [
        "superego|super ego|supper ego|supperego|superago|supergo|suepr|sueper|supereago|super"
      ],
      "reject": "\\bnot (the )?sup+er|^(?!.*\\b(not|isnt)\\b)(the |its |it is )*(id|ego)\\b"
    },
    {
      "id": 6,
      "video": 1,
      "q": "What do defense mechanisms do, according to Freud?",
      "a": "They keep anxiety down when the id and superego pull in different directions. This protects the ego.",
      "right": "Protect the ego by lowering anxiety",
      "wrong": [
        "Raise anxiety so a person faces the problem",
        "Let the id act on every impulse",
        "Bring hidden memories into awareness"
      ],
      "word": "ANXIETY",
      "clue": "Defense mechanisms protect the ego by lowering ___",
      "keywords": [
        "anxi|anix|axiety|anxeity|stress|protect|portect|cope|coping|guard|shield|distort|defend|pain|upset|uncomfort|threat|worry|worries|bad feeling|guilt|negative feeling|negative emotion|hard feeling|conflict|bad thought|feel better|hide the truth|from the truth|lie to your|lying to your|not feel bad|from feeling bad|less bad"
      ],
      "reject": "(?<!\\b(that|what|which|things|thing|whatever|not|dont|thoughts|feelings|could|would|might) )\\b(rais\\w*|increas\\w*|caus\\w*|creat\\w*|produc\\w*|bring\\w* on|more|give you|gives? (you|people)|mak\\w* (you|people|us|the ego)( feel)?) (you |the |your )?(more )?(anx|stress)|\\b(not|dont|doesnt|never) (protect|reduc|lower|cope|guard|defend)|\\banx\\w* (worse|higher|stronger)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:physical\\w*|disease|germs|immune|attackers?)|protect\\w* (the |your |our )?(id|super ?ego)\\b"
    },
    {
      "id": 7,
      "video": 2,
      "q": "What are Freud's five psychosexual stages, in order?",
      "a": "Oral, anal, phallic, latency, genital.",
      "right": "Oral, anal, phallic, latency, genital",
      "wrong": [
        "Anal, oral, latency, phallic, genital",
        "Oral, phallic, anal, genital, latency",
        "Oral, anal, latency, phallic, genital"
      ],
      "word": "LATENCY",
      "clue": "Freud's stages: oral, anal, phallic, ___, genital",
      "keywords": [
        "oral|orel|orral",
        "anal|annal|anel",
        "genit|genet|gentil|gental|gentital"
      ],
      "reject": "^(?!.*\\bor+[ae]l.*\\ban+[ae]l.*\\b(ph|f|p)[aeio]l+.*\\bla(t|y)\\w*.*\\bgen)"
    },
    {
      "id": 8,
      "video": 2,
      "q": "What is the Oedipus complex?",
      "a": "In the phallic stage, a young boy desires his mother and sees his father as a rival. For girls, the match is called the Electra complex.",
      "right": "A child's desire for the opposite-sex parent",
      "wrong": [
        "A child's fear of being away from both parents",
        "A child's wish to be better than older siblings",
        "A child's anger about strict toilet training"
      ],
      "word": "PARENT",
      "clue": "Oedipus complex: a child desires the opposite-sex ___",
      "keywords": [
        "parent|mother|mom|mum|opposite sex|father|dad|mama",
        "love|loving|desir|attract|atract|attach|want|sexual|crush|feelings|jealous|rival|compet|marry|lust|like|fall|obsess|affection|romantic|into his|into their|sleep with|in to"
      ],
      "reject": "^(?!.*(opposite|mother|mom|mum|jealous|rival)).*\\bsame (sex|gender)|^(a |the |when a |when |its |it is |its when a )*(girl|daughter)s?\\b(?!.*(boy|\\bson\\b|opposite))|\\b(love\\w*|attracted|attraction|desir\\w*|wants?|crush|feelings) ((?!kill|rid|replac|beat|hat|compet|\\bbe\\b|mother|mom|mum|out|take|from|and|of\\b|get|parent)\\w+ ){0,3}(father|dad)\\b|\\b(hates?|hatred|dislikes?|fears?|afraid of|jealous of|competes? with) (\\w+ )?(mother|mom|mum)\\b|\\bseparat|\\bsibling|\\bbe (just )?like (his|her|their|the)|^(?!.*(mother|mom|mum|father|dad|parent|opposite|mama|other (sex|gender))).*\\bothers?\\b|\\bnot (love|want|like|attract|desir)|\\bdoesnt (love|want|like)",
      "notWith": [
        33
      ]
    },
    {
      "id": 9,
      "video": 2,
      "q": "In Freud's theory, what is a fixation?",
      "a": "Getting stuck in a psychosexual stage because its needs were not properly met.",
      "right": "Being stuck in a stage because its needs were not met",
      "wrong": [
        "Moving through a stage faster than other children",
        "Blaming other people for your own unwanted feelings",
        "Remembering every conflict from a stage clearly"
      ],
      "word": "STUCK",
      "clue": "A fixation means that part of a person stays ___ in an early stage",
      "keywords": [
        "stuck|stuk|stay|trapped|unresolv|nt resolv|not resolv|never resolv|nt met|not met|unmet|not being met|cant move|nt move|not mov|never moved|fail|nt complet|not complet|incomplet|unable to|nt gratif|not gratif|halt|held back|hold back|get past|got past|gets past|hung up|hang up|linger|too much or too little|nt satisf|not satisf|not getting enough|dont get enough|didnt get enough|not get enough|not fully|needs met|nt finish|not finish|never finish|frozen"
      ],
      "reject": "\\bneeds? (are|were|is|was|being|get)( fully| all| completely)? (met|satisf)\\w*(?! too)|\\b(not|never|isnt|without) (getting |being )?stuck|^(?!.*\\b(not|didnt|dont|never|without|wasnt|werent|isnt|arent|no|unable|fail\\w*|doesnt|stuck)\\b).*needs met"
    },
    {
      "id": 10,
      "video": 3,
      "q": "How did the neo-Freudians, such as Jung, Adler, and Horney, differ from Freud?",
      "a": "They agreed that the unconscious matters, but they put less weight on sex and aggression.",
      "right": "They put less weight on sex and aggression",
      "wrong": [
        "They said the unconscious does not exist",
        "They put more weight on sex and aggression",
        "They studied only how genes shape personality"
      ],
      "word": "AGGRESSION",
      "clue": "Neo-Freudians put less weight on sex and ___",
      "keywords": [
        "sex|agress|aggress|social|cultur|relationship|society|libido"
      ],
      "reject": "(?<!\\b(not|no|didnt) (\\w+ )?)\\bmore ((?!than|less|not|social|cultur|relation)\\w+ ){0,4}(sex|ag+res)|\\bless ((?!sex|ag|and|more|but)\\w+ ){0,3}(social|cultur|relation|societ)|^(?!.*\\b(less|not|didnt|dont|disagree\\w*|reject\\w*|down\\w*|away|over|too|more|except|without|no|instead|rather|beyond|besides|other|differ\\w*|never|than|lower\\w*|reduc\\w*|everything|only|doubt\\w*|social|cultur\\w*|relationships?|isnt|wasnt|didn|minimi[sz]ed?|little|stop\\w*|drop\\w*|all|didnt|arent|as much|move[ds]?|left|remov\\w*)\\b).*(sex|ag+res)|\\b(reject\\w*|denied|deny|no|believe in|disagreed (with|about)|got rid of|ignored) (the )?(idea of |existence of )?(the |an )?unconsc(?!.*\\bstill)|unconscious (does not|doesnt|didnt|isnt)|\\bthey (\\w+ ){0,2}sex\\w* (\\w+ )?(mattered|was|is) (even |much )?(more|the most)|^(they |that |the |neo ?freudians )*(\\w+ )?only (\\w+ ){0,3}(sex|ag+res)",
      "notWith": [
        15
      ]
    },
    {
      "id": 11,
      "video": 3,
      "q": "What is Jung's collective unconscious?",
      "a": "A deep set of images and ideas that all people share.",
      "right": "Images and ideas shared by all people",
      "wrong": [
        "One person's own forgotten memories",
        "Rules that a child learns from parents",
        "Thoughts a person can easily recall"
      ],
      "word": "SHARED",
      "clue": "The collective unconscious holds images and ideas ___ by all people",
      "keywords": [
        "share|sharing|everyone|everybody|all people|all human|all of us|all man|all person|universal|whole human|humanity|human race|mankind|humankind|common|inherit|born with|ancest|species|every person|every human|all cultur|we all|passed down|passed on|people all|humans have|whole world|every culture"
      ],
      "reject": "\\bnot (\\w+ )?(shared|universal|common|inherited)|\\b(nobody|no one) (else )?shares|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:one persons|your own|persons own|someones own|unique to)",
      "notWith": [
        12
      ]
    },
    {
      "id": 12,
      "video": 3,
      "q": "In Jung's theory, what are archetypes?",
      "a": "Shared symbols or themes found in all people, such as the shadow and the persona.",
      "right": "Shared symbols or themes, such as the shadow",
      "wrong": [
        "Stable traits found with factor analysis",
        "Early stages that children get stuck in",
        "Defenses that keep anxiety away"
      ],
      "word": "SYMBOLS",
      "clue": "Archetypes are universal ___, such as the shadow",
      "keywords": [
        "symbol|simbol|symbal|theme|image|character|figure|pattern|model|prototype|represent|shadow|animus|role|template|hero|idea|mental pic|wise old"
      ],
      "reject": "^(i have )?no idea|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:traits?|stages?|defen[sc]es?|disorders?|personality types?)|\\bpersonal (memor|imag|exper|symbol)|\\bown (memor|past)",
      "notWith": [
        11
      ]
    },
    {
      "id": 13,
      "video": 3,
      "q": "What is an inferiority complex, according to Alfred Adler?",
      "a": "Such a deep feeling of being less than others that a person gives up on getting past their problems.",
      "right": "Feeling so much less than others that a person gives up",
      "wrong": [
        "Feeling so much better than others that a person brags",
        "A fear of being left alone by both parents",
        "A desire for one parent mixed with guilt"
      ],
      "word": "HELPLESS",
      "clue": "With an inferiority complex, a person feels ___ and less than others",
      "keywords": [
        "less than|t good enough|never good enough|not as good|worse than|inadequa|helpless|weak|below|beneath|lower than|inferior|infer|incapab|powerless|not enough|low self|worthless|give up|gives up|giving up|insecur|t overcome|unable to overcome|inability|lesser|smaller than|arent as good|isnt as good|others are better|else is better|better than you|better than them|not being good|not feeling as good|not feel as good|dont feel as good|doesnt feel as good|not feeling good|dont feel good|not worth|arent enough|compared to others|suck"
      ],
      "reject": "\\b(not|never|dont|doesnt) (feel |feeling |being )?(inferior|helpless|weak|less than)|\\b(feel\\w*|think\\w*|belie\\w*|being|acting) (that )?(you are |youre |they are |theyre |much |like )*(superior|above|better than (everyone|others|other|everybody|the rest))|others are (less|below|beneath|inferior|worse|weak)|\\b(sexual|opposite sex)|^(?!.*(less|inferior|good enough|compar|people|others|everyone|worse|below)).*\\b(family|parents?|childhood)",
      "notWith": [
        14
      ]
    },
    {
      "id": 14,
      "video": 3,
      "q": "What did Karen Horney mean by basic anxiety?",
      "a": "A feeling of helplessness that comes from troubled family relationships early in life.",
      "right": "Feeling helpless because of troubled early family ties",
      "wrong": [
        "Fear of one object, learned through conditioning",
        "Worry caused by the id's sexual urges",
        "Stress from being born after older siblings"
      ],
      "word": "FAMILY",
      "clue": "Horney: basic anxiety grows out of troubled early ___ relationships",
      "keywords": [
        "helpless|family|famly|parent|childhood|child|relationship|alone|isolat|insecur|home|unloved|abandon|lonely|caregiver|your mother|their mother|his mother|her mother|the mother|a mother|upbringing|unsafe|hostile|neglect|kid"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:sexual\\w*|sex|opposite sex|birth order|siblings?|phobia|conditioning)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(warm|loving|healthy|good|strong|happy) (early )?(family|parent\\w*|relationship\\w*|home|childhood))",
      "also": [
        "HELPLESS"
      ]
    },
    {
      "id": 15,
      "video": 3,
      "q": "What is one major criticism of Freud's theory?",
      "a": "It was not based on scientific data. Critics also say it puts too much weight on sex, aggression, and males.",
      "right": "It relied on case studies, not scientific data",
      "wrong": [
        "It ignored what happens in childhood",
        "It relied only on large lab experiments",
        "It gave too much credit to conscious choices"
      ],
      "word": "SCIENTIFIC",
      "clue": "Critics say Freud's theory lacks ___ data",
      "keywords": [
        "scien|sience|evidence|proof|prove|data|case stud|test|falsif|sex|aggress|agress|male|about men|on men|for men|to men|toward men|only men|favors men|women|woman|cultur|research|biased|bias|small sample|sample size|sample was|few patient|own patient|experiment|measur|western|generaliz|empiric|facts"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(too|very|so|highly|really) scien\\w*|(ignor\\w*|left out|forgot) (\\w+ )?(child\\w*|unconscious|sex\\w*|aggress\\w*)|too (much|many) (scien\\w*|data|evidence|research|experiment\\w*|test\\w*)|well supported|strong evidence|lots of (evidence|data|proof))|\\b(not|didnt|doesnt|never) (\\w+ )?enough (\\w+ )?(on |about )?(sex|ag+ress)|\\b(not|didnt|doesnt) (\\w+ ){0,2}(sex\\w*|aggress\\w*) enough|\\b(less|too little) (\\w+ )?(\\w+ )?sex|\\b(was|is|its) (all |only |mostly )?(based on|backed by|supported by|proven by) (\\w+ )?(scien|data|evid|experim|research)|\\bonly (on )?(\\w+ ){0,2}experiments|\\btoo (much )?(based|reliant) on (\\w+ )?(exper|scien|data|evid)|\\bignored (childhood|the unconscious|sex)",
      "notWith": [
        10,
        38
      ]
    },
    {
      "id": 16,
      "video": 4,
      "q": "In Allport's trait theory, how is a cardinal trait different from a secondary trait?",
      "a": "A cardinal trait shows up in every situation. A secondary trait shows up only in certain situations.",
      "right": "Cardinal traits show in all situations; secondary traits only in some",
      "wrong": [
        "Cardinal traits show only in some situations; secondary traits in all",
        "Cardinal traits are learned; secondary traits are inherited",
        "Cardinal traits are kept secret; secondary traits are easy to spot"
      ],
      "word": "EVERY",
      "clue": "A cardinal trait shows up in ___ situation",
      "keywords": [
        "all situation|all the time|in all|across all|all of|all aspect|all part|all area|every|always|domina|whole|entire|constant|consisten|consistan|only some|specific|certain|some situation|sometimes|situational|depend|strong|main|most important|rules your|rule your|define|less important|not always|rarely|occasion|across situation|controls|one big|one thing|known for|biggest|your life|small|minor|preference"
      ],
      "reject": "\\bsecond\\w*((?!cardinal|only|less|not|some|specific|certain|doesnt|dont|arent|isnt|never|rare).)*\\b(all|every\\w*|always|whole|domina\\w*|entire|constant\\w*|consisten\\w*|define\\w*)\\b|\\bcardinal((?!second|\\ball\\b|every|always|whole|domin|not|constant|consist|more|entire|strong|main|most|define|across).)*\\b(only|some\\w*|specific|certain|less|depend\\w*|rarely|occasion\\w*|situational)\\b|\\bno differen|\\bthe same thing|\\bcardinal((?!second|\\bnot\\b|\\bisnt\\b).)*\\b(small\\w*|minor|weak\\w*|preferences?)\\b|\\bsecond\\w*((?!cardinal|\\bnot\\b|isnt|arent|less).)*\\b(biggest|one big|known for|main|strong\\w*)\\b"
    },
    {
      "id": 17,
      "video": 4,
      "q": "In Cattell's theory, what is the difference between surface traits and source traits?",
      "a": "Surface traits are the ones that are easy to see. Source traits are the deeper factors underneath that explain them.",
      "right": "Surface traits are easy to see; source traits lie under them",
      "wrong": [
        "Source traits are easy to see; surface traits lie under them",
        "Surface traits are inherited; source traits are copied from friends",
        "Surface traits are healthy; source traits are signs of a disorder"
      ],
      "word": "UNDERLYING",
      "clue": "Source traits are the ___ factors that explain surface traits",
      "keywords": [
        "under|deep|cause|hidden|hiden|root|core|see|observ|visible|visable|notice|outside|the inner|are inner|is inner|inner trait|inner cause|inner factor|inside|obvious|appear|show|beneath|below|factor|explain|base|behind|make up|outward|external|internal|come from|comes from|foundation|on top|lead to|drive"
      ],
      "reject": "\\bsource((?!surface|under|caus|behind|cant|\\bnot\\b|dont|hidden|deep|explain|root|core|inner|inside|lead|drive|foundation|make|base|below|beneath|factor).)*\\b(visible|see|seen|observ\\w*|outside|obvious|outward|external|notic\\w*|on top|show\\w*)\\b|\\bsurface((?!source|see|visible|visable|observ|obvious|show|outside|notic|outward|external|\\bnot\\b|appear|top).)*\\b(under|underl\\w*|deep\\w*|hidden|root|core|cause\\w*(?! by)|beneath|inner|inside|internal|lie under)\\b|\\bno differen|\\bsurface (traits? )?(causes?|explains?|leads? to|controls?) (the )?source"
    },
    {
      "id": 18,
      "video": 4,
      "q": "In Eysenck's theory, how do introverts and extraverts differ?",
      "a": "Introverts turn their energy inward. Extraverts turn it outward, toward people and the world.",
      "right": "Introverts turn energy inward; extraverts turn it outward",
      "wrong": [
        "Extraverts turn energy inward; introverts turn it outward",
        "Introverts are unstable; extraverts are emotionally stable",
        "Introverts are reckless and hostile; extraverts are calm"
      ],
      "word": "INWARD",
      "clue": "Introverts turn their energy ___; extraverts turn it outward",
      "keywords": [
        "inward|outward|inword|outword|inside|outside|inner|outer|social|shy|quiet|quite|alone|outgoing|out going|themselves|other people|with others|around people|around others|from others|from people|reserved|recharge|external|internal|talkative|talk|loud|solitude|withdrawn|themself|oneself|crowd|party|parties|keep to|introspect|energy out|energy in|goes in|goes out|drain|energized by|energetic"
      ],
      "reject": "\\bintr[oa]\\w*((?!\\bextr|\\bnot\\b|less|dont|drain|exhaust|tire|avoid|los|away|dislike|hate|unlike|nervous|isnt|arent|rather|least).)*\\b(outw\\w*|outgoing|out going|outer|social|sociable|talkative|loud|crowds?|party|parties|with (other|people)|around (other|people)|(from|by) (other|people|being around)|outside|external)\\b|\\blocus\\b|\\bextr[oa]\\w*((?!\\bintr|\\bnot\\b|less|dont|drain|exhaust|tire|avoid|los|away|dislike|hate|unlike|isnt|arent|rather|least).)*\\b(inw\\w*|shy|quiet|alone|reserved|inner|inside|internal|withdrawn|solitude|themselves)\\b"
    },
    {
      "id": 19,
      "video": 4,
      "q": "What are the Big Five personality traits?",
      "a": "Openness, conscientiousness, extraversion, agreeableness, and neuroticism.",
      "right": "Openness, conscientiousness, extraversion, agreeableness, neuroticism",
      "wrong": [
        "Openness, confidence, extraversion, anger, nervousness",
        "Honesty, intelligence, loyalty, humor, kindness",
        "Introversion, stability, psychoticism, openness, honesty"
      ],
      "word": "OCEAN",
      "clue": "The first letters of the Big Five spell ___",
      "keywords": [
        "open|cons|conc|cont|extr|agre|neur"
      ],
      "reject": "^(?!(.*?\\b(open\\w*|con[sct][ceis]\\w*|extr[oae]\\w*|agre\\w*|ageea\\w*|neur\\w*|nuer\\w*|nur[oe]t\\w*|nerot\\w*|emotional stab\\w*|stability)\\b){4})"
    },
    {
      "id": 20,
      "video": 4,
      "q": "Dana worries a lot, and her moods change quickly. Which Big Five trait is she high in?",
      "a": "Neuroticism, which is about how emotionally stable or unstable a person is.",
      "right": "Neuroticism",
      "wrong": [
        "Conscientiousness",
        "Openness",
        "Agreeableness"
      ],
      "word": "NEUROTICISM",
      "clue": "People high in ___ are often anxious and moody",
      "keywords": [
        "neurot|neuorot|nuerot|nurot|nerot|neuro|neurt|unstable|instab|low emotional|low in emotional|low stab|not emotionally stab|not stable"
      ],
      "reject": "\\b(not|low|low in|less) neur|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:open\\w*|agree\\w*|consci\\w*|extr[oa]v\\w*)"
    },
    {
      "id": 21,
      "video": 4,
      "q": "What did studies of twins and adopted children suggest about personality?",
      "a": "Genes play a part. Adopted children are often more like their biological parents, and identical twins tend to be alike.",
      "right": "Genes help shape personality",
      "wrong": [
        "Only parenting shapes personality",
        "Adopted children act most like their adoptive parents",
        "Birth order decides personality"
      ],
      "word": "GENES",
      "clue": "Twin and adoption studies suggest that ___ help shape personality",
      "keywords": [
        "genes|genet|gentic|a gene|gene play|gene are|gene matter|gene affect|inherit|inherent|innate|hered|herit|biolog|bioligic|born|dna|nature|runs in|passed|birth parent|real parent|birth mother"
      ],
      "reject": "(?<!than )\\b(like|similar to|resembl\\w*|copy|match\\w*|take after|takes after) (their |the |there )?adopt|\\b(not|no|isnt|arent|doesnt|dont|little|nothing)(?! (only|just|all|entirely|completely|100|solely|purely|fully|adopt))( \\w+){0,3} (gene|inherit|hered|biolog)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(only|all|mostly|mainly|entirely|completely) (about |from |due to |by |the )*(environ\\w*|nurture|parenting|upbring\\w*))|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(only|entirely|completely|100|100 percent|totally) (\\w+ )?(genetic|genes|inherited))|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:birth order|genitals?)|\\bgenes? (dont|do not|doesnt|have no|has no|have nothing|play no)"
    },
    {
      "id": 22,
      "video": 5,
      "q": "What is Bandura's reciprocal determinism?",
      "a": "Our thoughts, our behavior, and our environment all keep affecting each other.",
      "right": "Thoughts, behavior, and environment all affect each other",
      "wrong": [
        "The environment alone controls how a person acts",
        "Unconscious urges control how we see the environment",
        "Genes set behavior, and the environment cannot change it"
      ],
      "word": "ENVIRONMENT",
      "clue": "Bandura: thoughts, behavior, and the ___ all affect each other",
      "keywords": [
        "environ|enviro|envior|enviornment|envrion|surround|world|situation|context|setting"
      ],
      "reject": "^(?!.*\\b(each ?other|one another|interact\\w*|both|two way|back and forth|mutual\\w*|cycle|loop|together|vice versa|reciproc\\w*|and (your |our |their |the )?(it|you|we|people|behavior|the environment|your environment|they|that|our environment|then it|your surroundings|surroundings|the world|your world|the situation|we also|you also) (also )?(affect|effect|influenc|chang|shap|impact)\\w*)\\b)(?!(?=.*(thought|think|cogni|belie|mental|mind|person|feel|attitud))(?=.*(behav|\\bact)))|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:alone|one way|unconscious|genes?|genetic|instincts?)|(?<!not )\\bonly (the )?environ|\\b(dont|do not|never|doesnt|cant|cannot|not)(?! (only|just))( \\w+){0,2} (affect|effect|influenc|interact|change)",
      "notWith": [
        36
      ],
      "also": [
        "THOUGHTS",
        "ACTIONS"
      ]
    },
    {
      "id": 23,
      "video": 5,
      "q": "What is self-efficacy?",
      "a": "Your belief that you can succeed at a certain task. It can differ from one situation to another.",
      "right": "Belief that you can succeed at a certain task",
      "wrong": [
        "How much you like yourself overall",
        "Belief that luck controls what happens to you",
        "Reaching your full potential in life"
      ],
      "word": "SUCCEED",
      "clue": "Self-efficacy is your belief that you can ___ at a task",
      "keywords": [
        "belie|beleif|beleive|belive|expect|confiden|trust|faith|think|sure|feel|how well|convic|certain|know",
        "succe|suces|sucess|can do|able|abil|accomplish|achiev|acheiv|capab|do it|do well|handle|pull off|task|good at|compet|perform|can|goal|job|complet|something done|get things|get stuff|in yourself|in urself|in ur self|in your self|in themsel|in oneself"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(like|love|value|accept) (yourself|themselves|oneself)|(good|bad) about (yourself|themselves|oneself)|self esteem|self worth|your worth|luck|fate|full potential|proud)|\\b(you|they|one|person) (cant|cannot|wont|will fail)\\b(?!.*\\b(or|whether)\\b)|\\bothers can\\b"
    },
    {
      "id": 24,
      "video": 5,
      "q": "Tia fails a test and says, \"I just had bad luck.\" In Rotter's terms, what kind of locus of control is she showing?",
      "a": "External. She blames outside forces, such as luck, and not her own actions.",
      "right": "External locus of control",
      "wrong": [
        "Internal locus of control",
        "Unconscious locus of control",
        "Cardinal locus of control"
      ],
      "word": "EXTERNAL",
      "clue": "Blaming luck for a bad grade shows an ___ locus of control",
      "keywords": [
        "extern|exstern|extren|exteral|exturn|outside|outer|exterior|exern|extenal|exter"
      ],
      "reject": "\\bnot (an? )?(extern|outside)|^(?!.*\\bnot\\b)(an? |its |it is |the |her |she has |she is |showing |using )*intern|\\bintern\\w* (or|and) extern|\\bextern\\w* (or|and) intern"
    },
    {
      "id": 25,
      "video": 6,
      "q": "What does the humanistic approach say shapes personality most?",
      "a": "Free will. People make their own choices and take an active part in their own growth.",
      "right": "Free will and personal choice",
      "wrong": [
        "Hidden conflicts from childhood",
        "Inherited traits that stay the same",
        "Rewards and punishments from others"
      ],
      "word": "CHOICE",
      "clue": "The humanistic approach stresses free will and personal ___",
      "keywords": [
        "free will|freewill|free wil|choice|choise|choos|chose|decision|decide|self actual|potential|own control|growth|self develop|themselves|yourself|ourselves|the person|person them|individual|own action|freedom|self concept|own life|self growth|your own|their own|responsib|to grow|to be better|get better|be their best|be your best|better themsel|better yourself|people are good|naturally good|basically good"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:unconscious\\w*|genes?|genetic\\w*|inherit\\w*|traits|environ\\w*|rewards?|punish\\w*|childhood|other people)|\\b(no|not|dont have|doesnt have|lack of|without) (\\w+ )?(free ?will|choice|free|choos)",
      "notWith": [
        26
      ]
    },
    {
      "id": 26,
      "video": 6,
      "q": "In Maslow's theory, what is self-actualization?",
      "a": "Reaching your full potential. It is at the top of his hierarchy, after the more basic needs are met.",
      "right": "Reaching your full potential",
      "wrong": [
        "Meeting physical needs like food and water",
        "Believing that you can pass a certain test",
        "Being accepted by others no matter what"
      ],
      "word": "POTENTIAL",
      "clue": "Self-actualization means reaching your full ___",
      "keywords": [
        "potential|potental|potencial|potiential|best self|best version|best you|your best|become all|all you can|everything you can|fulfil|fullest|highest|top of|top level|full self|true self|capable of|peak|best person|best they|best possible|best that|meant to be|who you really"
      ],
      "reject": "^(when you |when |meeting|having|getting|satisf\\w*|fulfil\\w*|ing| |have|meet|your|all|the|their|of)*\\b(basic|physical|physio\\w*|food|safety|bodily)\\b(?!.*(potential|best|top|highest|after|then))|\\b(bottom|lowest|base) (of|level|need)|\\b(not|never|without|failing to) (reach\\w*|achiev\\w*|fulfil\\w*|meet\\w*)",
      "notWith": [
        25
      ]
    },
    {
      "id": 27,
      "video": 6,
      "q": "What is unconditional positive regard, according to Carl Rogers?",
      "a": "Being accepted and valued by others no matter what you do.",
      "right": "Being fully accepted by others no matter what",
      "wrong": [
        "Acceptance only when you meet others' standards",
        "A good feeling about your own abilities",
        "Praise given as a reward for good behavior"
      ],
      "word": "ACCEPTANCE",
      "clue": "Unconditional positive regard means full ___ from others, no matter what",
      "keywords": [
        "accept|acept|except|love|loving|no strings|no matter|support|care|caring|respect|valu|liking|liked|like someone|like them|like you|without judg|nonjudg|non judg|not judg|no judg|warm|without condition|regardless|no condition|approv|kind|even if|even when"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(only (if|when)|as long as|unless|have to earn|must earn|earned|rewards?|depend\\w* on|(with|has|have) (some )?conditions|conditional)\\b)|(?<!\\b(even|regardless|regardless of|matter|not|care|not just|not only|and|or) )\\b(if|when) (you|they|someone|the person|a person) (do|does|are|is|act\\w*|behav\\w*|meet\\w*|succeed\\w*|deserve\\w*|earn\\w*|follow\\w*|did|respect\\w*|chang\\w*|lov\\w*|lik\\w*)\\b(?! (bad|wrong|something (bad|wrong)|mess|not|poorly|mean))|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:(accept\\w*|lov\\w*|lik\\w*|valu\\w*) (yourself|oneself|themself|themselves|your own))|\\bwhen earned|\\bnot (accept|lov|support|valu)|\\bonly (\\w+ ){1,5}(when|if)\\b"
    },
    {
      "id": 28,
      "video": 7,
      "q": "What is the difference between a reliable test and a valid test?",
      "a": "A reliable test gives consistent results. A valid test measures what it is supposed to measure.",
      "right": "Reliable means consistent; valid means it measures what it claims to",
      "wrong": [
        "Valid means consistent; reliable means it measures what it claims to",
        "Reliable means easy to score; valid means hard to cheat on",
        "Reliable means one person's opinion; valid means many people agree"
      ],
      "word": "CONSISTENT",
      "clue": "A reliable test gives ___ results",
      "keywords": [
        "consist|constant|consitent|same|repeat|again|stable|over time|every time|everytime|similar|each time|dependable",
        "measur|mesur|suppos|accura|acurate|claim|meant|correct|truth|true|right thing|actually|what it says|intend|test what|tests what|testing what|really|should"
      ],
      "reject": "\\bvalid\\w*((?!reliab|relia|measur|mesur|accura|suppos|\\bnot\\b|correct|claim|meant|right|actually|true|really|test what|tests what|should).)*\\b(consist\\w*|same|repeat\\w*|stable|again|every time)\\b|\\brelia\\w*(?!((?!valid).)*\\b(same|consist|constant|consit|repeat|stable|again|similar|every ?time|over time|each time|dependable))((?!valid).)*\\b(measur\\w*|accura\\w*|suppos\\w*|claims?|correct)",
      "also": [
        "STABLE"
      ]
    },
    {
      "id": 29,
      "video": 7,
      "q": "What is the MMPI-2 used for?",
      "a": "It is a self-report test that helps spot problem areas, such as signs of a psychological disorder.",
      "right": "To find problem areas with a self-report test",
      "wrong": [
        "To find hidden wishes with inkblots",
        "To measure how smart a person is",
        "To learn about a person from stories they tell about pictures"
      ],
      "word": "PROBLEMS",
      "clue": "The MMPI-2 is a self-report test that helps find ___ in a person's functioning",
      "keywords": [
        "problem|disorder|mental|diagnos|self report|psychiat|psycholog|psycolog|personal|questionnaire|illness|ill|abnormal|inventory|issues|therapy|functioning|objective test|symptom"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:ink ?blots?|pictures?|stories|story|iq|intellig\\w*|smart|dreams?|careers?|memory|physical (illness|health|disease))"
    },
    {
      "id": 30,
      "video": 7,
      "q": "What is a projective test, such as the Rorschach inkblot test?",
      "a": "People say what they see in unclear images. The idea is that their answers show hidden, unconscious feelings.",
      "right": "People describe unclear images, which may show hidden feelings",
      "wrong": [
        "People answer true-or-false items about their own habits",
        "People who know the person check off statements about them",
        "Observers watch what happens before and after a behavior"
      ],
      "word": "HIDDEN",
      "clue": "Projective tests are meant to show ___ feelings and wishes",
      "keywords": [
        "hidden|hiden|unconsc|unconc|uncons|subcons|image|picture|photo|inkblot|ink blot|ambig|unclear|vague|what you see|what they see|you see|they see|see in|interpret|interpert|story|stories|project|reveal|unstructured|inner|deeper|random shapes|subjective|what u see|u see|a pic|pics|blur|blury|blob|blot|say what|shapes"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:true (or |and )?false|multiple choice|self report|check off|iq|intellig\\w*|eyesight|eye sight|how smart|objective)|\\bwell you (can )?see\\b|\\bslides\\b|\\bprojector|\\bshared\\b",
      "notWith": [
        40
      ],
      "also": [
        "UNCONSCIOUS",
        "STORY"
      ]
    },
    {
      "id": 31,
      "video": 1,
      "q": "What is a Freudian slip?",
      "a": "Saying something by accident that shows a hidden wish or thought.",
      "right": "An accidental remark that shows a hidden wish",
      "wrong": [
        "A stage of growth that a child gets stuck in",
        "A dream that comes back night after night",
        "A habit of blaming others for your own feelings"
      ],
      "word": "UNCONSCIOUS",
      "clue": "A Freudian slip lets an ___ thought come out by accident",
      "keywords": [
        "say|said|speak|spoke|word|talk|tongue|come out|comes out|came out|coming out|blurt|mistake|accident|acident|express|let out|lets out|slips out|slip out|slipping out|reveal|show|remark|call",
        "unconsc|unconc|uncons|subcon|subcous|hidden|hiden|really|true|truth|secret|real|actual|inner|impuls|the id|your id|ur mind|your mind|meant|mean|wish|desire|feel|thought|think|repress|want"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:forget\\w*|trips?|tripping|falls?|falling|jokes?|lie|lies|lying|on purpose|stuck|dreams?)\\b",
      "also": [
        "HIDDEN"
      ]
    },
    {
      "id": 32,
      "video": 2,
      "q": "In Freud's theory, what must a child learn in order to get through the anal stage?",
      "a": "To use the toilet. The child has to gain control over when they go.",
      "right": "To use the toilet",
      "wrong": [
        "To eat solid food",
        "To share with other children",
        "To act like the same-sex parent"
      ],
      "word": "TOILET",
      "clue": "The main challenge of the anal stage is ___ training",
      "keywords": [
        "toilet|toliet|toilit|tiolet|potty|pottie|poty|bathroom|bowel|to pee|poop|bladder|diaper|restroom|washroom|go to the bath|hold it in"
      ],
      "reject": "\\b(not|never) (\\w+ )?(potty|toilet)|\\b(breast\\w*|suck\\w*|chew\\w*|wean\\w*)\\b"
    },
    {
      "id": 33,
      "video": 2,
      "q": "According to Freud, how does a child get past the Oedipus or Electra complex?",
      "a": "By identifying with the same-sex parent. For example, a boy starts to copy his father.",
      "right": "By identifying with the same-sex parent",
      "wrong": [
        "By winning the love of the opposite-sex parent",
        "By spending less time with both parents",
        "By learning to use the toilet alone"
      ],
      "word": "IDENTIFY",
      "clue": "To get past the Oedipus complex, a boy starts to ___ with his father",
      "keywords": [
        "same sex|same gender|same-sex|identif|indentif|idenify|idenitfy|idntify|copy|copies|imitat|model|like his|like her|like him|like their|like the|like dad|like mom|like dad|relate|relating|admir|take after|takes after|look up to|looks up to|looking up to|looking up too|side with|bond with|bonding with|connect with"
      ],
      "reject": "^(?!.*(same|\\bnot\\b|instead|rather|give|gives|giving|stop|let|lets|letting|over|away from)).*\\bopposite|\\b(identif\\w*|like|copy\\w*|copies|imitat\\w*|relat\\w*|bond\\w*|connect\\w*|side) (more )?(with |to )?(the )?(opposite|other (sex|gender)|(?:his )(mom|mother|mum)|(?:her )(dad|father))|\\b(marry\\w*|toilet|potty|kill\\w*|winning|wins)\\b|\\b(not|never|stop\\w*|avoid\\w*) (\\w+ )?(identif\\w*|copy\\w*|be like|being like)|\\b(away from|avoid\\w*|less time with|hat(e|es|ing)) (\\w+ ){0,2}(same|father|dad|both)",
      "notWith": [
        8
      ],
      "also": [
        "PARENT"
      ]
    },
    {
      "id": 34,
      "video": 4,
      "q": "What is a personality trait, according to the trait approach?",
      "a": "A lasting tendency to act a certain way in most situations, such as being shy or friendly.",
      "right": "A lasting tendency to act a certain way",
      "wrong": [
        "A mood that lasts for a few hours",
        "A rule that a child learns at home",
        "A hidden wish that causes anxiety"
      ],
      "word": "TENDENCY",
      "clue": "A trait is a lasting ___ to act a certain way in most situations",
      "keywords": [
        "tend|tendancy|stable|steady|consist|consistan|constant|lasting|long term|endur|most situation|all situation|many situation|different situation|usual|always|typical|over time|pattern|charact|charater|qualit|feature|attribute|aspect|permanent|inherit|born with|biolog|part of who|part of your|part of someone|part of a person|part of their|the way you|the way u|the way someone|the way a person|how you act|how u act|how someone act|how a person act|how you normally|how they act|stays the same|stay the same|describes|shy|friendly|honest|outgoing|habit|natural"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:moods?|temporar\\w*|hidden|unconscious|repress\\w*|height|eye colou?r|hair|looks|once|skills?|intelligence|iq|learned from|changes? (every|all the|from|a lot)|only (in one|once)|one situation)\\b|\\bnot (stable|consistent|lasting|constant)\\b",
      "also": [
        "STABLE",
        "CONSISTENT"
      ]
    },
    {
      "id": 35,
      "video": 4,
      "q": "How much does personality usually change after about age 30, compared with when we are younger?",
      "a": "Less. Personality changes more when we are young, then it stays fairly stable.",
      "right": "It changes less and stays fairly stable",
      "wrong": [
        "It changes more and more each year",
        "It goes back to how it was in childhood",
        "It changes faster than in the teen years"
      ],
      "word": "STABLE",
      "clue": "After about age 30, personality is fairly ___",
      "keywords": [
        "less|little|lil|not much|not that much|nt much|not a lot|nt a lot|not a whole|young|when your a kid|as a kid|not after|doesnt|dont change|dont really|dont usually|dont much|dont tend|nt change|not change|stable|steady|small|slow|slight|same|barely|hardly|bearly|settle|set in|is set|pretty set|mostly set|stays|minor|consist|constant|fewer|rarely|stops|stop changing|not as much|nt as much|not very|not really|nt really|decreas|minim|fixed|solid|stick|lower|tiny|few change"
      ],
      "reject": "\\b(un|in)stab|\\b(not|less|never) (\\w+ )?(stable|steady|constant|consistent|fixed|set)\\b|\\b(more|faster|bigger|quicker) than (when|before|in|as|during|it did|we did|kids|teen|young|at)|\\b(little|way|lot|much) (more|faster)\\b(?! (stable|consist|steady|set|settled|constant|fixed|slow|when|before|as a|in|during))|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?<!\\b(?:young\\w*|kids|children|teens|teenagers) (?:\\w+ )?)(?:changes? (\\w+ )?(more|a lot|completely|the most|faster|drastically|tons)|more changes?|huge|drastic\\w*|big changes?)\\b(?!.*\\b(young\\w*|kids?|child\\w*|teen\\w*|before|earlier|when|stable|then)\\b)|\\bmore (\\w+ )?than (\\w+ )?young|\\b(more|a lot|faster) (\\w+ )?compared (to|with) (when|before|as)|\\bback to (how|child|the way)",
      "also": [
        "CONSISTENT"
      ]
    },
    {
      "id": 36,
      "video": 5,
      "q": "According to the social cognitive approach, what two things shape personality?",
      "a": "The environment and our thoughts. The way we see and explain events affects how we act.",
      "right": "The environment and our thoughts",
      "wrong": [
        "The id and the superego",
        "Our genes and our birth order",
        "Free will and basic needs"
      ],
      "word": "THOUGHTS",
      "clue": "Social cognitive approach: personality is shaped by our environment and our ___",
      "keywords": [
        "environ|enviro|envior|enviornment|envrion|envirm|surround|world|situation|social|people around|other people|experience|learn|upbring|society|others|outside|external|around you|around u|around us|where you",
        "thought|thougt|think|thinkin|cogn|mind|percep|perceiv|interpret|interpert|belie|mental|expect|understand|how you see|how we see|how you view|how we view|brain"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:unconscious\\w*|genes?|genetics?|biolog\\w*|id|superego|instincts?|free will|birth order|inherit\\w*)\\b",
      "notWith": [
        22
      ],
      "also": [
        "ENVIRONMENT"
      ]
    },
    {
      "id": 37,
      "video": 5,
      "q": "What does a person with an internal locus of control believe?",
      "a": "That their own actions decide what happens to them. For example, they passed because they studied.",
      "right": "Their own actions decide what happens to them",
      "wrong": [
        "Luck and fate decide what happens to them",
        "Other people decide what happens to them",
        "Hidden urges decide what happens to them"
      ],
      "word": "ACTIONS",
      "clue": "With an internal locus of control, you think your own ___ decide what happens to you",
      "keywords": [
        "own|themsel|yourself|urself|oneself|they control|you control|u control|can control|i control|in control|in charge|their action|your action|ur action|effort|hard work|work hard|working hard|stud|responsib|inside|from within|they cause|you cause|they make|you make|choice|behav|they do|you do|u do|up to them|up to you|up to u|because of them|because of you|their fault|your fault|their hands|your hands|have control|has control|control over|controls their|from them|internal f"
      ],
      "reject": "\\b(no|not in|not|out of|dont|doesnt|cant|cannot|without|lack|little|dont have|doesnt have|never) (\\w+ ){0,2}control|\\b(beyond|outside) (of )?(their|your) control|\\bnot (up to|because of|responsible)|\\bnothing (they|you|u) do|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?<!own )(?:luck|lucky|fate|destiny|chance|other people|others|outside (forces?|factors?|things?)|external\\w*|powerless|god|hidden|unconscious|urges|environment)\\b(?! (doesnt|dont|isnt|has nothing|have nothing|has no|have no|cant))",
      "notWith": [
        24
      ],
      "also": [
        "CHOICE"
      ]
    },
    {
      "id": 38,
      "video": 6,
      "q": "What is one criticism of the humanistic approach?",
      "a": "It is too hopeful about people, since not everyone means well. It also has little research behind it.",
      "right": "It is too hopeful about human nature",
      "wrong": [
        "It focuses too much on hidden urges",
        "It says people have no free will",
        "It relies too much on lab experiments"
      ],
      "word": "OPTIMISTIC",
      "clue": "Critics say the humanistic approach is too ___ about people",
      "keywords": [
        "optimis|optomis|naive|naiv|niave|nieve|hopeful|positive|postive|good|evil|bad people|bad side|bad thing|are bad|research|reserch|evidence|proof|prove|proven|scien|sience|data|test|unrealistic|not realistic|nt realistic|idealis|perfect|measur|vague|nice|negative|dark side|too simple|studies|basic needs|subjective|kind|mean well|means well"
      ],
      "reject": "\\btoo (negative|pessimis\\w*|scientific|dark|harsh)|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:too much (\\w+ )?(research|data|evidence|testing|science|on (\\w+ ){0,3}(urges?|unconscious|sex\\w*|childhood|past|rewards?|genes|genetics|biology|environment|negative|bad|evil)))|\\b(good|helps?|useful|great) (for|in|with|at) |\\b(lots|plenty|a lot|strong) (of )?(research|evidence|data|proof)\\b|\\b(has|have|with) (\\w+ )?(good|strong|lots of|solid) (research|evidence|data|proof|support)|\\bthe bad side only|\\bno free will|\\b(says|thinks|think|believes) (that )?(people|everyone|humans|we) (are|is) (all )?(bad|evil)|\\bsex\\w*\\b",
      "notWith": [
        15
      ],
      "also": [
        "SCIENTIFIC"
      ]
    },
    {
      "id": 39,
      "video": 7,
      "q": "What is one problem with self-report personality tests, such as the MMPI-2?",
      "a": "People may not answer honestly, so the results can be wrong.",
      "right": "People may not answer honestly",
      "wrong": [
        "The inkblots are hard to describe",
        "Only trained observers can fill them out",
        "They cannot be compared with a norm group"
      ],
      "word": "HONESTY",
      "clue": "A self-report test depends on the ___ of the person taking it",
      "keywords": [
        "honest|honost|honnest|lie|lying|truth|fake|faking|false|cheat|look good|look better|sound good|seem better|bias|exagger|inaccura|not accura|nt accura|not be accura|know themsel|know yourself|social desir|socially desir|pretend|hide|hiding|wrong answer|answer wrong|made up|make stuff up|make things up|manipulat|untrue|not true|nt true|not be true|trust"
      ],
      "reject": "^(?!.*\\b(lie|lies|lying|honest\\w*|dishonest\\w*|truth\\w*|fak\\w*|cheat\\w*)\\b).*\\btrue (or |and )?false|(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:ink ?blots?|pictures?|stor(y|ies))\\b|\\b(everyone|people|they) (is|are|will|always)( always)? (be )?(honest|truthful|tell)|\\btoo (honest|truthful)|\\b(impossible|cant|cannot|hard|no way|nobody|no one|never) (\\w+ )?(to )?(lie|fake|cheat)"
    },
    {
      "id": 40,
      "video": 7,
      "q": "What does a person do in the Thematic Apperception Test (TAT)?",
      "a": "They look at a picture and make up a story about it.",
      "right": "Tells a story about a picture",
      "wrong": [
        "Says what an inkblot looks like",
        "Marks statements as true or false",
        "Rates a friend on a list of traits"
      ],
      "word": "STORY",
      "clue": "In the TAT, a person looks at a picture and makes up a ___",
      "keywords": [
        "story|storry|stroy|storie|storys|narrat|a tale|whats happening|what is happening|whats happenin|what they think is happening|whats going on|what is going on|what they think is going on"
      ],
      "reject": "(?<!\\b(?:not|no|isnt|arent|wasnt|doesnt|dont|didnt|cant|cannot|never|unlike|than|without|instead of|rather than|nothing to do with|ignor\\w*|regardless of|lack of|nor) (?:(?!but|its|it|is|because)\\w+ ){0,4})\\b(?:ink ?blots?|true (or |and )?false|check off)\\b|\\b(read|reads|reading|listen|listens|listening|hear|hears|memori[sz]e\\w*|remember\\w*) (to )?(a |the |some )?stor",
      "notWith": [
        30
      ]
    }
  ]
});
