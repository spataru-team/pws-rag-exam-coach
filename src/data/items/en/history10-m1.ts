import type { QuickItemTranslation } from '@/types'

/**
 * English versions of history grade 10, module 1 "Ancient civilisations" (quick items and map
 * items) for the English demo. Translated from the Russian items, which follow the textbook
 * (ctice 653, 2024, ru); the facts and the cited pages are those of the original items.
 */
export const history10M1En: Record<string, QuickItemTranslation> = {
  // t1 Indo-Europeanisation
  'h10m1-t1-1': {
    prompt: 'What is Indo-Europeanisation?',
    options: [
      'An ethno-linguistic process: the forming of a large family of languages of the ancient peoples of Europe and part of Asia',
      'The conquest of Europe by the Roman Empire',
      'The shift from hunting to farming in the Nile valley',
      'The spread of Christianity in Europe',
    ],
  },
  'h10m1-t1-2': {
    prompt: 'Roughly how long did Indo-Europeanisation last?',
    options: ['About a hundred years', 'About one millennium', 'About ten thousand years', 'About three centuries'],
  },
  'h10m1-t1-3': {
    prompt: 'According to the textbook, which peoples emerged from the Indo-European family? Choose all that apply.',
    options: ['Thracians', 'Sumerians', 'Celts', 'Egyptians', 'Slavs'],
  },
  'h10m1-t1-4': {
    prompt: 'Which archaeological find, along with painted pottery, shows deep changes in society in the age of Indo-Europeanisation?',
    options: ['Weapons of war', 'Coins', 'Written laws', 'Aqueducts'],
  },
  'h10m1-t1-5': {
    prompt: 'When did the large-scale ethnic and cultural formation that produced the Thracians take place in the Carpathian–Danubian–Pontic region?',
    options: ['About 2700/2500 – 1900 BC', 'In the 8th–6th centuries BC', 'In the 1st century AD', 'About 6000 BC'],
  },
  'h10m1-t1-6': {
    prompt: 'Match each culture of the 3rd millennium BC with the area where it spread.',
    left: ['Coțofeni', 'Horodiștea', 'Catacomb culture'],
    right: ['mainly the western areas', 'between the Carpathians and the Prut', 'between the Dniester and the Prut', 'the island of Crete'],
  },

  // t2 The forming of the ancient peoples
  'h10m1-t2-1': {
    prompt: 'Which civilisation is considered the first great civilisation of antiquity?',
    options: ['The Egyptian', 'The Sumerian (in Mesopotamia)', 'The Greek', 'The Chinese'],
  },
  'h10m1-t2-2': {
    prompt: 'Which of these tribes were northern Thracians (north of the Balkan Mountains)? Choose all that apply.',
    options: ['Getae', 'Odrysians', 'Dacians', 'Triballi', 'Carpi'],
  },
  'h10m1-t2-3': {
    prompt: 'Between which rivers did the first people settle in India?',
    options: ['The Tigris and the Euphrates', 'The Indus and the Ganges', 'The Nile and the Jordan', 'The Yangtze and the Yellow River'],
  },
  'h10m1-t2-4': {
    prompt: '"Mesopotamian civilisation" is an umbrella term. The synthesis of which peoples does it denote?',
    options: ['Sumerians, Akkadians and Assyrians', 'Egyptians, Nubians and Libyans', 'Greeks, Cretans and Pelasgians', 'Persians, Hittites and Hebrews'],
  },
  'h10m1-t2-5': {
    prompt: 'The name of the country India comes from the name of which river? (one word)',
    accepted: ['Indus', 'the Indus', 'Indus river', 'river Indus'],
  },
  'h10m1-t2-6': {
    prompt: 'According to the textbook, where and when did the Sumerians live?',
    options: [
      'In southern Mesopotamia at the start of the 4th millennium BC',
      'In the Nile valley around 1000 BC',
      'On Crete in the 2nd millennium BC',
      'In the Indus valley in the 1st millennium AD',
    ],
  },

  // t3 Geographical space and the development of ancient civilisations
  'h10m1-t3-1': {
    prompt: 'What did farming in Ancient Egypt depend on?',
    options: ['The yearly flooding of the Nile', 'Trade with Greece', 'Rain in the Sahara desert', 'Copper mining'],
  },
  'h10m1-t3-2': {
    prompt: 'Which cereal was the first to be grown in China? (one word)',
    accepted: ['rice'],
  },
  'h10m1-t3-3': {
    prompt: 'Why did trade, mostly by sea, become especially important in Ancient Greece?',
    options: [
      'The soil was poor and Greece lay on the Mediterranean Sea',
      'Greece had no clay for pottery',
      'The Greeks could not build houses',
      'The Nile flooded Greek fields every year',
    ],
  },
  'h10m1-t3-4': {
    prompt: 'Put the stages of the yearly cycle of the Nile in order.',
    items: [
      'In mid-July the waters rise and cover the land',
      'From mid-August to mid-September the valley is completely flooded',
      'The water begins to fall',
      'By the end of October the water withdraws, leaving fertile silt',
    ],
  },
  'h10m1-t3-5': {
    prompt: 'What was the high-quality clay of Attica used for?',
    options: ['Painted amphorae for storing oil and wine', 'Building pyramids', 'Minting coins', 'Making weapons'],
  },
  'h10m1-t3-6': {
    prompt: 'Since when have people grown rice along the Yangtze?',
    options: ['Since 6000 BC', 'Since 1000 BC', 'Since AD 500', 'Since 3100 BC'],
  },

  // t4 Civilisations of the Ancient East
  'h10m1-t4-1': {
    prompt: 'What did the Egyptians call the land they lived in, and what did the name mean?',
    options: ['Kemet — "the black land"', 'Memphis — "the white walls"', 'Nubia — "the land of gold"', 'Giza — "the city of pyramids"'],
  },
  'h10m1-t4-2': {
    prompt: 'Put the periods of the history of Ancient Egypt in chronological order.',
    items: ['Early Dynastic period', 'Old Kingdom', 'Middle Kingdom', 'New Kingdom', 'Late period'],
  },
  'h10m1-t4-3': {
    prompt: 'Which city was the capital of Egypt in the Old Kingdom?',
    options: ['Memphis', 'Thebes', 'Alexandria', 'Akhetaten'],
  },
  'h10m1-t4-4': {
    prompt: 'How did Mesopotamian civilisation differ from Egyptian civilisation?',
    options: [
      'It was open to many influences and foreign invasions and had a complex ethnic make-up',
      'It was closed to foreigners and ethnically uniform',
      'It did not know farming',
      'It lay in the Nile valley',
    ],
  },
  'h10m1-t4-5': {
    prompt: 'Between which rivers did Mesopotamian civilisation arise?',
    options: ['The Tigris and the Euphrates', 'The Indus and the Ganges', 'The Nile and the Jordan', 'The Danube and the Dniester'],
  },
  'h10m1-t4-6': {
    prompt: 'After the unification of Egypt, which pharaoh founded the 1st and 2nd dynasties?',
    options: ['Menes', 'Tutankhamun', 'Ramesses II', 'Akhenaten'],
  },

  // t5 Babylon under Hammurabi
  'h10m1-t5-1': {
    prompt: "Whose reign was Babylon's golden age (1793–1750 BC)?",
    accepted: ['Hammurabi', 'King Hammurabi', 'Hammurapi'],
  },
  'h10m1-t5-2': {
    prompt: 'What does the ancient name of Babylon (Bab ilani) mean?',
    options: ['Gate of the gods', 'City on the river', 'Mistress of kingdoms', 'Granary'],
  },
  'h10m1-t5-3': {
    prompt: 'Under which king did the Neo-Babylonian kingdom reach its height?',
    options: ['Nebuchadnezzar II', 'Cyrus II', 'Samsu-iluna', 'Sargon'],
  },
  'h10m1-t5-4': {
    prompt: 'Fill in the gaps.',
    text: 'In 539 BC the ___ army, led by King ___ II, entered Babylon.',
    blanks: [{ accepted: ['Persian', 'Persians', "Persians'"] }, { accepted: ['Cyrus'] }],
  },
  'h10m1-t5-5': {
    prompt: 'Whose army entered Babylon in triumph on 12 October 539 BC?',
    options: ['The Persian army of King Cyrus II', 'The Assyrians', 'The Kassites', 'The army of Alexander the Great'],
  },
  'h10m1-t5-6': {
    prompt: 'Which structure built by Nebuchadnezzar is counted among the wonders of the world?',
    options: ['The Hanging Gardens of Semiramis', 'The Ishtar Gate', 'The pyramids of Giza', 'The palace of Knossos'],
  },

  // t6 Hellenic civilisation
  'h10m1-t6-1': {
    prompt: 'What was Greece called in antiquity?',
    accepted: ['Hellas', 'Ellada'],
  },
  'h10m1-t6-2': {
    prompt: 'Put the ages of Ancient Greek history in chronological order.',
    items: ['Cretan period', 'Mycenaean period', 'Homeric age', 'Archaic age', 'Classical age'],
  },
  'h10m1-t6-3': {
    prompt: 'Which city was the capital of the Cretan kings?',
    options: ['Knossos', 'Mycenae', 'Sparta', 'Phaistos'],
  },
  'h10m1-t6-4': {
    prompt: 'According to the textbook, what did the mountainous landscape of Hellas lead to?',
    options: [
      'Political fragmentation and a strong sense of independence',
      'A single centralised state',
      'Rice growing',
      'Giving up sea trade',
    ],
  },
  'h10m1-t6-5': {
    prompt: 'Which seas wash the coast of Greece? Choose all that apply.',
    options: ['The Mediterranean', 'The Aegean', 'The Ionian', 'The Black Sea', 'The Baltic'],
  },
  'h10m1-t6-6': {
    prompt: 'What is Crete called in the Homeric texts?',
    options: ['"The land of a hundred cities"', '"The black land"', '"The gate of the gods"', '"The mistress of kingdoms"'],
  },

  // t7 Greek colonisation
  'h10m1-t7-1': {
    prompt: 'Which causes of Greek colonisation does the textbook name? Choose all that apply.',
    options: [
      'Population growth with a shortage of farmland',
      'The wish to reach raw materials and new trade routes',
      'Fierce struggles for power in the city-states',
      'A Roman attack on Greece',
    ],
  },
  'h10m1-t7-2': {
    prompt: 'Match the ancient names with the modern ones.',
    left: ['Pontus Euxinus', 'Propontis', 'Hellespont'],
    right: ['the Black Sea', 'the Sea of Marmara', 'the Dardanelles', 'the Aegean Sea'],
  },
  'h10m1-t7-3': {
    prompt: 'Where was the oldest known Greek inscription found?',
    options: ['In the settlement of Pithekoussai (southern Italy)', 'In Histria', 'In Olbia', 'In Athens'],
  },
  'h10m1-t7-4': {
    prompt: 'What was the first period of the Great Greek Colonisation (c. 775–675 BC)?',
    options: ['Spontaneous agrarian colonisation', 'The conquest of Persia', 'The founding of Rome', 'The unification of Egypt'],
  },
  'h10m1-t7-5': {
    prompt: 'Colonists from which cities founded Pithekoussai around 770 BC?',
    options: ['Eretria and Chalcis', 'Athens and Sparta', 'Miletus and Ephesus', 'Corinth and Mycenae'],
  },
  'h10m1-t7-6': {
    prompt: 'By the 8th century BC, with farmland in short supply, what made the people of Greece poorer?',
    options: ['Population growth', 'The flooding of the Nile', 'The Persian invasion', 'A volcanic eruption'],
  },

  // t8 Roman civilisation
  'h10m1-t8-1': {
    prompt: 'In which year BC, according to legend, was Rome founded?',
    accepted: ['753', '753 BC', '753 B.C.'],
  },
  'h10m1-t8-2': {
    prompt: 'Who was the first king of Rome?',
    options: ['Romulus', 'Aeneas', 'Ascanius', 'Tarquin the Proud'],
  },
  'h10m1-t8-3': {
    prompt: 'Put the periods of Roman history in order.',
    items: ['the age of the kings', 'the Republic', 'the Empire'],
  },
  'h10m1-t8-4': {
    prompt: 'What became the symbol of the city of Rome and of all Latin culture?',
    options: ['The she-wolf that nursed Romulus and Remus', 'The eagle', 'The laurel wreath', 'The owl'],
  },
  'h10m1-t8-5': {
    prompt: 'Where did the history of Rome begin?',
    options: ['On the plain of Latium, on the left bank of the Tiber', 'On the island of Sicily', 'In the Po valley', 'On the Adriatic coast'],
  },
  'h10m1-t8-6': {
    prompt: 'How many members did the Senate first have in the age of the kings? (a number)',
    accepted: ['100', 'one hundred', 'a hundred'],
  },

  // t9 The Roman Republic
  'h10m1-t9-1': {
    prompt: 'Match each Roman office with its function.',
    left: ['consuls', 'dictator', 'praetors', 'quaestors'],
    right: [
      'commanding the army and presiding over the Senate',
      'unlimited power in times of danger, for up to six months',
      'responsibility for trials',
      'managing the state treasury',
    ],
  },
  'h10m1-t9-2': {
    prompt: 'What right did the tribunes of the people have?',
    options: ['The right of veto', 'The right to declare war alone', 'The right to mint coins', 'The right to appoint the consuls'],
  },
  'h10m1-t9-3': {
    prompt: 'Fill in the gaps with numbers.',
    text: 'There were ___ consuls, elected for ___ year; they were escorted by ___ lictors.',
    blanks: [{ accepted: ['2', 'two'] }, { accepted: ['1', 'one'] }, { accepted: ['12', 'twelve'] }],
  },
  'h10m1-t9-4': {
    prompt: 'Which body was the most important political body of the Roman Republic?',
    options: ['The Senate', 'The popular assembly', 'The college of praetors', 'The college of priests'],
  },
  'h10m1-t9-5': {
    prompt: 'For how long did a dictator receive unlimited power?',
    options: ['Up to six months', 'One year', 'Five years', 'For life'],
  },

  // t10 The Cucuteni–Trypillia culture
  'h10m1-t10-1': {
    prompt: 'To which period does the Cucuteni culture belong?',
    options: ['5500–3500 BC', '1500–500 BC', '1st century AD', '10,000–8000 BC'],
  },
  'h10m1-t10-2': {
    prompt: 'Who first discovered traces of the Cucuteni culture, and when?',
    options: ['Teodor Burada, 1884', 'Vasile Pârvan, 1920', 'Herodotus, 5th century BC', 'Lăcrămioara Stratulat, 2000'],
  },
  'h10m1-t10-3': {
    prompt: 'Which colours were the main ones in painted Cucuteni pottery? Choose all that apply.',
    options: ['red', 'blue', 'black', 'white', 'green'],
  },
  'h10m1-t10-4': {
    prompt: 'The merging of the Cucuteni civilisation with the Indo-Europeans led to the forming of which people?',
    options: ['The Thracians', 'The Celts', 'The Greeks', 'The Scythians'],
  },
  'h10m1-t10-5': {
    prompt: 'Near which present-day villages of Moldova were there Cucuteni settlements? Choose all that apply.',
    options: ['Brânzeni', 'Varatic', 'Costești', 'Lancrăm', 'Bădragii Noi'],
  },
  'h10m1-t10-6': {
    prompt: 'How many archaeological sites of the Cucuteni culture are known today?',
    options: ['At least 4,500', 'About 90', 'About 300', 'No more than 50'],
  },

  // t11 Ancient civilisations of the Romanian space and the Thraco-Geto-Dacians
  'h10m1-t11-1': {
    prompt: 'In which work are the Thracians first mentioned?',
    options: ["In Homer's epic (scenes of the Trojan War)", 'In the "Histories" of Herodotus', 'In the Bible', 'In the Code of Hammurabi'],
  },
  'h10m1-t11-2': {
    prompt: 'According to the textbook, which two components formed the Thracian people?',
    options: [
      'Local farming tribes of the Carpathian–Balkan–Pontic space',
      'Indo-European herding tribes from the Eurasian steppes',
      'Greek colonists',
      'Roman legionaries',
    ],
  },
  'h10m1-t11-3': {
    prompt: 'What is the Horodiștea–Erbiceni culture called in the Republic of Moldova?',
    options: ['Brânzeni–Gordinești', 'Cucuteni–Trypillia', 'Gumelnița', 'Monteoru'],
  },
  'h10m1-t11-4': {
    prompt: "According to the Iliad, who led the Thracians, the Trojans' allies?",
    options: ['King Rhesus', 'King Dromichaetes', 'King Romulus', 'King Hammurabi'],
  },
  'h10m1-t11-5': {
    prompt: 'How did the burial rite of the Brânzeni–Gordinești culture differ from that of the nomadic tribes?',
    options: ['Flat graves prevailed, not burial mounds', 'The dead were burned on pyres', 'The dead were buried in pyramids', 'The dead were buried only in mounds'],
  },

  // t12 The Geto-Dacians and the Greek world
  'h10m1-t12-1': {
    prompt: 'Which Greek colonies on the Black Sea does the textbook name? Choose all that apply.',
    options: ['Histria', 'Tomis', 'Tyras', 'Carthage', 'Massalia'],
  },
  'h10m1-t12-2': {
    prompt: 'Which coin was the model for the Geto-Dacians\' own coinage?',
    options: ['The Greek drachma', 'The Roman denarius', 'The Persian daric', 'The Egyptian deben'],
  },
  'h10m1-t12-3': {
    prompt: 'Who turned the Pontus Euxinus into a "Milesian lake"?',
    options: ['The people of Miletus (Ionians), who founded about 90 settlements', 'The Romans', 'The Persians', 'The Scythians'],
  },
  'h10m1-t12-4': {
    prompt: 'Which Getic king called a popular assembly around 300 BC to decide the fate of Lysimachus?',
    options: ['Dromichaetes', 'Moskon', 'Burebista', 'Decebalus'],
  },
  'h10m1-t12-5': {
    prompt: 'Which Getic king is called "basileus" in numismatic sources?',
    options: ['Moskon', 'Dromichaetes', 'Rhesus', 'Decebalus'],
  },
  'h10m1-t12-6': {
    prompt: 'Which river, in Vasile Pârvan\'s words, "was a Greek river as far as its confluence with the Siret" by 500 BC?',
    accepted: ['Danube', 'the Danube'],
  },

  // Map items
  'h10m1-map-1': { prompt: 'Show on the map the Nile valley, where Ancient Egyptian civilisation took shape.' },
  'h10m1-map-2': { prompt: 'Show on the map Mesopotamia — the plains between the Tigris and the Euphrates.' },
  'h10m1-map-3': { prompt: 'Where was Memphis, the capital of Egypt in the Old Kingdom?' },
  'h10m1-map-4': { prompt: 'Show the valley of the Indus, which gave India its name.' },
  'h10m1-map-5': { prompt: 'Where on the map are the valleys of the Yellow River and the Yangtze, where the rice-growing civilisation of Ancient China took shape?' },
  'h10m1-map-6': { prompt: 'Mark on the map Babylon, which stood on the Euphrates.' },
  'h10m1-map-7': { prompt: 'Show Hellas — the southern part of the Balkan peninsula.' },
  'h10m1-map-8': { prompt: 'Where was Knossos, the capital of the Cretan kings?' },
  'h10m1-map-9': { prompt: 'Show where Rome was founded on the plain of Latium.' },
  'h10m1-map-10': { prompt: 'Show the area of the Cucuteni–Trypillia culture.' },
  'h10m1-map-11': { prompt: 'Where did the southern Thracians (Odrysians, Triballi, Bessi) live?' },
  'h10m1-map-12': { prompt: 'Show the Greek colony of Tyras at the mouth of the Dniester.' },
  'h10m1-map-13': { prompt: 'Where was the colony of Histria?' },
  'h10m1-map-14': { prompt: 'Where is Leuke (Snake Island)?' },
  'h10m1-map-15': { prompt: 'Which of the marked Greek colonies is Chersonesus?' },
}
