const bank = {
    // SCIENCE 
    sci: {
        easy: [
            { q: "What is the powerhouse of the cell?", opts: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Body"], ans: 1, exp: "Mitochondria produce ATP through cellular respiration, earning the nickname 'powerhouse of the cell'." },
            { q: "What planet is known as the Red Planet?", opts: ["Venus", "Jupiter", "Mars", "Saturn"], ans: 2, exp: "Mars appears red due to iron oxide (rust) covering its surface." },
            { q: "What is the chemical symbol for Gold?", opts: ["Go", "Ag", "Gd", "Au"], ans: 3, exp: "Au comes from the Latin word 'Aurum', the classical name for gold." },
            { q: "How many bones are in the adult human body?", opts: ["196", "206", "216", "226"], ans: 1, exp: "Humans are born with about 270 bones that gradually fuse, leaving 206 in adulthood." },
            { q: "Which gas do plants absorb during photosynthesis?", opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], ans: 2, exp: "Plants absorb CO2 and release oxygen as a byproduct of photosynthesis." },
            { q: "What is the boiling point of water at sea level?", opts: ["90 C", "95 C", "100 C", "110 C"], ans: 2, exp: "Water boils at exactly 100 degrees Celsius at standard atmospheric pressure." },
            { q: "What force keeps planets in orbit around the Sun?", opts: ["Magnetism", "Gravity", "Friction", "Electrostatics"], ans: 1, exp: "Gravity is the mutual attractive force between masses — the Sun's gravity holds planets in orbit." },
            { q: "How many legs does an insect have?", opts: ["4", "6", "8", "10"], ans: 1, exp: "Six legs is a defining feature of all insects (class Insecta)." },
            { q: "What is the closest star to Earth besides the Sun?", opts: ["Sirius", "Betelgeuse", "Proxima Centauri", "Vega"], ans: 2, exp: "Proxima Centauri is about 4.24 light-years away — the nearest star to our solar system." },
            { q: "Which vitamin does sunlight help the body produce?", opts: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], ans: 3, exp: "UV-B radiation from sunlight triggers Vitamin D synthesis in human skin." },
            { q: "What is H2O commonly known as?", opts: ["Salt", "Sugar", "Water", "Alcohol"], ans: 2, exp: "H2O is the chemical formula for water: two hydrogen atoms bonded to one oxygen atom." },
            { q: "Which planet is the largest in our solar system?", opts: ["Saturn", "Neptune", "Jupiter", "Uranus"], ans: 2, exp: "Jupiter is so large that all other planets in the solar system could fit inside it." },
            { q: "What type of animal is a whale?", opts: ["Fish", "Amphibian", "Reptile", "Mammal"], ans: 3, exp: "Whales are marine mammals: warm-blooded, air-breathing, and they nurse their young." },
            { q: "What is the centre of an atom called?", opts: ["Electron", "Neutron", "Nucleus", "Proton"], ans: 2, exp: "The nucleus is the dense core of an atom containing protons and neutrons." },
            { q: "What is the basic unit of life?", opts: ["Atom", "Cell", "Tissue", "Organ"], ans: 1, exp: "The cell is the smallest structural and functional unit of all living organisms." },
            { q: "Sound travels fastest through which medium?", opts: ["Vacuum", "Air", "Water", "Steel"], ans: 3, exp: "Sound travels through steel at about 5,120 m/s — far faster than through air at 343 m/s." },
            { q: "Which organ pumps blood through the body?", opts: ["Liver", "Kidney", "Lungs", "Heart"], ans: 3, exp: "The heart is a muscular pump that circulates blood throughout the circulatory system." },
            { q: "What is the chemical formula for table salt?", opts: ["NaCl", "KCl", "CaCl2", "MgCl2"], ans: 0, exp: "Table salt is sodium chloride — NaCl — formed from sodium and chlorine ions." },
            { q: "What layer of the Earth do we live on?", opts: ["Mantle", "Crust", "Core", "Asthenosphere"], ans: 1, exp: "We live on the Earth's crust, a thin rocky outer layer ranging from 5 to 70 km thick." },
            { q: "What type of energy does the Sun primarily generate?", opts: ["Chemical", "Nuclear", "Mechanical", "Thermal"], ans: 1, exp: "The Sun generates energy through nuclear fusion — fusing hydrogen nuclei into helium." },
        ],
        medium: [
            { q: "What is the atomic number of Carbon?", opts: ["4", "6", "8", "12"], ans: 1, exp: "Carbon has 6 protons in its nucleus, so its atomic number is 6." },
            { q: "Newton's Second Law states Force equals:", opts: ["mass x velocity", "mass x acceleration", "mass / acceleration", "velocity / time"], ans: 1, exp: "F = ma: Force equals mass multiplied by acceleration." },
            { q: "DNA stands for:", opts: ["Deoxyribonucleic Acid", "Dinucleic Acid", "Deoxyribonitric Acid", "Dynamic Nucleic Acid"], ans: 0, exp: "DNA (Deoxyribonucleic Acid) carries the genetic instructions for all living organisms." },
            { q: "What is the approximate speed of light in vacuum?", opts: ["150,000 km/s", "300,000 km/s", "450,000 km/s", "600,000 km/s"], ans: 1, exp: "Light travels at about 299,792 km/s in vacuum, commonly rounded to 300,000 km/s." },
            { q: "Which planet has the most moons (as of 2024)?", opts: ["Jupiter", "Saturn", "Uranus", "Neptune"], ans: 1, exp: "Saturn holds the record with 146 confirmed moons, surpassing Jupiter." },
            { q: "What is the pH of a neutral solution?", opts: ["0", "5", "7", "14"], ans: 2, exp: "pH 7 is neutral. Below 7 is acidic; above 7 is alkaline." },
            { q: "What type of bond holds water molecules to each other?", opts: ["Ionic", "Covalent", "Hydrogen", "Metallic"], ans: 2, exp: "Hydrogen bonds between water molecules give water its unusually high boiling point and surface tension." },
            { q: "Which part of the brain controls balance and coordination?", opts: ["Cerebrum", "Medulla", "Hypothalamus", "Cerebellum"], ans: 3, exp: "The cerebellum coordinates voluntary movements, posture, and balance." },
            { q: "What is the half-life of Carbon-14?", opts: ["1,000 years", "5,730 years", "10,000 years", "50,000 years"], ans: 1, exp: "Carbon-14 decays with a half-life of about 5,730 years — the basis of radiocarbon dating." },
            { q: "Einstein's famous mass-energy equation is:", opts: ["F=ma", "E=mc2", "PV=nRT", "v=f x lambda"], ans: 1, exp: "E=mc2: a small mass converts to an enormous amount of energy (c is the speed of light)." },
            { q: "Ohm's Law is expressed as:", opts: ["V = IR", "P = IV", "E = mc2", "F = qvB"], ans: 0, exp: "Ohm's Law: Voltage (V) = Current (I) x Resistance (R)." },
            { q: "Which scientist proposed evolution by natural selection?", opts: ["Gregor Mendel", "Louis Pasteur", "Charles Darwin", "Isaac Newton"], ans: 2, exp: "Charles Darwin published 'On the Origin of Species' in 1859, outlining natural selection." },
            { q: "What is the most abundant gas in Earth's atmosphere?", opts: ["Oxygen", "Carbon Dioxide", "Argon", "Nitrogen"], ans: 3, exp: "Nitrogen makes up about 78% of Earth's atmosphere; oxygen is second at about 21%." },
            { q: "Which organelle is responsible for protein synthesis?", opts: ["Mitochondria", "Ribosome", "Lysosome", "Vacuole"], ans: 1, exp: "Ribosomes translate mRNA into proteins and are found in all living cells." },
            { q: "What is the unit of electrical resistance?", opts: ["Volt", "Ampere", "Watt", "Ohm"], ans: 3, exp: "The ohm measures electrical resistance, named after Georg Simon Ohm." },
            { q: "Which blood type is the universal donor?", opts: ["A", "B", "AB", "O-"], ans: 3, exp: "O negative can be donated to patients of any blood type in emergencies." },
            { q: "What is the chemical symbol for Iron?", opts: ["Ir", "In", "Fe", "Fi"], ans: 2, exp: "Iron's symbol Fe comes from its Latin name 'Ferrum'." },
            { q: "Tectonic plates move on which layer of the Earth?", opts: ["Outer Core", "Inner Core", "Crust", "Asthenosphere"], ans: 3, exp: "The asthenosphere is the semi-fluid upper mantle layer on which tectonic plates glide." },
            { q: "What process converts glucose to energy in cells?", opts: ["Photosynthesis", "Fermentation", "Cellular Respiration", "Osmosis"], ans: 2, exp: "Cellular respiration breaks down glucose to produce ATP, CO2, and water." },
            { q: "What is the SI unit of electric current?", opts: ["Volt", "Ampere", "Coulomb", "Watt"], ans: 1, exp: "The ampere (A) is the SI base unit of electric current, defined by electron flow." },
        ],
        hard: [
            { q: "What is the Heisenberg Uncertainty Principle?", opts: ["Energy is always conserved", "Position and momentum cannot both be precisely known", "Light speed is constant", "Entropy always increases"], ans: 1, exp: "Delta-x times Delta-p is greater than or equal to h-bar/2: knowing position precisely limits knowledge of momentum." },
            { q: "What particle mediates the electromagnetic force?", opts: ["Graviton", "Gluon", "W boson", "Photon"], ans: 3, exp: "Photons are the force-carrying gauge bosons of the electromagnetic field." },
            { q: "The Krebs cycle occurs in which part of the mitochondria?", opts: ["Outer membrane", "Intermembrane space", "Matrix", "Inner membrane"], ans: 2, exp: "The Krebs (citric acid) cycle takes place in the mitochondrial matrix." },
            { q: "What is the primary product of the Calvin cycle?", opts: ["ATP", "NADPH", "G3P", "Glucose-6-phosphate"], ans: 2, exp: "The Calvin cycle produces G3P (Glyceraldehyde-3-phosphate), the precursor to glucose." },
            { q: "Which quantum number describes the shape of an orbital?", opts: ["Principal (n)", "Angular momentum (l)", "Magnetic (ml)", "Spin (ms)"], ans: 1, exp: "The angular momentum quantum number (l) determines orbital shape: s=0, p=1, d=2, f=3." },
            { q: "What is the Chandrasekhar limit?", opts: ["Max mass of a neutron star", "Max mass of a white dwarf (~1.4 solar masses)", "Min mass for nuclear fusion", "Black hole Schwarzschild radius"], ans: 1, exp: "About 1.4 solar masses is the maximum mass a stable white dwarf can have before collapsing." },
            { q: "Entropy change in thermodynamics is described by:", opts: ["dS = dH/T", "dS = Q_rev/T", "dS = -nRT ln(V)", "dS = P dV"], ans: 1, exp: "dS = Q_rev/T: entropy change equals reversible heat absorbed divided by absolute temperature." },
            { q: "How does CRISPR-Cas9 edit genes?", opts: ["RNA interference", "Guide RNA directs Cas9 to cut specific DNA", "Viral transduction", "Retroviral insertion"], ans: 1, exp: "Guide RNA (gRNA) directs the Cas9 nuclease to a specific DNA sequence to make a double-strand cut." },
            { q: "Nuclear fusion in the Sun occurs in which layer?", opts: ["Photosphere", "Chromosphere", "Convection zone", "Core"], ans: 3, exp: "The Sun's core reaches about 15 million degrees Celsius — sufficient for proton-proton chain nuclear fusion." },
            { q: "The Nernst equation calculates:", opts: ["Enzyme reaction rate", "Equilibrium potential of an ion across a membrane", "Free energy of ATP hydrolysis", "Diffusion rate"], ans: 1, exp: "E = (RT/zF) ln([out]/[in]): gives the equilibrium membrane potential for a specific ion." },
            { q: "What is quantum entanglement?", opts: ["Particles share the same position", "Two particles correlate instantly regardless of distance", "Electrons share an orbital", "Particles tunnel through barriers"], ans: 1, exp: "Entangled particles share quantum states — measuring one instantly affects the other, regardless of distance." },
            { q: "Which RNA carries amino acids to the ribosome?", opts: ["mRNA", "rRNA", "tRNA", "snRNA"], ans: 2, exp: "Transfer RNA (tRNA) carries specific amino acids and matches them to mRNA codons during translation." },
            { q: "The Lorentz factor is used to describe:", opts: ["Gravitational lensing", "Time dilation and length contraction", "Nuclear binding energy", "Orbital precession"], ans: 1, exp: "Gamma = 1/sqrt(1 - v2/c2) quantifies how time, length, and mass change near the speed of light." },
            { q: "What causes superconductivity (BCS theory)?", opts: ["Absence of electrons", "Cooper pair formation below critical temperature", "Zero nuclear spin", "Magnetic monopoles"], ans: 1, exp: "Below the critical temperature, electrons form Cooper pairs via phonon interactions and flow without resistance." },
            { q: "Which law governs atomic absorption spectra?", opts: ["Snell's law", "Beer-Lambert law", "Bohr's quantized energy levels", "Bragg's law"], ans: 2, exp: "Bohr's model: electrons occupy discrete energy levels; photons are absorbed at specific wavelengths." },
            { q: "Dark matter is best described as:", opts: ["Composed only of black holes", "Neutrino clouds", "Hypothetical WIMPs or axions", "Ordinary matter we cannot see"], ans: 2, exp: "Leading dark matter candidates are WIMPs (Weakly Interacting Massive Particles) and axions — none confirmed yet." },
            { q: "The action potential in neurons is driven by:", opts: ["Ca2+ influx", "Na+ influx then K+ efflux", "Cl- influx", "Mg2+ efflux"], ans: 1, exp: "Depolarization: Na+ channels open (Na+ rushes in). Repolarization: K+ channels open (K+ exits)." },
            { q: "What is the purpose of the Higgs field?", opts: ["Carry electromagnetic force", "Give fundamental particles mass", "Mediate gravity", "Enable nuclear fusion"], ans: 1, exp: "The Higgs field permeates all space; particles gain mass by interacting with it (confirmed 2012)." },
            { q: "PCR amplifies DNA using:", opts: ["RNA polymerase at 37C", "Heat-stable Taq polymerase via thermal cycling", "Restriction enzymes only", "CRISPR-Cas9 cutting"], ans: 1, exp: "PCR uses Taq polymerase (stable at high temperatures) through denaturation, annealing, and extension cycles." },
            { q: "The Pauli Exclusion Principle states:", opts: ["No two electrons can have the same energy", "No two identical fermions can share all four quantum numbers", "Electrons always repel", "Atoms cannot occupy the same space"], ans: 1, exp: "No two identical fermions in a system can have the same complete set of quantum numbers." },
        ],
    },


    // ARTS
    art: {
        // EASY — Basic facts every SS student knows
        easy: [
            // English Language
            { q: "Which of these is a synonym for 'happy'?", opts: ["Sad", "Joyful", "Angry", "Tired"], ans: 1, exp: "A synonym shares the same or similar meaning. 'Joyful' means feeling great happiness, just like 'happy'." },
            { q: "What is the plural of 'child'?", opts: ["Childs", "Childrens", "Children", "Childes"], ans: 2, exp: "'Children' is the irregular plural of 'child'. It does not follow the standard -s rule." },
            { q: "A word that describes a noun is called a:", opts: ["Verb", "Adverb", "Adjective", "Pronoun"], ans: 2, exp: "An adjective modifies or describes a noun. Example: 'The tall boy' — 'tall' is the adjective." },
            // Literature
            { q: "Who wrote the novel 'Things Fall Apart'?", opts: ["Wole Soyinka", "Chimamanda Adichie", "Chinua Achebe", "Ben Okri"], ans: 2, exp: "Chinua Achebe published 'Things Fall Apart' in 1958. It is one of Africa's most celebrated novels." },
            { q: "What is the main character in a story called?", opts: ["Antagonist", "Narrator", "Protagonist", "Villain"], ans: 2, exp: "The protagonist is the central character around whom the story revolves." },
            // CRK
            { q: "According to the Bible, who was the first man created by God?", opts: ["Abel", "Noah", "Adam", "Moses"], ans: 2, exp: "Genesis 2:7 states that God formed Adam from the dust of the ground and breathed life into him." },
            { q: "In which city was Jesus Christ born?", opts: ["Jerusalem", "Nazareth", "Bethlehem", "Jericho"], ans: 2, exp: "According to Luke 2:4-7, Jesus was born in Bethlehem of Judea, fulfilling the prophecy of Micah 5:2." },
            { q: "How many disciples did Jesus choose?", opts: ["7", "10", "12", "14"], ans: 2, exp: "Jesus chose 12 disciples (apostles), representing the 12 tribes of Israel (Matthew 10:1-4)." },
            // Government / Civic Education
            { q: "What is the supreme law of a country called?", opts: ["An Act", "The Constitution", "A Decree", "A By-law"], ans: 1, exp: "The Constitution is the supreme law. All other laws must be consistent with it." },
            { q: "Democracy is a system of government where power belongs to:", opts: ["The military", "A king or queen", "The people", "A political party"], ans: 2, exp: "Democracy means 'rule by the people'. Citizens participate directly or through elected representatives." },
            { q: "What does the acronym 'INEC' stand for in Nigeria?", opts: ["Independent National Electoral Commission", "International National Election Committee", "Internal National Election Council", "Integrated National Electoral Corps"], ans: 0, exp: "INEC stands for Independent National Electoral Commission, the body that conducts elections in Nigeria." },
            // History
            { q: "In what year did Nigeria gain independence?", opts: ["1957", "1960", "1963", "1966"], ans: 1, exp: "Nigeria gained independence from British colonial rule on 1 October 1960." },
            { q: "Who was the first President of the United States?", opts: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"], ans: 2, exp: "George Washington became the first President of the United States in 1789." },
            // Economics
            { q: "What is the basic economic problem?", opts: ["Unemployment", "Inflation", "Scarcity", "Poverty"], ans: 2, exp: "Scarcity — unlimited wants but limited resources — is the fundamental economic problem all societies face." },
            { q: "What does GDP stand for?", opts: ["Gross Domestic Product", "General Development Plan", "Gross Development Policy", "General Domestic Profit"], ans: 0, exp: "GDP (Gross Domestic Product) measures the total value of goods and services produced in a country in a year." },
            // Social Studies / Civic
            { q: "What are the three tiers of government in Nigeria?", opts: ["Federal, State, Local", "President, Senate, House", "Executive, Legislative, Judicial", "Federal, Regional, District"], ans: 0, exp: "Nigeria operates a three-tier system: Federal, State (36 states + FCT), and Local Government Areas (774 LGAs)." },
            { q: "Which of these is a fundamental human right?", opts: ["The right to own a car", "The right to life", "The right to vote at age 10", "The right to free meals"], ans: 1, exp: "The right to life is a fundamental human right recognised in the Nigerian Constitution and international law." },
            { q: "The capital city of Nigeria is:", opts: ["Lagos", "Ibadan", "Kano", "Abuja"], ans: 3, exp: "Abuja became Nigeria's federal capital in 1991, replacing Lagos. It was purpose-built as a neutral capital." },
            { q: "What is the name of Nigeria's national currency?", opts: ["Dollar", "Naira", "Cedi", "Pound"], ans: 1, exp: "The Naira (NGN) is the official currency of Nigeria, introduced in 1973 replacing the Nigerian pound." },
            { q: "A bill becomes a law after it is signed by the:", opts: ["Chief Justice", "Speaker", "President", "Governor-General"], ans: 2, exp: "In Nigeria's presidential system, a bill passed by the National Assembly becomes law after the President signs it." },
        ],

        // MEDIUM — Intermediate secondary school
        medium: [
            // English Language
            { q: "Identify the figure of speech: 'The wind whispered through the trees'.", opts: ["Simile", "Metaphor", "Personification", "Hyperbole"], ans: 2, exp: "Personification gives human qualities to non-human things. Wind cannot literally whisper — it is given a human action." },
            { q: "Which sentence is in the passive voice?", opts: ["The teacher praised the student", "The student was praised by the teacher", "The student praised the teacher", "The teacher is praising the student"], ans: 1, exp: "In passive voice, the subject receives the action. 'The student was praised' — the student is acted upon." },
            { q: "What is a clause that can stand alone as a sentence called?", opts: ["Subordinate clause", "Dependent clause", "Independent clause", "Relative clause"], ans: 2, exp: "An independent (main) clause has a subject and verb and expresses a complete thought on its own." },
            { q: "The word 'quickly' in 'She ran quickly' is a:", opts: ["Adjective", "Noun", "Verb", "Adverb"], ans: 3, exp: "An adverb modifies a verb, adjective, or another adverb. 'Quickly' tells us how she ran." },
            // Literature
            { q: "In Chinua Achebe's 'Things Fall Apart', what does Okonkwo fear most?", opts: ["Death", "Failure and being seen as weak like his father", "Poverty", "The white missionaries"], ans: 1, exp: "Okonkwo's greatest fear is to be seen as weak or a failure like his father Unoka — this drives all his actions." },
            { q: "Which literary device is used in: 'Life is a journey'?", opts: ["Simile", "Personification", "Metaphor", "Alliteration"], ans: 2, exp: "A metaphor makes a direct comparison without using 'like' or 'as'. Life is called a journey, not compared to one." },
            { q: "What is the name of the poetic technique where the same consonant sound begins multiple words?", opts: ["Assonance", "Alliteration", "Rhyme", "Onomatopoeia"], ans: 1, exp: "Alliteration is the repetition of the same initial consonant sound in nearby words. Example: 'Peter Piper picked'." },
            // CRK
            { q: "According to the Bible, what were the two great commandments Jesus gave?", opts: ["Keep the Sabbath and honour parents", "Love God and love your neighbour", "Do not kill and do not steal", "Pray always and fast regularly"], ans: 1, exp: "In Matthew 22:37-39 Jesus said: love God with all your heart, and love your neighbour as yourself." },
            { q: "In the parable of the Prodigal Son, what did the father do when his son returned?", opts: ["Punished him", "Ignored him", "Celebrated and welcomed him", "Sent him away again"], ans: 2, exp: "In Luke 15:20-24, the father ran to his returning son, embraced him, and threw a celebration — symbolising God's forgiveness." },
            { q: "Which book of the Bible contains the Ten Commandments?", opts: ["Genesis", "Leviticus", "Exodus", "Deuteronomy"], ans: 2, exp: "The Ten Commandments are found in Exodus 20:1-17 (and also repeated in Deuteronomy 5:6-21)." },
            // Government
            { q: "The principle of separation of powers divides government into:", opts: ["Federal, State and Local", "Executive, Legislative and Judiciary", "President, Vice and Ministers", "Senate, House and Courts"], ans: 1, exp: "Separation of powers divides government into the Executive (implements laws), Legislature (makes laws), and Judiciary (interprets laws)." },
            { q: "What is federalism?", opts: ["Rule by one person", "A system where power is shared between central and regional governments", "Rule by the military", "Government by the church"], ans: 1, exp: "Federalism divides political authority between a central (federal) government and constituent units (states/regions)." },
            // History
            { q: "The Trans-Atlantic Slave Trade primarily transported enslaved Africans to:", opts: ["Asia", "Australia", "The Americas", "Europe"], ans: 2, exp: "Millions of enslaved Africans were forcibly transported to the Americas (North America, South America, Caribbean) between the 16th and 19th centuries." },
            { q: "What event triggered the start of World War I in 1914?", opts: ["Invasion of Poland", "Assassination of Archduke Franz Ferdinand", "Bombing of Pearl Harbor", "The Russian Revolution"], ans: 1, exp: "The assassination of Archduke Franz Ferdinand of Austria-Hungary in Sarajevo on 28 June 1914 triggered WWI." },
            // Economics
            { q: "The law of demand states that, all else equal, as price rises, quantity demanded:", opts: ["Increases", "Stays the same", "Falls", "Doubles"], ans: 2, exp: "There is an inverse relationship between price and quantity demanded — higher prices discourage buyers." },
            { q: "Which type of economic system is controlled entirely by the government?", opts: ["Free market economy", "Mixed economy", "Command (planned) economy", "Traditional economy"], ans: 2, exp: "In a command economy (e.g. Soviet Union), the government controls production, pricing, and distribution of goods." },
            { q: "What is inflation?", opts: ["A fall in unemployment", "A general and sustained rise in the price level", "An increase in GDP", "A fall in interest rates"], ans: 1, exp: "Inflation is the sustained increase in the general price level of goods and services over time, reducing purchasing power." },
            // Civic Education
            { q: "What is the role of the judiciary in government?", opts: ["Make laws", "Implement laws", "Interpret laws and administer justice", "Collect taxes"], ans: 2, exp: "The judiciary interprets the constitution and laws, resolves disputes, and protects citizens' rights through the court system." },
            { q: "Which body is responsible for making laws in Nigeria at the federal level?", opts: ["The Supreme Court", "The Executive Council", "The National Assembly", "The Federal Cabinet"], ans: 2, exp: "Nigeria's National Assembly, comprising the Senate and House of Representatives, is the federal law-making body." },
            { q: "What is the minimum voting age in Nigeria?", opts: ["16", "18", "21", "25"], ans: 1, exp: "Section 77 of the Nigerian Constitution sets the minimum voting age at 18 years." },
        ],

        // HARD — Deep secondary school / WAEC / NECO level
        hard: [
            // English Language
            { q: "In the sentence 'Having finished the exam, the students left', the phrase 'Having finished the exam' is a:", opts: ["Gerund phrase", "Infinitive phrase", "Participial phrase", "Prepositional phrase"], ans: 2, exp: "A participial phrase begins with a past or present participle ('Having finished') and modifies a noun (the students)." },
            { q: "Which rhetorical device involves deliberate understatement for effect? Example: 'It was no small achievement'.", opts: ["Hyperbole", "Litotes", "Irony", "Euphemism"], ans: 1, exp: "Litotes is deliberate understatement, often using negatives ('not bad', 'no small feat') to imply a strong positive." },
            { q: "What is the difference between a 'phrase' and a 'clause'?", opts: ["A phrase has a verb; a clause does not", "A clause has a subject and verb; a phrase does not", "They are the same thing", "A phrase is longer than a clause"], ans: 1, exp: "A clause contains a subject and a finite verb (e.g. 'when she arrived'). A phrase lacks a finite verb (e.g. 'in the morning')." },
            // Literature
            { q: "The term 'stream of consciousness' in literature refers to:", opts: ["A narrative about a river journey", "A technique presenting a character's continuous flow of thoughts and feelings", "A type of dramatic monologue", "A story set near water"], ans: 1, exp: "Stream of consciousness (used by James Joyce, Virginia Woolf) captures the unfiltered flow of a character's inner thoughts and perceptions." },
            { q: "In Greek tragedy, 'hamartia' refers to a hero's:", opts: ["Great strength", "Fatal flaw or error of judgement", "Divine power", "Noble birth"], ans: 1, exp: "Hamartia (Greek: error) is the tragic flaw or mistake that leads to a protagonist's downfall, as described by Aristotle in the Poetics." },
            { q: "What is 'dramatic irony'?", opts: ["When a character says the opposite of what they mean", "When the audience knows something a character does not", "When two characters misunderstand each other", "When a story ends unexpectedly"], ans: 1, exp: "Dramatic irony occurs when the audience has information that one or more characters lack, creating tension or humour." },
            // CRK
            { q: "What theological concept is illustrated by Jesus washing his disciples' feet (John 13)?", opts: ["Atonement", "Servant leadership and humility", "The Trinity", "Divine judgment"], ans: 1, exp: "Jesus washing his disciples' feet demonstrates servant leadership — that greatness in God's kingdom means serving others (John 13:14-15)." },
            { q: "The concept of the 'covenant' in the Old Testament primarily represents:", opts: ["A legal contract between two equal parties", "A binding agreement between God and His people with promises and obligations", "A peace treaty between nations", "A property deed"], ans: 1, exp: "Biblical covenants (e.g. with Noah, Abraham, Moses, David) are solemn, binding agreements between God and His people, involving promises and responsibilities on both sides." },
            { q: "In Paul's letter to the Romans (Ch. 3), 'justification by faith' means:", opts: ["Living a sinless life earns salvation", "God declares a person righteous through faith in Christ, not by works of the law", "Church membership guarantees salvation", "Doing good works earns God's favour"], ans: 1, exp: "Romans 3:28: Paul teaches that a person is justified (declared righteous before God) by faith in Christ alone, not by observing the Mosaic law." },
            // Government
            { q: "The doctrine of 'judicial review' allows courts to:", opts: ["Elect new judges", "Strike down laws that violate the constitution", "Impeach the president", "Approve the national budget"], ans: 1, exp: "Judicial review is the power of courts to examine government actions and legislation and declare them unconstitutional if necessary." },
            { q: "What distinguishes a 'unitary' system of government from a 'federal' system?", opts: ["Unitary systems have more states", "In a unitary system, the central government holds supreme power with no constitutionally guaranteed regional authority", "Federal systems are always democratic", "Unitary systems always have a president"], ans: 1, exp: "In a unitary state (e.g. UK, France), the centre is constitutionally supreme. In a federal state (e.g. Nigeria, USA), power is constitutionally divided between centre and regions." },
            { q: "What is 'representative democracy'?", opts: ["Citizens vote on every law directly", "Citizens elect representatives who make decisions on their behalf", "The military selects leaders", "A council of elders governs"], ans: 1, exp: "In representative (indirect) democracy, citizens elect representatives to a parliament or congress who govern and legislate on their behalf." },
            // History
            { q: "The Berlin Conference of 1884-1885 is historically significant because:", opts: ["It ended World War I", "European powers partitioned Africa among themselves without African input", "It established the League of Nations", "It abolished the slave trade globally"], ans: 1, exp: "The Berlin Conference (Scramble for Africa) divided the African continent among European colonial powers, drawing arbitrary borders that ignored existing ethnic and political boundaries." },
            { q: "What was the primary cause of the Nigerian Civil War (1967-1970)?", opts: ["Religious conflict between Christians and Muslims", "The secession of Biafra led by Odumegwu Ojukwu following inter-ethnic tensions and the 1966 coups", "A border dispute with Cameroon", "Economic rivalry over oil revenue alone"], ans: 1, exp: "Following the 1966 military coups and massacres of Igbo people in the north, Eastern Nigeria declared independence as Biafra in May 1967, triggering a 30-month civil war." },
            // Economics
            { q: "The concept of 'opportunity cost' refers to:", opts: ["The monetary cost of a product", "The value of the next best alternative forgone when a choice is made", "The total cost of production", "The cost of borrowing money"], ans: 1, exp: "Opportunity cost is the value of the best alternative you give up when making a decision — a core concept in economic reasoning." },
            { q: "In economics, 'elasticity of demand' measures:", opts: ["How quickly goods are produced", "The responsiveness of quantity demanded to a change in price or income", "The total revenue of a firm", "The cost of supplying goods"], ans: 1, exp: "Price elasticity of demand = % change in quantity demanded / % change in price. It shows how sensitive consumers are to price changes." },
            { q: "What is the difference between 'microeconomics' and 'macroeconomics'?", opts: ["Micro studies large firms; macro studies small firms", "Micro studies individual units (consumers, firms); macro studies the whole economy (GDP, inflation, unemployment)", "They are the same field", "Micro is about international trade; macro is about domestic trade"], ans: 1, exp: "Microeconomics analyses individual decision-making by consumers and firms. Macroeconomics studies economy-wide phenomena like national output, inflation, and fiscal policy." },
            // Civic Education
            { q: "What is the significance of the rule of law in a democracy?", opts: ["It allows the president to govern by decree", "It means everyone including government officials is subject to the law equally", "It gives the military authority over civilians", "It allows judges to make laws"], ans: 1, exp: "The rule of law means that no one is above the law — citizens and government alike must obey the same laws, protecting against arbitrary power." },
            { q: "'Checks and balances' in government means:", opts: ["Balancing the national budget", "Each branch of government limits and monitors the others to prevent abuse of power", "Counting votes in elections", "Financial auditing by the government"], ans: 1, exp: "Checks and balances ensure no single branch (executive, legislative, judicial) becomes too powerful — each has mechanisms to oversee and constrain the others." },
        ],
    },
};

