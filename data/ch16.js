// Chapter 16 questions, written from the professor's slides. Format: SCHEMA.md
window.registerChapter({
  "num": 16,
  "title": "Treatment of Disorders",
  "source": "From the Chapter 16 slides.",
  "parts": [
    "Psychodynamic therapy",
    "Behavioral therapy",
    "Cognitive therapy",
    "Humanistic and group therapy",
    "Does therapy work?",
    "Drug therapy",
    "Brain and community care"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "What is the difference between psychotherapy and biomedical therapy?",
      "a": "Psychotherapy uses talking and other psychological techniques. Biomedical therapy uses drugs or other medical procedures.",
      "right": "Psychotherapy uses psychological methods; biomedical uses drugs",
      "wrong": [
        "Psychotherapy uses drugs; biomedical uses psychological methods",
        "Psychotherapy is for groups; biomedical is for one person",
        "Psychotherapy is for adults; biomedical is for children"
      ],
      "word": "DRUGS",
      "clue": "Biomedical therapy treats disorders with ___ or procedures such as brain stimulation",
      "keywords": [
        "talk|tlak|psycholog|psycolog|phycolog|convers|counsel|councel|speak|discuss|therapist|think|thought|behav|mind|word|mental|listen|session|technique|feelings|no drug|non drug|without drug|no medic|not use drug|nt use drug|nt use med",
        "drug|medicin|medicat|medical pro|medical tr|medical tech|meds|medecin|medicen|pill|surg|shock|brain|body|physical|biolog|procedur|prescri|ect|chemical"
      ],
      "reject": "\\b(psychoth\\w*|psycoth\\w*|phycoth\\w*|psych\\b)( therapy)?((?!\\bbio|\\bnot\\b|without|\\bno |doesnt|dont|while|\\bthe other|\\bvs\\b|versus|\\bmedical).){0,40}(drug|medicin|medicat|\\bmeds|\\bpill|surger)|\\bbio\\w*( therapy)?((?!psychoth|drug|medicin|medicat|\\bmeds|pill|body|brain|\\bnot |rather|other|surg|physical|chemical|proced).){0,40}(talk|convers|counsel|speak)"
    },
    {
      "id": 2,
      "video": 1,
      "q": "What is the main goal of Freud's psychoanalysis?",
      "a": "To bring hidden, unconscious thoughts and conflicts into awareness so they have less control over you.",
      "right": "To bring unconscious conflicts into awareness",
      "wrong": [
        "To reward good behavior until it is a habit",
        "To replace illogical beliefs with realistic ones",
        "To raise the level of serotonin in the brain"
      ],
      "word": "UNCONSCIOUS",
      "clue": "Psychoanalysis brings ___ thoughts and conflicts into awareness",
      "keywords": [
        "unconc|uncons|subconc|subcons|hidden|hiden|repress|aware|bring out|buried|insight|beneath the surface|under the surface|deep"
      ],
      "reject": "\\bmak\\w* (the |your |their |my )?(conscious|aware)\\w*( \\w+){0,2} (uncon|subcon)|\\b(push|put|move|bring|send|keep|force)\\w*((?!unconsc|unconc|subcon).){0,40} (in|into|to) (the |your |their )?(unconsc|subconsc|unconc|subconc)\\w*\\b(?! (thought|mind to|feel|confl|mot|mem|imp|des|wish|idea|to |into ))|^(to )?(push|keep|bury|hide|block|lock|repress)\\b|\\b(conscious|aware)\\w*( \\w+){0,3} (into|to) (the |your |their )?(uncon|subcon)"
    },
    {
      "id": 3,
      "video": 1,
      "q": "In psychoanalysis, what does a patient do during free association?",
      "a": "Says out loud whatever comes to mind, without holding anything back.",
      "right": "Says whatever comes to mind",
      "wrong": [
        "Talks only about dreams",
        "Sits quietly and relaxes",
        "Meets with a support group"
      ],
      "word": "MIND",
      "clue": "Free association: say whatever comes to ___",
      "keywords": [
        "to mind|comes to|comes into|come into|pops|pop into|popping|comes up|in mind|their head|your head|their mind|your mind|there mind|the mind|first thing|anything|whatever|what ever|random|filter|censor|every thought|freely|any thought|all their thoughts|without think|everything|stream of|first word|you think of|they think of|thoughts flow|all of their thoughts|all thoughts|all your thoughts|say their thoughts"
      ],
      "reject": "^(?!.*(whatever|anything|first thing|mind|everything|random)).*\\bdream|\\btherapist (says|tells|talks|speaks|shares)|\\bcareful|\\bonly (say|talk|shar|answer)|\\b(say|says|saying|shares?) nothing\\b|\\b(keep|stay|sit)\\w* (quiet|silent)|\\b(hid\\w*|not say\\w*|doesnt say|dont say|avoid\\w*) (anything|everything|whatever|what|their|thoughts)|\\bwhatever (the )?therapist"
    },
    {
      "id": 4,
      "video": 1,
      "q": "In dream interpretation, what is the difference between manifest and latent content?",
      "a": "Manifest content is what happens on the surface of the dream. Latent content is its hidden meaning.",
      "right": "Manifest is the surface story; latent is the hidden meaning",
      "wrong": [
        "Manifest is the hidden meaning; latent is the surface story",
        "Manifest is about the past; latent is about the future",
        "Manifest is a pleasant dream; latent is a nightmare"
      ],
      "word": "HIDDEN",
      "clue": "The latent content of a dream is its ___ meaning",
      "keywords": [
        "hidden|hiden|meaning|meening|underl|deep|symbol|unconsc|beneath|underneath|secret|behind|represent|surface|literal|what happen|what actually happen|what you see|what you remember|the story|storyline|the plot|stand for|stands for|really about|really means|what they mean|it means"
      ],
      "reject": "\\bmanifest((?!latent|\\bnot\\b|surface|literal|actual|what happen|story|\\bvs\\b|\\bversus|other|while|what you|plot|obvious|remember).){0,40}(hidden|meaning|deep|underl|symbol|secret|unconsc|underneath|what it means|really means)|\\blatent((?!manif|\\bnot\\b|hidden|meaning|deep|under|secret|symbol|\\bvs\\b|\\bversus|other|while|behind|beneath|below|unconsc).){0,40}(surface|literal|what happen|what actually|story|obvious|plot)|^(hidden|deep\\w*|symbol\\w*)( meaning)?( and| vs| versus)? (surface|literal)|\\b(both|each) (are |is |have )?(a |the )?hidden"
    },
    {
      "id": 5,
      "video": 1,
      "q": "A patient starts to feel the same anger toward her therapist that she once felt toward her father. What do psychoanalysts call this?",
      "a": "Transference. Feelings about a parent or other key person get moved onto the therapist.",
      "right": "Transference",
      "wrong": [
        "Resistance",
        "Repression",
        "Free association"
      ],
      "word": "TRANSFER",
      "clue": "In therapy, patients may ___ old feelings about a parent onto the therapist",
      "keywords": [
        "transf|tranf|tranns|trasfer|transeren|transerf|trensf"
      ],
      "reject": "counter ?trans|\\bnot (a )?tran"
    },
    {
      "id": 6,
      "video": 1,
      "q": "Whenever his childhood comes up in therapy, a patient goes quiet or changes the subject. What do psychoanalysts call this?",
      "a": "Resistance. The patient holds back, on purpose or not, from things that are hard to talk about.",
      "right": "Resistance",
      "wrong": [
        "Transference",
        "Free association",
        "Latent content"
      ],
      "word": "RESISTANCE",
      "clue": "Refusing to open up about certain memories in therapy is ___",
      "keywords": [
        "resist|risist|resest|rezist|restis"
      ],
      "reject": "\\bnot (a )?resist"
    },
    {
      "id": 7,
      "video": 2,
      "q": "What do behavior therapists believe about where abnormal behavior comes from?",
      "a": "It is learned, just like normal behavior, so new learning can change it.",
      "right": "It is learned, just like normal behavior",
      "wrong": [
        "It comes from hidden, unconscious conflicts",
        "It comes from illogical beliefs about oneself",
        "It is inherited, so it is hard to change"
      ],
      "word": "LEARNED",
      "clue": "Behavior therapists say both normal and abnormal behavior are ___",
      "keywords": [
        "learn|lern|leanr|conditioning|conditioned|taught|tought|experience|reinforc|enviro|enviorn|picked up|pick up|pick it up|habit|associat|reward|punish"
      ],
      "reject": "\\b(not|isnt|never|arent|cant be|cannot be|doesnt) (really |actually |something )?(learn|taught|from experience|from the env)|^(?!.*\\b(not|rather|instead|isnt|arent|no one|nobody)\\b).*\\b(born|genet\\w*|inherit\\w*|chemical\\w*|unconsc\\w*|illogical|inborn|innate)\\b"
    },
    {
      "id": 8,
      "video": 2,
      "q": "A person who wants to stop drinking takes a drug that makes alcohol cause nausea. Which type of behavior therapy is this?",
      "a": "Aversive conditioning. The unwanted behavior is paired with something unpleasant.",
      "right": "Aversive conditioning",
      "wrong": [
        "Systematic desensitization",
        "Contingency contracting",
        "Flooding"
      ],
      "word": "AVERSIVE",
      "clue": "Pairing a habit with something unpleasant is ___ conditioning",
      "keywords": [
        "avers|advers|avrsi|avirs|avoers"
      ],
      "reject": "\\bnot (an? )?av"
    },
    {
      "id": 9,
      "video": 2,
      "q": "How does systematic desensitization treat a phobia?",
      "a": "The person stays relaxed while facing the fear in small steps, from least scary to most scary.",
      "right": "By pairing relaxation with the fear, step by step",
      "wrong": [
        "By facing the worst fear at once, with no relaxation",
        "By punishing the person for avoiding the fear",
        "By talking about what the fear means in dreams"
      ],
      "word": "RELAXED",
      "clue": "In systematic desensitization, the person stays ___ while facing the fear bit by bit",
      "keywords": [
        "relax|calm|step|gradu|slow|little by little|bit by bit|small|hierarch|hiarch|heirarch|least|level|work up|build up|works up|builds up|working up|one at a time|over time|ladder|easy to|easi|baby|deep breath|a little"
      ],
      "notWith": [
        10
      ],
      "reject": "^(?!.*\\b(not|instead|rather|than|unlike|never|isnt|without (doing|facing|throwing|being))\\b).*\\b(all at once|sudden\\w*|right away|immediat\\w*|worst fear first|scariest first|most scary first)|\\b(without|no|not) (any |using |being )?relax|^(?!.*(relax|calm)).*\\b(punish\\w*|shock\\w*|nause\\w*)|\\b(most|scariest)( \\w+){0,3} to( the)? least\\b"
    },
    {
      "id": 10,
      "video": 2,
      "q": "How is flooding different from systematic desensitization?",
      "a": "Flooding makes a person face the fear all at once, with no relaxation training. Desensitization goes slowly, with relaxation.",
      "right": "Flooding faces the fear all at once, without relaxation",
      "wrong": [
        "Flooding faces the fear in small steps, with relaxation",
        "Flooding rewards the person with tokens for bravery",
        "Flooding pairs a bad habit with something unpleasant"
      ],
      "word": "SUDDENLY",
      "clue": "In flooding, a person faces the fear ___ and fully, without learning to relax first",
      "keywords": [
        "once|sudden|suden|right away|immediat|imediat|no relax|not include relax|flooding does not|flooding doesnt|not use relax|no hierarch|no ladder|without relax|without any relax|not relax|nt relax|nt use relax|nt include relax|nt have relax|full|direct|straight|fast|quick|head on|throw|biggest|worst|abrupt|no build|intens|at one time|in one go|instant|jump|gradual|slow|step|deep end|little by little|over time|small"
      ],
      "reject": "\\bflood\\w*((?!desens|\\bsd\\b|system|\\bnot\\b|isnt|doesnt|\\bno |without|\\bonce|sudden|other|while|instead|rather|\\bthan\\b|fast|quick|right away|full|direct|immediat|skip|straight|leaves|remov|thrown).){0,40}(slow|gradual|step|relax|calm|little by little|small|over time)|^(it |its |it is |is |they |you |the |person |uses |goes |more )*(slow|gradual|step|relax|small)|\\bdesens\\w*((?!flood|\\bnot\\b|gradual|slow|step|relax|isnt|doesnt|\\bthan\\b|while|small|little|time).){0,40}(\\bonce|sudden|fast|quick|immediat|no relax)"
    },
    {
      "id": 11,
      "video": 2,
      "q": "On a hospital ward, patients earn poker chips for good behavior and trade them for treats. What is this operant method called?",
      "a": "A token system (token economy). Desired behavior is rewarded.",
      "right": "A token system",
      "wrong": [
        "Contingency contracting",
        "Aversive conditioning",
        "Observational learning"
      ],
      "word": "TOKEN",
      "clue": "Earning chips for good behavior is a ___ system",
      "keywords": [
        "token|toekn|tolken|tokken"
      ],
      "reject": "\\bnot (a )?token"
    },
    {
      "id": 12,
      "video": 3,
      "q": "What does cognitive therapy try to change?",
      "a": "The unrealistic, unhelpful ways a person thinks about themselves and the world.",
      "right": "A person's unhelpful ways of thinking",
      "wrong": [
        "A person's unconscious childhood conflicts",
        "The level of chemicals in a person's brain",
        "The way that family members get along"
      ],
      "word": "THOUGHTS",
      "clue": "Cognitive therapy tries to change a person's unhelpful ___",
      "keywords": [
        "think|thought|thougt|belie|beleif|cogniti|ideas|mindset|mind set|percept|perceiv|assumption|attitude|view|how you see|how they see|how people see|interpret|logic|self talk|expectation|perspective|outlook|thot|see the world|see thing|see yourself|see themsel|thoght|thougt|thoug|thout"
      ],
      "reject": "\\bno idea|^(?!.*\\bnot (the |their |just )*(unconsc|dream)).*\\bunconsc|\\bdreams?\\b|brain chem|chemicals?|neurotrans|\\bnot (the |your |their |how (you|they|people) |a persons )?(think|thought|belie)|\\bonly (the |your |their |how (you|they|people) )?(behav|act)"
    },
    {
      "id": 13,
      "video": 3,
      "q": "In the A-B-C model used in rational-emotive behavior therapy, what do A, B, and C stand for?",
      "a": "Activating event (or condition), belief, and consequence. The irrational belief is what leads to the upset feelings.",
      "right": "Activating event, belief, consequence",
      "wrong": [
        "Affect, behavior, cognition",
        "Antecedent, behavior, conditioning",
        "Awareness, balance, change"
      ],
      "word": "BELIEF",
      "clue": "A-B-C model: activating event, irrational ___, emotional consequence",
      "keywords": [
        "activ|event|situation|trigger|happen|adversity|condition",
        "belie|beleif|belef|beliv|beleiv|thought|think",
        "conseq|consiq|concequ|emotion|feel|result|outcome|reaction"
      ]
    },
    {
      "id": 14,
      "video": 3,
      "q": "Which psychologist developed rational-emotive behavior therapy?",
      "a": "Albert Ellis.",
      "right": "Albert Ellis",
      "wrong": [
        "Aaron Beck",
        "Carl Rogers",
        "Hans Eysenck"
      ],
      "word": "ELLIS",
      "clue": "Rational-emotive behavior therapy was developed by Albert ___",
      "keywords": [
        "ellis|ellli|elis|ellys|allis"
      ],
      "reject": "\\bnot (albert )?el+is|\\b(beck|rogers|freud|skinner|maslow|eysenck|bandura) (or|and) (albert )?el+is|\\bel+is (or|and) (aaron |carl )?(beck|rogers|freud|skinner|maslow|eysenck)"
    },
    {
      "id": 15,
      "video": 4,
      "q": "What is the main idea of humanistic therapy?",
      "a": "People are in charge of their own lives and can solve their own problems and grow. The therapist is a guide.",
      "right": "People can make choices and solve their own problems",
      "wrong": [
        "People are driven by conflicts hidden since childhood",
        "People repeat whatever behavior has been rewarded",
        "People get upset because of faulty brain chemistry"
      ],
      "word": "GUIDE",
      "clue": "A humanistic therapist acts as a ___, because clients can solve their own problems",
      "keywords": [
        "own problem|own life|own lives|own decision|control|choice|choose|responsib|grow|self actual|actualiz|actualis|potential|guide|facilitat|free will|best self|better them|better yourself|themselves|solve their|solve your|fulfil|best version|best person|naturally good|basically good|are good|inner good|in charge of|self improve|accept|own answer|own solution|you decide|they decide|themself|meant to be|become who|become their|become your|true self|strive"
      ],
      "notWith": [
        16
      ],
      "reject": "\\bunconsc|past conflict|\\bpast (controls|determin)|childhood|\\b(reward|punish)\\w*|\\bdrugs?\\b|illogic|irrational|\\btherapists? (is |are |should |must )?(controls?|decides?|tells?|fix\\w*|in charge|in control|solves?|takes? control|makes?)\\b|\\b(no|not|dont have|lack|without|cant|dont|cannot|arent) (have |in |make |really )*(any |their |much )*(control|choices?|free will|responsib)(?!.*instead)|\\bout of (their|your) control|environment controls"
    },
    {
      "id": 16,
      "video": 4,
      "q": "What is unconditional positive regard?",
      "a": "Accepting and caring about a client without judging, no matter what the client says or feels.",
      "right": "Full acceptance, no matter what the client says",
      "wrong": [
        "Praise that is given only for good behavior",
        "Agreement with everything the client decides",
        "Love that a client starts to feel for the therapist"
      ],
      "word": "ACCEPTANCE",
      "clue": "Unconditional positive regard is full ___, with no judging",
      "keywords": [
        "accept|acept|exept|no matter|judg|jugd|nonjudg|support|regardless|caring|cares|care|care$|valu|love|loving|understand|respect|empath|whatever they|no conditions|without condition|without any condition"
      ],
      "reject": "(?<!not )\\bonly\\b( \\w+){0,5} ?(if|when|for|good)\\b|\\bonly (if|when|for)\\b(?<!not only (if|when|for))|\\bas long as\\b|\\bunless\\b|^(?!.*\\b(not|doesnt|dont|without)\\b).*\\b(agree|approv)\\w* (with |of )?(everything|all|whatever|them all)|\\bwhen they (act|behave|are|do) (right|good|well|nice|better)|(?<!un)conditional love|(?<!no )(?<!without )(?<!not )\\bwith (some |certain |a few )?conditions|(?<!never )(?<!not )\\bjudges (the|them|people|clients)|\\b(except|accept) (when|if|for)\\b(?!.*(no matter|regardless))|^prais\\w*|^judg|\\bin love|\\bfeels? love|\\breward|(?<!even )(?<!not )\\bif they (behave|are good|change|earn|improve|do well|agree)|\\b(feel|feels|feeling)( \\w+){0,3} (for|toward|towards) (the |their )?therap|(?<!non)(?<!without )(?<!not )\\bjudging (them|the client|people)$|\\b(not|doesnt|dont) (accept|car|support|understand)\\w*"
    },
    {
      "id": 17,
      "video": 4,
      "q": "Which psychologist developed person-centered (client-centered) therapy?",
      "a": "Carl Rogers.",
      "right": "Carl Rogers",
      "wrong": [
        "Albert Ellis",
        "Sigmund Freud",
        "Aaron Beck"
      ],
      "word": "ROGERS",
      "clue": "Person-centered therapy comes from Carl ___",
      "keywords": [
        "roger|rodger|rojer|rogger"
      ],
      "reject": "\\bnot (carl )?rog|\\b(beck|ellis|freud|skinner|maslow|eysenck|bandura) (or|and) (carl )?rog|\\brogers (or|and) (aaron |albert |abraham )?(beck|ellis|freud|skinner|maslow|eysenck)|\\b(mr|fred|mister) rog"
    },
    {
      "id": 18,
      "video": 4,
      "q": "What does interpersonal therapy focus on?",
      "a": "A person's current relationships, such as conflicts with others, grief, or changing roles. It is short-term.",
      "right": "A person's current relationships with others",
      "wrong": [
        "A person's hidden conflicts from childhood",
        "A person's brain activity and chemistry",
        "A person's fears, faced all at once"
      ],
      "word": "CURRENT",
      "clue": "Interpersonal therapy is short and looks at a person's ___ relationships",
      "keywords": [
        "relation|realtion|other people|social|with others|to others|around others|people in their life|people in your life|famil|friend|people around|interact|between people|among people|grief|role|connect|communicat|conflicts with|getting along|relat|other ppl|with ppl|how you deal with people"
      ],
      "reject": "^(?!.*\\b(not|instead|rather|current\\w*|present|now|today)\\b).*\\b(childhood|past|unconsc\\w*|dreams?|long term)\\b|\\bnot (about |on )?(the |their )?(current |social )?relation|^(?!.*(relation|social|people|others)).*\\b(brain|drugs?|medic\\w*)\\b"
    },
    {
      "id": 19,
      "video": 4,
      "q": "What is one advantage of group therapy over individual therapy?",
      "a": "It costs less. People also get to talk with others who share the same problem.",
      "right": "It costs less than one-on-one therapy",
      "wrong": [
        "It gives each person more private attention",
        "It works best for shy or withdrawn people",
        "It lets people skip talking to a therapist"
      ],
      "word": "CHEAPER",
      "clue": "Group therapy is usually ___ than individual therapy",
      "keywords": [
        "cost|cheap|cheep|afford|econom|less money|less expens|not as expens|inexpens|not alone|arent alone|less alone|arent the only|not the only|same problem|same struggle|same situation|similar|same issue|same thing|same difficult|relate|support|others|other people|each other|eachother|share|peers|learn from|save|community|understand|advice|more people can|people at once|price|individual therapy is more|individual is more|one on one is more"
      ],
      "reject": "^(it |its |it is |group |therapy |is |are |costs? |much |a lot )*(more expens|more money|more$|more than|expensive)|\\bcosts? (a lot |much |way )?more(?! (to|for|when|if) (do |go |have |get )?(one|individual|alone|1))(?<!individual therapy costs more)(?<!individual costs more)|^(?!.*(less|cheap|not|than|cost)).*(one on one|privat)|\\bmore (one on one|individual|personal|private|attention|time with)|\\bless support|\\bno (need for |real )?therapist"
    },
    {
      "id": 20,
      "video": 5,
      "q": "In 1952, what did Hans Eysenck claim about psychotherapy?",
      "a": "That it did not work: people who got therapy did no better than people who got none.",
      "right": "It worked no better than having no treatment at all",
      "wrong": [
        "It worked better than having no treatment at all",
        "It worked only when it was combined with drugs",
        "It worked best when it looked at childhood"
      ],
      "word": "BETTER",
      "clue": "Eysenck claimed that treated people got no ___ than untreated people",
      "keywords": [
        "no better|not better|nt better|get better|get any better|not any better|not work|nt work|really work|actually work|not effective|ineffect|infective|uneffect|nt effective|useless|usless|no effect|no differ|no real|not help|nt help|nt really help|same as|same rate|the same|no more than|no more effective|no more helpful|waste|on their own|without it|without treat|without therap|spontan|remission|no improv|not improv|did nothing|does nothing|do nothing|pointless|unneces|not need|nt need|not make|nt make|nt do any|nt improv|no use|no benefit|no point|unsuccess|better anyway|worthless|nt any better"
      ],
      "notWith": [
        21
      ],
      "reject": "^(it |that |therapy |psychotherapy |is |was |were |did |does |he |said |claimed |thought |people |who |got |had |works? |worked |treated |always |very |really |much )*(much |a lot |far )?(better than|more effective|helpful|very effective|highly effective|effective|the best)\\b|\\b(drugs?|medic\\w*)\\b(?!.*(no better|not))|^(?!.*(remission|\\bno\\b|\\bnot\\b|nt work)).*\\bcombined|^(?!.*(\\bno\\b|\\bnot\\b|nt\\b|without|on their own|alone|anyway)).*(get better|really work|actually work)"
    },
    {
      "id": 21,
      "video": 5,
      "q": "What is spontaneous remission?",
      "a": "Getting better without any formal treatment.",
      "right": "Getting better without formal treatment",
      "wrong": [
        "Getting sick again after treatment ends",
        "Getting better because of a new drug",
        "Getting worse soon after therapy begins"
      ],
      "word": "TREATMENT",
      "clue": "Spontaneous remission: recovering without any ___",
      "keywords": [
        "without|w o|wout|no treat|no formal|not treat|on its own|on their own|on there own|on your own|by itself|by themsel|by yourself|natural|no therap|no help|no medic|untreated|own|out of nowhere|random|left alone|with no|not getting|not having|didnt get|suddenly|absence|nothing being done|doing nothing|before any treat|before treat|lack of treat",
        "better|recov|heal|improv|go away|goes away|going away|went away|disap|cure|gone|relief|leaves|well|get over|getting over|stops|fixed|resolve|fades|remiss"
      ],
      "reject": "(?<!without )(?<!not )(?<!nt )(?<!never )\\b(come|comes|came|coming|comes right) back\\b(?!.*without)|\\brelaps|\\b(getting|gets|get|become|becoming) (sick|worse|ill)\\b(?!.*(then|but))|\\breturns?\\b|\\b(after|because of|thanks to|due to) (\\w+ )?(therapy|treatment|drugs?|medic\\w*)(?! (stop|end|is stopped))|\\bnot (get|getting|recover\\w*|heal\\w*) (better|well)?(?! (treat|ther|help|any))|\\b(doesnt|dont|never|cant) (get better|recover|heal|improve|go away)|\\bimmediately starts"
    },
    {
      "id": 22,
      "video": 5,
      "q": "What do large reviews of research say about people who get psychotherapy, compared with people who get no treatment?",
      "a": "Therapy works. People who get it usually improve more than people who get no treatment.",
      "right": "Those who get therapy improve more",
      "wrong": [
        "Those who get therapy do no better",
        "Those who get therapy usually get worse",
        "Those who get no treatment heal faster"
      ],
      "word": "IMPROVE",
      "clue": "Reviews show that people who get therapy ___ more than untreated people",
      "keywords": [
        "better|improv|imporv|work|effective|affective|more likely|helps|helped|help|benefit|recover|good|succe|more progress|heal|get well|positive|no treatment do worse|no treatment did worse|no treatment get worse|without treatment do worse|untreated people do worse|untreated do worse|without it do worse"
      ],
      "reject": "\\b(not|doesnt|didnt|dont|isnt|never|wasnt|arent|werent|no) (really |actually |usually |any |more |be |much |get (?!help)|do |very |that )*(better|work|help|improv|effective|benefit|differ|good)(?<!no treatment (does|is|are|get|do) better)(?!.*(who dont|not true))(?<!(people|those|ones|who) (who )?(dont|didnt) (get )?help)|\\bbetter without\\b|\\bineffect|\\buseless|\\bno (differ|effect|improv|benefit)|\\b(about |just |the )same\\b|\\bequal\\w*|\\bno (treatment|therapy)( \\w+){0,2} (heal|improv|better|recover|do better|did better)\\w*\\b(?! (less|slower))(?<!than no treatment better)|\\b(untreated|without (it|therapy|treatment))( \\w+){0,3} (better|improve[sd]?|faster|recover\\w*)\\b(?! (less|slower))(?<!did not improve)|^(they |it |therapy |treated |people |get |do |does |did |are |is |makes |them |who |with |in |those |usually |feel )*worse"
    },
    {
      "id": 23,
      "video": 6,
      "q": "Most antipsychotic drugs work by blocking the receptors for which neurotransmitter?",
      "a": "Dopamine. Blocking it helps reduce hallucinations and delusions.",
      "right": "Dopamine",
      "wrong": [
        "Endorphins",
        "GABA",
        "Norepinephrine"
      ],
      "word": "DOPAMINE",
      "clue": "Most antipsychotic drugs block ___ receptors",
      "keywords": [
        "dopamin|dopimin|dopamen|dopomin|dopeamin|dopemin|dopmin|dopamien|dopma"
      ],
      "reject": "\\bnot dop|^(?!.*\\bnot\\b).*\\b(gaba|endorphins?)\\b"
    },
    {
      "id": 24,
      "video": 6,
      "q": "What do the antidepressants called SSRIs do in the brain?",
      "a": "They block the reuptake of serotonin, so more of it stays in the synapse.",
      "right": "Keep more serotonin in the synapse",
      "wrong": [
        "Keep serotonin from reaching the synapse",
        "Block dopamine receptors in the brain",
        "Boost the calming chemical GABA"
      ],
      "word": "SEROTONIN",
      "clue": "SSRIs keep more ___ in the synapse",
      "keywords": [
        "reuptake|re uptake|seroton|seraton|seriton|seretonin|serotinin|sertonin|sarotonin|5 ht",
        "reuptak|uptake|reabsor|absorb|block|stay|remain|more|increas|longer|keep|leav|rais|boost|level|available|taken back|taking back|reabsob|build up|builds up|building up|extra|high|inhibit|prevent|stop|let|allow|linger|recycl"
      ],
      "reject": "\\b(absorb\\w*|reabsor\\w*|taken (back )?(up|in)?|uptake) (faster|quicker)|\\b(reduc|lower|decreas|less)\\w* (the |amount |levels? |of |how much |your |brain )*s[ea]r[aeio]t\\w*\\b(?! (re ?|that )?(uptak|reup|absor|reab|is (re|taken|absorb)|being|from|gets))|\\bless s[ea]r[aeio]t\\w*$|\\bblock\\w* (the |all )?(s\\w+ receptors?|receptors?)|(?<!block )(?<!prevent )(?<!stop )\\b(speed|increas|more|faster|boost)\\w*( up)?( the)?( s[ea]r[aeio]t\\w*)? (re ?uptak|uptak|reabsor)|\\b(keeps?|stops?|prevents?|blocks?) s[ea]r[aeio]t\\w* (from |out )?(reaching|entering|getting (in|to)|going (in|to) the syn|being (made|released)|of the syn)|\\bs[ea]r[aeio]t\\w* (is |get )?(lower|decreas|reduc|goes down)|^(?!.*s[ea]r[aeio]t).*(dopamin|gaba)|^(they |it )?(block|stop|inhibit)\\w* (the )?s\\w+$|\\b(stop|prevent|block|keep)\\w*( \\w+){0,4} (making|producing|releas\\w*) s[ea]r|\\b(help|mak|let|allow)\\w*( (?!stop|prevent|not|block|from|avoid)\\w+){0,2} (get |be )?(reabsor|absorb)"
    },
    {
      "id": 25,
      "video": 6,
      "q": "Lithium is a mood stabilizer. Which disorder is it mainly used to treat?",
      "a": "Bipolar disorder. It helps reduce manic episodes.",
      "right": "Bipolar disorder",
      "wrong": [
        "Schizophrenia",
        "Social phobia",
        "Panic disorder"
      ],
      "word": "BIPOLAR",
      "clue": "Lithium is used mainly to treat ___ disorder",
      "keywords": [
        "bipol|bi pol|mani|bypol|bipoalr"
      ],
      "reject": "\\bnot (for )?bi"
    },
    {
      "id": 26,
      "video": 6,
      "q": "Which neurotransmitter do antianxiety drugs such as Valium make more active?",
      "a": "GABA, which calms activity in the brain.",
      "right": "GABA",
      "wrong": [
        "Dopamine",
        "Norepinephrine",
        "Glutamate"
      ],
      "word": "GABA",
      "clue": "Antianxiety drugs boost the calming neurotransmitter ___",
      "keywords": [
        "gaba|gabba|gamma amino|gama amino|gamma amnio"
      ],
      "reject": "\\bnot gab"
    },
    {
      "id": 27,
      "video": 7,
      "q": "What is electroconvulsive therapy (ECT), and what is it mostly used for?",
      "a": "An electric current to the head causes a brief seizure. It is used for severe depression.",
      "right": "Electric current that causes a seizure, for severe depression",
      "wrong": [
        "Magnetic pulses that relax the brain, for mild anxiety",
        "Surgery that removes brain tissue, for schizophrenia",
        "Electric implants deep in the brain, for phobias"
      ],
      "word": "SEIZURE",
      "clue": "ECT uses electric current to cause a ___, often to treat severe depression",
      "keywords": [
        "eletric|shock|shok|current|seizur|siezure|sezure|zap|jolt|volt|elect",
        "depres|deppres|derpess"
      ],
      "reject": "\\bmagnet|\\bsurgery\\b|\\bimplant|\\bcuts?\\b|\\bnot (for |used for |used to treat |used on )?(severe )?depres|\\bcauses? depress"
    },
    {
      "id": 28,
      "video": 7,
      "q": "TMS is a newer alternative to electroconvulsive therapy. What does TMS use to stimulate the brain?",
      "a": "Magnetic pulses aimed at one small part of the brain.",
      "right": "Magnetic pulses aimed at one brain area",
      "wrong": [
        "Electrodes placed deep inside the brain",
        "An electric current that causes a seizure",
        "Radiation that destroys a small brain area"
      ],
      "word": "MAGNETIC",
      "clue": "TMS stimulates the brain with ___ pulses",
      "keywords": [
        "magnet|magent|magnit|magnat|mangnet|mangetic"
      ],
      "reject": "\\bnot (a |use )?magn|\\bno magn"
    },
    {
      "id": 29,
      "video": 7,
      "q": "What was done to a patient in a prefrontal lobotomy?",
      "a": "Surgeons destroyed or removed part of the frontal lobes. The side effects were severe, and it is no longer a normal treatment.",
      "right": "Part of the frontal lobes was destroyed or removed",
      "wrong": [
        "A current was passed through the brain to cause a seizure",
        "Implants were placed deep in the brain to give small jolts",
        "Magnetic pulses were aimed at the front of the brain"
      ],
      "word": "DESTROYED",
      "clue": "In a prefrontal lobotomy, surgeons removed or ___ part of the frontal lobes",
      "keywords": [
        "cut|remov|destory|destr|sever|surg|damag|took out|taken out|take out|took part|disconnect|scrap|operat|slic|drill|separat|lesion|stuck|icepick|ice pick",
        "front|fronal|forntal|lobe|brain|connections"
      ],
      "reject": "\\b(temporal|occipital|parietal|hippocampus|cingulate|brain ?stem|cerebellum)\\b|\\b(whole|entire|all of the|all of their) brain|\\btumou?r|\\bback of|\\b(electric\\w*|magnet\\w*|shock\\w*|implant\\w*|seizure\\w*)\\b|\\bnot (remov|cut|destroy|damag)\\w*|\\b(put|placed|added|insert\\w*) (in )?(new|a chip|an? device)|\\brepair\\w*"
    },
    {
      "id": 30,
      "video": 7,
      "q": "What was deinstitutionalization?",
      "a": "Moving patients out of mental hospitals and into the community. Many did not get enough support there.",
      "right": "Moving patients out of mental hospitals",
      "wrong": [
        "Moving patients into mental hospitals",
        "Training hospital staff to use new drugs",
        "Closing schools that trained therapists"
      ],
      "word": "COMMUNITY",
      "clue": "Deinstitutionalization sent patients home from mental hospitals to live in the ___",
      "keywords": [
        "out of|releas|leav|left|clos|moved|moving|discharg|let out|let go|letting|transfer|shut|to the com|in the com|into com|back to society|into society|back into|rid of|fewer|less hosp|no longer|kicked out|dumped|taken out|took out|free|emptying|patients out|people out|ending|end of|reintegrat|send them home|sent home|stopped keeping"
      ],
      "reject": "^(?!.*(out of|\\bfrom\\b|leav|releas|let out|discharg|letting|no longer|stopped|instead|into the com|to the com|rid of)).*\\b(put|plac|mov|send|sent|admit|lock|forc|transfer)\\w*( \\w+){0,4} (in|into|to) (a |the |an |more |mental |state |psychiatric )*(hospital|institut|asylum|prison|facilit)|\\b(open|build|built)\\w* (up )?(more |new )+( ?\\w+)? ?(hospital|instit|asylum)|\\bmov\\w*( \\w+){0,2} (from|out of) the (com|streets)\\w*( \\w+){0,3} (to|into)|\\bfrom (jail|prison|the community|their home|home)\\w*( \\w+){0,3} (to|into)|\\bclos\\w* (the )?schools|\\b(not|never|didnt|dont) (releas|let|leav|mov)"
    },
    {
      "id": 31,
      "video": 1,
      "q": "What does the defense mechanism called repression do with a threatening thought?",
      "a": "It pushes the thought out of awareness and into the unconscious.",
      "right": "Pushes it into the unconscious",
      "wrong": [
        "Moves it onto the therapist",
        "Brings it out into the open",
        "Trades it for a logical one"
      ],
      "word": "BURIES",
      "clue": "Repression ___ a threatening thought in the unconscious",
      "keywords": [
        "unconsc|unconc|uncons|unconch|subconsc|subconc|subcons|bury|buri|burry|hide|hides|hidden|hiding|push|block|forget|forgot|out of mind|out of your mind|out of their mind|out of awareness|out of conscious|out of your conscious|out of their conscious|out of your aware|away|nt remember|not remember|suppress|supress|lock|shove|stuff|keeps it out|keep it out|nt think about|not think about|from coming|coming up|coming out|unaware|not aware|nt aware|ignore"
      ],
      "also": [
        "UNCONSCIOUS"
      ],
      "reject": "\\b(out of|from) (the |your |their )?(unconsc|subconsc)|\\b(into|to) (the |your |their )?(conscious|awareness|aware)|^(?!.*\\b(not|nt|doesnt|never)\\b).*\\bbring|\\bonto (the|a|someone|other|another|your)|^(it )?(makes? you |lets? you )?(talk|tell|express|share)|\\b(doesnt|not|never) (push|hide|bury|block)"
    },
    {
      "id": 32,
      "video": 2,
      "q": "A client and a therapist sign a written agreement that lists goals and the rewards for meeting them. What is this behavioral technique called?",
      "a": "Contingency contracting. The agreement spells out what will happen if the goals are met or missed.",
      "right": "Contingency contracting",
      "wrong": [
        "Aversive conditioning",
        "Observational learning",
        "Cognitive appraisal"
      ],
      "word": "CONTRACT",
      "clue": "A written agreement about goals and rewards is a contingency ___",
      "keywords": [
        "contract|contrac|contigen|contingen|contingan|contengen|continjen|contignen"
      ],
      "reject": "\\bnot (a )?conti?[rn]"
    },
    {
      "id": 33,
      "video": 3,
      "q": "Which psychologist proposed cognitive behavior therapy (CBT), which helps people question their own illogical thoughts?",
      "a": "Aaron Beck.",
      "right": "Aaron Beck",
      "wrong": [
        "Carl Rogers",
        "Sigmund Freud",
        "Hans Eysenck"
      ],
      "word": "BECK",
      "clue": "Cognitive behavior therapy was proposed by Aaron ___",
      "keywords": [
        "beck|aaron|aron|arron|bek"
      ],
      "notWith": [
        14
      ],
      "reject": "\\bnot (aaron )?beck|\\b(ellis|rogers|freud|skinner|maslow|eysenck|bandura) (or|and) (aaron )?beck|\\bbeck (or|and) (albert |carl )?(ellis|rogers|freud|skinner|maslow|eysenck)|\\bb?aaron (ellis|rogers|freud)"
    },
    {
      "id": 34,
      "video": 4,
      "q": "What is self-actualization?",
      "a": "Reaching your full potential and becoming your best self, in your own way.",
      "right": "Reaching your highest potential",
      "wrong": [
        "Seeing yourself as others see you",
        "Pushing bad memories out of mind",
        "Judging yourself by strict rules"
      ],
      "word": "POTENTIAL",
      "clue": "Self-actualization means reaching your full ___",
      "keywords": [
        "potent|potiential|pontential|potencial|best self|best version|best you|best person|the best|fullest|be all you|be all that|fulfil|fullfil|true self|meant to be|supposed to be|become who|becoming who|become your|becoming your|grow|highest|top of|full ability|live up to|realizing your|realize your|better version|everything you can|everything they can|all you can|all they can|all that you can|all that they can"
      ],
      "notWith": [
        15
      ],
      "reject": "\\bbetter than (others|everyone|other|anyone)|\\bbest (at|in) |\\b(not|never) (reach|grow|fulfil)\\w*"
    },
    {
      "id": 35,
      "video": 4,
      "q": "Some groups, such as Alcoholics Anonymous, are run by people who share a problem, with no professional therapist. What is this kind of group called?",
      "a": "A self-help group. People with the same problem talk and support one another.",
      "right": "A self-help group",
      "wrong": [
        "A family therapy group",
        "A client-centered group",
        "A control group"
      ],
      "word": "SELF",
      "clue": "In a ___-help group, people with the same problem support one another",
      "keywords": [
        "self|slef|selp|support|suport|peer|mutual|recovery|12|twelve"
      ],
      "reject": "\\bself (serving|actual)|selfish|\\bnot (a )?(self|supp)"
    },
    {
      "id": 36,
      "video": 5,
      "q": "No single kind of therapy is best for every problem. What do most good therapies build between the client and the therapist?",
      "a": "A good, trusting relationship. Most therapies also explain the symptoms and help people face negative feelings.",
      "right": "A good relationship",
      "wrong": [
        "A written contract",
        "A strict reward system",
        "A competition"
      ],
      "word": "BOND",
      "clue": "Most kinds of therapy build a good ___ between client and therapist",
      "keywords": [
        "relation|realation|relatio|bond|trust|trsut|rapport|raport|rappor|repor|alliance|connect|get along|comfort|respect|understanding|feel safe|feeling safe|warm|communicat|partnership|team"
      ],
      "reject": "\\b(no|bad|without|lack of|poor) (good |real )?(relation|trust|bond|connect)|\\bromantic|\\bsexual|\\bdating"
    },
    {
      "id": 37,
      "video": 6,
      "q": "Which symptoms do antipsychotic drugs mainly reduce?",
      "a": "Signs of losing touch with reality, such as hallucinations and delusions.",
      "right": "Hallucinations and delusions",
      "wrong": [
        "Sadness and low energy",
        "Fear of crowds and heights",
        "Big swings in mood"
      ],
      "word": "DELUSIONS",
      "clue": "Antipsychotic drugs reduce hallucinations and ___, which are false beliefs",
      "keywords": [
        "halluc|haluc|hallic|halic|hellucin|delus|dilus|dellus|reality|not real|nt real|voices|seeing things|seeing stuff|hearing things|hearing stuff|psychosis|psycosis|psychotic|schizo|skitzo|schitzo|paranoi"
      ],
      "reject": "^anti ?psychotic\\w*( drugs?)?$|\\b(caus|increas)\\w* (more )?(halluc|delus)|\\bnot (halluc|delus)"
    },
    {
      "id": 38,
      "video": 6,
      "q": "What is the main risk of taking antianxiety drugs such as Valium for a long time?",
      "a": "Dependence: the person can come to need the drug.",
      "right": "Becoming dependent on the drug",
      "wrong": [
        "Developing schizophrenia",
        "Losing the ability to feel calm",
        "Becoming much more energetic"
      ],
      "word": "DEPENDENCE",
      "clue": "Taking Valium for a long time can lead to ___, or needing the drug",
      "keywords": [
        "depend|depand|addict|adict|addick|hooked|need it|need them|need the drug|needing|need more|cant stop|able to stop|unable to stop|nt stop|needs it|needs them|needs the|needing it|to feel normal|cant function without|cant live without|cant go without|withdraw|toleran|rely|relian|hard to stop|hard to quit|crav|abuse"
      ],
      "reject": "(\\b(not|never|no)|\\w+nt) (be |get |become |really |any )*(addict|depend|hook)"
    },
    {
      "id": 39,
      "video": 7,
      "q": "Which treatment uses implants placed inside the brain to give it small jolts of electricity?",
      "a": "Deep brain stimulation (DBS).",
      "right": "Deep brain stimulation",
      "wrong": [
        "Transcranial magnetic stimulation",
        "Electroconvulsive therapy",
        "Gamma knife surgery"
      ],
      "word": "DEEP",
      "clue": "Implants that give the brain small jolts: ___ brain stimulation",
      "keywords": [
        "deep|dbs|depp|brain stim|brain stem stim"
      ],
      "notWith": [
        28
      ],
      "reject": "^(?!.*\\b(not|unlike)\\b).*(magnet|transcran|\\btms\\b|convuls|\\bect\\b)|\\bdeep breath|\\bnot deep"
    },
    {
      "id": 40,
      "video": 7,
      "q": "What is the main focus of community psychology?",
      "a": "Preventing psychological disorders, or at least keeping them from getting worse.",
      "right": "Preventing psychological disorders",
      "wrong": [
        "Treating patients inside mental hospitals",
        "Studying how brain surgery works",
        "Finding childhood causes of disorders"
      ],
      "word": "PREVENTION",
      "clue": "Community psychology is about ___: stopping disorders before they start",
      "keywords": [
        "prevent|privent|prevant|pervent|prevet|before they|before it|before people|before disorder|stop disorder|stopping disorder|stop mental|stopping mental|stop psych|stopping psych|minimi|reduc|lower|fewer|from getting|from developing|keep people healthy|keeping people healthy|avoid"
      ],
      "reject": "\\b(not|never|doesnt) (\\w+ )?(prevent|avoid)|\\b(reduc|lower)\\w* (the )?(costs?|price|crime)"
    }
  ]
});
