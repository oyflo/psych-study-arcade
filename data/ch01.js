// Psychology chapter 1 question set. From the Chapter 1 slides and their notes.
window.registerChapter({
  "num": 1,
  "title": "What Is Psychology?",
  "source": "From the Chapter 1 slides and their notes.",
  "parts": [
    "What psychology is",
    "Knowledge, truth and belief",
    "Philosophical roots",
    "Psychologists",
    "Early schools of thought",
    "Behaviorism and humanism",
    "Modern perspectives"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "Psychology is the scientific study of what two things?",
      "a": "Behavior and mental processes.",
      "right": "Behavior and mental processes",
      "wrong": [
        "Society and its traditions",
        "Brain diseases and their cures",
        "Right and wrong in human life"
      ],
      "word": "MENTAL",
      "clue": "Psychology is the scientific study of behavior and ___ processes",
      "keywords": [
        "behav|behev|behaiv|bahav|conduct|actions|acting|how we act|how people act|how humans act|people do|we do|humans do|act|ppl do|they do|ppl act|they act",
        "mental|mind|think|thought|cognit|brain|emotion|feel"
      ],
      "reject": "\\bmental (illness|disorder|disease|health)|\\bnot (the )?(mind|mental|behav|act)|brain activity|disease"
    },
    {
      "id": 2,
      "video": 1,
      "q": "Three goals of psychology are to describe, explain and predict behavior. What is the fourth goal?",
      "a": "To change behavior, using tools that can influence it.",
      "right": "To change behavior",
      "wrong": [
        "To rank behavior",
        "To record behavior",
        "To inherit behavior"
      ],
      "word": "CHANGE",
      "clue": "Describe, explain, predict and ___ behavior are the four goals of psychology",
      "keywords": [
        "chang|chnag|influenc|control|modif|improv|alter|shape|help|fix|better|treat|correct"
      ],
      "reject": "\\b(explain|describ\\w*|predict|understand|know|see|study|learn)( (how|why|when|what|whether|if|will|that|the|a|it|behaviou?rs?|people|someone))*( (how|why|when|what|whether|if|will|that|it|behaviou?rs?|people|someone)) (might |may |will )?(chang|influenc|control|alter|shape)|\\bnot (chang|influenc|control)"
    },
    {
      "id": 3,
      "video": 1,
      "q": "In the ABCs of psychology, B is behavior and C is cognition. What does the A, affect, mean?",
      "a": "Affect means feelings and emotions.",
      "right": "Feelings and emotions",
      "wrong": [
        "Thoughts and memories",
        "Actions others can see",
        "Reflexes and instincts"
      ],
      "word": "FEELINGS",
      "clue": "In the ABCs of psychology, affect means emotions and ___",
      "keywords": [
        "feel|emotion|emotoin|emot|mood|sentiment|feeling|felling|feal"
      ],
      "reject": "\\bnot (an? |your |our )?(feel|emot|mood)|\\b(thoughts?|thinking|actions?|behaviou?rs?) (and|or|not) (feel|emot)|(feel\\w*|emotions?) (and|or) (thoughts?|thinking|actions?|behaviou?rs?)\\b"
    },
    {
      "id": 4,
      "video": 2,
      "q": "You can't speak Greek, and you know that you can't. Which of the four types of knowledge is this?",
      "a": "A known unknown: you are aware that you don't know it.",
      "right": "A known unknown",
      "wrong": [
        "A known known",
        "An unknown known",
        "An unknown unknown"
      ],
      "word": "UNKNOWN",
      "clue": "Something you are aware you don't know is a known ___",
      "keywords": [
        "known unkn|known unk|know unkn|known un known|knows unkn|knwon unkn|know unk|known not known|know that you dont|know you dont|know that u dont|know u dont|know that i dont|know i dont|lack of knowledge"
      ],
      "reject": "(?<!not )(?<!not an )(?<!than an )(?<!known )(?<!know )(?<!not a known )\\bunk\\w* (unk\\w*|known?s?)\\b|\\b(dont|do not|not|without) know\\w* (that )?(you|u|i|we|they) (dont|do not)"
    },
    {
      "id": 5,
      "video": 2,
      "q": "What is objective truth?",
      "a": "A truth that matches how things really are. It can be checked with evidence.",
      "right": "A truth that matches reality and can be checked",
      "wrong": [
        "A truth that depends on one person's point of view",
        "A truth that most people in a group agree on",
        "A truth that is passed down through old stories"
      ],
      "word": "EVIDENCE",
      "clue": "Objective truth can be checked with ___",
      "keywords": [
        "fact|evidence|evidance|verif|prove|proof|measur|observ|real|actual|no matter|regardless|not opinion|not an opinion|not based on|isnt based on|doesnt depend|not depend|independent|confirm|tested|checked|unbias|for everyone|universal|without bias|not personal|whether you|whether or not|whether any|whether people|even if|reguardless|whether u|whether it|whether i|believe it or not|true for every|no matter who|stays true|always true|doesnt change|corresponds|matches"
      ],
      "reject": "^(?!.*\\b(not|no|nothing|whether|reguardless|isnt based|no matter|regardless|independent\\w*|without|doesnt|isnt|rather|instead|free|never|outside|despite|beyond|aside|unlike|vs)\\b).*\\b(opinions?|personal|perspective|point of view|groups?|cultur\\w*|shared|majority|feelings?)\\b|\\b(real|true|reality) (to|for) (one|a|that|each|an|the) (person|individual|group|culture)|\\b(cant|cannot|not|never|isnt) (be )?(a |actually |really )?(prove|fact|verif|measur|real|check|observ|test)|without (any )?(proof|evidence)"
    },
    {
      "id": 6,
      "video": 2,
      "q": "Almost everyone in a culture accepts an idea as true, so few people question it. What type of truth is this?",
      "a": "Inter-subjective truth: it is held by a whole group, not just one person.",
      "right": "Inter-subjective truth",
      "wrong": [
        "Objective truth",
        "Subjective truth",
        "Absolute truth"
      ],
      "word": "GROUP",
      "clue": "Inter-subjective truth is held by a whole ___, not just one person",
      "keywords": [
        "inter sub|intersub|inter su|intersu|intrasub|intra sub|normative|normitive"
      ],
      "also": [
        "CULTURE"
      ],
      "notWith": [
        29
      ],
      "reject": "\\bnot (an? )?inter|inter ?obj"
    },
    {
      "id": 7,
      "video": 2,
      "q": "How is a belief different from an ordinary thought?",
      "a": "A belief is a thought you are emotionally invested in being true.",
      "right": "You are emotionally invested in a belief being true",
      "wrong": [
        "A belief has been tested with scientific evidence",
        "A belief comes from the senses and a thought doesn't",
        "A belief can be measured and a thought can't"
      ],
      "word": "EMOTIONAL",
      "clue": "A belief is a thought with an ___ investment in it being true",
      "keywords": [
        "emotion|emotoin|invest|feel|true|truth|convinc|certain|accept|attach|commit|trust|faith|sure of|sure its|sure that|for sure|care about|value|sure about|real|confiden|convic|convict|strongly|firmly|you think is right"
      ],
      "reject": "(^|\\b(and|but|while|whereas|because|since) )(an? |the )?(ordinary |normal |regular )?thoughts? (is|are|has|have|carry|carries|comes? with|needs?|involves?)( (?!not|never)\\w+)? (emotion|true|truth|feel|invest|certain|accept|attach)|\\bbeliefs? (is|are|has|have|needs?|involves?)?( ?not|nt| no| less| without| doesnt \\w+| dont \\w+)( \\w+)? (emotion|feel|invest|attach)|\\bbeliefs? (is|are) (always|proven|a proven)"
    },
    {
      "id": 8,
      "video": 3,
      "q": "What is dualism?",
      "a": "The idea that the mind and body are two separate things.",
      "right": "The mind and body are separate things",
      "wrong": [
        "The mind and body are one and the same",
        "The mind is empty when we are born",
        "The mind has both good and bad sides"
      ],
      "word": "SEPARATE",
      "clue": "Dualism: the mind and the body are ___ things",
      "keywords": [
        "separat|seperat|seprat|different|diffrent|distinct|two|2|not the same|arent the same|not one|apart|split|divid|unconnect|not connected|disconnect|nonphysical|not physical|non physical|independent|non material|immaterial"
      ],
      "reject": "\\b(not|arent|never|isnt|cant be|cannot be)( \\w+)? (separat|seperat|different|distinct|two|split|divid|apart)|(?<!not )(?<!nt )(?<!not the )(?<!nt the )(?<!not one and the )\\bsame\\b|^(?!.*\\b(monism|not|opposite|unlike)\\b).*\\b(into|as|is|are) one\\b(?! (is|of))|personalit|\\bgood and (evil|bad)|two people"
    },
    {
      "id": 9,
      "video": 3,
      "q": "What did John Locke mean when he called a newborn's mind a blank slate?",
      "a": "We are born with no ideas. What we know comes from experience.",
      "right": "Our knowledge comes from experience",
      "wrong": [
        "We are born already full of ideas",
        "Our mind and body are separate",
        "We forget most of what we learned"
      ],
      "word": "EXPERIENCE",
      "clue": "Locke: the mind starts as a blank slate and is filled in by ___",
      "keywords": [
        "experien|expiri|experi|learn|empty|nothing|no knowledge|no ideas|no thoughts|without|know nothing|know anything|dont know any|doesnt know any|environment|senses|nurture|not born with|arent born with|filled|clean|not innate|isnt innate|no innate|not inborn|isnt inborn|arent inborn|not born know|arent born know"
      ],
      "also": [
        "LEARNED"
      ],
      "notWith": [
        21,
        39
      ],
      "reject": "^(?!.*\\b(not|nothing|no|none|arent|isnt|without|empty|rather|instead|dont|zero|blank)\\b).*\\b(born (with|knowing|already|full)|inborn|innate|inherit\\w*)|\\b(not|cant|cannot|dont|doesnt|never)( (able|be|ever|really|need|have|to))* (learn|come from experien|from experien)|\\bforget|already (know|filled|learned)"
    },
    {
      "id": 10,
      "video": 4,
      "q": "How is a psychiatrist different from a psychologist?",
      "a": "A psychiatrist is a medical doctor. Most psychologists have a PhD or PsyD instead.",
      "right": "A psychiatrist has a medical degree",
      "wrong": [
        "A psychiatrist has only a PhD",
        "A psychiatrist only studies animals",
        "A psychiatrist never treats people"
      ],
      "word": "MEDICAL",
      "clue": "A psychiatrist has a ___ degree, and a psychologist usually has a PhD or PsyD",
      "keywords": [
        "medic|md|m d|mds|prescri|perscri|perscib|doctor|docter|physician|meds|drugs|med school|med degree|pills"
      ],
      "notWith": [
        34
      ],
      "reject": "\\bpsychologists?( (is|are|has|have|can|needs?|a|an|the|who|that|one|do|does|also|go|goes|to|went|real|actual))* (medic|md\\b|m d\\b|prescri|perscri|drugs|meds|physician|doctors?\\b(?! of))|\\bpsychiatrists?( (is|are|has|have|can|be|a|an|real|actual|does|do))* ?(cant|cannot|dont|not|arent|isnt|doesnt)( (a|an|be|have|real|go|to|need|actual|give))* (medic|md\\b|presc|persc|doctor|physic|meds|drugs)|^(?!.*(medic|\\bmd\\b|\\bm d\\b|prescri|perscri|\\bmeds?\\b|physician|doctors?\\b)).*doctorate|\\bboth( (are|have|can|be|is|a|an|the|medical))* (doctor|medic|prescri)"
    },
    {
      "id": 11,
      "video": 4,
      "q": "Who was the first woman to earn a doctorate in psychology? She also studied animal behavior.",
      "a": "Margaret Floy Washburn.",
      "right": "Margaret Floy Washburn",
      "wrong": [
        "Mary Calkins",
        "Mamie Phipps Clark",
        "Karen Horney"
      ],
      "word": "WASHBURN",
      "clue": "Margaret Floy ___ was the first woman to earn a doctorate in psychology",
      "keywords": [
        "washbu|washbo|washbe|washbr|wasburn|washurn|washborn|waschburn|margaret floy"
      ]
    },
    {
      "id": 12,
      "video": 4,
      "q": "Who studied memory and became the first female president of the American Psychological Association?",
      "a": "Mary Calkins.",
      "right": "Mary Calkins",
      "wrong": [
        "Margaret Washburn",
        "June Etta Downey",
        "Anna Freud"
      ],
      "word": "CALKINS",
      "clue": "Mary ___ was the first female president of the American Psychological Association",
      "keywords": [
        "calkin|caulkin|calken|caulken|kalkin|calkns|calkis|calikin|mary whiton"
      ]
    },
    {
      "id": 13,
      "video": 4,
      "q": "What did Mamie Phipps Clark study in young children?",
      "a": "How children of color come to notice racial differences, and their self-esteem.",
      "right": "Racial identity and self-esteem",
      "wrong": [
        "Bonding with their mothers",
        "Learning their first words",
        "Memory for simple stories"
      ],
      "word": "RACIAL",
      "clue": "Mamie Phipps Clark studied ___ identity and self-esteem in preschool children",
      "keywords": [
        "race|racial|racism|raical|skin|color|colour|self esteem|selfesteem|self estem|ethnic|black|identity|self image|self worth|segregat|prejudic|discriminat|african|doll test|doll stud|doll exper|dolls to"
      ],
      "reject": "\\bgender|vision|colou?r ?blind|\\bnot (about )?(race|racial|self)"
    },
    {
      "id": 14,
      "video": 5,
      "q": "Who opened the first formal psychology lab, in Leipzig, Germany, in 1879?",
      "a": "Wilhelm Wundt.",
      "right": "Wilhelm Wundt",
      "wrong": [
        "William James",
        "Sigmund Freud",
        "Max Wertheimer"
      ],
      "word": "WUNDT",
      "clue": "Wilhelm ___ opened the first psychology lab in 1879",
      "keywords": [
        "wundt|wunt|wund|vundt|wunht|wudnt|wilhelm|vunt"
      ],
      "notWith": [
        35
      ]
    },
    {
      "id": 15,
      "video": 5,
      "q": "What did structuralists try to do with conscious experience?",
      "a": "Break it down into its smallest basic parts.",
      "right": "Break it down into basic parts",
      "wrong": [
        "Explain how it helps us survive",
        "Study it only as a whole",
        "Prove that it does not exist"
      ],
      "word": "ELEMENTS",
      "clue": "Structuralism: break consciousness down into its basic ___",
      "keywords": [
        "break|broke|braek|part|element|elemnt|piece|peice|component|compon|basic|building block|smallest|divid|separate|seperate|dissect|units|ingredient|split into|split it|made of|made up of|structure of|its structure"
      ],
      "notWith": [
        16
      ],
      "reject": "\\b(not|dont|never|without|didnt|instead of|rather than|cant) (try to )?(be )?(break|broke|divid|split|separat)|^(?!.*(break|broke|element|piece|small|compon|basic|building)).*\\b(purpose|function|surviv\\w*|adapt\\w*|whole)\\b|(whole|sum)( \\w+){0,5} parts|separate from the body"
    },
    {
      "id": 16,
      "video": 5,
      "q": "What is introspection?",
      "a": "Looking inward and reporting your own thoughts and feelings.",
      "right": "Looking inward and reporting your own thoughts",
      "wrong": [
        "Watching how other people act in public",
        "Asking many people to fill out a survey",
        "Uncovering hidden meanings in dreams"
      ],
      "word": "INWARD",
      "clue": "Introspection means looking ___ at your own mind",
      "keywords": [
        "own|self|inward|inside|within|inner|yourself|themsel|your thoughts|their thoughts|your mind|their mind|our thoughts|personal|internal|reflect|you feel|you think|they feel|they think|conscious exper|conscious thought|introspective|you are feel|youre feel|your feeling|their feeling|you are think|youre think|you sense|your experience|your sensation|their experience|ur thoughts|ur feel|ur mind"
      ],
      "notWith": [
        15,
        36
      ],
      "reject": "(?<!not )(?<!than )(?<!instead of )\\b(observ|watch|study|examin|look|analy[sz])\\w*( (at|the|of|how|into|for|behaviou?r|inside))* (others?|other people|someone|animals?|others?)\\b|^(?!.*\\b(not|than|instead)\\b).*\\b(someones|somebodys|someone elses|another persons|other peoples)|\\bask\\w* (others?|people|someone|many|other)(?! (to (describe|report|tell|explain|say|look)))|\\bscan|\\bmri|surgery|inside (of )?(the|your|a) brain|introver|\\bkeep\\w* to|\\bshy|\\b(be|being|prefer\\w*|like\\w*|want\\w*|stay\\w*) alone\\b|unconscious|\\bnot (look\\w* |think\\w* )?(at |about )?(your|one|their)"
    },
    {
      "id": 17,
      "video": 5,
      "q": "Functionalists such as William James cared less about what the mind is made of. What did they ask about it instead?",
      "a": "What the mind is for: how it helps us adapt and survive.",
      "right": "How it helps us adapt and survive",
      "wrong": [
        "How hidden wishes control it",
        "How it fills gaps in pictures",
        "How rewards and punishments train it"
      ],
      "word": "PURPOSE",
      "clue": "Functionalists asked about the ___ of the mind: how it helps us survive",
      "keywords": [
        "does|mind do|it do|can do|purpose|purpos|function|surviv|adapt|how it work|how the mind work|how it operates|use|role|help|job|its for|is for|mind for|what its good for|practical|benefit|why we have|why it|why do we have|why the mind|why behav|why people"
      ],
      "notWith": [
        28
      ],
      "reject": "^(?!.*(surviv|adapt|purpose|function|does|\\bnot\\b|rather|\\bwork|instead)).*(made of|made up|\\bparts\\b|elements|pieces)|unconscious|hidden|reward|^i (do|does)|does(nt)? (not )?(matter|exist)"
    },
    {
      "id": 18,
      "video": 5,
      "q": "According to Freud, what part of the mind drives much of what we do without our being aware of it?",
      "a": "The unconscious, with its hidden wishes, impulses and conflicts.",
      "right": "The unconscious mind",
      "wrong": [
        "The conscious mind",
        "The rational mind",
        "The moral conscience"
      ],
      "word": "UNCONSCIOUS",
      "clue": "Freud: hidden wishes in the ___ mind drive much of our behavior",
      "keywords": [
        "unconsc|unconc|unconsious|unconsius|uncons|subconsc|subcons|subconc|un conscious|sub conscious|hidden|repress|not aware|arent aware|unaware|the id|id"
      ],
      "notWith": [
        37
      ],
      "reject": "\\bnot (the )?(unconsc|subconsc)|\\bi ?d ?k\\b|\\bide[an]|\\bidea|^(it is )?the conscious|^(?!.*(uncon|subcon|not (the )?ego)).*\\bego\\b"
    },
    {
      "id": 19,
      "video": 5,
      "q": "What is the main idea of Gestalt psychology?",
      "a": "The whole is more than the sum of its parts, so we should study the whole.",
      "right": "The whole is more than the sum of its parts",
      "wrong": [
        "The mind must be broken into its elements",
        "Behavior comes from rewards and punishments",
        "Childhood conflicts shape who we become"
      ],
      "word": "WHOLE",
      "clue": "Gestalt: the ___ is more than the sum of its parts",
      "keywords": [
        "whole|hole|big picture|bigger picture|sum of|overall|complete|together|entire|entirety|pattern|context|not the parts|not just the parts|as one|unified|lose something|lose meaning|lose the meaning|organiz|organis|sees patterns"
      ],
      "reject": "\\bparts? (is|are)( \\w+)? (more|greater|better|bigger)|\\b(whole|hole) (is )?(less|smaller|equal|the same|just|only)|^(?!.*\\b(not|instead|rather|without|cant|dont|never|than|lose|loses|losing|lost)\\b).*\\b(break|broke|divid|split)|\\bparts? (matter|count)s? more"
    },
    {
      "id": 20,
      "video": 6,
      "q": "What did behaviorists think psychology should study?",
      "a": "Observable behavior that can be measured, not private thoughts.",
      "right": "Behavior that can be seen and measured",
      "wrong": [
        "Wishes and conflicts we hide from ourselves",
        "The basic parts of conscious experience",
        "Free will and how people reach their potential"
      ],
      "word": "OBSERVABLE",
      "clue": "Behaviorists studied only ___ behavior, the kind you can see and measure",
      "keywords": [
        "observ|obsrev|behav|behev|behaiv|bahav|measur|seen|you see|we see|can see|visible|could see|actions|outward|external|what people do|what we do|how people act|how we act"
      ],
      "reject": "^(?!.*\\b(not|no|instead|rather|without|ignor\\w*|than|dont|never|avoid\\w*|over|cant|isnt|arent)\\b).*\\b(thoughts?|thinking|minds?|mental|conscious\\w*|feelings?|unconscious|emotions?|dreams?|free will)\\b|\\b(thoughts?|minds?|mental \\w+|feelings?|conscious\\w*) ?(and )?(not|rather than|instead of|over) (just |only )?(the )?(observ|behav|action|what)|(?<!that is )(?<!that are )\\bnot (observ|behav|measur|action)|^(?!.*\\b(not|because|since|behav\\w*)\\b).*\\b(cant|cannot) (be )?(see|observ|measur)|behaviou?rs?( (that|which|you|we|they))* (cant|cannot) (be )?(see|observ|measur)"
    },
    {
      "id": 21,
      "video": 6,
      "q": "What did John Watson's Little Albert study show?",
      "a": "Fear can be learned. The baby came to fear a white rat after it was paired with a loud noise.",
      "right": "Fear can be learned",
      "wrong": [
        "Babies are born afraid of rats",
        "Rewards make babies behave",
        "Babies copy what adults do"
      ],
      "word": "LEARNED",
      "clue": "Little Albert showed that a fear can be ___",
      "keywords": [
        "learn|lernt|condit|condti|taught|teach|acquir|associat|pair|link|train|creat|caused|made to|make someone|make a|make people|made him|develop|instill|given|induc|produc|trigger|came to fear|became|noise|sound|gong|bang"
      ],
      "notWith": [
        9,
        39
      ],
      "reject": "^(?!.*\\b(not|arent|isnt|rather|instead|than|werent|wasnt)\\b).*\\b(inborn|innate|born|instinct\\w*|inherit\\w*|genetic|natural\\w*)\\b|(from|since|at) birth|unlearn|overcom|cured?\\b|get rid|(went|goes|go) away|\\b(not|cant|cannot|never|nt)( be)? (learn|condition|taught|afraid|scared|creat|pair|trained)|\\b(reward|prais|punish)"
    },
    {
      "id": 22,
      "video": 6,
      "q": "Which behaviorist is best known for studying how reinforcement and punishment change behavior?",
      "a": "B. F. Skinner.",
      "right": "B. F. Skinner",
      "wrong": [
        "Ivan Pavlov",
        "John B. Watson",
        "Carl Rogers"
      ],
      "word": "SKINNER",
      "clue": "B. F. ___ studied reinforcement and punishment",
      "keywords": [
        "skinner|skiner|skinnr|skiiner|skinenr|b f s|bf s"
      ]
    },
    {
      "id": 23,
      "video": 6,
      "q": "What do humanistic psychologists believe about human nature?",
      "a": "People are basically good, have free will and want to grow.",
      "right": "People are good and want to grow",
      "wrong": [
        "People are ruled by hidden urges",
        "People are shaped only by rewards",
        "People must be taught to be good"
      ],
      "word": "GOOD",
      "clue": "Humanistic psychologists believe people are basically ___ and want to grow",
      "keywords": [
        "good|free will|freewill|freedom|free to|grow|choice|choose|chose|improv|potential|better|self actual|selfactual|positive|fulfil|decid|in control of|want to be their best|best version|kind people|nice|best they can|best person|their best|become the best"
      ],
      "notWith": [
        25,
        38
      ],
      "reject": "\\b(not|never|arent|isnt|no|dont have|neither|lack)( (a|any|born|naturally|innately|really|basically))* (good|free|choice|freedom|better|grow)|(?<!not )(?<!nt )(?<!not born )(?<!nt born )(?<!never )\\b(are|is|born|naturally|innately|basically|inherently) (bad|evil|selfish|uncivilized|aggressive)|\\b(taught|learn|trained|made|forced) (how )?to be (good|better|nice)|no (free|choice)|\\bgood and (bad|evil)|\\bonly (when|if|after)|^(?!.*\\b(not|arent|instead|rather|never|isnt|dont|without|than)\\b).*(unconscious|controlled by)"
    },
    {
      "id": 24,
      "video": 6,
      "q": "What did Carl Rogers mean by unconditional positive regard?",
      "a": "Accepting and valuing a person no matter what they say or do.",
      "right": "Accepting a person no matter what",
      "wrong": [
        "Praising only good progress",
        "Rewarding each good habit",
        "Giving honest criticism"
      ],
      "word": "ACCEPTANCE",
      "clue": "Unconditional positive regard means full ___ of a person, no matter what they say or do",
      "keywords": [
        "accept|acept|exept|excepting|no matter|without judg|not judg|nonjudg|non judg|dont judg|no judg|without juge|regardless|valu|support|respect|always|care|caring|love|warm|whatever|kind|nice|even if|even when|empath|without condition|no condition|no strings"
      ],
      "reject": "^(?!.*\\b(not|dont|doesnt|without|no matter|regardless|even|no)\\b).*\\b(only (if|when|for)|as long as|earn\\w*|deserv\\w*|when they|if they|reward\\w*|prais\\w*)|\\b(not|never|dont|only) (accept|respect|valu|car(e|ing)|support|lov)(?!.*\\b(not|no matter)\\b)|criti"
    },
    {
      "id": 25,
      "video": 6,
      "q": "What is at the very top of Maslow's hierarchy of needs?",
      "a": "Self-actualization, which means reaching your full potential.",
      "right": "Self-actualization",
      "wrong": [
        "Self-esteem",
        "Love and belonging",
        "Safety and security"
      ],
      "word": "POTENTIAL",
      "clue": "Self-actualization, the top of Maslow's hierarchy, means reaching your full ___",
      "keywords": [
        "self actual|selfactual|self acual|self actul|self acctual|actualiz|actualis|actulaiz|potential|fullest|best self|best version|self real|self fulfil|selffulfil|inner fulfil|self transcend|everything you can|all you can be|all that you can|best you can|best person|the best you|be your best"
      ],
      "notWith": [
        23,
        38
      ],
      "reject": "\\bnot self (actual|real|fulfil)"
    },
    {
      "id": 26,
      "video": 7,
      "q": "What does cognitive psychology focus on?",
      "a": "How we think and process information, including memory, reasoning and problem solving.",
      "right": "How we think and process information",
      "wrong": [
        "How culture shapes our customs",
        "How genes and nerves affect us",
        "How hidden conflicts drive us"
      ],
      "word": "THINKING",
      "clue": "Cognitive psychology studies ___, memory and problem solving",
      "keywords": [
        "think|thought|thougt|thougth|though process|thiking|informat|memor|reason|problem solv|solving problem|solve problem|mental|mind|remember|decision|perception|languag|knowledge|brain process|process info"
      ],
      "reject": "brain (structure|chem|cells)|unconscious|cultur|ment(al|ally) (illness|disorder|ill)|\\bnot (on )?(how (we|people) )?(think|thought|mental|memor|the mind)|\\b(genes|hormones|free will)\\b"
    },
    {
      "id": 27,
      "video": 7,
      "q": "A researcher explains anxiety by looking at brain chemicals and the nervous system. Which perspective is this?",
      "a": "The biological perspective, also called behavioral neuroscience.",
      "right": "Biological",
      "wrong": [
        "Cognitive",
        "Sociocultural",
        "Humanistic"
      ],
      "word": "BIOLOGICAL",
      "clue": "The ___ perspective explains behavior through the brain, nerves and genes",
      "keywords": [
        "bio|bilog|boilog|physiolog|phisiolog|physilog|phsyiolog|neuro|nuero|medical"
      ],
      "reject": "\\bnot (the )?(bio|physio|neuro)"
    },
    {
      "id": 28,
      "video": 7,
      "q": "Which perspective says we act in certain ways because those behaviors helped our ancestors survive and have children?",
      "a": "The evolutionary perspective, based on natural selection.",
      "right": "Evolutionary",
      "wrong": [
        "Cognitive",
        "Psychodynamic",
        "Humanistic"
      ],
      "word": "EVOLUTION",
      "clue": "Behaviors that helped our ancestors survive were passed on through ___",
      "keywords": [
        "evolution|evoluti|evoluton|evolv|evolu|darwin|natural selection"
      ],
      "notWith": [
        17
      ],
      "reject": "\\bnot (the )?evol"
    },
    {
      "id": 29,
      "video": 7,
      "q": "Why might people in one country show anger openly while people in another hide it? Which perspective would best answer this?",
      "a": "The sociocultural perspective, which looks at how our culture and the people around us affect what we do.",
      "right": "Sociocultural",
      "wrong": [
        "Biological",
        "Psychodynamic",
        "Cognitive"
      ],
      "word": "CULTURE",
      "clue": "The sociocultural perspective looks at how the people around us and our ___ affect what we do",
      "keywords": [
        "socio|social|cultur|cultr|culutr|clutur|societ|socia"
      ],
      "notWith": [
        6
      ],
      "reject": "\\bnot (the )?(socio|cultur|social)"
    },
    {
      "id": 30,
      "video": 7,
      "q": "What does it mean to take an eclectic approach in psychology?",
      "a": "Using ideas from several perspectives at once instead of sticking to one.",
      "right": "Combining several perspectives",
      "wrong": [
        "Sticking to one favorite theory",
        "Trusting only brain scans",
        "Rejecting every older theory"
      ],
      "word": "COMBINE",
      "clue": "Eclectic psychologists ___ several perspectives to explain behavior",
      "keywords": [
        "combin|conbin|several|multiple|many|mix|different|diffrent|more than one|blend|integrat|intergrat|various|all|variety|together|best of|borrow|multi|bunch of|lots of|range of|just one|only one|to one|a single|one single|on one|one theory|one perspective|one approach|one view|one school|each one|each theory|each perspective|each approach|best parts|best part|best ideas|pick and choose|parts from|parts of|not stick|lots of|a lot of|alot of|a few|couple of"
      ],
      "reject": "^(?!.*\\b(not|no|each|parts|more than|instead|rather|dont|combin\\w*|several|multiple|many|isnt|beyond|mix\\w*|integrat\\w*|blend\\w*)\\b).*\\b(only|just|single|sticking|stick|one)\\b|\\b(reject|ignor|avoid)\\w*( \\w+)? (all|every|different|other|several|multiple|many)|\\b(not|dont|never) (combin|mix|blend|integrat|us\\w* (many|several|different|multiple))"
    },
    {
      "id": 31,
      "video": 3,
      "q": "What does monism say about the mind and the body?",
      "a": "They are one and the same thing, not two separate things.",
      "right": "They are one thing, not two",
      "wrong": [
        "They are two separate things",
        "The mind can live without the body",
        "The body is physical but the mind isn't"
      ],
      "word": "SAME",
      "clue": "Monism: the mind and the body are the ___ thing",
      "keywords": [
        "one|same|not separ|arent separ|isnt separ|arent sepr|not sepr|not seper|arent seper|isnt seper|not two|not 2|not diff|arent diff|connect|single|united|unif|unit|together|inseparab|insepr|not distinct|cant be sep|cant sep|cannot be sep|no differ|no separat|mind is physical|mind is also physical|mind is just|mind is part|just the brain|is the brain|made of the same|combined|not split|not divid|linked|never separ|not apart"
      ],
      "reject": "^(?!.*\\b(not|arent|isnt|cant|cannot|never|no|rather|instead|unlike|opposite|nothing|one thing|single|the same)\\b).*\\b(two|2|separat\\w*|seperat\\w*|different|distinct|disconnected|split|divided)\\b|\\b(not|isnt|arent|never|nothing)( \\w+)? (one|same|connected|united|together|linked|unified|combined)\\b(?! (is|are))|\\bone (is|controls|god|person|lives)|\\bunconnect|\\bdisconnect|\\bone thing and (the |another)|\\banother\\b"
    },
    {
      "id": 32,
      "video": 3,
      "q": "Which French philosopher argued that the mind and body are separate and that some ideas are inborn?",
      "a": "René Descartes.",
      "right": "René Descartes",
      "wrong": [
        "John Locke",
        "Aristotle",
        "William James"
      ],
      "word": "DESCARTES",
      "clue": "René ___ saw the body as a machine and the mind as something nonphysical",
      "keywords": [
        "descart|decart|descrat|discart|dascart|descate|desecart|deskart|dekart|decarde|descardes|des cartes|day cart"
      ]
    },
    {
      "id": 33,
      "video": 3,
      "q": "What does the nature versus nurture debate ask?",
      "a": "How much of who we are comes from our genes, and how much comes from experience.",
      "right": "How much genes and experience each shape us",
      "wrong": [
        "How the mind and body affect each other",
        "How humans and animals learn differently",
        "How good and bad choices affect others"
      ],
      "word": "GENES",
      "clue": "Nature versus nurture: does a trait come more from our ___ or from our experience?",
      "keywords": [
        "gene|genes|genet|jeans|dna|born|inborn|innate|hered|inherit|inherrit|biolog|biology|parents|family|passed down|run in|in our blood",
        "environ|enviorn|enviro|experien|expirien|learn|raise|raising|rasied|upbring|nurturing|surround|taught|teach|grow up|grew|life|cultur|brought up|become|made that way|develop|society|happens to"
      ],
      "reject": "good (or|and) (bad|evil)|\\bpersonality disorder|\\b(only|just|all) (about |our |your )?(genes|genetics)"
    },
    {
      "id": 34,
      "video": 4,
      "q": "A future psychologist wants to focus on treating patients, not on doing research. Which doctorate fits best?",
      "a": "A PsyD (doctor of psychology). A PhD puts more weight on research.",
      "right": "A PsyD",
      "wrong": [
        "A PhD",
        "An MD",
        "A JD"
      ],
      "word": "PSYD",
      "clue": "A ___ is the psychology doctorate that focuses on treating people",
      "keywords": [
        "psyd|psy d|psych d|psychd|pysd|psyhd|spyd|psydoc|doctor of psych|doctorate of psych|doctorate in psych|doctor in psych|doctor of the psych"
      ],
      "notWith": [
        10
      ],
      "reject": "^(?!.*(\\bpsy ?d\\b|\\bpsych ?d\\b|doctor\\w* (of|in) (the )?psych)).*psych[oi]|\\bnot (a |an |the )?(psy ?d|doctor of psych)|\\bph ?d\\b(?=.*\\b(not|rather than|instead of)\\b.*psy ?d)"
    },
    {
      "id": 35,
      "video": 5,
      "q": "Which of Wundt's students turned his ideas into structuralism?",
      "a": "Edward Titchener.",
      "right": "Edward Titchener",
      "wrong": [
        "William James",
        "Max Wertheimer",
        "Edward Thorndike"
      ],
      "word": "TITCHENER",
      "clue": "Edward ___, a student of Wundt, developed structuralism",
      "keywords": [
        "titch|tichn|tichen|tichin|titc|titsch|titsh|tisch|tithc|tithen|titen|titne|tichtener|tichner|tichener|tychen|tytch"
      ],
      "notWith": [
        14
      ]
    },
    {
      "id": 36,
      "video": 5,
      "q": "Why is introspection a weak method for science?",
      "a": "It is subjective. No one else can check whether a person's report is right.",
      "right": "No one else can check what a person reports",
      "wrong": [
        "It can only be used on lab animals",
        "It only looks at what others can see",
        "It needs very costly brain scanners"
      ],
      "word": "SUBJECTIVE",
      "clue": "Introspection is ___: nobody else can check what a person reports",
      "keywords": [
        "subjectiv|subjetiv|subjecti|check|confirm|verif|prove|proof|bias|opinion|unreliab|reliab|lie|lying|honest|accura|objectiv|different for|different answers|diffrent|differs|differently|personal|measur|see inside|see in|read mind|read someone|read peoples|observ|only you|only the person|only that person|tested|testable|test it|to test|inaccur|wrong|trust|replicat|repeat|interpret|everyone|each person|vary|varies|valid|word for it|no way to know|no way of know|dont know if|cant tell if|cant tell wh|cant know|one person"
      ],
      "notWith": [
        16
      ],
      "reject": "^(?!.*\\b(not|isnt|cant|cannot|hard|difficult|no|nobody|never|lack\\w*|less|doesnt|dont|impossible|without|wont|tough|rather|nothing)\\b).*\\b(objective|reliable|accurate|observable|measurable|valid|verifiable|honest|proven)\\b|\\banimals?\\b|\\bexpensive|\\bscan|\\b(very|too|is) objective|\\bothers (can|could) (see|observe|check)"
    },
    {
      "id": 37,
      "video": 7,
      "q": "A therapist thinks a man's anxiety comes from guilt he has buried since childhood. Which perspective is this?",
      "a": "The psychodynamic perspective, which grew out of Freud's ideas.",
      "right": "Psychodynamic",
      "wrong": [
        "Biological",
        "Humanistic",
        "Evolutionary"
      ],
      "word": "FREUD",
      "clue": "The psychodynamic perspective grew out of the ideas of Sigmund ___",
      "keywords": [
        "psychodyn|psycho dyn|phsychodyn|pyschodyn|psycodyn|sychodyn|phycodyn|psychodin|psychoan|psycho an|psycoan|pyschoan|freud|fruedian|frued|dynamic|dinamic"
      ],
      "notWith": [
        18
      ],
      "reject": "\\bnot (the )?(psychod|psychoan|freud)"
    },
    {
      "id": 38,
      "video": 7,
      "q": "What does positive psychology focus on?",
      "a": "What helps people be happy and live well, such as their strengths.",
      "right": "What helps people be happy and live well",
      "wrong": [
        "How rewards make a habit stronger",
        "How to treat serious mental illness",
        "How hidden conflicts cause problems"
      ],
      "word": "HAPPINESS",
      "clue": "Positive psychology studies human strengths, well-being and ___",
      "keywords": [
        "happ|hapi|hapy|well being|wellbeing|wellness|strength|stregth|good life|live well|lives well|flourish|thriv|positive emotion|positive feeling|positive trait|positive char|positive qualit|positive side|positive part|positive aspect|positive thing|positives|good things|good in people|good parts|good side|good qualit|good trait|joy|satisf|better life|better lives|goes right|going right|altru|gratitude|fulfil|optimis|best in people|meaningful|life worth|feel good"
      ],
      "notWith": [
        23,
        25
      ],
      "reject": "^(?!.*\\b(not|instead|rather|than)\\b).*\\b(unhapp\\w*|mental illness\\w*|disorders?)\\b|\\breinforc|\\breward|\\bpunish|\\b(only|always|just) (be |being |stay |staying )?(happy|positive)|what happen"
    },
    {
      "id": 39,
      "video": 7,
      "q": "In the nature versus nurture debate, which side do behaviorists take?",
      "a": "Nurture. They say behavior is learned from the environment.",
      "right": "Nurture",
      "wrong": [
        "Nature",
        "Both sides equally",
        "Neither side"
      ],
      "word": "NURTURE",
      "clue": "Behaviorists say behavior is learned, so they side with ___, not nature",
      "keywords": [
        "nurtur|nuture|nutur|nurchur|nurter|nurtre|nerture|environ|enviorn|enviro|experien|learn|how you were raised|how youre raised|how we are raised|upbring|surround"
      ],
      "also": [
        "EXPERIENCE"
      ],
      "notWith": [
        9,
        21
      ],
      "reject": "^(?!.*\\b(nurt|nut|nerture|envir|enviorn|experien|learn|upbr|raised|surround)).*\\bnatur|\\bnot (really |by )?(nurtur\\w*|nutur\\w*|learn\\w*|the environ\\w*)|\\bnature( side)?,? (over|and not|more than|rather than|instead of|and|beats) (nurt|nut)|\\bnurture and nature|\\bboth\\b|\\bneither|\\b(genes|genetics|heredity|dna|inborn|innate)\\b(?<!not (genes|genetics|heredity|dna|inborn|innate))"
    },
    {
      "id": 40,
      "video": 7,
      "q": "Psychologists argue over free will and determinism. What is determinism?",
      "a": "The idea that our behavior is caused by things we can't control, so we don't freely choose it.",
      "right": "Behavior is caused by things we can't control",
      "wrong": [
        "People freely choose almost everything they do",
        "People can reach any goal if they work hard",
        "Behavior happens by chance and has no cause"
      ],
      "word": "CAUSED",
      "clue": "Determinism: our behavior is ___ by forces outside our control",
      "keywords": [
        "control|caused|causes|a cause|of cause|no free will|not free|arent free|no freedom|dont have free|lack of free|opposite of free|without free|free will isnt|free will is not|free will does|isnt free will|isnt any free|not any free|have no say|no say in|out of our hands|illusion|not really choos|dont choose|dont really choose|dont freely|dont get to choose|cant choose|not choose|no choice|have a choice|any choice|predetermin|pre determin|predestin|already|determined by|decided |destin|fate|result of|set in stone"
      ],
      "reject": "^(?!.*\\b(no|not|none|dont|doesnt|cant|cannot|isnt|arent|without|never|nothing|outside|beyond|opposite|instead|rather|illusion|lack|already|opposed|unlike)\\b).*(\\b(people|we|you|u|humans|they|everyone|everybody)( \\w+)? (control|choose|decide)\\b|\\b(in|have|has|full|total) control\\b|\\b(have|has|having|with|believing in) (\\w+ )?(free will|a choice)|^(the )?free will$)|willpower|\\b(never|dont|not) giv|\\bgoals?\\b|\\bwork\\w* hard|\\bno cause|\\bnot (be )?caused|\\brandom\\b|\\bself control|\\bdetermined to (do|win|get|reach|succeed)"
    }
  ]
});