// APP STATE tracks quiz session variables
let subject = 'sci';
let difficulty = 'easy'; 
let qCount = 10;
let pool = [];      
let current = 0;
let score = 0; 
let skipped = 0;
let answered = false; 
let timerID = null;    
let timeLeft = 0;      

// Seconds allowed per question, by difficulty
const timeSecs = { easy: 20, medium: 15, hard: 10 };

// THEME TOGGLE — switch between dark and light
document.getElementById('themeBtn').addEventListener('click', () => {
    const html = document.documentElement;
    const dark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', dark ? 'light' : 'dark');
    document.getElementById('themeIc').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
});

// SETUP user picks a subject
function pickSubject(s) {
    subject = s;
    // Toggle selected state on both subject cards
    document.getElementById('cardSci').className = 'subj-card sci' + (s === 'sci' ? ' sel' : '');
    document.getElementById('cardArt').className = 'subj-card art' + (s === 'art' ? ' sel' : '');
}

// SETUP user picks a difficulty level
function pickDiff(d) {
    difficulty = d;
    // Toggle selected state on all difficulty buttons
    ['easy', 'medium', 'hard'].forEach(x => {
        document.getElementById('d' + cap(x)).className = 'diff-btn ' + x + (x === d ? ' sel' : '');
    });
    updateCount(qCount); 
}

