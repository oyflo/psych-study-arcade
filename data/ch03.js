// Chapter 3 questions, written from the professor's Chapter 3 slides.
window.registerChapter({
  "num": 3,
  "title": "Physiological Psychology",
  "source": "From the Chapter 3 slides.",
  "parts": [
    "Neurons and signals",
    "Neurotransmitters",
    "Nervous system and hormones",
    "Hindbrain to limbic system",
    "Cerebral cortex",
    "Studying the brain"
  ],
  "questions": [
    {
      "id": 1,
      "video": 1,
      "q": "What does the myelin sheath do for a neuron?",
      "a": "It insulates the axon, which makes signals travel faster.",
      "right": "Insulates the axon and speeds up signals",
      "wrong": [
        "Picks up signals from other neurons",
        "Stores the DNA inside the cell body",
        "Releases chemicals into the synapse"
      ],
      "word": "INSULATES",
      "clue": "The myelin sheath ___ the axon so signals move faster",
      "keywords": [
        "insulat|insolat|insult|slow|faster|fast|speed|quick|rapid|accelerat|protect|wrap|cover|coat|cushion|leak|rubber|losing|lose|lost|weaken|escap"
      ],
      "reject": "^(?!.*\\b(without|if|lack\\w*|prevent\\w*|stop\\w*|less|from|not|no|doesnt|dont)\\b).*\\bslow|^(?!.*\\b(without|if|lack\\w*|prevent\\w*|stop\\w*|not|doesnt|dont)\\b).*\\bslows? (it|them|the|down)\\b|\\bnucleus\\b|\\bdna\\b|\\b(not|doesnt|dont) (really )?(insulat|speed|protect|cover)|\\bprotects? the (brain|synapse|dendrites?)\\b|\\bskull\\b",
      "notWith": [
        31
      ]
    },
    {
      "id": 2,
      "video": 1,
      "q": "What is the difference between a neuron's dendrites and its axon?",
      "a": "Dendrites receive incoming signals. The axon carries signals away from the cell body.",
      "right": "Dendrites receive signals; the axon sends them on",
      "wrong": [
        "Dendrites send signals; the axon receives them",
        "Dendrites hold DNA; the axon makes hormones",
        "Dendrites insulate; the axon stores memories"
      ],
      "word": "RECEIVE",
      "clue": "Dendrites ___ signals and the axon sends them on",
      "keywords": [
        "receiv|reciev|recei|take in|takes in|taking in|get|incoming|pick up|picks up|input|bring|collect|listen|accept|away|send|sent|transmit|carr|output|outgoing|deliver|pass|leave|conduct|coming in|come in|going out|go out|goes out|catch|throw|shoot out|shoots out|hears|grab|comes in|stuff in"
      ],
      "reject": "\\bdendrit\\w*((?!axon|\\brec|\\bget|\\btak|\\bpick|\\bincom|\\binput|\\bcollect|\\bfrom|\\btoward|\\bto the|\\binto|\\bin\\b|\\bbring|\\blisten|\\baccept|\\bnot|\\bdont|\\bother).)*\\b(sends?|sending|away|transmits?|outputs?|outgoing|releases?|delivers?|go(es)? out)\\b|\\baxon\\w*((?!dendr|\\bcarr|\\bsen[dt]|\\btransmit|\\baway|\\bpass|\\btake|\\bconduct|\\bdeliver|\\bout|\\bnot|\\bdoesnt|\\bother|\\breleas|\\bbring|\\bmov|\\bgive|\\bleav|\\btell).)*\\b(receives?|receiving|recieves?|recieving|incoming|inputs?|gets?|picks? up|collects?)\\b|^(they )?both (carry|send|receive|transmit|take|get)\\w*((?!but|while|one|dendr).)*$"
    },
    {
      "id": 3,
      "video": 1,
      "q": "What is a synapse?",
      "a": "The junction where one neuron passes its signal to the next. The tiny gap in it is called the synaptic cleft.",
      "right": "The junction between two neurons",
      "wrong": [
        "The long fiber that carries a signal",
        "The fatty coating around an axon",
        "The chemical that a neuron releases"
      ],
      "word": "JUNCTION",
      "clue": "A synapse is the ___ between two neurons",
      "keywords": [
        "gap|space|junction|junctur|connection|connecting|connect|conection|meet|between|betwen|inbetween|one neuron to|from one neuron|neuron to neuron|next neuron|another neuron|other neuron|two neurons|2 neurons|neurons commun|neurons talk|neurons touch|neurons pass|neurons send|start of another|almost touch|jump|cross"
      ],
      "reject": "^(its |it is |is |they are |theyre )?(an? |the )?(type of |kind of |tiny |small |brain )*(chemicals?|neurotransmitters?|messengers?|cells?|nerve cells?|neuron|fluid|fiber|hormones?)\\b(?! (junction|connection|gap|to|site|space|and|meet|link|bridge))|myelin|sheath|insulat|hemispher|reuptake|bundle of|^(it is |its )?(the |a )?(part|branch)\\w* of (a |the )?neuron that (receiv|reciev|carr|collect|get)|electrical (signal|impulse|charge|current) (that|in|down|sent|between)|\\bdoes(nt| not) connect"
    },
    {
      "id": 4,
      "video": 1,
      "q": "What is an action potential?",
      "a": "The quick electrical signal that runs down the axon when a neuron fires.",
      "right": "An electrical signal that runs down the axon",
      "wrong": [
        "A chemical stored at the end of the axon",
        "The rest period after a neuron has fired",
        "The gap between one neuron and the next"
      ],
      "word": "AXON",
      "clue": "An action potential is an electrical signal that runs down the ___",
      "keywords": [
        "electr|elect|eletric|elctr|impulse|spark|charge|current|nerve signal|neural signal|neuron fir|fires|firing|fire|down the axon|along the axon|through the axon|voltage|depolar|signal"
      ],
      "reject": "^(?!.*\\b(from|leav\\w*|no longer|break\\w*|spike\\w*|sudden\\w*|chang\\w*|revers\\w*|not|opposite)\\b).*(\\bat rest\\b|\\bresting\\b)|^(?!.*(electr|impulse|charge|\\bnot\\b)).*\\bchemical|^(?!.*(electr|axon|\\bfir|impulse)).*(synap|between)|\\b(rest|recovery|refractory|break|pause|waiting|reset) ?(period|time|phase|state)?\\b.*\\b(after|when|before|between)\\b.*\\bfir|\\b(period|time|moment|phase)\\b.{0,12}\\b(after|between|before)\\b.*\\bfir|\\b(cant|cannot|unable to|not able to|cant even) fire|\\bnot firing|refractory|\\bmagnetic"
    },
    {
      "id": 5,
      "video": 1,
      "q": "How do excitatory and inhibitory neurotransmitters affect the next neuron differently?",
      "a": "Excitatory ones make it more likely to fire. Inhibitory ones make it less likely to fire.",
      "right": "Excitatory: more likely to fire. Inhibitory: less likely",
      "wrong": [
        "Excitatory: less likely to fire. Inhibitory: more likely",
        "Excitatory: adds myelin. Inhibitory: removes myelin",
        "Excitatory: acts on muscles. Inhibitory: on the senses"
      ],
      "word": "FIRE",
      "clue": "Excitatory messages make the next neuron more likely to ___",
      "keywords": [
        "fire|fires|firing|likely|likly|activ|stimulat|start|stop|block|calm|slow|prevent|speed|increas|decreas|turn|on and|more|less|reduc|trigger|lower|quiet|encourag|discourag|suppress|hold back|go and|brake|gas pedal|accelerat"
      ],
      "reject": "\\b(excit|exit)\\w*((?!\\binhib|\\binib|\\bnot\\b|\\bdoesnt|\\bdont|\\bisnt|\\bthan\\b|\\bmore|\\bother|\\bone\\b|\\bturn|\\bstart|\\bincreas|\\bactiv|\\bstimul|\\bspeed|\\btrigger|\\bwhile|\\bmake it fire|\\bcause|\\bfires).)*\\b(less|stops?|prevents?|blocks?|calms?|slows?|decreas\\w*|reduc\\w*|off|cant|wont|unlikely|lowers?|quiets?|brakes?)\\b|\\b(inhib|inib)\\w*((?!\\bexcit|\\bexit|\\bnot\\b|\\bdont|\\bdoesnt|\\bwont|\\bcant|\\bless|\\bthan\\b|\\bfrom|\\bprevent|\\bstop|\\bother|\\bone\\b|\\bslow|\\bcalm|\\bblock|\\breduc|\\bdecreas|\\blower|\\bwhile|\\bno ).)*\\b(more|stimulat\\w*|speeds?|increas\\w*|activat\\w*|triggers?|starts?|gas pedal|accelerat\\w*|on|encourag\\w*|makes? (it|them|(the |a )?(next )?(neurons?|cells?)) fire)\\b|\\bboth (make|stop|start|increase|decrease|block|activate|cause)"
    },
    {
      "id": 6,
      "video": 1,
      "q": "What happens to leftover neurotransmitters during reuptake?",
      "a": "The neuron that released them takes them back in to use again. This also clears the synapse.",
      "right": "The neuron that released them takes them back",
      "wrong": [
        "The next neuron absorbs them and fires again",
        "They stay in the synapse until they dissolve",
        "They are carried away by the bloodstream"
      ],
      "word": "BACK",
      "clue": "In reuptake, leftover neurotransmitters go ___ into the neuron that released them",
      "keywords": [
        "back|reabsor|re absorb|absorb|reus|re us|used again|use again|use them again|use it again|recycl|return|retak|re tak|taken up|take up|takes up|suck|retriev|reclaim|recaptur|clear|clean|taken in|collected|gathered|refill|restock|saved for|in again|takes them in|takes it in|stored again"
      ],
      "reject": "(absorb|tak|suck|pull)\\w*( \\w+){0,3} (by|into|to|in) (the |an? )?(next|receiving|other|another|postsynaptic|post synaptic|second|dendrit|blood)|^(the )?(next|receiving|postsynaptic|second|other) (neuron|cell)\\b.*(absorb|tak|suck)|\\b(never|arent|dont|doesnt|cant|not)( get| be| go)? (reabsorb|absorb|taken|recycl|return|reus|clear|back)\\w*|\\b(broken|break|breaks) (them )?down\\b(?!.*(back|reus|recycl|reabsor))|blood ?stream|excreted|urine|^(?!.*\\b(back|not|instead|reabsor\\w*|reus\\w*|recycl\\w*|return\\w*|from|so)\\b).*\\b(to|into) (the |an? )?(next|other|another|receiving) (neurons?|cells?)\\b"
    },
    {
      "id": 7,
      "video": 2,
      "q": "Parkinson's disease is linked to too little of which neurotransmitter?",
      "a": "Dopamine. It helps with movement, attention and feelings of reward.",
      "right": "Dopamine",
      "wrong": [
        "Serotonin",
        "Glutamate",
        "Endorphins"
      ],
      "word": "DOPAMINE",
      "clue": "Too little ___ is linked to Parkinson's disease",
      "keywords": [
        "dopam|dopom|dopeam|dopim|dopmin|doapm|dopan|dopime"
      ],
      "reject": "\\bdop\\w* (and|or) (dopa|serot|gaba|glut|acet|endor|epine|norep|subst)|\\b(dopa|serot|gaba|glut|acet|endor|epine|norep)\\w* (and|or) dop|\\bnot dop"
    },
    {
      "id": 8,
      "video": 2,
      "q": "What do SSRIs, such as Prozac, do at the synapse?",
      "a": "They block the reuptake of serotonin, so more of it stays in the synapse.",
      "right": "Block serotonin from being taken back up",
      "wrong": [
        "Block serotonin from being released",
        "Break down extra serotonin faster",
        "Copy the painkilling effect of endorphins"
      ],
      "word": "SEROTONIN",
      "clue": "SSRIs like Prozac work by blocking the reuptake of ___",
      "keywords": [
        "serot|seratonin|seretonin|serontonin|sertonin|reuptake|re uptake|uptake|reabsor|taken back|taking back|taking it back|take back",
        "block|stop|prevent|inhibit|slow|more|increas|rais|boost|keep|stay|longer|leav|higher|build|remain|delay|reduc|limit|halt|up|raise|extra|keeping|make sure|makes sure|doesnt get|not get|doesnt go"
      ],
      "reject": "\\b(less|lowers?|decreas\\w*|reduc\\w*|remov\\w*|block\\w*|stop\\w*|inhibit\\w*|prevent\\w*|slow\\w*|limit\\w*)( (?!reup|re |upt|reab|taken|absor|loss|return|going|more|leav|keep|rais|increas|they)\\w+){0,3} ser[aeo]t\\w*\\b(?! (reup|re up|from|uptake|being|getting|reab|going|and|so|to keep))|\\b(speed\\w*|increas\\w*|boost\\w*|more|faster|caus\\w*|helps?)( up)?( the)?( serotonin)? (re ?uptake|uptake)|\\b(produc|mak(?!es? sure)|creat|releas)\\w*( \\w+){0,2} ser[aeo]t\\w*(?!.*(stay|avail|synap|reup|last|longer))|\\b(from|stops?|blocks?|prevents?|inhibits?) (being releas|releas|the release)|\\bbreaks? (down|up)|\\b(doesnt|dont|not) (block|stop|keep|increas|prevent|rais)|uses? up|dopamine(?!.*ser)"
    },
    {
      "id": 9,
      "video": 2,
      "q": "What is the brain's main inhibitory neurotransmitter, the one that quiets neurons down?",
      "a": "GABA. Too little of it is linked to seizures.",
      "right": "GABA",
      "wrong": [
        "Glutamate",
        "Acetylcholine",
        "Substance P"
      ],
      "word": "GABA",
      "clue": "___ is the brain's main inhibitory neurotransmitter",
      "keywords": [
        "gaba|gabba|gabba|gamma|gama|gabbba"
      ],
      "reject": "\\bgab\\w* (and|or) (dopa|serot|gaba|glut|acet|endor|epine|norep|subst)|\\b(dopa|serot|gaba|glut|acet|endor|epine|norep)\\w* (and|or) gab|\\bnot gab"
    },
    {
      "id": 10,
      "video": 2,
      "q": "A runner feels great and barely notices sore legs during a long race. Which natural painkillers is the brain releasing?",
      "a": "Endorphins. They block pain, much like opiate drugs do.",
      "right": "Endorphins",
      "wrong": [
        "Substance P",
        "Glutamate",
        "Acetylcholine"
      ],
      "word": "ENDORPHINS",
      "clue": "A \"runner's high\" comes from ___, the body's natural painkillers",
      "keywords": [
        "endorph|endorf|indorph|endorp|endoph|endroph|endorh|endoprh|endorfin"
      ],
      "reject": "\\bnot endor|\\bendor\\w* or |\\bor endor|\\bendocrin"
    },
    {
      "id": 11,
      "video": 3,
      "q": "What two parts make up the central nervous system?",
      "a": "The brain and the spinal cord.",
      "right": "The brain and the spinal cord",
      "wrong": [
        "The somatic and autonomic divisions",
        "The brain and the nerves of the body",
        "The spinal cord and the muscles"
      ],
      "word": "SPINAL",
      "clue": "The central nervous system is the brain and the ___ cord",
      "keywords": [
        "brain|brian",
        "spin|cord|chord|backbone|vertebr"
      ],
      "reject": "^(?!.*\\b(not|rest|everything|while|other)\\b).*\\b(nerves|somatic|autonomic|muscles?|heart|peripheral|organs)\\b|\\bspinal nerve|\\bnot the (brain|spin)"
    },
    {
      "id": 12,
      "video": 3,
      "q": "What is the difference between sensory neurons and motor neurons?",
      "a": "Sensory neurons carry information to the brain. Motor neurons carry commands out to the muscles and glands.",
      "right": "Sensory go to the brain; motor go out to the muscles",
      "wrong": [
        "Sensory go out to the muscles; motor go to the brain",
        "Sensory are found in the brain; motor in the blood",
        "Sensory carry hormones; motor carry oxygen"
      ],
      "word": "MUSCLES",
      "clue": "Motor neurons carry commands from the brain out to the ___",
      "keywords": [
        "to the brain|to brain|to your brain|to the spinal|to the cns|to cns|to the central|toward|muscle|muscel|gland|from the brain|from brain|from your brain|movement|move|moving|motion|senses|feel|incoming|outgoing|afferent|efferent|information in|info in|touch|action|sensory is in|sensory in|motor is out|motor out|in and out|tells your brain|tell your brain|tells the brain|tell the brain|tells your body|tell your body|tells the body|tell the body|what to do"
      ],
      "reject": "\\bsens\\w*((?!\\bmotor|\\bnot\\b|\\bother|\\bto (the |your )?brain|\\bmuscle|\\binto|\\bdetect|\\bfeel|\\bsenses|\\bsensation|\\bin\\b|\\bafferent).)*\\b(from (the |your )?brain|to (the |your )?(muscles?|glands?)|efferent|outgoing|controls? (your |the )?(movements?|muscles?)|tells?( \\w+){0,2} muscles?|movements?|mov(e|es|ing))\\b|\\bmotor\\w*((?!\\bsens|\\bfrom (the |your )?brain|\\bmuscle|\\bmov|\\bnot\\b|\\bother|\\befferent|\\baway|\\bout|\\baction|\\bgland).)*\\b(to (the |your )?(brain|cns|spinal cord)|afferent|feel\\w*|incoming|touch|brings? in|takes? in)\\b|\\bboth (go|carry|send|control)|\\bsens\\w*((?!\\bmotor).)*\\btells? (the |your )?body|\\bmotor\\w*((?!\\bsens).)*\\btells? (the |your )?brain"
    },
    {
      "id": 13,
      "video": 3,
      "q": "What is the difference between the somatic and the autonomic nervous system?",
      "a": "The somatic system handles voluntary movement. The autonomic system runs things you don't control, such as the heart and lungs.",
      "right": "Somatic is voluntary; autonomic is automatic",
      "wrong": [
        "Somatic is automatic; autonomic is voluntary",
        "Somatic is in the brain; autonomic is in the spine",
        "Somatic calms you; autonomic excites you"
      ],
      "word": "VOLUNTARY",
      "clue": "The somatic nervous system controls ___ movement",
      "keywords": [
        "volunt|volint|voulunt|automatic|on purpose|purpose|conscious|concious|choose|choice|control|involunt|heart|organ|without think|without you|without us|without having|without even|dont think|not think|dont have to think|skelet|intention|on its own|by itself|on their own|muscle|aware|willing"
      ],
      "reject": "\\bsomat\\w*((?!\\bauton|\\bnot\\b|\\bthan\\b|\\bother|\\bvolunt|\\bconscious|\\bpurpose|\\bmuscle|\\bskelet|\\bdont|\\bunlike|\\bchoose|\\bcan\\b).)*\\b(involunt\\w*|automatic\\w*|unconscious\\w*|hearts?|organs?|glands?|without think\\w*|dont (control|think)|on its own|by itself)\\b|\\bautonom\\w*((?!\\bsomat|\\bnot\\b|\\bnon\\b|\\bcant|\\bdont|\\bwithout|\\bisnt|\\bthan\\b|\\bother|\\binvolunt|\\bautomatic|\\bheart|\\borgan|\\bunlike|\\bunconsc|\\bits own|\\bitself|\\bno ).)*\\b(voluntar\\w*|on purpose|conscious\\w*|skelet\\w*|intentional\\w*|(you|we) (can )?control|choose|choices?)\\b|\\bboth( are)? (voluntary|involuntary|automatic|control)"
    },
    {
      "id": 14,
      "video": 3,
      "q": "A dog charges at you. Your heart races and you get ready to run. Which division of the autonomic nervous system is in charge?",
      "a": "The sympathetic division, the fight-or-flight system. The parasympathetic division calms you down afterward.",
      "right": "The sympathetic division",
      "wrong": [
        "The parasympathetic division",
        "The somatic division",
        "The central division"
      ],
      "word": "SYMPATHETIC",
      "clue": "The fight-or-flight response is run by the ___ division",
      "keywords": [
        "sympath|simpath|sympth|sympet|sympat|symp|fight or flight|fight flight|flight or fight|fight and flight|fight or flee"
      ],
      "reject": "^(?!.*(?<!para )\\b(s[iy]m|fight|flight)).*para|\\bnot (the )?s[iy]mp|\\bs[iy]mp\\w* (and|or) (the )?para|\\bpara ?s[iy]mp\\w* (and|or) (the )?s[iy]mp|^(its |it is )?(the )?para ?s[iy]mp\\w*( \\w+){0,3} (fight|flight)"
    },
    {
      "id": 15,
      "video": 3,
      "q": "How does the endocrine system send messages through the body?",
      "a": "Its glands release hormones into the blood. The pituitary gland directs the other glands.",
      "right": "Glands release hormones into the blood",
      "wrong": [
        "Neurons release chemicals into the synapse",
        "Nerves carry electrical pulses to the muscles",
        "The spinal cord sends out reflex commands"
      ],
      "word": "HORMONES",
      "clue": "Endocrine glands send messages by releasing ___ into the blood",
      "keywords": [
        "hormone|harmone|hormon|homone|hormoan|blood"
      ],
      "reject": "^(?!.*\\b(not|unlike|slow\\w*|instead|than|rather|similar|like|but)\\b).*(neurotransmit|\\bnerves?\\b|\\baxons?\\b|electric|synap)|\\b(not|doesnt use|without) (hormon|blood)|\\bblood (cells|pressure)\\b(?!.*hormon)"
    },
    {
      "id": 16,
      "video": 4,
      "q": "Which hindbrain structure keeps your heart beating and your lungs breathing?",
      "a": "The medulla. It also runs reflexes such as coughing and sneezing.",
      "right": "Medulla",
      "wrong": [
        "Cerebellum",
        "Hippocampus",
        "Thalamus"
      ],
      "word": "MEDULLA",
      "clue": "The ___ controls heartbeat and breathing",
      "keywords": [
        "medulla|medula|medull|meddula|madulla|medual|mudulla|medella"
      ],
      "reject": "\\bnot (the )?med|\\bmed\\w* (or|and) (the )?(cereb|thal|hyp|hip|amyg)|\\b(cereb|thal|hyp|hip|amyg)\\w* (or|and) (the )?med"
    },
    {
      "id": 17,
      "video": 4,
      "q": "What does the cerebellum do?",
      "a": "It controls balance, coordination and smooth, well-timed movement.",
      "right": "Controls balance and coordinated movement",
      "wrong": [
        "Controls heartbeat and breathing",
        "Controls hunger, thirst and body heat",
        "Controls planning and self-control"
      ],
      "word": "BALANCE",
      "clue": "The cerebellum handles ___ and coordinated movement",
      "keywords": [
        "balanc|balence|ballanc|balans|coordinat|cordinat|co ordinat|coordnat|motor|movement|move|moving|muscle|posture|timing|rhythm|walk|equilib"
      ],
      "reject": "^(?!.*\\bnot\\b).*\\b(heart\\w*|breath\\w*|hunger|hungry|thirst|homeosta\\w*|hormon\\w*|body temperature|fear|vision|language|planning)\\b|\\bnot (balanc|coordinat|movement|motor)"
    },
    {
      "id": 18,
      "video": 4,
      "q": "What is the main job of the thalamus?",
      "a": "It is the brain's relay station. It passes information from the senses on to the correct part of the cortex.",
      "right": "Relays sensory information to the cortex",
      "wrong": [
        "Keeps hunger, thirst and sleep in balance",
        "Forms new memories of facts and events",
        "Controls heartbeat and breathing"
      ],
      "word": "RELAY",
      "clue": "The thalamus is a ___ station for information from the senses",
      "keywords": [
        "relay|really station|sensory|senses|switchboard|operator|pass|send|direct|route|routing|sort|forward|transmit|traffic|hub|station|gateway|messeng|distribut"
      ],
      "reject": "^(?!.*\\b(not|unlike)\\b).*(hunger|thirst|temperature|homeosta|hormon|emotion|\\bfear|memor|\\bbalance|heart|breath)|\\b(doesnt|not|dont) (relay|send|pass|direct)"
    },
    {
      "id": 19,
      "video": 4,
      "q": "What is the main job of the hypothalamus?",
      "a": "It keeps the body in balance (homeostasis) by controlling hunger, thirst, temperature and sleep.",
      "right": "Keeps hunger, thirst and temperature in balance",
      "wrong": [
        "Passes sensory information to the cortex",
        "Controls posture and coordinated movement",
        "Stores facts and personal memories"
      ],
      "word": "HOMEOSTASIS",
      "clue": "The hypothalamus keeps the body in balance, which is called ___",
      "keywords": [
        "homeo|homio|homeio|hunger|hungry|thirst|temperature|temperture|temp|eating|appetite|balanc|stable|steady|stabili|internal|equilib|sex drive|sleep|pituitary|hormon|endocrine|autonomic|basic needs|body heat"
      ],
      "reject": "^(?!.*\\b(not|unlike)\\b).*(\\bmemor|relay|coordinat|posture|walking|\\bmotor\\b|standing|\\bmovement|senses)|\\b(sense of|physical|your) balance\\b|^(it )?(controls |helps |helps with |keeps )?balance$|\\bnot (homeo|hunger|thirst)"
    },
    {
      "id": 20,
      "video": 4,
      "q": "Which limbic structure is most closely tied to fear and aggression?",
      "a": "The amygdala.",
      "right": "Amygdala",
      "wrong": [
        "Hippocampus",
        "Thalamus",
        "Cerebellum"
      ],
      "word": "AMYGDALA",
      "clue": "The ___ is the limbic structure most tied to fear",
      "keywords": [
        "amygdal|amigdal|amygdil|amydgal|amagdal|amygala|amygdul|amegdal|amydal|amgydal|ammygd|amygd|amigd"
      ],
      "reject": "\\bnot (the )?am[iy]|\\bam[iy]g\\w* (or|and) (the )?(hip|hyp|thal|cereb)|\\b(hip|hyp|thal|cereb)\\w* (or|and) (the )?am[iy]g"
    },
    {
      "id": 21,
      "video": 4,
      "q": "Which limbic structure forms new memories of facts and events?",
      "a": "The hippocampus. Without it, a person can still learn new skills but not new facts.",
      "right": "Hippocampus",
      "wrong": [
        "Hypothalamus",
        "Amygdala",
        "Medulla"
      ],
      "word": "HIPPOCAMPUS",
      "clue": "The ___ helps turn new facts and events into memories",
      "keywords": [
        "hippoc|hipoc|hippoa|hippocamp|hypocamp|hyppoc|hippo"
      ],
      "reject": "\\bnot (the )?hip|\\b(hip|hyp+oc)\\w* (or|and) (the )?(amyg|hypoth|thal|medul)|\\b(amyg|hypoth|thal|medul)\\w* (or|and) (the )?hip"
    },
    {
      "id": 22,
      "video": 5,
      "q": "What does the corpus callosum do?",
      "a": "It is a thick band of nerve fibers that connects the left and right hemispheres so they can share information.",
      "right": "Connects the left and right hemispheres",
      "wrong": [
        "Connects the brain to the spinal cord",
        "Connects the eyes to the occipital lobe",
        "Separates the cortex from the hindbrain"
      ],
      "word": "HEMISPHERES",
      "clue": "The corpus callosum connects the two ___ of the brain",
      "keywords": [
        "connect|conect|connnect|link|join|bridge|communicat|comunicat|share|sharing|talk|attach|pass|between|hold|tie|ties|transfer|send|together|relay|interact|exchang",
        "hemisph|hemesph|hemis|halves|half|sides|side|left and right|right and left|left brain|two parts of the brain|both parts|right brain|left n right|left right|left to right|right to left|left with right|both brains|2 parts of the brain"
      ],
      "notWith": [
        23
      ],
      "reject": "^(?!.*(connect|conect|link|join|bridge|communicat|talk|shar|together|pass)).*(separat|divid|\\bsplit)|\\b(doesnt|not|dont|stops?|prevents?|blocks?) (the )?(connect|link|communicat|hemispheres from)|\\b(keep|stop|prevent|block)\\w*( \\w+){0,5} from (shar|talk|commun|connect|work)|\\b(separates|divides) the (two |left|hemi|right)|to the spinal|spinal cord"
    },
    {
      "id": 23,
      "video": 5,
      "q": "After split-brain surgery, a person sees a picture only in the left visual field. Why can't the person name it out loud?",
      "a": "The picture goes to the right hemisphere, but speech is controlled by the left. With the connection cut, the two sides can't share it.",
      "right": "The right hemisphere sees it, but speech is in the left",
      "wrong": [
        "The left hemisphere sees it, but speech is in the right",
        "The surgery damages the eyes and blocks sight",
        "The surgery erases the memory of object names"
      ],
      "word": "LANGUAGE",
      "clue": "In split-brain patients, the right hemisphere sees the picture but ___ is handled by the left",
      "keywords": [
        "speech|speach|speak|language|langauge|lanuage|talk|broca|cross|across|communicat|shar|transfer|right hemi|right side|right brain|right half|other side|other hemi|other half|disconnect|is cut|was cut|were cut|no connection|connection|not connected|arent connected|corpus|separated"
      ],
      "also": [
        "SPEECH"
      ],
      "notWith": [
        22
      ],
      "reject": "\\b(speech|speak\\w*|language|talk\\w*)( (?!left|not|but)\\w+){0,5} (in|by|on|from) (the |your )?right|^(?!.*\\b(cant|cannot|not|never|doesnt|didnt|wont|unable|needs?|has to|no)\\b).*\\b(picture|image|it|info\\w*|field|left eye)( (?!right)\\w+){0,4} (to|in|by|on) (the |your )?left (hemi|side of the brain|brain|half)|\\bright (hemisphere|side|brain|half)( \\w+){0,3} (controls|handles|does|produces|has|runs) (the )?(speech|speak|language|talk)|\\bleft (hemisphere|brain) (sees|saw|gets|got|receives|processes) (it|the (picture|image))|\\bblind|\\bmute\\b|\\b(cant|cannot) (speak|talk) (at all|any ?more)|\\b(forgot|forget|memory|erased?)\\b|\\beyes? (is|are|was|were|got) (damaged|hurt|cut)|\\b(cant|didnt|couldnt) see (it|the)"
    },
    {
      "id": 24,
      "video": 5,
      "q": "What is the difference between Broca's area and Wernicke's area?",
      "a": "Broca's area produces speech. Wernicke's area understands speech.",
      "right": "Broca's produces speech; Wernicke's understands it",
      "wrong": [
        "Broca's understands speech; Wernicke's produces it",
        "Broca's handles vision; Wernicke's handles touch",
        "Broca's stores memories; Wernicke's recalls them"
      ],
      "word": "SPEECH",
      "clue": "Broca's area produces ___ and Wernicke's area understands it",
      "keywords": [
        "produc|speak|talk|say|mak|making|forming|create|creating|output|understand|undestand|undertsand|comprehen|compreh|meaning|interpret|express|recepti|get words out|getting words out"
      ],
      "reject": "\\bbro\\w*((?!\\bw[ea]r|\\bnot\\b|\\bisnt|\\bdoesnt|\\bcant|\\bbut|\\bproduc|\\bspeak|\\bmak|\\bform|\\btalk|\\bsay|\\bcreat|\\bdamag|\\bother|\\bexpress|\\bcan\\b|\\bout\\b).)*\\b(understand\\w*|comprehen\\w*|meaning|interpret\\w*|listen\\w*|hear\\w*|receptive)\\b|\\b(wern|warn|wer)\\w*((?!\\bbro|\\bnot\\b|\\bisnt|\\bdoesnt|\\bcant|\\bbut|\\bwhat|\\bwhen|\\bwords|\\bunder|\\bcompreh|\\binterp|\\bmeaning|\\bhear|\\blisten|\\bdamag|\\bother|\\brecept|\\bmakes? sense).)*\\b(produc\\w*|speaks?|speaking|talk\\w*|says?|saying|mak\\w*\\b(?! sense)|forms?|forming|creat\\w*|expressive)\\b|\\bboth( of them)? (produce|understand|make)|\\b(sight|vision|visual|balance)\\b"
    },
    {
      "id": 25,
      "video": 5,
      "q": "An iron rod shot through Phineas Gage's frontal lobe, and he survived. What did his case show?",
      "a": "The frontal lobe shapes personality and self-control. His mood and behavior changed after the injury.",
      "right": "The frontal lobe shapes personality and self-control",
      "wrong": [
        "The frontal lobe is needed for vision and touch",
        "The frontal lobe is needed to keep breathing",
        "The frontal lobe has no effect on behavior"
      ],
      "word": "PERSONALITY",
      "clue": "After his frontal lobe injury, Phineas Gage's ___ changed",
      "keywords": [
        "personal|persona|personel|persinal|personnal|new person|different person|same person|behavi|behave|temper|emotion|self control|impuls|judg|judge|decision|planning|mood|character|who he was|who we are|who you are|different man|angry|anger|rude|became mean|meaner|acted differ|act differ|attitude|social|not himself|wasnt himself|inhibition|jerk|you you|became a|turned into|aggressive|self restraint|act like himself|how you act|how he act|how we act|how people act|the way he act|the way you act|the way people act|same guy|same man|wasnt the same|not the same|never the same"
      ],
      "reject": "\\b(personality|behaviou?r|emotions?|mood) (was |were |did |is |had |has )?(not|never|didnt|wasnt|werent|doesnt|isnt)( be| get| been)? (chang|affect|damag|involv)|\\b(personality|behaviou?r|mood)( \\w+)? (stayed|remained|is|was) (the same|fine|normal|unchanged)|^(?!.*\\b(not|no longer|never|wasnt|isnt)\\b).*\\bthe same person|\\b(no|doesnt|didnt|not)( \\w+){0,2} (effect|affect|change|control)( \\w+){0,2} (on |his |the )?(personality|behav|emotion|mood)|\\b(occipital|temporal|parietal)\\b|\\bnothing( \\w+)? (chang|happen)|\\bno change|\\b(brain|lobe|damage|injury)( \\w+){0,2} (isnt|not|doesnt|has nothing|had nothing)( \\w+){0,3} (personality|behavior|emotions?|mood)"
    },
    {
      "id": 26,
      "video": 5,
      "q": "What kind of information does the somatosensory cortex in the parietal lobe handle?",
      "a": "Touch from all over the body, including pressure and pain.",
      "right": "Touch, pressure and pain",
      "wrong": [
        "Sight, shape and color",
        "Sounds and spoken words",
        "Plans and decisions"
      ],
      "word": "TOUCH",
      "clue": "The somatosensory cortex handles ___, pressure and pain",
      "keywords": [
        "touch|tuch|toutch|feel|pressure|pain|tactile|body sens|sensation|skin|temperature|bodily|physical sens|texture"
      ],
      "reject": "^(?!.*\\b(not|while|instead|unlike)\\b).*\\b(vision|visual|sight|see|seeing|hear|hearing|sounds?|emotions?|emotional|speech|language|planning|decisions?|balance|hunger|memor\\w*)\\b|\\bnot (touch|feel|pain|pressure)|^(your |the )?feelings$|\\bmoods?\\b"
    },
    {
      "id": 27,
      "video": 5,
      "q": "Which lobe of the cortex processes what you see?",
      "a": "The occipital lobe, at the back of the brain.",
      "right": "Occipital lobe",
      "wrong": [
        "Temporal lobe",
        "Parietal lobe",
        "Frontal lobe"
      ],
      "word": "OCCIPITAL",
      "clue": "The ___ lobe processes vision",
      "keywords": [
        "occip|ocip|occup|oxip|accip|occiptal|ociptal|octip|occept|oksip"
      ],
      "reject": "\\bnot (the )?oc|\\boc\\w*( lobe)? (or|and) (the )?(temp|pari|fron)|\\b(temp|pari|fron)\\w*( lobe)? (or|and) (the )?oc"
    },
    {
      "id": 28,
      "video": 5,
      "q": "Which lobe of the cortex processes sound and contains Wernicke's area?",
      "a": "The temporal lobe, near the ears. It also helps with memory.",
      "right": "Temporal lobe",
      "wrong": [
        "Occipital lobe",
        "Parietal lobe",
        "Frontal lobe"
      ],
      "word": "TEMPORAL",
      "clue": "The ___ lobe processes hearing",
      "keywords": [
        "tempor|tempral|temperal|tempora|tempol|tempur|temproal"
      ],
      "reject": "\\bnot (the )?temp|\\btemp\\w*( lobe)? (or|and) (the )?(occ|pari|fron)|\\b(occ|pari|fron)\\w*( lobe)? (or|and) (the )?temp"
    },
    {
      "id": 29,
      "video": 6,
      "q": "What can a PET scan show that a CAT scan cannot?",
      "a": "The brain at work. It tracks radioactive glucose, so the most active areas show up.",
      "right": "Which brain areas are active",
      "wrong": [
        "The shape of a tumor in the brain",
        "The skull and bones of the head",
        "The waves recorded on the scalp"
      ],
      "word": "ACTIVITY",
      "clue": "A PET scan shows the brain's ___, not just its structure",
      "keywords": [
        "activ|acitv|function|working|at work|brain work|in action|in use|areas being used|parts being used|being used|are used|areas used|glucose|glucos|sugar|energy|process|busy|busiest|thinking|doing|light up|lights up|lit up|real time|metabol"
      ],
      "notWith": [
        30,
        40
      ],
      "reject": "^(?!.*\\b(not|just|only|instead|rather|unlike|while|whereas|than|but|and)\\b).*(\\bx ?rays?\\b|structur|tumou?r|anatom|\\bbones?\\b|\\bshape|electric)|\\b(inactive|no activity|doesnt show|cant show|not active)\\b|\\bnot (the )?(activity|function)|brain ?waves"
    },
    {
      "id": 30,
      "video": 6,
      "q": "What does an EEG measure?",
      "a": "The brain's electrical activity, recorded as waves from sensors on the scalp. It is often used in sleep studies.",
      "right": "Electrical activity of the brain",
      "wrong": [
        "Glucose use in the brain",
        "Blood flow in the arteries",
        "Size and shape of the brain"
      ],
      "word": "ELECTRICAL",
      "clue": "An EEG records the ___ activity of the brain",
      "keywords": [
        "electri|eletric|elecric|electic|elctric|voltage|brain wave|brainwave|wave|waves|electro"
      ],
      "notWith": [
        29
      ],
      "reject": "^(?!.*\\b(not|while|instead|unlike)\\b).*(blood|glucose|sugar|magnet|\\bx ?ray|structur|\\bheart|radio|sound wave|oxygen|muscle)|\\bnot (the )?(electr|brain)"
    },
    {
      "id": 31,
      "video": 1,
      "q": "What do glial cells do in the nervous system?",
      "a": "They support the neurons. They make myelin, help repair damage and keep the area around neurons healthy.",
      "right": "Support and protect the neurons",
      "wrong": [
        "Send commands to the muscles",
        "Release hormones into the blood",
        "Store memories in the cortex"
      ],
      "word": "SUPPORT",
      "clue": "Glial cells ___ neurons, for example by making myelin",
      "keywords": [
        "support|suport|help|protect|feed|nourish|nutri|food|repair|fix|heal|myelin|mylin|glue|hold|clean|insulat|maintain|take care|takes care|taking care|care for|cares for|surround|assist|waste|scaffold|look after|looks after|babysit|stick|back up|backup"
      ],
      "reject": "\\bhormon|\\bhelp\\w*( (you|us|with|the|body|people|to)){0,3} (remember|memor\\w*|move|movement|think|see|store|digest\\w*|breath\\w*)\\b|\\b(dont|not|never) (support|help|protect|feed)|^(they |it )?(hold|store|keep)s?( \\w+)? (memor|informat)",
      "notWith": [
        1
      ]
    },
    {
      "id": 32,
      "video": 1,
      "q": "When a neuron is resting, how does the charge inside it compare with the charge outside?",
      "a": "The inside is negative and the outside is positive. This difference is called the resting potential.",
      "right": "Inside is negative; outside is positive",
      "wrong": [
        "Inside is positive; outside is negative",
        "Inside and outside have the same charge",
        "Inside has no charge; outside is negative"
      ],
      "word": "NEGATIVE",
      "clue": "When a neuron is at rest, the inside has a ___ charge compared with the outside",
      "keywords": [
        "negativ|negitiv|negetiv|neg|minus|lower|less positive|less charge|70|outside is pos|outside pos|outside is more pos|outside more pos|outside has more pos|positive outside|positive on the outside"
      ],
      "reject": "\\binside((?!\\boutside|\\bneg|\\bminus|\\bthan\\b|\\bnot\\b|\\bless\\b|\\blower).)*\\bpos\\w*\\b(?! (charges? |ions? )?(is |are )?(on |in )?(the )?outside\\b(?!( \\w+){0,2} neg))|\\boutside((?!\\binside|\\bpos|\\bthan\\b|\\bnot\\b|\\bis more pos|\\bless\\b).)*\\b(neg\\w*|minus)\\b(?! (charges? |ions? )?(is |are )?(on |in )?(the )?inside\\b(?!( \\w+){0,2} pos))|\\bneg\\w* (charges? |ions? )?(is |are )?(on |in )?(the )?outside\\b(?!( \\w+){0,2} pos)|\\bpos\\w* (charges? |ions? )?(is |are )?(on |in )?(the )?inside\\b(?!( \\w+){0,2} neg)|^(?!.*\\bnot\\b).*\\b(neutral|equal|no charge|the same)\\b|\\bnot (neg|lower)|\\boutside( \\w+){0,2} (is )?(lower|less)\\b"
    },
    {
      "id": 33,
      "video": 1,
      "q": "Right after a neuron fires, there is a short time when it can't fire again. What is this time called?",
      "a": "The refractory period. The neuron has to reset before it can fire again.",
      "right": "The refractory period",
      "wrong": [
        "The resting potential",
        "The action potential",
        "The reuptake stage"
      ],
      "word": "REFRACTORY",
      "clue": "During the ___ period, a neuron can't fire again for a moment",
      "keywords": [
        "refract|refrac|refact|refrect|rafract|refrat|refect|refarct"
      ],
      "reject": "\\bnot (the )?refra|\\breflex|\\bref\\w*( period)? or\\b|\\bor (the )?refr"
    },
    {
      "id": 34,
      "video": 2,
      "q": "What does the neurotransmitter acetylcholine help you do?",
      "a": "Move your muscles and form memories. Low levels are linked to Alzheimer's disease.",
      "right": "Move your muscles and remember things",
      "wrong": [
        "Block pain when you are hurt",
        "Quiet neurons and prevent seizures",
        "Feel pleasure from rewards"
      ],
      "word": "MEMORY",
      "clue": "Acetylcholine helps with muscle movement and ___",
      "keywords": [
        "memor|remember|remeber|rember|remembr|muscle|muscel|move|moving|movment|motion|motor|learn|alert|aware|awake|attention|conscious|contract|focus|think"
      ],
      "reject": "^(?!.*\\b(memor|remem|musc|learn)\\w*).*\\b(pain|reward|pleasure|seizures?|hormon\\w*|happy|happiness)\\b|\\b(stops?|prevents?|blocks?|cant|doesnt|not|forget)\\b( \\w+){0,2} (memor\\w*(?! loss)|mov\\w*|muscles?|remember\\w*)\\b"
    },
    {
      "id": 35,
      "video": 2,
      "q": "What is the brain's main excitatory neurotransmitter, the one that pushes neurons to fire?",
      "a": "Glutamate. Too much of it can overexcite and kill brain cells.",
      "right": "Glutamate",
      "wrong": [
        "GABA",
        "Serotonin",
        "Endorphins"
      ],
      "word": "GLUTAMATE",
      "clue": "___ is the brain's main excitatory neurotransmitter",
      "keywords": [
        "glutam|glutem|gluttam|glutom|glutim|glutma|gluta|gultam"
      ],
      "reject": "\\bgluten\\b|\\bglucose|\\bnot (the )?glut|\\bglut\\w* (or|and) (the )?(dopa|serot|gaba|acet|endor|epine|norep|subst)|\\b(dopa|serot|gaba|acet|endor|epine|norep|subst)\\w* (or|and) (the )?glut"
    },
    {
      "id": 36,
      "video": 3,
      "q": "What does the parasympathetic division do once an emergency is over?",
      "a": "It calms the body down. Heart rate and breathing slow, and digestion picks up again.",
      "right": "Calms the body back down",
      "wrong": [
        "Gets the body ready to run",
        "Moves the arms and legs",
        "Sends touch signals to the brain"
      ],
      "word": "CALMS",
      "clue": "After a scare, the parasympathetic division ___ the body down",
      "keywords": [
        "calm|clam|relax|relaks|rest|slow|normal|digest|lower|settle|cool|chill|rate down|pressure down|back down|you down|u down|body down|things down|everything down|heart down|breathing down|it down|wind down|winds down|s balanc|back to balanc|back in balanc|homeo|conserv|save energy|saves energy|sooth|undo|recover|regular|decreas|reduc|revers|unwind"
      ],
      "reject": "^(?!.*\\b(after|undo\\w*|undoes|opposite|not|down|calm\\w*|relax\\w*|stops?|from|end\\w*|revers\\w*|normal|rest|slow\\w*)\\b).*\\b(fight|flight|flee|run)\\b|\\b(speed\\w*|rais\\w*|increas\\w*|faster)( up)?( \\w+){0,2} (heart|breath\\w*|pulse|blood)|\\b(doesnt|not|cant|never) (calm|relax|slow|rest)|\\b(slows?|stops?|shuts? down) (down )?(the |your )?digest|\\brelays?\\b|\\badrenalin\\w*(?!.*(down|lower|stop|less|calm))"
    },
    {
      "id": 37,
      "video": 3,
      "q": "Which gland directs the body's other glands and also controls growth?",
      "a": "The pituitary gland, often called the master gland. It takes its orders from the hypothalamus.",
      "right": "The pituitary gland",
      "wrong": [
        "The adrenal gland",
        "The thyroid gland",
        "The pineal gland"
      ],
      "word": "PITUITARY",
      "clue": "The ___ is called the master gland because it directs the others",
      "keywords": [
        "pituit|pituat|pitut|pitiu|petuit|pitui|pitu|piturit|pittuit|pitiut|pitatu|pituar|puituit|putuit|master gland"
      ],
      "reject": "\\bnot (the )?pit|\\bpit\\w* (or|and) (the )?(adren|thyr|pine|hypo|thal|test|ovar)|\\b(adren|thyr|pine|hypo|thal|test|ovar)\\w* (or|and) (the )?pit"
    },
    {
      "id": 38,
      "video": 4,
      "q": "Which network of cells running through the brainstem controls how awake and alert you are?",
      "a": "The reticular formation. It turns your alertness up or down, from asleep to wide awake.",
      "right": "The reticular formation",
      "wrong": [
        "The limbic system",
        "The corpus callosum",
        "The motor cortex"
      ],
      "word": "RETICULAR",
      "clue": "The ___ formation controls how awake and alert you are",
      "keywords": [
        "reticul|reticl|riticul|retecul|retic|rectic|retuc|reticual|ras|retricul"
      ],
      "reject": "\\bnot (the )?retic|\\bretic\\w* (or|and) (the )?(limb|corp|medul|pons|thal|hypo|cereb)|\\b(limb|corp|medul|pons|thal|hypo|cereb)\\w* (or|and) (the )?retic|\\bendoplasmic|\\breticulum"
    },
    {
      "id": 39,
      "video": 5,
      "q": "The motor cortex on the left side of the brain moves which side of the body?",
      "a": "The right side. Each half of the brain controls the opposite side of the body.",
      "right": "The right side",
      "wrong": [
        "The left side",
        "Both sides equally",
        "Only the head and face"
      ],
      "word": "RIGHT",
      "clue": "The motor cortex in the left hemisphere moves the ___ side of the body",
      "keywords": [
        "righ|rite|rihgt|rigth|opposite|oposite|opposit|other side|other one|contralat|across from"
      ],
      "reject": "\\bboth( sides)?\\b(?! (sides )?(control|work|are opp|cross))|\\bnot (the )?(right|opp)|^(the )?(left|right) (and|or) (the )?(right|left)( sides?)?( of the body)?$|\\bsame side"
    },
    {
      "id": 40,
      "video": 6,
      "q": "What is one advantage of an fMRI over a PET scan?",
      "a": "It needs no radioactive injection. Its pictures are also clearer and more detailed.",
      "right": "It needs no radioactive material",
      "wrong": [
        "It records electrical brain waves",
        "It uses X-rays to show bones",
        "It can change how people behave"
      ],
      "word": "RADIOACTIVE",
      "clue": "Unlike a PET scan, an fMRI does not need a ___ injection",
      "keywords": [
        "radi|isotop|detail|clear|sharp|inject|x ray|xray|needle|better picture|better image|better qual|better res|better pic|resolution|precis|accura|quality|safe|structur|invasiv|nuclear|tracer|shot|specific|expos|glucose|fast|quick|real time|cheap|harm"
      ],
      "reject": "^(?!.*\\b(no|not|doesnt|dont|without|wont|isnt|arent|less|pet|instead|never|avoid\\w*|free|non|w o|zero|skip\\w*)\\b).*(radio|radiation|isotop|\\bx ?ray|inject|needle|\\bshot|nuclear|tracer|glucose)|\\bfmris? (uses?|needs?|has|injects?)( a| an| more)? (radi|isotop|x ?ray|inject|glucose)|\\bpet( scans?)? (doesnt|does not|dont|cant)( \\w+){0,2} (radi|isotop|inject|x ?ray)|^(?!.*\\bpet\\b.*\\b(less|not)\\b).*\\b(less|not as|not|isnt|isnt as) (clear|detail|accura|precis|safe|sharp)|^(it |they )?(has|have|uses?|gives?) more radi",
      "notWith": [
        29
      ]
    }
  ]
});
