// Chapter 6 study questions, written in our own words from the professor's slides and notes.
window.registerChapter({
  "num": 6,
  "title": "Learning",
  "source": "From the Chapter 6 slides and notes.",
  "parts": ["What learning is", "Classical conditioning", "Operant conditioning", "Schedules and shaping", "Cognition and modeling"],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "How do psychologists define learning?",
      "a": "A lasting change in behavior, or in what you are able to do, that comes from experience.",
      "right": "A lasting change in behavior that comes from experience",
      "wrong": [
        "A lasting change in behavior that comes from getting older",
        "A reflex that every member of a species is born with",
        "A brief change in mood that fades within minutes"
      ],
      "word": "EXPERIENCE",
      "clue": "Learning is a lasting change in behavior that comes from ___",
      "keywords": [
        "chang|chnag|alter|modif|new behav|new skill|gain|acquir|aquir|adapt|better|shift|pick up|shap|improv|develop|differen|skill|adjust",
        "experienc|experianc|expereinc|expirien|practic|practis|environment|enviroment|happen|expos|gone through|go through|went through|going through|been through|past event|train|nurture|interact|surviv|perman|perment|permen|lasting|long term|stays|studying|taught|teach|mistakes|goes through|sticks|stick around|stays with|endur|living through|lived through"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})\\b(temporary|short term|brief|born|inborn|innate|instincts?|reflex\\w*|aging|ageing|getting older|matur\\w*|genes|genetics?|growing up)\\b"
    },
    {
      "id": 2,
      "video": 1,
      "q": "After a few weeks in a new apartment, you stop noticing the trains outside. What is this fading reaction called?",
      "a": "Habituation. You react less and less to something harmless that keeps repeating.",
      "right": "Habituation",
      "wrong": [
        "Sensitization",
        "Dishabituation",
        "Classical conditioning"
      ],
      "word": "HABITUATION",
      "clue": "Tuning out a sound that keeps repeating is called ___",
      "keywords": [
        "habitu|habituat|habitat|habbitu|habbitat|habutuat|habichu|desensiti|get used to|got used to|getting used to|gotten used to|tune out|tuning out|tuned out|tuning it out|tune it out|tuning them out|tune them out|tuned it out|tuning the|tune the"
      ],
      "notWith": [
        3
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(dis ?habi\\w*|\\bsensiti\\w*|conditioning)|\\bhabits?\\b(?!.*(habitu|used to))"
    },
    {
      "id": 3,
      "video": 1,
      "q": "After a big earthquake, a boy jumps at every small noise for days. What is this stronger reaction called?",
      "a": "Sensitization. After one strong event, you react more to many other things.",
      "right": "Sensitization",
      "wrong": [
        "Habituation",
        "Extinction",
        "Spontaneous recovery"
      ],
      "word": "SENSITIZED",
      "clue": "After the earthquake he is ___, so even small noises make him jump",
      "keywords": [
        "sensitiz|sensitis|sensitiv|sensitaz|sensetiz|senstiz|sensatiz|sensitation"
      ],
      "notWith": [
        2
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(de ?sensi\\w*|\\b(dis)?habitu\\w*)|\\bsensations?\\b|\\binsensi"
    },
    {
      "id": 4,
      "video": 2,
      "q": "What is classical conditioning?",
      "a": "Learning to link two stimuli. A neutral one, paired with one that already causes a response, starts to cause that response too.",
      "right": "Learning to link two stimuli so that one brings on a response",
      "wrong": [
        "Learning from the rewards and punishments that follow an action",
        "Learning by watching other people and copying what they do",
        "Learning to ignore something that is repeated again and again"
      ],
      "word": "NEUTRAL",
      "clue": "In classical conditioning, a ___ stimulus is paired with one that already causes a response",
      "keywords": [
        "associat|asociat|assosiat|assosciat|assoc|link|pair|connect|conect|neutral|nuetral|two stimul|2 stimul|two things|signal|predict|together|bell|relat|unconditioned"
      ],
      "notWith": [
        16
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(?<!operant.{0,40})(?<!while.{0,30})(reward|punish|consequence|r[ei]{1,2}nf|imitat|copy|observ|watch)"
    },
    {
      "id": 5,
      "video": 2,
      "q": "In Pavlov's dog study, what was the unconditioned stimulus?",
      "a": "The food. It made the dogs drool without any training.",
      "right": "The food",
      "wrong": [
        "The bell",
        "The drool",
        "The lab assistant's footsteps"
      ],
      "word": "FOOD",
      "clue": "Pavlov's dogs drooled at ___ naturally, with no training",
      "keywords": [
        "food|meat|kibble|treat|meal|feeding the|being fed|foood|fod"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})\\b(bell|buzzer|tone|foot ?steps?|metronome)\\b.*(food|meat|treat|meal|fed)|^(the |a |when |it was |was |is |its |dogs? |their )*(saliva|drool|slobber)\\w*|\\bnot (the )?(food|meat)|^neutral"
    },
    {
      "id": 6,
      "video": 2,
      "q": "A bell rings before every meal until the dog drools at the bell alone. At that point, what is the bell?",
      "a": "A conditioned stimulus. It meant nothing at first, but now it brings on the drooling.",
      "right": "A conditioned stimulus",
      "wrong": [
        "An unconditioned stimulus",
        "A neutral stimulus",
        "A conditioned response"
      ],
      "word": "CONDITIONED",
      "clue": "Once the bell alone makes the dog drool, it is a ___ stimulus",
      "keywords": [
        "condition|conditon|condition|condtion|condit|learned|learnt|cs",
        "stim|cs|simulus"
      ],
      "notWith": [
        5
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(un|non|not an? )(con|learn)|\\bun (con|learn)|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(?<!(was|from|once|formerly|originally|used to be) .{0,12})\\bneutral|\\bnot (an? |the )?(condit|cs)"
    },
    {
      "id": 7,
      "video": 2,
      "q": "What is the difference between an unconditioned response and a conditioned response?",
      "a": "An unconditioned response happens naturally. A conditioned response has to be learned.",
      "right": "The unconditioned one is natural; the conditioned one is learned",
      "wrong": [
        "The unconditioned one is learned; the conditioned one is natural",
        "The unconditioned one is weak; the conditioned one is strong",
        "The unconditioned one is in animals; the conditioned one is in people"
      ],
      "word": "NATURAL",
      "clue": "An unconditioned response is ___; nobody has to teach it",
      "keywords": [
        "learn|lern|natural|natrual|automatic|automat|innate|inborn|born|reflex|instinct|taught|teach|train|acquir|aquir|pairing|associat|involunt"
      ],
      "notWith": [
        6
      ],
      "reject": "^((?!\\bun ?cond|\\bur\\b|\\bucr\\b|(?<!un)(?<!un )cond|\\bcr\\b|natur|natru|automat|innate|inborn|born|reflex|instinct|unlearn|(?<!un)learn|taught|train|acquir).)*((\\bun ?cond|\\bur\\b|\\bucr\\b)((?!\\bun ?cond|\\bur\\b|\\bucr\\b|(?<!un)(?<!un )cond|\\bcr\\b|natur|natru|automat|innate|inborn|born|reflex|instinct|unlearn|(?<!un)learn|taught|train|acquir|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*((?<!un)learn|taught|train|acquir)|((?<!un)(?<!un )cond|\\bcr\\b)((?!\\bun ?cond|\\bur\\b|\\bucr\\b|(?<!un)(?<!un )cond|\\bcr\\b|natur|natru|automat|innate|inborn|born|reflex|instinct|unlearn|(?<!un)learn|taught|train|acquir|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(natur|natru|automat|innate|inborn|born|reflex|instinct|unlearn))|\\bboth (are )?(learn|natur|automat|innate)|\\bno difference"
    },
    {
      "id": 8,
      "video": 2,
      "q": "You want a dog to drool at a bell. When should the bell ring, compared with the food?",
      "a": "Just before the food, so the two happen close together in time.",
      "right": "Just before the food",
      "wrong": [
        "Just after the food",
        "Many hours before the food",
        "Many hours after the food"
      ],
      "word": "BEFORE",
      "clue": "For strong conditioning, ring the bell shortly ___ the food arrives",
      "keywords": [
        "before|befor|beofre|first|prior|preced|ahead of|beforehand|close together|close in time|close to|then food|then the food|then give|then feed|then you give|then comes|bell then|food comes after|food after|food right after|food follows|followed by|food second|food next|food should come after|after the bell|earlier"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(^((?!before|first|then|prior).)*\\bafter (the |you |they |he |it |eating|giving|feeding|he |a )*(food|meal|eat|eats|ate|fed|feeding|giving|dog)\\b|food (\\w+ ){0,3}(first|before|then)|before the bell|(hours?|days?|long|way|much) (\\w+ )?(before|after|earlier)|followed by (the |a )?bell)"
    },
    {
      "id": 9,
      "video": 2,
      "q": "What did Watson and Rayner's Little Albert study show?",
      "a": "Fear can be learned through classical conditioning. A baby came to fear a white rat after it was paired with a loud noise.",
      "right": "Fear can be learned through classical conditioning",
      "wrong": [
        "Children copy the aggression they see in adults",
        "Babies are born with a fear of white rats",
        "Fear fades when it is paired with something nice"
      ],
      "word": "FEAR",
      "clue": "Little Albert learned to ___ a white rat after it was paired with a loud noise",
      "keywords": [
        "fear|feer|afraid|affraid|scare|scari|scary|phobia|emotion|fright|terrif",
        "learn|lern|condition|taught|teach|train|pair|associat|link|connect|loud|noise|bang|acquir|aquir|made|make|creat|caus|develop|becom|became|instill|generaliz|condtion|conditon|condtiond"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})((?<!\\b(not|never|isnt|arent)\\b.{0,45})\\bborn|innate|inborn|instinct|\\bnatural|\\bcur(e|ed|es|ing)\\b|remov|unlearn|get rid|overc[oa]me|\\bfades?\\b|\\bwent away)|(cant|cannot|can not|couldnt) (be )?(learn|condition|taught|teach)|^(?!.*\\b(before|until|at first|originally|already|pair\\w*|became|then)\\b).*\\b(not|never|didnt|arent) (learn|afraid|scared|be )"
    },
    {
      "id": 10,
      "video": 2,
      "q": "Little Albert learned to fear a white rat. Then he also feared a rabbit and a dog. What is this called?",
      "a": "Stimulus generalization. Things similar to the original one bring on the same response.",
      "right": "Stimulus generalization",
      "wrong": [
        "Stimulus discrimination",
        "Spontaneous recovery",
        "Counterconditioning"
      ],
      "word": "GENERALIZED",
      "clue": "Albert's fear ___ from the rat to other furry animals",
      "keywords": [
        "generaliz|generalis|generali|genrali|genereli|genralis|generlaiz|genaral|generliz|genrliz"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(discriminat|recovery|counter)|\\bnot (stimulus )?general"
    },
    {
      "id": 11,
      "video": 2,
      "q": "How does counterconditioning help someone get over a fear?",
      "a": "It pairs the feared thing with something pleasant or relaxing, so a good response replaces the fear.",
      "right": "It pairs the feared thing with something pleasant",
      "wrong": [
        "It pairs the feared thing with something painful",
        "It punishes the person for showing fear",
        "It keeps the person far from the feared thing"
      ],
      "word": "PLEASANT",
      "clue": "Counterconditioning pairs the feared thing with something ___",
      "keywords": [
        "pleasant|plesant|pleasent|pleasur|good|positiv|postiv|relax|calm|nice|happy|happi|reward|enjoy|they like|they love|person likes|you like|you love|something fun|fun thing|comfort|safe|candy|treat|food|replac|opposite|new respons|different respons|gradual|slowly|step by step|little by little|desensiti|better"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(punish|\\bavoid|\\bignor|keep\\w* away)|with (something |an? |things? |that (is|are) )*(unpleasant|bad|negative|pain\\w*|shock\\w*|scary|loud|worse)|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})\\bunpleasant\\b(?!.*\\b(pleasant|good|positiv|nice|calm|relax|replac))|(more|even) (afraid|scared|fear)"
    },
    {
      "id": 12,
      "video": 2,
      "q": "How is learning a taste aversion different from most classical conditioning?",
      "a": "It can happen after just one bad experience, even if you get sick hours after eating.",
      "right": "It can take just one pairing, even with a long delay",
      "wrong": [
        "It takes many pairings that are very close in time",
        "It happens only in animals and never in people",
        "It works only if you are rewarded for eating"
      ],
      "word": "SINGLE",
      "clue": "A taste aversion can form after just a ___ bad experience",
      "keywords": [
        "one|once|onc|single|singel|1|first time|hours|long time after|long time between|long time later|long delay|long gap|long interval|long after|long wait|longer delay|longer gap|longer interval|longer time between|long time apart|delay|later|far apart|quick|fast|right away|instant|immediately|easier|dont have to be close|not have to be close|doesnt have to be close|doesnt need to be close|doesnt need repeat|not need repeat|doesnt take many|doesnt need many|between eating and|can be long"
      ],
      "reject": "^(?!.*\\b(one|once|single|1|first time|hours)\\b).*(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\b(many|multiple|several|repeated|lots of|more|a lot of) (\\w+ )?(pair|times|trial|exposure|repetition|tries))|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(tak\\w+ (\\w+ )?(long|longer|more time)\\b|harder to learn|slower|(has|have|needs?|must) (to )?(be |happen )?(\\w+ )?(close|immediately|right away|right after))|(more|than) (than )?(one|once)\\b|one or more|only (\\w+ ){0,2}right away|only (in|happens? in|works? (in|on)) (animals|rats)"
    },
    {
      "id": 13,
      "video": 2,
      "q": "A dog has learned to drool at a bell. How could you make that response fade away?",
      "a": "Keep ringing the bell without giving any food. This is called extinction.",
      "right": "Ring the bell many times without giving food",
      "wrong": [
        "Give food many times without ringing the bell",
        "Ring the bell and give food every single time",
        "Stop ringing the bell for a few weeks"
      ],
      "word": "EXTINCTION",
      "clue": "The drooling fades when the bell keeps ringing without food. This is called ___",
      "keywords": [
        "without|with out|witout|no food|no meal|no treat|no reward|no us|stop giving|dont reward|not reward|stop feed|stop the food|stop pair|stop present|stop reward|stop bring|stop provid|dont give|not give|not giving|never give|dont feed|not feed|never feed|alone|by itself|on its own|no longer|extinct|extinguish|extiction|take away the food|take the food away|remove the food|removing the food|taking away the food|withhold|dont pair|not pair|with nothing|but nothing|nothing after|then nothing|dont bring|unconditioned stimulus away|wihtout|withot|whitout|skip the food|quit giving"
      ],
      "notWith": [
        14
      ],
      "reject": "without (ringing |using |playing |hearing )?(the |a |any )?(bell|cs|conditioned)|(stop|quit|dont|never|no longer|not) (ring|play|us|sound|hear)\\w* (the |a )?(bell|sound)|\\bno bell|(food|feed\\w*) (\\w+ ){0,3}(alone|by itself|on its own)"
    },
    {
      "id": 14,
      "video": 2,
      "q": "A dog's drooling at a bell had died out. After a rest, the bell rings and the dog drools again. What is this called?",
      "a": "Spontaneous recovery. A faded response comes back for a while after a break.",
      "right": "Spontaneous recovery",
      "wrong": [
        "Extinction",
        "Stimulus generalization",
        "Sensitization"
      ],
      "word": "RECOVERY",
      "clue": "A faded response that comes back after a rest is called spontaneous ___",
      "keywords": [
        "spontan|spontain|spantan|sponten|spontin|spotan|recover|recovry|recovey|recoverry"
      ],
      "notWith": [
        13
      ],
      "reject": "\\bnot (spontan|recover)|^extinction$"
    },
    {
      "id": 15,
      "video": 3,
      "q": "What does Thorndike's law of effect say?",
      "a": "Behavior with good results tends to be repeated. Behavior with bad results happens less.",
      "right": "Behavior followed by good results is more likely to be repeated",
      "wrong": [
        "Behavior followed by good results is less likely to be repeated",
        "Behavior is learned mostly by watching what other people do",
        "Two things that happen together become linked in the mind"
      ],
      "word": "REPEATED",
      "clue": "Law of effect: behavior with a good result is more likely to be ___",
      "keywords": [
        "good|positiv|reward|pleas|satisf|satif|nice|benefi|bad|negativ|unpleas|discomfort|punish|consequen|consequence|result|outcome|reinforc|favor|desir|work",
        "repeat|reapeat|again|more|increas|strength|strong|continu|less|weak|decreas|stop|keep|likely|likly|recur|often|affected by|depend|determin|influenc|shape|fade|happen|agian|agan"
      ],
      "notWith": [
        17,
        19
      ],
      "reject": "^((?!\\b(bad|negative\\w*|unpleasant|punish\\w*|discomfort\\w*|annoy\\w*)\\b).)*(?<!\\b(not|isnt|wasnt|never|arent) )\\b(good|positive\\w*|reward\\w*|pleasant|satisf\\w*|rewarding)\\b((?!\\b(bad|negative\\w*|unpleasant|punish\\w*|discomfort\\w*|annoy\\w*)\\b|\\b(not|no|un\\w+|more|repeat\\w*|again|increas\\w*|strength\\w*|keep\\w*|continu\\w*)\\b).)*\\b(less|decreas\\w*|weak\\w*|stop\\w*)\\b|^((?!(?<!\\b(not|isnt|wasnt|never|arent) )\\b(good|positive\\w*|reward\\w*|pleasant|satisf\\w*|rewarding)\\b).)*\\b(bad|negative\\w*|unpleasant|punish\\w*|discomfort\\w*|annoy\\w*)\\b((?!(?<!\\b(not|isnt|wasnt|never|arent) )\\b(good|positive\\w*|reward\\w*|pleasant|satisf\\w*|rewarding)\\b|\\b(not|less|decreas\\w*|weak\\w*|stop\\w*|wont|unlikely|dont|isnt|arent|never)\\b).)*\\b(more|repeat\\w*|again|increas\\w*|strength\\w*|strong\\w*|continu\\w*)\\b|\\b(watch|copy|imitat)"
    },
    {
      "id": 16,
      "video": 3,
      "q": "How is operant conditioning different from classical conditioning?",
      "a": "Operant conditioning is learning from the consequences of what you do. Classical conditioning is learning to link two stimuli.",
      "right": "Operant uses consequences; classical links two stimuli",
      "wrong": [
        "Operant links two stimuli; classical uses consequences",
        "Operant works on animals; classical works on people",
        "Operant is inborn behavior; classical is learned behavior"
      ],
      "word": "CONSEQUENCE",
      "clue": "In operant conditioning, behavior changes because of its ___, such as a reward",
      "keywords": [
        "consequen|conseqen|consiquen|reward|punish|reinforc|renforc|reenforc|volunt|outcome|result|choice|choose|choos|own action|own behav|your action|your behav|on purpose|what you do|active|associat|two stimul|2 stimul|reflex|automatic|neutral|what happens after|happens after you|happens after the|after you do|what you did|one thing goes with|goes with another|links things|link things|linking"
      ],
      "notWith": [
        4,
        15
      ],
      "reject": "^((?!operant|opperant|instrument|skinner|classic|pavlov|conseq|consiq|reward|punish|r[ei]{1,2}nf|(?<!in)volunt|outcome|choice|on purpose|two stim|2 stim|stimuli|involunt|reflex|automatic|neutral).)*((operant|opperant|instrument|skinner)((?!operant|opperant|instrument|skinner|classic|pavlov|conseq|consiq|reward|punish|r[ei]{1,2}nf|(?<!in)volunt|outcome|choice|on purpose|two stim|2 stim|stimuli|involunt|reflex|automatic|neutral|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(two stim|2 stim|stimuli|involunt|reflex|automatic|neutral)|(classic|pavlov)((?!operant|opperant|instrument|skinner|classic|pavlov|conseq|consiq|reward|punish|r[ei]{1,2}nf|(?<!in)volunt|outcome|choice|on purpose|two stim|2 stim|stimuli|involunt|reflex|automatic|neutral|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(conseq|consiq|reward|punish|r[ei]{1,2}nf|(?<!in)volunt|outcome|choice|on purpose))|\\b(classic|pavlov)\\w*((?!oper|instrum|skinner).)*(what happens after|happens after you|after you do)|\\b(are|is|mean) the same\\b|no difference"
    },
    {
      "id": 17,
      "video": 3,
      "q": "What is positive reinforcement?",
      "a": "Adding something pleasant after a behavior, so the behavior happens more often.",
      "right": "Adding something pleasant to increase a behavior",
      "wrong": [
        "Taking away something unpleasant to increase a behavior",
        "Adding something unpleasant to decrease a behavior",
        "Taking away something pleasant to decrease a behavior"
      ],
      "word": "ADDING",
      "clue": "Positive reinforcement means ___ something pleasant",
      "keywords": [
        "add|giv|gave|reward|present|prais|get|receiv|offer|treat|provid|earn|complim|gain|paid|good happens|nice happens|happens after",
        "good|pleas|plesant|nice|reward|treat|like|want|prais|enjoy|desir|prize|candy|positiv|money|paid|increas|more|repeat|strength|encourag|again|complim|stimul|agian"
      ],
      "notWith": [
        15,
        18,
        19
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\b(tak\\w+|took) (\\w+ ){0,3}away|\\bremov\\w*|\\bunpleasant|\\bpunish\\w*|\\bdecreas\\w*|\\bless\\b|\\bdiscourag\\w*|\\bnegativ\\w*|something (bad|they dont|you dont|they hate))"
    },
    {
      "id": 18,
      "video": 3,
      "q": "A car beeps until you buckle up, so you start to buckle up right away. What type of consequence is this?",
      "a": "Negative reinforcement. Something annoying is taken away, so you do the behavior more.",
      "right": "Negative reinforcement",
      "wrong": [
        "Positive reinforcement",
        "Negative punishment",
        "Positive punishment"
      ],
      "word": "REMOVED",
      "clue": "It is negative reinforcement because an annoying sound is ___ when you buckle up",
      "keywords": [
        "negativ|negetiv|negitiv|neg|nagativ|removes something|removing something|removal of something|remove something|takes away something|taking away something",
        "reinforc|re inforc|reenforc|rienforc|renforc|reinfor|reinf|reinforment|removes something|removing something|removal of something|remove something|takes away something|taking away something"
      ],
      "notWith": [
        17,
        20
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(punish|\\bpositive|\\b(add\\w*|giv\\w+|gets?|getting|remov\\w*|tak\\w+ away|losing|loses?) (\\w+ ){0,3}(good|pleasant|nice)\\b)"
    },
    {
      "id": 19,
      "video": 3,
      "q": "What is the difference between reinforcement and punishment?",
      "a": "Reinforcement makes a behavior happen more. Punishment makes it happen less.",
      "right": "Reinforcement increases a behavior; punishment decreases it",
      "wrong": [
        "Reinforcement decreases a behavior; punishment increases it",
        "Reinforcement adds something; punishment removes something",
        "Reinforcement comes before a behavior; punishment comes after it"
      ],
      "word": "INCREASES",
      "clue": "Punishment makes a behavior less likely, but reinforcement ___ it",
      "keywords": [
        "more|increas|incress|encourag|strength|less|decreas|decress|discourag|reduc|weak|repeat|likely|stop|again|keep|continu|promote|promoti|often|prevent|lower|raise|agian"
      ],
      "notWith": [
        15,
        17
      ],
      "reject": "^((?!r[ei]{1,2}nf|punish|punnish|\\bmore|increas|encour|strength|repeat|again|keep|continu|promot|raise|\\bless|decreas|discour|reduc|weak|stop|prevent|lower).)*((r[ei]{1,2}nf)((?!r[ei]{1,2}nf|punish|punnish|\\bmore|increas|encour|strength|repeat|again|keep|continu|promot|raise|\\bless|decreas|discour|reduc|weak|stop|prevent|lower|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(\\bless|decreas|discour|reduc|weak|stop|prevent|lower)|(punish|punnish)((?!r[ei]{1,2}nf|punish|punnish|\\bmore|increas|encour|strength|repeat|again|keep|continu|promot|raise|\\bless|decreas|discour|reduc|weak|stop|prevent|lower|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(\\bmore|increas|encour|strength|repeat|again|keep|continu|promot|raise))|\\bboth (\\w+ )?(increas|decreas|reduc|encour)|no difference"
    },
    {
      "id": 20,
      "video": 3,
      "q": "A teen stays out too late, so her parents take away her phone. She stops staying out late. What type of consequence is this?",
      "a": "Negative punishment. Something she likes is taken away, so the behavior happens less.",
      "right": "Negative punishment",
      "wrong": [
        "Positive punishment",
        "Negative reinforcement",
        "Positive reinforcement"
      ],
      "word": "PUNISHMENT",
      "clue": "Taking away something nice to reduce a behavior is negative ___",
      "keywords": [
        "negativ|negetiv|negitiv|neg|nagativ|removal|by removing|by taking away|by loss|omission",
        "punish|punnish|punis|punsh|penalty"
      ],
      "notWith": [
        18
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(reinf|reenf|renf|rienf|\\bpositive)"
    },
    {
      "id": 21,
      "video": 3,
      "q": "Who studied operant conditioning with rats that pressed a bar for food, in a box now named after him?",
      "a": "B. F. Skinner. The box is called a Skinner box.",
      "right": "B. F. Skinner",
      "wrong": [
        "Ivan Pavlov",
        "Albert Bandura",
        "John B. Watson"
      ],
      "word": "SKINNER",
      "clue": "The box where rats press a bar for food is called a ___ box",
      "keywords": [
        "skinner|skiner|skinnar|skiner|skynner|skinor"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(pavlov|bandura|watson|thorndike|tolman|hler\\b)|\\bnot skin"
    },
    {
      "id": 22,
      "video": 4,
      "q": "Once rewards stop, which behavior fades faster: one that was rewarded every time, or one rewarded only some of the time?",
      "a": "The one rewarded every time (continuous reinforcement). It is easy to notice that the rewards have stopped.",
      "right": "The one rewarded every time",
      "wrong": [
        "The one rewarded some of the time",
        "Both fade at the same speed",
        "Neither one ever fades"
      ],
      "word": "CONTINUOUS",
      "clue": "Behavior on a ___ schedule, rewarded every time, fades fastest when rewards stop",
      "keywords": [
        "every time|everytime|evry time|every single|each time|continuous|continous|continuos|contin|always|all the time|100|constant|consistent|first one|the first"
      ],
      "notWith": [
        23
      ],
      "reject": "^(the |it is |its |a |one |behaviou?rs? |that |which |is |was |were |are |gets? |rewarded |reinforced |reward |only )*(some\\w*|partial\\w*|occasional\\w*|intermit\\w*|variable|random\\w*|second|not)\\b|(every ?time|each time|continuo?u?s\\w*|always|all the time)((?!partial|\\bsome|other|variable|fast|quick).)*(slower|lasts?|longer|resist|harder|never fade|doesnt fade)|^(both|neither)|\\bsame (speed|rate)|\\bnot (the )?(one )?(every|each|contin)"
    },
    {
      "id": 23,
      "video": 4,
      "q": "A slot machine pays out after an unpredictable number of plays. Which reinforcement schedule is this?",
      "a": "Variable ratio. The number of plays needed keeps changing, so people keep playing.",
      "right": "Variable ratio",
      "wrong": [
        "Fixed ratio",
        "Variable interval",
        "Fixed interval"
      ],
      "word": "VARIABLE",
      "clue": "Slot machines use a ___ ratio schedule",
      "keywords": [
        "variab|varib|varable|vairab|varaib|vairib|varieab|varying|vr|random ratio|unpredictable ratio",
        "ratio|rasio|raito|vr"
      ],
      "notWith": [
        22,
        24
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bfixed|\\binterval|\\bcontinuous)"
    },
    {
      "id": 24,
      "video": 4,
      "q": "What is the difference between a ratio schedule and an interval schedule of reinforcement?",
      "a": "A ratio schedule rewards you after a number of responses. An interval schedule rewards you after some time has passed.",
      "right": "Ratio counts responses; interval goes by time",
      "wrong": [
        "Ratio goes by time; interval counts responses",
        "Ratio rewards every response; interval rewards none",
        "Ratio is for people; interval is for animals"
      ],
      "word": "TIME",
      "clue": "A ratio schedule counts responses, but an interval schedule depends on ___",
      "keywords": [
        "number|numbr|time|based on respons|on the respons|on respons|counts|how many|amount|count|minutes|hours|tries|attempt"
      ],
      "notWith": [
        23
      ],
      "reject": "^((?!ratio|rasio|interv|inteval|number of (?!min|hour|day|sec|time)|\\bmany|(?<!dis)count|on (\\w+ )?respons|amount of (?!time)|how often you|\\btime\\b(?! (you|they|it|he|she))|minute|hour|\\bdays?\\b).)*((ratio|rasio)((?!ratio|rasio|interv|inteval|number of (?!min|hour|day|sec|time)|\\bmany|(?<!dis)count|on (\\w+ )?respons|amount of (?!time)|how often you|\\btime\\b(?! (you|they|it|he|she))|minute|hour|\\bdays?\\b|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(\\btime\\b(?! (you|they|it|he|she))|minute|hour|\\bdays?\\b)|(interv|inteval)((?!ratio|rasio|interv|inteval|number of (?!min|hour|day|sec|time)|\\bmany|(?<!dis)count|on (\\w+ )?respons|amount of (?!time)|how often you|\\btime\\b(?! (you|they|it|he|she))|minute|hour|\\bdays?\\b|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b).)*(number of (?!min|hour|day|sec|time)|\\bmany|(?<!dis)count|on (\\w+ )?respons|amount of (?!time)|how often you))|\\bno difference|\\bboth (are )?(based|about)"
    },
    {
      "id": 25,
      "video": 4,
      "q": "In operant conditioning, what is shaping?",
      "a": "Teaching a new behavior by rewarding small steps that get closer and closer to it.",
      "right": "Rewarding small steps toward a new behavior",
      "wrong": [
        "Rewarding a behavior only once it is perfect",
        "Punishing every mistake until it stops",
        "Learning a behavior by copying someone else"
      ],
      "word": "STEPS",
      "clue": "Shaping rewards small ___ toward the final behavior",
      "keywords": [
        "step|successive|sucessive|succesive|sucesive|approxim|aproxim|aproxim|closer|gradual|little by little|bit by bit|small|stage|piece by piece|one part at a time|progress|work up|work your way|working up|toward|build up|building up|slowly|improvement|improving"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bpunish|\\bcopy|\\bimitat|\\bwatching|\\bobserv|only (when|once|after|if) (\\w+ ){0,3}perfect)"
    },
    {
      "id": 26,
      "video": 4,
      "q": "What works better than punishment for changing a child's behavior?",
      "a": "Show the child the behavior you want, then reward it when it happens.",
      "right": "Showing the wanted behavior and rewarding it",
      "wrong": [
        "Giving in so the child calms down",
        "Ignoring everything the child does, good or bad",
        "Warning the child about bigger punishments later"
      ],
      "word": "REINFORCE",
      "clue": "Better than punishing: show the behavior you want, then ___ it",
      "keywords": [
        "reinforc|reenforc|renforc|rienforc|reward|prais|positiv|show|teach|model|explain|telling|tell them|tell the|tell him|tell her|tell your|encourag|treat|good behav|example|demonstrat|complim"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(?<!better .{0,12})\\b((harder|harsh\\w*|more|strict\\w*|sever\\w*|strong\\w*|bigger|positive|negative|immediate) punish|spank|hit|yell|scream)|^punish|(reward|reinforc|prais|encourag)\\w* (the |their |any )?(bad|unwanted)|\\bnot (reward|reinforc|prais)",
      "notWith": [
        15,
        17,
        19,
        25
      ]
    },
    {
      "id": 27,
      "video": 4,
      "q": "What is the difference between a primary reinforcer and a secondary reinforcer?",
      "a": "A primary reinforcer is rewarding by nature, like food. A secondary reinforcer is something you learn to value, like money.",
      "right": "Primary is rewarding by nature; secondary is learned",
      "wrong": [
        "Primary is learned; secondary is rewarding by nature",
        "Primary adds something; secondary takes something away",
        "Primary comes first; secondary comes some time after"
      ],
      "word": "MONEY",
      "clue": "Food is a primary reinforcer, but ___ is a secondary one because we learn to value it",
      "keywords": [
        "natur|natrual|food|water|born|innate|inborn|biolog|surviv|basic need|automat|learn|lern|money|token|conditioned|directly|built in|instinct|trade|exchange|buy|associat|lead to|leads to|physical need"
      ],
      "reject": "^((?!primar|primer|second|secund|natur|natru|food|water|innate|inborn|born|biolog|surviv|basic need|unlearn|uncond|instinct|directly|(?<!un)learn|money|token|(?<!un)condit|grades).)*((primar|primer)((?!primar|primer|second|secund|natur|natru|food|water|innate|inborn|born|biolog|surviv|basic need|unlearn|uncond|instinct|directly|(?<!un)learn|money|token|(?<!un)condit|grades|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b|\\bget\\b|\\bbuy|lead|trade|exchang|associat|link|pair|connect).)*((?<!un)learn|money|token|(?<!un)condit|grades)|(second|secund)((?!primar|primer|second|secund|natur|natru|food|water|innate|inborn|born|biolog|surviv|basic need|unlearn|uncond|instinct|directly|(?<!un)learn|money|token|(?<!un)condit|grades|\\b(not?|doesnt|dont|didnt|isnt|arent|never|unlike|than|without|cant|wont)\\b|\\bget\\b|\\bbuy|lead|trade|exchang|associat|link|pair|connect).)*(natur|natru|food|water|innate|inborn|born|biolog|surviv|basic need|unlearn|uncond|instinct|directly))|\\bboth (are )?(learn|natur)|^(money|tokens?|cash) (is|are) (a )?prim|^(food|water) (is|are) (a )?second"
    },
    {
      "id": 28,
      "video": 5,
      "q": "Tolman's rats explored a maze with no food in it. When food was added later, they found it fast. What did this show about learning?",
      "a": "It can happen without a reward and stay hidden until it is needed. This is called latent learning.",
      "right": "It can happen without a reward and stay hidden",
      "wrong": [
        "It only happens when there is a reward",
        "It only happens by copying another animal",
        "It is something that rats are born with"
      ],
      "word": "LATENT",
      "clue": "Learning that stays hidden until there is a reason to use it is called ___ learning",
      "keywords": [
        "latent|hidden|without reward|without a reward|without any reward|without the reward|without reinforc|without food|no reward|no reinforc|map|already learn|already knew|already know|had learned|still learn|were learning|learned even|learn even|not show|doesnt show|dont show|didnt show|dont need|doesnt need|didnt need|not need|doesnt require|doesnt have to be reward|not always|isnt always|without anyone|before the reward|without show|doesnt always|not only|doesnt only|isnt only|without gett|even if you dont see|dont see it|without being"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bonly (learn|happen|occur|work)\\w* (\\w+ ){0,2}(when|with|if|after|by)|\\bborn\\b|\\binsight|\\bimitat)|(cant|cannot|doesnt|wont|never|not) (be |happen|occur|learn|take place)\\w*( \\w+)? (without|unless)|\\b(cant|didnt|dont|cannot|no) learn(ing)?\\b(?! until)|(nothing|not|never) learned"
    },
    {
      "id": 29,
      "video": 5,
      "q": "Köhler's chimps seemed stuck on a puzzle, then suddenly worked out the answer. What kind of learning is this?",
      "a": "Insight learning. The answer comes all at once, not by slow trial and error.",
      "right": "Insight learning",
      "wrong": [
        "Latent learning",
        "Observational learning",
        "Trial-and-error learning"
      ],
      "word": "INSIGHT",
      "clue": "A sudden \"aha!\" answer to a problem is called ___",
      "keywords": [
        "insight|insite|incite|insigt|insihgt|in sight|aha|eureka"
      ],
      "notWith": [
        28
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\blatent|\\bobservation|\\btrial|\\bsocial)|\\bnot insight"
    },
    {
      "id": 30,
      "video": 5,
      "q": "What did Bandura's Bobo doll study show?",
      "a": "Children can learn by watching others. They copied an adult's attacks on the doll, mostly when the adult was not punished.",
      "right": "Children learn by watching and copying others",
      "wrong": [
        "Children learn only when they get a reward",
        "Children are born with a need to hit things",
        "Children calm down after watching violence"
      ],
      "word": "WATCHING",
      "clue": "Bandura: children can learn aggression just by ___ someone else do it",
      "keywords": [
        "watch|whatch|observ|obzerv|copy|copied|copies|coppy|imitat|immitat|imatat|mimic|mimmic|mimik|model|see|saw|by example|follow|others do|adults do|adults did|social learn"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bborn\\b|\\binstinct|\\binnate|\\bcalm)|(learn\\w*|get) nothing|^(?!.*(punish|as much|as often)).*(dont|didnt|not|never|wont|cant) (copy|imitat|learn|mimic)|only (\\w+ )?(when|if) (they )?(are |were |was |get |got |the \\w+ was )?(a )?reward|^(?!.*punish).*less (aggres|violen)"
    },
    {
      "id": 31,
      "video": 1,
      "q": "You stopped noticing a fan's steady hum. Then the hum changes pitch, and you notice it again. What is this called?",
      "a": "Dishabituation. You react again to something you had tuned out, often because it changed.",
      "right": "Dishabituation",
      "wrong": [
        "Habituation",
        "Sensitization",
        "Generalization"
      ],
      "word": "RETURNS",
      "clue": "In dishabituation, a reaction that had faded ___ when the sound changes",
      "keywords": [
        "dishab|dis hab|dishib|dis ab|disab|dissab|dishap|dehabit|unhabit|un habit|no longer habit|not habit|stop habit|reverse habit|opposite of habit|stopped being habit"
      ],
      "notWith": [
        2,
        3
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bsensiti\\w*|generaliz)|\\bnot dis"
    },
    {
      "id": 32,
      "video": 3,
      "q": "A dog chews a shoe, so its owner sprays it with water. The dog stops chewing shoes. What type of consequence is this?",
      "a": "Positive punishment. Something unpleasant is added, so the behavior happens less.",
      "right": "Positive punishment",
      "wrong": [
        "Negative punishment",
        "Positive reinforcement",
        "Negative reinforcement"
      ],
      "word": "POSITIVE",
      "clue": "Adding something unpleasant to cut down on a behavior is called ___ punishment",
      "keywords": [
        "positiv|postiv|posit|posative|possitiv|pos|by adding|adding something",
        "punish|punnish|punis|punsh|puinsh"
      ],
      "notWith": [
        17,
        20
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(reinf|reenf|renf|rienf|\\bneg[aei]t)"
    },
    {
      "id": 33,
      "video": 3,
      "q": "A vending machine takes your money but gives you nothing, so you hit the button harder and faster for a while before you quit. What is this short jump in behavior called?",
      "a": "An extinction burst. When a reward stops, the behavior often goes up for a short time before it fades.",
      "right": "An extinction burst",
      "wrong": [
        "Spontaneous recovery",
        "Stimulus generalization",
        "Negative reinforcement"
      ],
      "word": "BURST",
      "clue": "When rewards stop, a behavior may jump up before it fades. This is an extinction ___",
      "keywords": [
        "burst|birst|busrt|extinction brust"
      ],
      "notWith": [
        13,
        14
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(recovery|(negative|positive) reinforc|generaliz)|frustrat"
    },
    {
      "id": 34,
      "video": 4,
      "q": "A coffee shop gives you a free drink after every 10 drinks you buy. Which reinforcement schedule is this?",
      "a": "Fixed ratio. The reward comes after a set number of responses.",
      "right": "Fixed ratio",
      "wrong": [
        "Variable ratio",
        "Fixed interval",
        "Variable interval"
      ],
      "word": "RATIO",
      "clue": "A free drink after every 10 you buy is a fixed ___ schedule",
      "keywords": [
        "fixed|fixt|fixd|fix|fr|set ratio",
        "ratio|rasio|raito|ratoi|ration|fr"
      ],
      "notWith": [
        23,
        24
      ],
      "reject": "^(?!.*(ratio|rasio|raito|ratoi|\\bfr\\b))|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bvar|\\binterv|\\bintervel|\\bcontinuous|\\brandom)"
    },
    {
      "id": 35,
      "video": 4,
      "q": "A class has a quiz every Friday. Students study hard on Thursday and barely open the book on other days. Which reinforcement schedule does this look like?",
      "a": "Fixed interval. The payoff comes after a set amount of time, so effort jumps just before it is due.",
      "right": "Fixed interval",
      "wrong": [
        "Variable interval",
        "Fixed ratio",
        "Variable ratio"
      ],
      "word": "FIXED",
      "clue": "A reward that comes after the same amount of time each week is on a ___ interval schedule",
      "keywords": [
        "fixed|fixt|fixd|fix|fi|set interval|set time",
        "interv|inteval|intervel|intravel|interal|internal|set time|fi"
      ],
      "notWith": [
        24
      ],
      "reject": "^(?!.*(interv|inteval|intravel|interal|internal|set time|\\bfi\\b))|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bvar|\\bcontinuous|\\brandom)|(?<!\\b(not|unlike|instead of|never)\\b.{0,50})\\bratio"
    },
    {
      "id": 36,
      "video": 4,
      "q": "A boss hands out praise at times nobody can guess, so the workers stay busy all day. Which reinforcement schedule is this?",
      "a": "Variable interval. The reward comes after a changing amount of time, so people work at a steady pace.",
      "right": "Variable interval",
      "wrong": [
        "Fixed interval",
        "Variable ratio",
        "Fixed ratio"
      ],
      "word": "INTERVAL",
      "clue": "When the time between rewards keeps changing, it is a variable ___ schedule",
      "keywords": [
        "variab|varib|varable|vairab|varaib|vairib|varieab|varying|vi|random interv|unpredictable interv",
        "interv|inteval|intervel|intravel|interal|internal|vi"
      ],
      "notWith": [
        23,
        24
      ],
      "reject": "^(?!.*(interv|inteval|intravel|interal|internal|\\bvi\\b))|(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\bfix|\\bcontinuous)|(?<!\\b(not|unlike|instead of|never)\\b.{0,50})\\bratio"
    },
    {
      "id": 37,
      "video": 4,
      "q": "A pigeon gets food for pecking under a green light, but never under a red light. Soon it pecks only when the light is green. What is this called?",
      "a": "Discrimination. The pigeon can tell which signal means a reward is coming.",
      "right": "Discrimination",
      "wrong": [
        "Generalization",
        "Shaping",
        "Latent learning"
      ],
      "word": "DIFFERENCE",
      "clue": "Discrimination is learning to tell the ___ between a signal that brings a reward and one that does not",
      "keywords": [
        "discrim|descrim|discrin|discirm|dicrim|discrem|distingu|tell apart|telling apart|tell them apart|telling them apart|tell the difference|tells the difference|telling the difference"
      ],
      "notWith": [
        10
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(generaliz|generalis|shaping|\\blatent)|\\bnot discrim"
    },
    {
      "id": 38,
      "video": 4,
      "q": "If a parent does punish a child, when should the punishment come to work best?",
      "a": "Right after the behavior, and every time the behavior happens.",
      "right": "Right after the behavior, every time",
      "wrong": [
        "Hours later, once everyone is calm",
        "Once in a while, as a surprise",
        "The next time the child does it"
      ],
      "word": "IMMEDIATELY",
      "clue": "If punishment is used, it works best when it comes ___ after the behavior",
      "keywords": [
        "right after|rite after|right when|right then|right away|rite away|immediat|immedeat|imediat|immedi|imedi|straight after|straight away|straightaway|as soon as|soon after|just after|shortly after|directly after|at once|instant|every time|each time|always|consistent|quick|on the spot|in the moment|the moment|asap|while it is happening|as it happens|when it happens|when they do it|in the act|soon|fast|no delay|without delay|same time|within|seconds|close to when|close to the behav"
      ],
      "notWith": [
        26
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(\\blater\\b(?! on it)|\\bhours?\\b|\\bnext (day|time)|once in a while|\\bsometimes\\b|\\boccasional|\\bwait(ing)? (until|till|a|for|an)\\b|(after|once|when) (\\w+ ){0,3}(calm|cool)\\w* down|\\bbefore (the|they|he|she|it) (behav\\w*|do|does|happens))|\\bnot (right|immed|every)"
    },
    {
      "id": 39,
      "video": 4,
      "q": "What is a token economy?",
      "a": "A system where people earn tokens for good behavior and trade them later for things they want.",
      "right": "Earning tokens for good behavior and trading them for rewards",
      "wrong": [
        "Taking away something nice each time a rule is broken",
        "Giving out praise at random times all day long",
        "Letting people set their own rules and their own punishments"
      ],
      "word": "TRADE",
      "clue": "In a token economy, people earn tokens for good behavior and ___ them for rewards",
      "keywords": [
        "trad|exchang|excang|swap|cash in|cash them|turn in|turn them|redeem|buy|reward|prize|earn|secondary|privileg|spend|get token|get point|gets token|gives token|give token|giving token|giving out token|get something|token|sticker|points",
        "behav|behaiv|good|chore|do well|doing|task|desir|right thing|rule|follow|reinforc|work|earn|act|modif|something they want|for things|for stuff|accomplish|in for|them for|reward|cash in"
      ],
      "notWith": [
        17,
        26,
        27
      ],
      "reject": "^((?!behav|chore|reward|good thing).)*instead of (real |actual |regular )?(money|cash|dollars)|crypto|bitcoin|\\b(country|countries|government|nation)\\b|stock market|^((?!earn|get|giv|gain|trad|exchang).)*(\\blos(e|es|ing)|tak\\w+ away)"
    },
    {
      "id": 40,
      "video": 5,
      "q": "Bandura said modeling takes four steps: attention, retention, reproduction, and one more. What is the last step?",
      "a": "Motivation. You need a reason to copy the behavior.",
      "right": "Motivation",
      "wrong": [
        "Repetition",
        "Generalization",
        "Extinction"
      ],
      "word": "MOTIVATION",
      "clue": "You can see, remember, and be able to copy a behavior, but you also need the ___ to do it",
      "keywords": [
        "motiv|motav|motov|want to|wanting|wanna|reason to|desire|incentive|drive|willing|expecting a reward"
      ],
      "reject": "(?<!\\b(not|no|without|than|unlike|never|isnt|doesnt|dont|arent|wasnt|instead of|opposite of|vs)\\b.{0,25})(extinct|generaliz|repetition)|\\b(dont|not|no) (motiv|want|reason)"
    }
  ]
});