// Helper: capitalise first letter of a string
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// SETUP — slider updates question count display
function updateCount(v) {
    qCount = parseInt(v);
    document.getElementById('countNum').textContent = qCount;

    // Calculate estimated total quiz time
    const secs = timeSecs[difficulty] || 15;
    const totalSec = qCount * secs;
    const mins = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    const estStr = mins > 0 ? (sec > 0 ? `~${mins}m ${sec}s` : `~${mins} min`) : `~${totalSec}s`;
    document.getElementById('timeEst').textContent = estStr;

    // Set the count number colour to match the difficulty theme
    const cols = { easy: 'var(--easy)', medium: 'var(--medium)', hard: 'var(--hard)' };
    document.getElementById('countNum').style.color = cols[difficulty];
}

// SCREEN NAVIGATION — show one screen at a time
function showScreen(id) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    // Show the target screen and trigger its entrance animation
    const el = document.getElementById(id);
    el.style.display = 'block';
    void el.offsetWidth; 
    el.classList.add('active');
}

// START QUIZ — initialise session and load Q1
function startQuiz() {
    // Shuffle the full bank for this subject+difficulty, then take the chosen count
    pool = [...bank[subject][difficulty]].sort(() => Math.random() - 0.5).slice(0, qCount);
    current = 0;
    score = 0;
    skipped = 0;

    // Show live score chip in the top bar
    document.getElementById('liveScore').textContent = '0';
    document.getElementById('liveChip').classList.add('show');

    showScreen('quizScreen');
    loadQuestion();
}

// LOAD QUESTION — render the current question
function loadQuestion() {
    answered = false;

    const q = pool[current];
    const total = pool.length;
    const secs = timeSecs[difficulty];

    // Update progress bar width
    document.getElementById('progFill').style.width = `${(current / total) * 100}%`;
    document.getElementById('progTxt').textContent = `${current + 1} / ${total}`;

    // Update the subject pill label and colour
    const sp = document.getElementById('subjPill');
    sp.className = `subj-pill ${subject}`;
    sp.innerHTML = subject === 'sci'
        ? '<i class="fa-solid fa-flask-vial"></i> Science'
        : '<i class="fa-solid fa-book-open"></i> Arts';

    // Update the difficulty pill label and icon
    const dp = document.getElementById('diffPill');
    const icons = { easy: 'fa-seedling', medium: 'fa-fire-flame-simple', hard: 'fa-skull' };
    dp.className = `diff-pill ${difficulty}`;
    dp.innerHTML = `<i class="fa-solid ${icons[difficulty]}"></i> ${cap(difficulty)}`;

    // Re-trigger card entrance animation by removing and re-adding it
    const qc = document.getElementById('qCard');
    qc.className = `q-card ${subject} ${difficulty}`;
    qc.style.animation = 'none';
    void qc.offsetWidth;
    qc.style.animation = '';

    // Set question number label and question text
    document.getElementById('qLabel').innerHTML = `<i class="fa-regular fa-circle-question"></i> Question ${current + 1}`;
    document.getElementById('qText').textContent = q.q;

    // Build answer option buttons dynamically
    const list = document.getElementById('optsList');
    list.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'opt';
        btn.innerHTML = `<span class="opt-ltr">${letters[i]}</span><span class="opt-txt">${opt}</span><i class="fa-solid fa-circle-check opt-ic"></i>`;
        btn.addEventListener('click', e => handleAnswer(e, i, btn));
        list.appendChild(btn);
        setTimeout(() => btn.classList.add('in'), i * 75);
    });

    // Reset the explanation box and next button
    document.getElementById('explainBox').classList.remove('show');
    const nb = document.getElementById('nextBtn');
    nb.className = `next-btn ${subject === 'sci' ? 'sci-bg' : 'art-bg'}`;
    nb.innerHTML = current === pool.length - 1
        ? '<i class="fa-solid fa-flag-checkered"></i> See Results'
        : 'Continue <i class="fa-solid fa-arrow-right"></i>';
    startTimer(secs);
}

function startTimer(secs) {
    clearInterval(timerID);
    timeLeft = secs;
    renderTimer(secs, secs);

    timerID = setInterval(() => {
        timeLeft--;
        renderTimer(timeLeft, secs);
        if (timeLeft <= 0) {
            clearInterval(timerID);
            if (!answered) timeUp();
        }
    }, 1000);
}

function renderTimer(t, max) {
    document.getElementById('timerNum').textContent = t;
    const circ = document.getElementById('timerCirc');
    const perim = 94.2; 
    circ.style.strokeDashoffset = perim - (perim * t / max);
    circ.style.stroke = t <= 5 ? 'var(--wrong)'
        : t <= Math.ceil(max / 3) ? 'var(--medium)'
            : 'var(--accent-sci)';
}

// Called when the timer reaches zero with no answer selected
function timeUp() {
    answered = true;
    skipped++;
    const q = pool[current];
    // Reveal the correct answer visually
    document.querySelectorAll('.opt').forEach((b, i) => {
        b.disabled = true;
        if (i === q.ans) {
            b.classList.add('correct');
            b.querySelector('.opt-ic').className = 'fa-solid fa-circle-check opt-ic';
        }
    });
    showExplain(q.exp);
    showToast('warn', 'fa-hourglass-end', "Time's up!");
    revealNext();
}

// HANDLE ANSWER, process a user's selection
function handleAnswer(e, idx, btn) {
    if (answered) return;
    answered = true;
    clearInterval(timerID);

    const q = pool[current];
    const ok = idx === q.ans;

    addRipple(btn, e); 

    // Disable all options and highlight the correct answer
    document.querySelectorAll('.opt').forEach((b, i) => {
        b.disabled = true;
        if (i === q.ans) {
            b.classList.add('correct');
            b.querySelector('.opt-ic').className = 'fa-solid fa-circle-check opt-ic';
        }
    });

    if (!ok) {
        // Mark the wrong selection with red shake animation
        btn.classList.add('wrong', 'shake');
        btn.querySelector('.opt-ic').className = 'fa-solid fa-circle-xmark opt-ic';
        showToast('bad', 'fa-circle-xmark', 'Wrong answer!');
    } else {
        // Increment score and update the live chip in the top bar
        score++;
        document.getElementById('liveScore').textContent = score;
        showToast('ok', 'fa-circle-check', 'Correct!');
    }

    showExplain(q.exp);
    revealNext();
}

// RIPPLE  material-style click effect
function addRipple(btn, e) {
    const r = btn.getBoundingClientRect();
    const rpl = document.createElement('span');
    rpl.className = 'ripple';
    rpl.style.left = (e.clientX - r.left) + 'px';
    rpl.style.top = (e.clientY - r.top) + 'px';
    btn.appendChild(rpl);
    setTimeout(() => rpl.remove(), 520);
}

// SHOW EXPLANATION — reveal after answering
function showExplain(text) {
    document.getElementById('explainText').textContent = text;
    document.getElementById('explainBox').classList.add('show');
}

// REVEAL NEXT BUTTON — appears after answering
function revealNext() {
    document.getElementById('nextBtn').classList.add('vis');
}

// ADVANCE — move to next question or results
function nextQ() {
    current++;
    if (current >= pool.length) showResults();
    else loadQuestion();
}

// TOAST NOTIFICATION — feedback pop-up
let toastTO = null;
function showToast(type, icon, msg) {
    const t = document.getElementById('toast');
    t.className = `toast ${type}`;
    document.getElementById('toastIc').className = `fa-solid ${icon}`;
    document.getElementById('toastTxt').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTO);
    toastTO = setTimeout(() => t.classList.remove('show'), 2200);
}

// SHOW RESULTS — display end-of-quiz summary
function showResults() {
    clearInterval(timerID);
    document.getElementById('liveChip').classList.remove('show');

    const total = pool.length;
    const wrong = total - score - skipped;
    const pct = Math.round((score / total) * 100);

    // Populate the four stat boxes
    document.getElementById('rOf').textContent = `/ ${total}`;
    document.getElementById('rPct').textContent = pct + '%';
    document.getElementById('sCorrect').textContent = score;
    document.getElementById('sWrong').textContent = wrong;
    document.getElementById('sSkipped').textContent = skipped;
    document.getElementById('sPct').textContent = pct + '%';

    // Choose an encouraging title and message based on score percentage
    let title, msg;
    if (pct === 100) { title = 'Perfect Score!'; msg = 'Extraordinary! Every question answered correctly. You are a true master.'; }
    else if (pct >= 80) { title = 'Excellent!'; msg = 'Outstanding performance. Your knowledge is impressive — keep it up!'; }
    else if (pct >= 60) { title = 'Well Done!'; msg = 'Solid result. A little more study and you will be unstoppable.'; }
    else if (pct >= 40) { title = 'Keep Going!'; msg = 'A decent start. Every expert was once a beginner — keep learning!'; }
    else { title = 'Room to Grow!'; msg = "Don't be discouraged. Curiosity is the very first step to mastery."; }

    document.getElementById('resTitle').textContent = title;
    document.getElementById('resMsg').textContent = msg;

    // Set ring stroke colour based on performance
    const rFill = document.getElementById('rFill');
    rFill.style.stroke = pct >= 70 ? 'var(--correct)' : pct >= 40 ? 'var(--medium)' : 'var(--wrong)';
    const circ = 2 * Math.PI * 77.5;
    rFill.style.strokeDasharray = circ;
    rFill.style.strokeDashoffset = circ;

    showScreen('resultScreen');

    // Animate the ring fill and score counter after the screen renders
    setTimeout(() => {
        rFill.style.strokeDashoffset = circ - (circ * pct / 100);
        countUp('rScore', score, 0, 1300);
    }, 300);

    // Launch confetti celebration for great scores
    if (pct >= 75) setTimeout(launchConfetti, 550);
}

// COUNT-UP ANIMATION animated number reveal
function countUp(id, target, start, dur) {
    const el = document.getElementById(id);
    const t0 = performance.now();
    function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3); // ease-out cubic easing
        el.textContent = Math.round(start + (target - start) * e);
        if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

// NAVIGATION — home and retry buttons
function goHome() {
    clearInterval(timerID);
    document.getElementById('liveChip').classList.remove('show');
    showScreen('homeScreen');
}

function retryQuiz() { startQuiz(); }


// CONFETTI canvas-based celebration effect
function launchConfetti() {
    const cv = document.getElementById('confetti');
    const ctx = cv.getContext('2d');
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;

    // Colour palette for confetti pieces
    const colors = ['#4fc3f7', '#f4a261', '#4ade80', '#f87171', '#facc15', '#c084fc', '#ffffff'];

    // Generate 140 random confetti particles
    const parts = Array.from({ length: 140 }, () => ({
        x: Math.random() * cv.width,
        y: Math.random() * cv.height - cv.height, 
        w: Math.random() * 11 + 5,
        h: Math.random() * 5 + 3,
        c: colors[Math.floor(Math.random() * colors.length)],
        r: Math.random() * 360,
        vx: Math.random() * 4 - 2,  
        vy: Math.random() * 3 + 2,  
        vr: Math.random() * 7 - 3, 
        a: 1,                       
    }));

    let frame = 0;

    function draw() {
        ctx.clearRect(0, 0, cv.width, cv.height);
        parts.forEach(p => {
            p.x += p.vx; p.y += p.vy; p.r += p.vr;
            // Recycle particles that fall below the screen
            if (p.y > cv.height + 20) { p.y = -20; p.x = Math.random() * cv.width; }
            ctx.save();
            ctx.globalAlpha = p.a;
            ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
            ctx.rotate(p.r * Math.PI / 180);
            ctx.fillStyle = p.c;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        frame++;
        // Begin fading out particles after ~2 seconds (130 frames)
        if (frame > 130) parts.forEach(p => { p.a = Math.max(0, p.a - 0.013); });
        if (frame < 230) requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, cv.width, cv.height);
    }

    requestAnimationFrame(draw);
}

window.addEventListener('resize', () => {
    const cv = document.getElementById('confetti');
    cv.width = window.innerWidth; cv.height = window.innerHeight;
});

updateCount(10);