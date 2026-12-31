import type { QuickItemTranslation } from '@/types'

/**
 * Romanian versions of the grade 10 history items, worded with the terms and names of the Romanian edition of
 * the same textbook (ctice 620). Only the words differ: options, pairs and orders keep the original's sequence, so
 * the answer keys are untouched.
 */
export const history10Ro: Record<string, QuickItemTranslation> = {
  // m1-t1
  'h10m1-t1-1': { prompt: 'Ce este indo-europenizarea?', options: ['Un fenomen etnolingvistic: formarea marii familii a limbilor vorbite de populațiile străvechi din Europa și dintr-o parte a Asiei', 'Cucerirea Europei de către Imperiul Roman', 'Trecerea de la vânătoare la agricultură în valea Nilului', 'Răspândirea creștinismului în Europa'] },
  'h10m1-t1-2': { prompt: 'Cât a durat aproximativ procesul de indo-europenizare?', options: ['Circa o sută de ani', 'Circa un mileniu', 'Circa zece mii de ani', 'Circa trei secole'] },
  'h10m1-t1-3': { prompt: 'Care popoare, potrivit manualului, s-au separat din marea familie a populațiilor indo-europene? Alege toate variantele corecte.', options: ['tracii', 'sumerienii', 'celții', 'egiptenii', 'slavii'] },
  'h10m1-t1-4': { prompt: 'Ce mărturie arheologică, alături de ceramica pictată, demonstrează modificări profunde în societate în epoca indo-europenizării?', options: ['Armele de luptă', 'Monedele', 'Legile scrise', 'Apeductele'] },
  // m1-t2
  'h10m1-t2-1': { prompt: 'Care civilizație este considerată prima mare civilizație a Antichității?', options: ['Cea egipteană', 'Cea sumeriană (din Mesopotamia)', 'Cea greacă', 'Cea chineză'] },
  'h10m1-t2-2': { prompt: 'Care dintre aceste triburi aparțin tracilor septentrionali (de la nord de Munții Balcani)? Alege toate variantele corecte.', options: ['geții', 'odrisii', 'dacii', 'tribalii', 'carpii'] },
  'h10m1-t2-3': { prompt: 'Între ce fluvii s-au așezat primii oameni în India?', options: ['Tigru și Eufrat', 'Indus și Gange', 'Nil și Iordan', 'Yangtze și Huanghe'] },
  'h10m1-t2-4': { prompt: 'Termenul „civilizație mesopotamiană” este generic. Sinteza căror popoare o reprezintă?', options: ['A sumerienilor, akkadienilor și asirienilor', 'A egiptenilor, nubienilor și libienilor', 'A grecilor, cretanilor și pelasgilor', 'A perșilor, hitiților și evreilor'] },
  // m1-t3
  'h10m1-t3-1': { prompt: 'De ce a fost condiționată agricultura în Egiptul Antic?', options: ['De revărsarea anuală a Nilului', 'De comerțul cu Grecia', 'De ploile din deșertul Sahara', 'De extragerea cuprului'] },
  'h10m1-t3-2': { prompt: 'Care a fost prima cereală cultivată în China? (un cuvânt)', accepted: ['orezul', 'orez'] },
  'h10m1-t3-3': { prompt: 'De ce comerțul, în principal maritim, a căpătat o importanță deosebită în Grecia Antică?', options: ['Solurile nu erau fertile, iar Grecia era situată la Marea Mediterană', 'În Grecia nu exista argilă pentru ceramică', 'Grecii nu știau să construiască locuințe', 'Nilul inunda în fiecare an câmpurile grecești'] },
  'h10m1-t3-4': { prompt: 'Aranjează în ordine etapele ciclului anual al Nilului.', items: ['La mijlocul lunii iulie, apele se revarsă și acoperă pământul', 'De la mijlocul lunii august până la mijlocul lunii septembrie, valea este complet inundată', 'Apa începe să scadă', 'Spre sfârșitul lunii octombrie, apa se retrage, lăsând un strat de aluviuni fertile'] },
  // m1-t4
  'h10m1-t4-1': { prompt: 'Cum numeau egiptenii zona în care locuiau și ce însemna această denumire?', options: ['Kemet – „pământ negru”', 'Memphis – „zidurile albe”', 'Nubia – „pământul de aur”', 'Giza – „orașul piramidelor”'] },
  'h10m1-t4-2': { prompt: 'Aranjează în ordine cronologică perioadele istoriei Egiptului Antic.', items: ['Perioada arhaică', 'Imperiul antic (Regatul Vechi)', 'Regatul de Mijloc', 'Regatul Nou', 'Perioada târzie'] },
  'h10m1-t4-3': { prompt: 'Care oraș a fost capitala Egiptului în perioada Imperiului antic (Regatul Vechi)?', options: ['Memphis', 'Teba', 'Alexandria', 'Akhetaton'] },
  'h10m1-t4-4': { prompt: 'Prin ce se deosebea civilizația mesopotamiană de cea egipteană?', options: ['Era deschisă diferitelor influențe și expusă invaziilor străine, având o componență etnică complexă', 'Era închisă pentru străini și omogenă din punct de vedere etnic', 'Nu cunoștea agricultura', 'Se afla în valea Nilului'] },
  // m1-t5
  'h10m1-t5-1': { prompt: 'Domnia cărui rege a reprezentat perioada de înflorire a Babilonului (1793–1750 î.H.)?', accepted: ['Hammurabi', 'regele Hammurabi', 'Hamurabi'] },
  'h10m1-t5-2': { prompt: 'Cum se traduce numele vechi al Babilonului (Bab ilani)?', options: ['Poarta Zeilor', 'Orașul de pe fluviu', 'Stăpâna regatelor', 'Hambarul cu grâne'] },
  'h10m1-t5-3': { prompt: 'În timpul cărui rege Noul Babilon a cunoscut apogeul?', options: ['Nabucodonosor al II-lea', 'Cirus al II-lea', 'Samsu-iluna', 'Sargon'] },
  'h10m1-t5-4': { prompt: 'Completează spațiile libere.', text: 'În anul 539 î.H., în Babilon au intrat forțele ___, conduse de regele ___ al II-lea.', blanks: [{ accepted: ['persane', 'perșilor', 'perse', 'perșii'] }, { accepted: ['Cirus', 'Cyrus', 'Kyros'] }] },
  // m1-t6
  'h10m1-t6-1': { prompt: 'Cum era numită Grecia în Antichitate?', accepted: ['Elada', 'Hellada', 'Ellada'] },
  'h10m1-t6-2': { prompt: 'Aranjează în ordine cronologică epocile istoriei Greciei Antice.', items: ['epoca cretană', 'epoca miceniană', 'epoca homerică', 'epoca arhaică', 'epoca clasică'] },
  'h10m1-t6-3': { prompt: 'Care oraș era capitala regilor cretani?', options: ['Cnossos', 'Micene', 'Sparta', 'Faistos'] },
  'h10m1-t6-4': { prompt: 'Ce a provocat, potrivit manualului, relieful muntos al Eladei?', options: ['Fărâmițarea politică și un sentiment puternic de independență', 'Crearea unui stat unic centralizat', 'Dezvoltarea cultivării orezului', 'Renunțarea la comerțul maritim'] },
  // m1-t7
  'h10m1-t7-1': { prompt: 'Care cauze ale colonizării grecești sunt numite în manual? Alege toate variantele corecte.', options: ['Creșterea demografică raportată la puținul pământ agricol', 'Tendința de a obține materii prime și noi căi comerciale', 'Lupta acerbă pentru putere în polisuri', 'Atacul romanilor asupra Greciei'] },
  'h10m1-t7-2': { prompt: 'Asociază denumirile antice cu cele de azi.', left: ['Pontul Euxin', 'Propontida', 'Hellespont'], right: ['Marea Neagră', 'Marea Marmara', 'Dardanele', 'Marea Egee'] },
  'h10m1-t7-3': { prompt: 'Unde a fost descoperită cea mai veche inscripție grecească cunoscută?', options: ['În așezarea Pithekoussai (sudul Italiei)', 'La Histria', 'La Olbia', 'La Atena'] },
  // m1-t8
  'h10m1-t8-1': { prompt: 'În ce an î.H. a fost fondată, potrivit legendei, Roma?', accepted: ['753', '753 î.H.', 'anul 753', 'în 753'] },
  'h10m1-t8-2': { prompt: 'Cine a fost primul rege al Romei?', options: ['Romulus', 'Eneas', 'Ascanius', 'Tarquinius Superbus'] },
  'h10m1-t8-3': { prompt: 'Aranjează în ordine perioadele istoriei romane.', items: ['epoca regală', 'perioada republicii', 'epoca imperială'] },
  'h10m1-t8-4': { prompt: 'Ce a devenit simbolul orașului Roma și al întregii latinități?', options: ['Lupoaica ce i-a alăptat pe Romulus și Remus', 'Vulturul', 'Cununa de lauri', 'Bufnița'] },
  // m1-t9
  'h10m1-t9-1': { prompt: 'Asociază magistratura romană cu atribuțiile ei.', left: ['consulii', 'dictatorul', 'pretorii', 'chestorii'], right: ['comandau armata și prezidau Senatul', 'avea putere nelimitată în caz de pericol, timp de șase luni', 'erau responsabili de procesele de judecată', 'administrau averea statului'] },
  'h10m1-t9-2': { prompt: 'Ce drept aveau tribunii plebei?', options: ['Dreptul de veto', 'Dreptul de a declara singuri război', 'Dreptul de a bate monedă', 'Dreptul de a-i numi pe consuli'] },
  'h10m1-t9-3': { prompt: 'Completează spațiile libere cu numere.', text: 'Consulii erau în număr de ___, aleși pentru ___ an, și erau escortați de ___ lictori.', blanks: [{ accepted: ['2', 'doi'] }, { accepted: ['1', 'un', 'unu'] }, { accepted: ['12', 'doisprezece'] }] },
  'h10m1-t9-4': { prompt: 'Care era cel mai important organ politic al Republicii Romane?', options: ['Senatul', 'Adunarea Populară', 'Colegiul pretorilor', 'Colegiul preoților'] },
  // m1-t10
  'h10m1-t10-1': { prompt: 'Din ce perioadă datează cultura Cucuteni?', options: ['5500–3500 î.H.', '1500–500 î.H.', 'secolul I d.H.', '10 000–8000 î.H.'] },
  'h10m1-t10-2': { prompt: 'Cine și când a descoperit pentru prima dată elemente ale culturii Cucuteni?', options: ['Theodor Burada, în anul 1884', 'Vasile Pârvan, în anul 1920', 'Herodot, în secolul V î.H.', 'Lăcrămioara Stratulat, în anul 2000'] },
  'h10m1-t10-3': { prompt: 'Care erau culorile caracteristice ale ceramicii cucuteniene? Alege toate variantele corecte.', options: ['roșul', 'albastrul', 'negrul', 'albul', 'verdele'] },
  'h10m1-t10-4': { prompt: 'Ce popor s-a format prin fuziunea civilizației Cucuteni cu populațiile indo-europene?', options: ['Poporul trac', 'Poporul celt', 'Poporul grec', 'Poporul scit'] },
  // m1-t11
  'h10m1-t11-1': { prompt: 'În ce operă sunt menționați pentru prima dată tracii?', options: ['În epopeea homerică (scenele războiului troian)', 'În „Istoriile” lui Herodot', 'În Biblie', 'În Codul lui Hammurabi'] },
  'h10m1-t11-2': { prompt: 'Pe care două componente se bazează, potrivit manualului, etnogeneza tracilor?', options: ['Triburile locale de agricultori din spațiul carpato-balcano-pontic', 'Triburile de păstori indo-europeni din stepa eurasiatică', 'Coloniștii greci', 'Legionarii romani'] },
  'h10m1-t11-3': { prompt: 'Cum este denumită în Republica Moldova cultura Horodiștea-Erbiceni?', options: ['Brânzeni-Gordinești', 'Cucuteni-Tripolie', 'Gumelnița', 'Monteoru'] },
  // m1-t12
  'h10m1-t12-1': { prompt: 'Care colonii grecești de la Marea Neagră sunt numite în manual? Alege toate variantele corecte.', options: ['Histria', 'Tomis', 'Tyras', 'Cartagina', 'Massalia'] },
  'h10m1-t12-2': { prompt: 'Ce monedă a servit ca prototip pentru monedele proprii ale geto-dacilor?', options: ['Drahma grecească', 'Denarul roman', 'Daricul persan', 'Debenul egiptean'] },
  'h10m1-t12-3': { prompt: 'Cine a transformat Pontul Euxin într-un „lac milesian”?', options: ['Locuitorii din Milet (ionienii), care au întemeiat 90 de așezări', 'Romanii', 'Perșii', 'Sciții'] },
  'h10m1-t12-4': { prompt: 'Ce rege get a convocat, în jurul anului 300 î.H., Adunarea pentru a decide soarta lui Lisimah?', options: ['Dromihete', 'Mosconos', 'Burebista', 'Decebal'] },
  // m1-t1
  'h10m1-t1-5': { prompt: 'Când a avut loc în spațiul carpato-dunăreano-pontic amplul proces de formare etnică și culturală în urma căruia au apărut tracii?', options: ['Circa 2700/2500 – 1900 î.H.', 'În secolele VIII–VI î.H.', 'În secolul I d.H.', 'Circa 6000 î.H.'] },
  'h10m1-t1-6': { prompt: 'Asociază cultura din mileniul III î.H. cu teritoriul ei de răspândire.', left: ['Coțofeni', 'Horodiștea', 'Cultura catacombelor'], right: ['mai ales regiunile de vest', 'între Carpați și Prut', 'între Nistru și Prut', 'insula Creta'] },
  // m1-t2
  'h10m1-t2-5': { prompt: 'De la numele cărui fluviu provine numele țării India? (un cuvânt)', accepted: ['Indus', 'Indul', 'Ind', 'fluviul Indus'] },
  'h10m1-t2-6': { prompt: 'Unde și când, potrivit manualului, au existat sumerienii?', options: ['În sudul Mesopotamiei, la începutul mileniului al IV-lea î.H.', 'În valea Nilului, circa 1000 î.H.', 'În Creta, în mileniul al II-lea î.H.', 'În valea Indusului, în mileniul I d.H.'] },
  // m1-t3
  'h10m1-t3-5': { prompt: 'Pentru ce era utilizată argila de bună calitate din Atica?', options: ['Pentru confecționarea amforelor pictate, în care se păstrau uleiul și vinul', 'Pentru construcția piramidelor', 'Pentru baterea monedelor', 'Pentru fabricarea armelor'] },
  'h10m1-t3-6': { prompt: 'De când cultivau oamenii orezul de-a lungul râului Yangtze?', options: ['Din anul 6000 î.H.', 'Din anul 1000 î.H.', 'Din anul 500 d.H.', 'Din anul 3100 î.H.'] },
  // m1-t4
  'h10m1-t4-5': { prompt: 'În interfluviul căror fluvii a apărut civilizația mesopotamiană?', options: ['Tigru și Eufrat', 'Indus și Gange', 'Nil și Iordan', 'Dunăre și Nistru'] },
  'h10m1-t4-6': { prompt: 'Ce faraon a unificat Egiptul, după care s-au instaurat dinastiile I și a II-a?', options: ['Menes', 'Tutankhamon', 'Ramses al II-lea', 'Akhenaton'] },
  // m1-t5
  'h10m1-t5-5': { prompt: 'Ale cui forțe au intrat solemn în Babilon la 12 octombrie 539 î.H.?', options: ['Forțele persane ale regelui Cirus al II-lea', 'Asirienii', 'Casiții', 'Armata lui Alexandru Macedon'] },
  'h10m1-t5-6': { prompt: 'Ce construcție înălțată de Nabucodonosor a fost recunoscută drept minune a lumii?', options: ['Grădinile suspendate ale Semiramidei', 'Porțile zeiței Iștar', 'Piramidele din Giza', 'Palatul din Cnossos'] },
  // m1-t6
  'h10m1-t6-5': { prompt: 'De care mări este scăldat litoralul Greciei? Alege toate variantele corecte.', options: ['Marea Mediterană', 'Marea Egee', 'Marea Ionică', 'Marea Neagră', 'Marea Baltică'] },
  'h10m1-t6-6': { prompt: 'Cum este numită Creta în textele homerice?', options: ['„țara celor 100 de orașe”', '„pământul negru”', '„Poarta Zeilor”', '„stăpâna regatelor”'] },
  // m1-t7
  'h10m1-t7-4': { prompt: 'Cărui tip de colonizare îi corespunde prima perioadă a Marii colonizări grecești (cca 775–675 î.H.)?', options: ['Unei colonizări spontane de tip agrar', 'Cuceririi Persiei', 'Fondării Romei', 'Unificării Egiptului'] },
  'h10m1-t7-5': { prompt: 'Coloniștii din ce orașe au întemeiat așezarea Pithekoussai către anul 770 î.H.?', options: ['Din Eretria și Chalkis', 'Din Atena și Sparta', 'Din Milet și Efes', 'Din Corint și Micene'] },
  'h10m1-t7-6': { prompt: 'Ce a dus, către secolul al VIII-lea î.H., la sărăcirea populației Greciei, în condițiile puținului pământ agricol?', options: ['Creșterea demografică', 'Revărsarea Nilului', 'Invazia perșilor', 'Erupția unui vulcan'] },
  // m1-t8
  'h10m1-t8-5': { prompt: 'Unde începe istoria Romei?', options: ['În câmpia Latium, pe malul stâng al fluviului Tibru', 'Pe insula Sicilia', 'În valea râului Pad', 'Pe litoralul Mării Adriatice'] },
  'h10m1-t8-6': { prompt: 'Câți membri avea inițial Senatul în epoca regală a Romei? (număr)', accepted: ['100', 'o sută', '100 de membri'] },
  // m1-t9
  'h10m1-t9-5': { prompt: 'Pentru ce termen primea dictatorul putere nelimitată?', options: ['Cel mult șase luni', 'Un an', 'Cinci ani', 'Pe viață'] },
  // m1-t10
  'h10m1-t10-5': { prompt: 'În preajma căror sate de azi din Republica Moldova au existat așezări cucuteniene? Alege toate variantele corecte.', options: ['Brânzeni', 'Văratic', 'Costești', 'Lancrăm', 'Bădragii Noi'] },
  'h10m1-t10-6': { prompt: 'Câte situri ale culturii Cucuteni sunt cunoscute azi?', options: ['Cel puțin 4500', 'Circa 90', 'Circa 300', 'Cel mult 50'] },
  // m1-t11
  'h10m1-t11-4': { prompt: 'Cine, potrivit „Iliadei”, îi conducea pe tracii aliați cu troienii?', options: ['Regele Rhesos', 'Regele Dromihete', 'Regele Romulus', 'Regele Hammurabi'] },
  'h10m1-t11-5': { prompt: 'Prin ce se deosebea ritul funerar al culturii Brânzeni-Gordinești de cel al populațiilor nomade?', options: ['Predominau mormintele plane, nu cele tumulare', 'Morții erau incinerați pe ruguri', 'Morții erau înmormântați în piramide', 'Morții erau înmormântați doar în tumuli'] },
  // m1-t12
  'h10m1-t12-5': { prompt: 'Ce rege get era numit în izvoarele numismatice „basileos”?', options: ['Mosconos', 'Dromihete', 'Rhesos', 'Decebal'] },
  'h10m1-t12-6': { prompt: 'Ce fluviu, potrivit lui Vasile Pârvan, era în jurul anului 500 î.H. „o apă grecească” până la confluența cu Siretul?', accepted: ['Dunărea', 'Dunăre'] },
  // m1-t4
  'h10m1-map-1': { prompt: 'Arată pe hartă valea Nilului, unde s-a format civilizația egipteană antică.' },
  'h10m1-map-2': { prompt: 'Arată pe hartă Mesopotamia – câmpiile din interfluviul Tigrului și Eufratului.' },
  'h10m1-map-3': { prompt: 'Unde se afla Memphis, capitala Egiptului în perioada Imperiului antic (Regatul Vechi)?' },
  // m1-t2
  'h10m1-map-4': { prompt: 'Arată valea fluviului Indus, de la care se trage numele Indiei.' },
  // m1-t3
  'h10m1-map-5': { prompt: 'Unde se află pe hartă văile fluviilor Huanghe și Yangtze, în care s-a format civilizația chineză, cultivatoare de orez?' },
  // m1-t5
  'h10m1-map-6': { prompt: 'Indică pe hartă Babilonul, așezat pe malul Eufratului.' },
  // m1-t6
  'h10m1-map-7': { prompt: 'Arată Elada – partea de sud a Peninsulei Balcanice.' },
  'h10m1-map-8': { prompt: 'Unde se afla Cnossos, capitala regilor cretani?' },
  // m1-t8
  'h10m1-map-9': { prompt: 'Arată unde a fost fondată Roma, în câmpia Latium.' },
  // m1-t10
  'h10m1-map-10': { prompt: 'Arată arealul culturii Cucuteni-Tripolie.' },
  // m1-t2
  'h10m1-map-11': { prompt: 'Unde trăiau tracii de la sud de Balcani (odrisii, tribalii, besii)?' },
  // m1-t12
  'h10m1-map-12': { prompt: 'Arată colonia grecească Tyras de la gura Nistrului.' },
  'h10m1-map-13': { prompt: 'Unde se afla colonia Histria?' },
  'h10m1-map-14': { prompt: 'Unde se află Leuke (Insula Șerpilor)?' },
  // m1-t7
  'h10m1-map-15': { prompt: 'Care dintre coloniile grecești marcate este Chersonesus?' },
  // m2-t1
  'h10m2-t1-1': { prompt: 'Care este cea mai veche formă de organizare politică din istoria omenirii?', options: ['Orașul-stat', 'Imperiul', 'Republica', 'Federația'] },
  'h10m2-t1-2': { prompt: 'Unde și când au apărut primele orașe-state?', options: ['În sudul Mesopotamiei, în mileniul IV î.H.', 'În Grecia, în secolul VIII î.H.', 'În Italia, în anul 753 î.H.', 'În valea Indusului, în mileniul II î.H.'] },
  'h10m2-t1-3': { prompt: 'Ce este despotismul (despotismul oriental)?', options: ['O formă de guvernământ în care o singură persoană conduce cu putere absolută, atașamentul supușilor fiind total', 'Conducerea exercitată de un grup mic de oameni bogați', 'Puterea adunării tuturor cetățenilor', 'O uniune de câteva orașe-state'] },
  'h10m2-t1-4': { prompt: 'Care era cea mai cunoscută colonie a fenicienilor?', options: ['Cartagina', 'Atena', 'Babilonul', 'Memphis'] },
  'h10m2-t1-5': { prompt: 'Asociază orașul-stat cu poporul sau regiunea.', left: ['Ur', 'Tyr', 'Cnossos'], right: ['sumerienii', 'fenicienii', 'insula Creta', 'egiptenii'] },
  // m2-t2
  'h10m2-t2-1': { prompt: 'Cum se numea Adunarea Poporului la Atena?', options: ['Ecclesia', 'Apella', 'Gerusia', 'Senatul'] },
  'h10m2-t2-2': { prompt: 'Cine NU avea drepturi politice la Atena? Alege toate variantele corecte.', options: ['străinii', 'femeile', 'sclavii', 'bărbații cetățeni născuți în polis'] },
  'h10m2-t2-3': { prompt: 'Asociază forma de guvernare din polisul grecesc cu descrierea ei.', left: ['monarhia', 'oligarhia', 'tirania'], right: ['regele guverna singur', 'guverna un grup mic de oameni bogați', 'conducătorul venea la putere prin forță, susținut de demos', 'puterea aparținea Senatului și consulilor'] },
  'h10m2-t2-4': { prompt: 'Unde au apărut mai întâi polisurile grecești?', options: ['Pe coasta Asiei Mici (Milet, Efes)', 'Pe insula Sicilia', 'În Macedonia', 'În Egipt'] },
  'h10m2-t2-5': { prompt: 'De la ce vârstă puteau participa la Ecclesia bărbații născuți în polis? (număr)', accepted: ['20', '20 de ani', 'douăzeci', 'douăzeci de ani'] },
  // m2-t3
  'h10m2-t3-1': { prompt: 'Asociază personalitatea cu ceea ce spune manualul despre ea.', left: ['Solon', 'Clistene', 'Pericle'], right: ['a interzis sclavia pentru datorii', '„părintele democrației ateniene”', 'a construit Partenonul și Erehteionul', 'a fondat Roma'] },
  'h10m2-t3-2': { prompt: 'După ce criteriu i-a împărțit Solon pe cetățenii Atenei în patru clase?', options: ['După avere', 'După origine', 'După vârstă', 'După locul de trai'] },
  'h10m2-t3-3': { prompt: 'Aranjează evenimentele în ordine cronologică.', items: ['Solon devine arhonte al Atenei', 'Clistene pune bazele organizării democratice', 'Pericle conduce Atena'] },
  'h10m2-t3-4': { prompt: 'Care instituții au fost introduse de Solon? Alege toate variantele corecte.', options: ['Sfatul celor 400', 'Tribunalul Poporului', 'ostracismul', 'Senatul'] },
  'h10m2-t3-5': { prompt: 'Cum este numită guvernarea lui Pericle?', options: ['„epoca de aur a polisului atenian”', '„epoca întunecată”', '„epoca tiranilor”', '„epoca Războiului Peloponesiac”'] },
  // m2-t4
  'h10m2-t4-1': { prompt: 'Asociază instituția sau grupul din Sparta cu descrierea.', left: ['Gerusia', 'Apella', 'eforii', 'hiloții'], right: ['Sfatul bătrânilor', 'Adunarea Poporului', 'colegiu format din cinci persoane cu putere executivă', 'se ocupau cu agricultura', 'erau aleși prin tragere la sorți din 500 de persoane'] },
  'h10m2-t4-2': { prompt: 'Ce este ostracismul, introdus de Clistene?', options: ['Alungarea din cetate pentru zece ani a celor acuzați de subminarea puterii de stat', 'Pedeapsa cu moartea pentru trădare', 'Alegerea arhonților prin tragere la sorți', 'Eliberarea sclavilor pentru datorii'] },
  'h10m2-t4-3': { prompt: 'Câți membri avea consiliul atenian numit bulé?', options: ['500', '300', '9', '40 000'] },
  'h10m2-t4-4': { prompt: 'Cine practica meșteșugăritul la Sparta, dar nu avea drepturi cetățenești?', options: ['Periecii', 'Hiloții', '„Cei egali”', 'Eforii'] },
  'h10m2-t4-5': { prompt: 'Completează spațiile libere.', text: 'Abuzurile eupatrizilor au fost îngrădite de legile lui ___ din anul 621 î.H. Străinii din Atena erau numiți ___ și nu dețineau cetățenia.', blanks: [{ accepted: ['Dracon', 'Drakon'] }, { accepted: ['meteci', 'metecii'] }] },
  // m2-t5
  'h10m2-t5-1': { prompt: 'În ce bătălie din anul 338 î.H. falangele macedonene au învins orașele grecești?', options: ['La Cheroneea', 'La Maraton', 'La Cannae', 'La Actium'] },
  'h10m2-t5-2': { prompt: 'Cum se numea lancea lungă de 5–7 metri a luptătorilor din falanga macedoneană?', accepted: ['sarisă', 'sarisa', 'sarissa'] },
  'h10m2-t5-3': { prompt: 'Unde a avut loc prima luptă a lui Alexandru cu armata regelui persan Darius al III-lea?', options: ['La râul Granicus', 'La Gaugamela', 'Lângă Troia', 'La Babilon'] },
  'h10m2-t5-4': { prompt: 'Aranjează evenimentele în ordine cronologică.', items: ['Filip al II-lea devine rege al Macedoniei', 'Bătălia de la Cheroneea', 'Asasinarea lui Filip al II-lea', 'Alexandru distruge Teba'] },
  'h10m2-t5-5': { prompt: 'Care era visul lui Filip al II-lea?', options: ['Unificarea politică și culturală a grecilor și macedonenilor', 'Cucerirea Romei', 'Instaurarea democrației în Macedonia', 'O alianță cu Persia împotriva Greciei'] },
  // m2-t6
  'h10m2-t6-1': { prompt: 'Ce evenimente delimitează cronologic perioada elenistică?', options: ['Moartea lui Alexandru Macedon (323 î.H.) – moartea Cleopatrei (30 î.H.)', 'Bătălia de la Cheroneea – fondarea Romei', 'Reformele lui Solon – moartea lui Pericle', 'Întemeierea Alexandriei – căderea Imperiului Roman de Apus'] },
  'h10m2-t6-2': { prompt: 'Asociază conducătorul cu realizarea lui.', left: ['Philetaerus', 'Ptolemeu I Soter', 'fiul lui Ptolemeu I'], right: ['Altarul din Pergam și un nou tip de pergament', 'Museionul și Marea Bibliotecă din Alexandria', 'Farul din Alexandria', 'Partenonul'] },
  'h10m2-t6-3': { prompt: 'Fuziunea căror culturi o reprezintă civilizația elenistică?', options: ['A celei grecești și a celei din Orientul Mijlociu', 'A celei romane și a celei celtice', 'A celei egiptene și a celei chineze', 'A celei trace și a celei scitice'] },
  'h10m2-t6-4': { prompt: 'Care sunt cele patru mari state elenistice formate până în anul 281 î.H.? Alege toate variantele corecte.', options: ['Macedonia', 'Siria', 'Egiptul', 'Cartagina', 'Anatolia', 'Roma'] },
  'h10m2-t6-5': { prompt: 'De ce a fost creat la Pergam un nou tip de pergament?', options: ['A fost sistată livrarea de papirus egiptean', 'Papirusul a fost interzis de romani', 'Pergamentul era mai ieftin decât tăblițele de lut', 'Așa a poruncit Alexandru Macedon'] },
  // m2-t7
  'h10m2-t7-1': { prompt: 'Cum se numea primul cod roman de legi, redactat în jurul anului 450 î.H.?', options: ['Cele 12 Table', 'Codul lui Hammurabi', 'Legile lui Dracon', 'Codul lui Iustinian'] },
  'h10m2-t7-2': { prompt: 'Cine se afla în fruntea magistraturilor romane?', options: ['Doi consuli aleși anual', 'Un rege pe viață', 'Cinci efori', 'Nouă arhonți'] },
  'h10m2-t7-3': { prompt: 'Completează spațiile libere.', text: 'Senatul (din lat. senex – „___”) era format din ___ de membri.', blanks: [{ accepted: ['bătrân', 'bătrânul', 'om bătrân'] }, { accepted: ['300', 'trei sute'] }] },
  'h10m2-t7-4': { prompt: 'De care două tipuri a fost Imperiul Roman?', options: ['Principat și dominat', 'Monarhie și tiranie', 'Oligarhie și democrație', 'Polis și regat'] },
  'h10m2-t7-5': { prompt: 'Asociază regele Romei cu locul lui în lista celor șapte regi.', left: ['Romulus', 'Tarquinius Superbus'], right: ['primul rege', 'al șaptelea rege', 'primul consul'] },
  'h10m2-t7-6': { prompt: 'Copia cărei statui a fost oferită Chișinăului de municipalitatea Romei în anul 1921?', options: ['Lupa Capitolina (Lupoaica)', 'Columna lui Traian', 'Statuia lui Cezar', 'Statuia lui Decebal'] },
  // m2-t8
  'h10m2-t8-1': { prompt: 'Care dintre aceste imperii sunt numite în manual mari imperii ale lumii antice? Alege toate variantele corecte.', options: ['Imperiul Akkad', 'Imperiul Persan', 'Imperiul Cartaginez', 'Imperiul Roman', 'Imperiul Fenician'] },
  'h10m2-t8-2': { prompt: 'Prin ce drum era legată China de Europa, Orientul Mijlociu și Africa de Nord?', options: ['Drumul Mătăsii', 'Drumul chihlimbarului', 'Drumul „de la varegi la greci”', 'Via Appia'] },
  'h10m2-t8-3': { prompt: 'Care este cea mai mare clădire publică cunoscută în Dacia romană?', options: ['Amfiteatrul Porolissum', 'Trofeul lui Traian', 'Podul lui Traian', 'Forul din Sarmizegetusa'] },
  'h10m2-t8-4': { prompt: 'Ce stă la baza scrisului majorității civilizațiilor contemporane?', options: ['Alfabetul latin', 'Scrierea cuneiformă', 'Hieroglifele', 'Scrierea silabică feniciană'] },
  'h10m2-t8-5': { prompt: 'Pe cine îi numeau grecii „barbari”?', options: ['Pe toți cei de altă origine', 'Doar pe perși', 'Pe sclavi', 'Pe locuitorii Spartei'] },
  // m2-t9
  'h10m2-t9-1': { prompt: 'Ce semnifică numele Cleopatra?', options: ['„glorie tatălui”', '„regina Nilului”', '„cea înțeleaptă”', '„fiica soarelui”'] },
  'h10m2-t9-2': { prompt: 'Câte limbi vorbea, potrivit tradiției, Cleopatra?', options: ['Șapte', 'Două', 'Patru', 'Douăsprezece'] },
  'h10m2-t9-3': { prompt: 'Aranjează în ordine evenimentele din viața Cleopatrei.', items: ['Întâlnirea cu Caius Iulius Caesar', 'Nașterea lui Cezarion', 'Asasinarea lui Caesar', 'Bătălia navală de la Actium'] },
  'h10m2-t9-4': { prompt: 'Cine a obținut victoria în bătălia navală de la Actium, din anul 31 î.H.?', options: ['Octavian', 'Marc Antoniu', 'Cleopatra', 'Pompeius'] },
  'h10m2-t9-5': { prompt: 'Ce a devenit Egiptul după moartea Cleopatrei?', options: ['Colonie (provincie) a Imperiului Roman', 'Parte a Imperiului Persan', 'Republică independentă', 'Regat al lui Cezarion'] },
  // m2-t10
  'h10m2-t10-1': { prompt: 'Asociază termenul cu semnificația lui.', left: ['pileati (tarabostes)', 'capillati (comati)', 'Zalmoxis', 'Istros'], right: ['aristocrația', 'oamenii liberi de rând', 'zeul geților', 'partea inferioară a Dunării', 'capitala dacilor'] },
  'h10m2-t10-2': { prompt: 'Care dintre triburile trace au evoluat până la stat?', options: ['Odrizii și geto-dacii', 'Tribalii și carpii', 'Sciții și sarmații', 'Bastarnii și celții'] },
  'h10m2-t10-3': { prompt: 'Câți locuitori avea, potrivit autorilor antici, statul lui Burebista?', options: ['Circa un milion', 'Circa o sută de mii', 'Circa zece milioane', 'Circa 40 de mii'] },
  'h10m2-t10-4': { prompt: 'De unde provine termenul roman „pileati”?', options: ['De la numele căciulii (pileus), simbol al statutului înalt', 'De la părul lung', 'De la numele unei cetăți', 'De la numele unui rege'] },
  'h10m2-t10-5': { prompt: 'Ce dovedește existența statului la geto-daci în timpul lui Burebista?', options: ['Relațiile sociale erau reglementate de legi', 'Aveau stindarde de luptă', 'Credeau în nemurire', 'Purtau opinci'] },
  // m2-t11
  'h10m2-t11-1': { prompt: 'Din ce izvor aflăm că Burebista a fost „cel dintâi și cel mai puternic dintre toți regii care au domnit vreodată peste Tracia”?', options: ['Dintr-o inscripție grecească din Dionisopolis', 'De pe Columna lui Traian', 'Din „Istoriile” lui Herodot', 'Din „Tristele” lui Ovidiu'] },
  'h10m2-t11-2': { prompt: 'Asociază autorul antic cu mărturia lui despre geto-daci.', left: ['Herodot', 'Strabon', 'Horațiu', 'Ovidiu'], right: ['„se cred nemuritori”', '„dacii au aceeași limbă ca și geții”', 'îi caracteriza drept „aspri”', 'scria că geții aveau părul blond'] },
  'h10m2-t11-3': { prompt: 'Împotriva cui lupta Oroles, pe la anul 200 î.H., potrivit lui Trogus Pompeius?', options: ['Împotriva bastarnilor', 'Împotriva romanilor', 'Împotriva perșilor', 'Împotriva macedonenilor'] },
  'h10m2-t11-4': { prompt: 'După ce reprezentări artistice poate fi reconstituit portretul fizic al geto-dacilor? Alege toate variantele corecte.', options: ['Columna lui Traian', 'monumentul de la Adamclisi', 'Arcul lui Constantin cel Mare', 'Altarul din Pergam', 'Partenonul'] },
  'h10m2-t11-5': { prompt: 'Ce îi învăța Zalmoxis pe geți, potrivit cuvintelor atribuite lui Traian?', options: ['Că ei nu mor, ci doar își schimbă locuința', 'Că trebuie să evite războaiele cu Roma', 'Că regele este fiul zeului', 'Că trebuie să construiască cetăți din piatră'] },
  // m2-t12
  'h10m2-t12-1': { prompt: 'Ce dovedește Marele Sanctuar circular (sanctuarul-calendar) din Sarmizegetusa?', options: ['Cunoștințele dacilor în astronomie', 'Influența romană asupra dacilor', 'Creștinismul dacilor', 'Comerțul cu Egiptul'] },
  'h10m2-t12-2': { prompt: 'Aranjează în ordine cronologică conducătorii dacilor.', items: ['Deceneu', 'Comosicus', 'Scorilo', 'Duras', 'Decebal'] },
  'h10m2-t12-3': { prompt: 'Cum a murit Burebista?', options: ['A fost ucis în urma unei revolte a nobililor', 'A căzut în lupta cu romanii', 'A murit de bătrânețe', 'S-a sinucis după o înfrângere'] },
  'h10m2-t12-4': { prompt: 'Ce fel de stat a devenit Dacia în timpul lui Scorilo, care a condus 40 de ani?', options: ['Stat laic', 'Stat teocratic', 'Provincie romană', 'Uniune a coloniilor grecești'] },
  'h10m2-t12-5': { prompt: 'În ce provincie romană a fost integrată Dobrogea, cucerită între anii 29 și 26 î.H.?', options: ['Moesia', 'Dacia', 'Pannonia', 'Tracia'] },
  // m2-t13
  'h10m2-t13-1': { prompt: 'Care împărat roman s-a hotărât să cucerească Dacia?', options: ['Marcus Ulpius Traianus', 'Octavian Augustus', 'Domițian', 'Constantin cel Mare'] },
  'h10m2-t13-2': { prompt: 'Care cauze ale cuceririi romane a Daciei sunt numite în manual? Alege toate variantele corecte.', options: ['bogățiile Daciei: aur, argint, minereuri de fier', 'tratatul „rușinos” încheiat de Domițian', 'apărarea de invaziile barbare', 'răspândirea creștinismului'] },
  'h10m2-t13-3': { prompt: 'După câștigarea cărei bătălii, în anul 101, romanii s-au îndreptat spre Țara Hațegului?', options: ['De la Tapae', 'De la Adamclisi', 'De la Cheroneea', 'De la Actium'] },
  'h10m2-t13-4': { prompt: 'Cu cine a încheiat Decebal o alianță în iarna anilor 101–102? Alege toate variantele corecte.', options: ['sarmații', 'sciții roxolani', 'bastarnii', 'perșii', 'fenicienii'] },
  'h10m2-t13-5': { prompt: 'În ce an d.H. a avut loc bătălia de la Adamclisi? (număr)', accepted: ['102', 'anul 102', '102 d.H.'] },
  // m2-t14
  'h10m2-t14-1': { prompt: 'Asociază monumentul cu informația despre el.', left: ['Columna lui Traian', 'Podul lui Traian', 'Tropaeum Traiani'], right: ['inaugurată pe 12 mai 113', 'avea o lungime de 1134 de metri', 'se află la Adamclisi', 'a fost construit de Decebal'] },
  'h10m2-t14-2': { prompt: 'Cu statuia cui a înlocuit Papa Sixtus al V-lea, în 1587, statuia lui Traian de pe vârful Columnei?', options: ['A Sfântului Petru', 'A Sfântului Pavel', 'A lui Constantin cel Mare', 'A Fecioarei Maria'] },
  'h10m2-t14-3': { prompt: 'Cine a construit podul lui Traian peste Dunăre? (numele și locul de origine)', accepted: ['Apolodor din Damasc', 'Apolodor', 'Apollodor din Damasc'] },
  'h10m2-t14-4': { prompt: 'Ale cui nume au fost scrise pe pereții altarului funerar din complexul de la Adamclisi?', options: ['A peste trei mii de ostași romani căzuți în lupte cu dacii', 'Ale tuturor regilor daci', 'Ale împăraților romani', 'Ale constructorilor podului'] },
  'h10m2-t14-5': { prompt: 'În apropierea cărui oraș de azi a fost construit podul lui Traian?', options: ['Drobeta-Turnu Severin', 'Constanța', 'Alba Iulia', 'Chișinău'] },
  // m2-t15
  'h10m2-t15-1': { prompt: 'Aranjează în ordine etapele romanizării.', items: ['etapa preliminară (secolul II î.H. – anul 106)', 'etapa activă (anii 106–275)', 'etapa postromană (anul 275 – secolul V)'] },
  'h10m2-t15-2': { prompt: 'Ce factori ai romanizării sunt numiți în manual? Alege toate variantele corecte.', options: ['administrația', 'armata', 'coloniștii și veteranii', 'urbanizarea', 'invaziile hunilor'] },
  'h10m2-t15-3': { prompt: 'Ce titlu purta guvernatorul provinciei Dacia? (termenul latin)', accepted: ['legatus augusti', 'legatus Augusti pro praetore', 'legat august', 'legatul augustului'] },
  'h10m2-t15-4': { prompt: 'În ce părți a fost împărțită provincia Dacia pentru a fi administrată mai ușor? Alege toate variantele corecte.', options: ['Dacia Superior', 'Dacia Inferior', 'Dacia Malvensis', 'Moesia Inferior'] },
  'h10m2-t15-5': { prompt: 'Ce este romanizarea?', options: ['Procesul prin care populațiile neromane au preluat administrația romană, limba latină, modul de viață și cultura romană', 'Strămutarea romanilor în Grecia', 'Cucerirea Romei de către barbari', 'Adoptarea creștinismului la Roma'] },
  // m3-t1
  'h10m3-t1-1': { prompt: 'Când începe să se dezvolte proprietatea privată la popoarele Orientului Antic?', options: ['În mileniul al III-lea î.H.', 'În secolul I d.H.', 'În secolul VIII î.H.', 'În mileniul al V-lea î.H.'] },
  'h10m3-t1-2': { prompt: 'Prin ce se deosebea agricultura Greciei Antice de cea a Italiei?', options: ['În Grecia, unde terenurile erau mai reduse, era intensivă, iar în Italia, cu suprafețe mai mari, era extensivă', 'În Grecia era extensivă, iar în Italia – intensivă', 'În Grecia se cultiva doar orez, iar în Italia – doar grâu', 'Nu se deosebeau prin nimic'] },
  'h10m3-t1-3': { prompt: 'Ce ramură constituia o activitate economică importantă în China Antică?', options: ['Creșterea viermilor de mătase și plantațiile de duzi', 'Extragerea aurului din Carpați', 'Comerțul maritim cu ulei de măsline', 'Creșterea cămilelor'] },
  'h10m3-t1-4': { prompt: 'De când foloseau dacii brăzdarul de fier?', options: ['Din prima jumătate a secolului IV î.H.', 'Din anul 106 d.H.', 'Din mileniul III î.H.', 'Din timpul lui Decebal'] },
  'h10m3-t1-5': { prompt: 'Ce culturi cultivau dacii? Alege toate variantele corecte.', options: ['orz', 'secară', 'linte', 'bob', 'cartofi', 'porumb'] },
  'h10m3-t1-6': { prompt: 'Care fluvii formează zona numită Semiluna Fertilă?', options: ['Tigru și Eufrat', 'Nil și Iordan', 'Indus și Gange', 'Dunăre și Nistru'] },
  // m3-t2
  'h10m3-t2-1': { prompt: 'Asociază casta (varna) din India Antică cu membrii ei.', left: ['brahmanii', 'kșatrya', 'vaișya', 'șudra'], right: ['preoții', 'aristocrația militară', 'micii producători', 'cei obligați să slujească celorlalte caste', 'funcționarii faraonului'] },
  'h10m3-t2-2': { prompt: 'Cum erau numiți oamenii liberi în Codul lui Hammurabi?', options: ['Avilum', 'Muskenum', 'Hiloți', 'Plebei'] },
  'h10m3-t2-3': { prompt: 'Ce însemna sistemul tria nomina la senatorii romani?', options: ['Aveau trei nume, pentru că aparțineau elitei politice', 'Aveau trei voturi în Senat', 'Aveau dreptul la trei funcții concomitent', 'Serveau trei ani în armată'] },
  'h10m3-t2-4': { prompt: 'Ce era caracteristic castelor din India Antică?', options: ['Apartenența era determinată de naștere, iar trecerea în altă castă era imposibilă', 'În castă se putea intra contra bani', 'Castele îl alegeau pe rege', 'Castele existau doar în armată'] },
  'h10m3-t2-5': { prompt: 'Cum era considerat împăratul în China Antică?', options: ['Fiul cerurilor, zeu în viață', 'Magistrat ales', 'Primul dintre senatori', 'Mare preot al lui Zeus'] },
  // m3-t3
  'h10m3-t3-1': { prompt: 'De unde era originar Spartacus?', options: ['Din Tracia', 'Din Galia', 'Din Egipt', 'Din Spania'] },
  'h10m3-t3-2': { prompt: 'Unde se afla cea mai renumită școală de gladiatori, în care profesa Spartacus?', options: ['La Capua (Campania)', 'La Roma', 'La Brundisium', 'La Atena'] },
  'h10m3-t3-3': { prompt: 'Cui i-a încredințat Senatul conducerea armatei împotriva lui Spartacus?', options: ['Lui Marcus Crassus', 'Lui Caius Iulius Caesar', 'Lui Octavian', 'Lui Pompeius'] },
  'h10m3-t3-4': { prompt: 'Aranjează în ordine evenimentele răscoalei lui Spartacus.', items: ['Începutul răscoalei, în anul 73 î.H.', 'Răsculații se refugiază pe Vezuviu', 'Spartacus înfrânge forțele romane la Mutina', 'Conducerea armatei îi este încredințată lui Marcus Crassus', 'Bătălia decisivă de la Brundisium'] },
  'h10m3-t3-5': { prompt: 'Ce formă nouă de exploatare a luat naștere după răscoala lui Spartacus?', options: ['Colonatul – arendarea unor mici loturi de către țărani liberi', 'Șerbia', 'Sclavia pentru datorii', 'Castele'] },
  // m3-t4
  'h10m3-t4-1': { prompt: 'Unde își avea reședința regele dac?', options: ['La Sarmizegetusa', 'La Histria', 'La Apulum', 'La Tomis'] },
  'h10m3-t4-2': { prompt: 'Prezența cărui regim o demonstrează puținele surse despre lumea geto-dacă?', options: ['A democrației militare', 'A democrației directe, ca la Atena', 'A oligarhiei', 'A republicii'] },
  'h10m3-t4-3': { prompt: 'Asociază grupul social al geto-dacilor cu descrierea lui.', left: ['tarabostes (pileati)', 'comati', 'preoții'], right: ['nobilii, al căror simbol era căciula', 'grupul majoritar, cu plete și capul descoperit', 'printre cei mai influenți oameni, slujeau în temple', 'coloniștii romani'] },
  'h10m3-t4-4': { prompt: 'Ce caracter avea sclavia la geto-daci?', options: ['Casnic și în proporție mult mai restrânsă', 'De masă, ca la Roma', 'Nu exista deloc', 'Era baza întregii economii'] },
  'h10m3-t4-5': { prompt: 'Ce atribuții avea, potrivit istoricilor, nobilimea dacă? Alege toate variantele corecte.', options: ['atribuții administrative', 'strângerea taxelor', 'atribuții judecătorești', 'alegerea consulilor romani'] },
  // m3-t5
  'h10m3-t5-1': { prompt: 'La ce vârstă părăseau băieții spartani casa părintească pentru a trăi în barăci publice?', options: ['La 7 ani', 'La 12 ani', 'La 18 ani', 'La 30 de ani'] },
  'h10m3-t5-2': { prompt: 'Cum se numea singura încăpere din care era formată inițial casa patricianului roman?', accepted: ['atrium', 'atriumul'] },
  'h10m3-t5-3': { prompt: 'Din ce își construiau locuințele oamenii săraci în Egipt?', options: ['Din cărămizi de pământ amestecat cu paie', 'Din marmură', 'Din bârne pe temelie de piatră', 'Din piatră arsă'] },
  'h10m3-t5-4': { prompt: 'Unde trăiau mai mulți locuitori ai Atenei?', options: ['În afara orașului', 'În interiorul zidurilor orașului', 'Pe Acropole', 'În barăcile din port'] },
  'h10m3-t5-5': { prompt: 'Ce mâncau, de regulă, romanii săraci?', options: ['Terci de orz cu ceapă sau legume', 'Carne și fructe exotice', 'Orez', 'Doar pește'] },
  // m3-t6
  'h10m3-t6-1': { prompt: 'La ce vârstă se măritau, de regulă, fetele în Grecia Antică?', options: ['La 14–15 ani', 'La 20–25 de ani', 'La 10 ani', 'La 30 de ani'] },
  'h10m3-t6-2': { prompt: 'Cum erau tratați celibatarii la Sparta?', options: ['Erau pedepsiți prin lege', 'Erau scutiți de serviciul militar', 'Primeau pământ', 'Erau aleși efori'] },
  'h10m3-t6-3': { prompt: 'Care era, în concepția grecilor antici, scopul căsătoriei?', options: ['Procreația, în primul rând a copiilor de sex masculin', 'Dragostea', 'Averea', 'Participarea la viața politică'] },
  'h10m3-t6-4': { prompt: 'Cum era autoritatea tatălui în majoritatea familiilor antice?', options: ['Nelimitată: avea drept de viață și de moarte asupra soției și copiilor', 'Limitată de consiliul familiei', 'Egală cu cea a mamei', 'Controlată de Senat'] },
  'h10m3-t6-5': { prompt: 'Ce studiau fetele romane din secolul I alături de băieți? Alege toate variantele corecte.', options: ['latina', 'literatura greacă', 'muzica', 'dansul', 'arta militară'] },
  // m3-t7
  'h10m3-t7-1': { prompt: 'Ce produse de lux ajungeau la geți din orașele grecești Histria, Tomis și Callatis? Alege toate variantele corecte.', options: ['ceramica', 'vinul grecesc', 'sticlăria', 'parfumurile', 'hârtia'] },
  'h10m3-t7-2': { prompt: 'Ce sunt cnemidele, la producerea cărora excelau meșterii geto-daci?', options: ['Apărătoare de picior', 'Coifuri', 'Brățări de aur', 'Amfore de lut'] },
  'h10m3-t7-3': { prompt: 'Ce este „ceașca dacică”?', options: ['O ceașcă cu toartă', 'O farfurie cu picior înalt', 'Un vas de sticlă pentru vin', 'Un coif de bronz'] },
  'h10m3-t7-4': { prompt: 'Care dintre geto-daci, ca excepție, cunoșteau scrisul și cititul? Alege toate variantele corecte.', options: ['preoții', 'funcționarii cancelariei regale', 'constructorii și șefii de ateliere', 'majoritatea țăranilor'] },
  'h10m3-t7-5': { prompt: 'Pentru ce obțineau grecii o parte din lemnul pădurilor Transilvaniei?', options: ['Pentru corăbii', 'Pentru templele de pe Acropole', 'Pentru fabricarea hârtiei', 'Pentru încălzirea termelor'] },
  // m3-t8
  'h10m3-t8-1': { prompt: 'La confluența căror subdiviziuni ale Europei este situată regiunea carpato-nistreană? Alege toate variantele corecte.', options: ['Europa Centrală', 'Europa de Est', 'Europa de Sud-Est', 'Europa de Vest', 'Europa de Nord'] },
  'h10m3-t8-2': { prompt: 'Ce frontiere naturale au favorizat dezvoltarea comerțului continental în regiune? Alege toate variantele corecte.', options: ['Carpații', 'Marea Neagră', 'Dunărea', 'Alpii'] },
  'h10m3-t8-3': { prompt: 'Cine au fost primii care au explorat activ litoralul apusean al Mării Negre în mileniul I î.H.?', options: ['Corăbierii greci din insula Eubeea', 'Legiunile romane', 'Fenicienii din Tyr', 'Perșii'] },
  'h10m3-t8-4': { prompt: 'În ce an î.H. a fost întemeiată Histria, conform informațiilor transmise de Eusebiu? (număr)', accepted: ['657', '657 î.H.', 'anul 657'] },
  'h10m3-t8-5': { prompt: 'Care dintre coloniile vest-pontice este singura de origine doriană?', options: ['Callatis', 'Tomis', 'Histria', 'Olbia'] },
  // m4-t1
  'h10m4-t1-1': { prompt: 'Asociază poporul cu scrierea lui.', left: ['sumerienii', 'egiptenii', 'fenicienii'], right: ['scrierea cuneiformă', 'hieroglifele', 'scrierea fonetică (alfabetică)', 'alfabetul latin'] },
  'h10m4-t1-2': { prompt: 'La baza căror alfabete a stat alfabetul grecesc, preluat în secolul VII î.H. de la fenicieni?', options: ['Etrusc și latin', 'Chinez și japonez', 'Egiptean și sumerian', 'Sanscrit'] },
  'h10m4-t1-3': { prompt: 'Cui îi sunt atribuite „Iliada” și „Odiseea”?', options: ['Lui Homer', 'Lui Hesiod', 'Lui Sofocle', 'Lui Aristofan'] },
  'h10m4-t1-4': { prompt: 'Care dintre acești autori sunt tragici greci care au pus bazele dramaturgiei clasice? Alege toate variantele corecte.', options: ['Eschil', 'Sofocle', 'Euripide', 'Aristofan', 'Herodot'] },
  'h10m4-t1-5': { prompt: 'Când a apărut scrierea cuneiformă sumeriană?', options: ['În prima jumătate a mileniului IV î.H.', 'În secolul VII î.H.', 'În mileniul II î.H.', 'În secolul I d.H.'] },
  // m4-t2
  'h10m4-t2-1': { prompt: 'Ce sistem de numerație utilizat de sumerieni este folosit și astăzi pentru măsurarea timpului?', options: ['Sexagesimal', 'Binar', 'Roman', 'Octal'] },
  'h10m4-t2-2': { prompt: 'Asociază descoperirea cu poporul căruia i-o atribuie manualul.', left: ['geometria', 'conceptul de zero', 'busola și praful de pușcă'], right: ['egiptenii', 'indienii', 'chinezii', 'romanii'] },
  'h10m4-t2-3': { prompt: 'Cui îi aparțin cuvintele „Dați-mi un punct de sprijin și voi mișca Pământul din loc”?', options: ['Lui Arhimede', 'Lui Pitagora', 'Lui Euclid', 'Lui Pliniu cel Bătrân'] },
  'h10m4-t2-4': { prompt: 'O listă de 42 de plante medicinale cu numele lor în limba dacică ne-a lăsat…', options: ['medicul grec Dioscoride', 'istoricul Herodot', 'Deceneu', 'Pliniu cel Bătrân'] },
  'h10m4-t2-5': { prompt: 'Asociază istoricul cu ceea ce se spune despre el.', left: ['Herodot', 'Tucidide', 'Tacitus'], right: ['cel mai mare istoric al Antichității, autorul „Istoriilor”', 'primul care a acordat importanță faptelor economice și sociale', 'scopul istoriei este să nu treacă sub tăcere virtuțile și să înfiereze faptele rele', 'autorul „Istoriei naturale”'] },
  // m4-t3
  'h10m4-t3-1': { prompt: 'Ce i-a cerut Solomon lui Dumnezeu, potrivit tradiției, odată urcat pe tron?', options: ['Înțelepciune', 'Bogăție', 'Viață lungă', 'Moartea dușmanilor'] },
  'h10m4-t3-2': { prompt: 'Ce opere literare îi sunt atribuite lui Solomon? Alege toate variantele corecte.', options: ['Proverbe', 'Ecleziastul', 'Cântarea Cântărilor', 'Iliada', 'Epopeea lui Ghilgameș'] },
  'h10m4-t3-3': { prompt: 'De cine și când a fost distrus Cel de-Al Doilea Templu din Ierusalim?', options: ['De romani, în anul 70 d.H.', 'De babilonieni, în anul 539 î.H.', 'De egipteni, în timpul lui Akhenaton', 'De macedoneni, în timpul lui Alexandru'] },
  'h10m4-t3-4': { prompt: 'În câte triburi (cu districte administrative) a reorganizat Solomon Israelul?', options: ['12', '7', '10', '4'] },
  'h10m4-t3-5': { prompt: 'Ce comerț a monopolizat Solomon, făcându-l legendar?', options: ['Comerțul cu cai', 'Comerțul cu mătase', 'Comerțul cu sclavi', 'Comerțul cu papirus'] },
  // m4-t4
  'h10m4-t4-1': { prompt: 'Asociază divinitatea egipteană cu înfățișarea sau rolul ei.', left: ['Anubis', 'Horus', 'Bastet', 'Hapy'], right: ['bărbat cu cap de șacal', 'cu cap de șoim', 'femeie cu cap de pisică', 'zeul revărsării Nilului', 'zeul discului solar'] },
  'h10m4-t4-2': { prompt: 'Ce triadă se afla în fruntea panteonului sumerian?', options: ['Anu – Enlil – Enki', 'Brahma – Vishnu – Shiva', 'Osiris – Isis – Horus', 'Zeus – Hera – Apollo'] },
  'h10m4-t4-3': { prompt: 'Cum numeau egiptenii principiul vital care însoțea omul toată viața, iar după moarte îi proteja sufletul?', options: ['Ka', 'Karma', 'Moksha', 'Samsara'] },
  'h10m4-t4-4': { prompt: 'Asociază noțiunea hinduismului cu semnificația ei.', left: ['karma', 'samsara', 'moksha'], right: ['faptele din această viață, care determină următoarea naștere', 'ciclul renașterii', 'starea de eliberare spirituală', 'textele sacre'] },
  'h10m4-t4-5': { prompt: 'Care afirmație despre hinduism este corectă?', options: ['Nu are un fondator unic și se bazează pe o diversitate de texte sacre (Vedele)', 'A fost fondat de Buddha', 'Este o religie monoteistă din Egipt', 'A apărut în Imperiul Roman'] },
  // m4-t5
  'h10m4-t5-1': { prompt: 'Cultul cărui zeu l-a impus Akhenaton, interzicând celelalte culte?', options: ['Al lui Aton, zeul discului solar', 'Al lui Amon-Ra', 'Al lui Osiris', 'Al lui Anubis'] },
  'h10m4-t5-2': { prompt: 'A cui putere se presupune că a încercat să o reducă Akhenaton prin reforma sa?', options: ['A preoților din Teba', 'A nomarhilor din Egiptul de Jos', 'A satrapilor persani', 'A armatei'] },
  'h10m4-t5-3': { prompt: 'Cum era reprezentat faraonul în stilul de la Amarna?', options: ['Ca soț și tată, alături de soție, jucându-se cu copiii', 'Ca vânător și luptător', 'Cu cap de șoim', 'Doar sub forma discului solar'] },
  'h10m4-t5-4': { prompt: 'Cine este fiul lui Akhenaton și al reginei Kiya? (numele faraonului)', accepted: ['Tutankhamon', 'Tutankamon', 'Tutancamon'] },
  'h10m4-t5-5': { prompt: 'Care este, potrivit manualului, cauza principală a eșecului reformei lui Akhenaton?', options: ['Dorința de a trece spontan la o religie nouă, radicală, în timp ce populația era obișnuită cu vechile zeități', 'Invazia perșilor', 'Lipsa templelor lui Aton', 'Moartea lui Tutankhamon'] },
  // m4-t6
  'h10m4-t6-1': { prompt: 'Tradiția cărei culturi străvechi au continuat-o olarii geto-daci (vase cu spirale și zigzaguri)?', options: ['Cucuteni-Tripolie', 'Miceniană', 'Egipteană', 'Celtică'] },
  'h10m4-t6-2': { prompt: 'Ce descoperiri demonstrează înalta măiestrie a argintarilor geto-daci? Alege toate variantele corecte.', options: ['tezaurul de la Agighiol', 'rhytonul de la Poroina', 'coiful de aur de la Coțofeni', 'Altarul din Pergam', 'masca lui Tutankhamon'] },
  'h10m4-t6-3': { prompt: 'Asociază divinitatea geto-dacilor cu rolul ei.', left: ['Zalmoxis', 'Gebeleizis', 'Bendis'], right: ['la el plecau cei morți; în limba tracă „zamol” înseamnă „pământ”', 'zeul furtunii și al fulgerului', 'zeița Lunii, pădurilor și farmecelor', 'zeul războiului'] },
  'h10m4-t6-4': { prompt: 'Unde se afla centrul spiritual al geto-dacilor?', options: ['În Munții Bucegi (muntele Kogaionon, Sfinxul)', 'La Histria', 'Pe insula Leuke', 'La Butuceni'] },
  'h10m4-t6-5': { prompt: 'Ce arată existența cultului Soarelui și preocupările pentru astronomie ale geto-dacilor?', options: ['Soarele de andezit (altarul circular) și sanctuarul-calendar din Sarmizegetusa', 'Columna lui Traian', 'Tezaurul de la Agighiol', 'Podul peste Dunăre'] },
  // m4-t7
  'h10m4-t7-1': { prompt: 'Deasupra cărui râu, pe un promontoriu stâncos, se află cetatea getică de la Butuceni?', options: ['Răut', 'Prut', 'Nistru', 'Bug'] },
  'h10m4-t7-2': { prompt: 'De când au locuit oameni pe dealul Butuceni, potrivit cercetărilor arheologice?', options: ['Din secolele VIII–VII î.H.', 'Din secolul I d.H.', 'Din secolul XV', 'Din mileniul III î.H.'] },
  'h10m4-t7-3': { prompt: 'Ce semnificație presupun cercetătorii că avea lăcașul rotund cu vatră și trei rânduri de stâlpi din cetate?', options: ['Calendaristică', 'Defensivă', 'Comercială', 'Funerară'] },
  'h10m4-t7-4': { prompt: 'În ce oraș au fost bătute cele două monede de cupru descoperite la Butuceni?', options: ['La Tyras', 'La Roma', 'La Atena', 'La Histria'] },
  'h10m4-t7-5': { prompt: 'În urma năvălirii cărui trib a fost părăsită cetatea getică de la Butuceni la sfârșitul secolului III – începutul secolului II î.H.?', options: ['A bastarnilor', 'A romanilor', 'A hunilor', 'A sciților'] },
  // m4-t8
  'h10m4-t8-1': { prompt: 'Care împărați au acordat în anul 313 deplină libertate cultului creștin?', options: ['Constantin cel Mare și Liciniu', 'Traian și Hadrian', 'Teodosiu și Iustinian', 'Augustus și Tiberius'] },
  'h10m4-t8-2': { prompt: 'Care împărat a interzis cultele păgâne și a făcut din creștinism religia oficială a Imperiului Roman?', options: ['Teodosiu (379–395)', 'Constantin cel Mare', 'Nero', 'Dioclețian'] },
  'h10m4-t8-3': { prompt: 'Care apostol este considerat astăzi „apostolul românilor”?', options: ['Andrei', 'Petru', 'Pavel', 'Ioan'] },
  'h10m4-t8-4': { prompt: 'Ce urme ale paleocreștinismului s-au descoperit pe teritoriul fostei Dacii? Alege toate variantele corecte.', options: ['ștampile de lut pentru prescuri', 'cărămizi și țigle cu semnul crucii și pești', 'inele și fibule cu simboluri creștine', 'altarul de andezit al Soarelui'] },
  'h10m4-t8-5': { prompt: 'Pe cine îi numește manualul „misionari neoficiali” ai creștinismului în Dacia romană? Alege toate variantele corecte.', options: ['coloniștii', 'armata romană', 'negustorii', 'sclavii care au îmbrățișat credința creștină', 'preoții lui Zalmoxis'] },
  // m5-t1
  'h10m5-t1-1': { prompt: 'Asociază noțiunea din timpul lui Dioclețian cu semnificația ei.', left: ['tetrarhia', 'diocezele', 'dominatul'], right: ['guvernarea a doi auguști și doi cezari', '12 unități administrative formate din provincii', 'puterea absolută a împăratului', 'Adunarea Poporului'] },
  'h10m5-t1-2': { prompt: 'Pe locul cărei colonii grecești a întemeiat Constantin noua capitală?', options: ['Byzantion', 'Histria', 'Chersonesus', 'Sinope'] },
  'h10m5-t1-3': { prompt: 'În ce grupuri s-a polarizat societatea romană în timpul lui Constantin?', left: ['honestiores', 'humiliores'], right: ['aristocrații, cavalerii, orășenii înstăriți', 'oamenii de rând', 'sclavii gladiatori'] },
  'h10m5-t1-4': { prompt: 'Câți ani avea Romulus Augustulus când a fost înscăunat?', options: ['13', '20', '30', '7'] },
  'h10m5-t1-5': { prompt: 'Ce reforme a realizat Dioclețian? Alege toate variantele corecte.', options: ['a creat tetrarhia', 'a grupat provinciile în 12 dioceze', 'a introdus un impozit general pentru toți locuitorii, care putea fi plătit și în natură', 'a emis Edictul de la Milano'] },
  // m5-t2
  'h10m5-t2-1': { prompt: 'Care populații sunt, potrivit manualului, de origine germanică? Alege toate variantele corecte.', options: ['goții', 'vandalii', 'francii', 'hunii', 'avarii'] },
  'h10m5-t2-2': { prompt: 'Care populații sunt, potrivit manualului, de origine asiatică? Alege toate variantele corecte.', options: ['hunii', 'avarii', 'alanii', 'anglii', 'longobarzii'] },
  'h10m5-t2-3': { prompt: 'Care este, potrivit manualului, unul dintre motivele succesului invaziilor barbare?', options: ['Prezența barbarilor în legiunile romane', 'Lipsa armatei la Roma', 'Alianța Romei cu hunii', 'Creștinarea barbarilor'] },
  'h10m5-t2-4': { prompt: 'La ce a dus, din punct de vedere politic, destrămarea Imperiului Roman de Apus?', options: ['La apariția regatelor barbare (romano-germane)', 'La crearea unei republici', 'La unificarea cu Persia', 'La renașterea polisurilor'] },
  'h10m5-t2-5': { prompt: 'Ce două grupuri specifice societății medievale s-au evidențiat după migrațiuni?', options: ['Proprietarii de pământ și țăranii aserviți', 'Patricienii și plebeii', 'Cetățenii și metecii', 'Brahmanii și șudra'] },
  // m5-t3
  'h10m5-t3-1': { prompt: 'În ce an a avut loc divizarea definitivă a Imperiului Roman în două părți?', options: ['395', '313', '476', '330'] },
  'h10m5-t3-2': { prompt: 'Unde a mutat împăratul Honorius capitala de la Roma, în anul 402?', options: ['La Ravenna', 'La Milano', 'La Constantinopol', 'La Napoli'] },
  'h10m5-t3-3': { prompt: 'Cine l-a învins pe Attila în bătălia de la Châlons, în anul 451?', options: ['Generalul Flavius Aetius', 'Flavius Stilicon', 'Odoacru', 'Teodoric'] },
  'h10m5-t3-4': { prompt: 'Aranjează evenimentele în ordine cronologică.', items: ['Divizarea definitivă a Imperiului Roman', 'Mutarea capitalei la Ravenna', 'Bătălia de la Châlons', 'Detronarea lui Romulus Augustulus de către Odoacru', 'Uciderea lui Odoacru de către Teodoric'] },
  'h10m5-t3-5': { prompt: 'Cine a fost primul conducător barbar al Italiei?', options: ['Odoacru', 'Attila', 'Teodoric', 'Stilicon'] },
  // m5-t4
  'h10m5-t4-1': { prompt: 'Pe cine l-a învins Constantin în bătălia de la Podul Milvius, în anul 312?', options: ['Pe Maxențiu', 'Pe Liciniu', 'Pe Attila', 'Pe Dioclețian'] },
  'h10m5-t4-2': { prompt: 'Ce s-a pus la conciliul ecumenic din Niceea, în anul 325?', options: ['Bazele dogmatice și canonice ale creștinismului (Crezul)', 'Bazele divizării imperiului în două părți', 'Bazele tetrarhiei', 'Temelia unei noi capitale'] },
  'h10m5-t4-3': { prompt: 'Cum se numea noua monedă de aur introdusă de Constantin?', accepted: ['solidul', 'solid', 'solidus'] },
  'h10m5-t4-4': { prompt: 'Cine a fost mama lui Constantin cel Mare?', options: ['Flavia Iulia Helena (Sfânta Elena)', 'Cleopatra', 'Olimpia', 'Nefertiti'] },
  'h10m5-t4-5': { prompt: 'Cu ce a apărat Constantin teritoriile recuperate în Dacia?', options: ['Cu limesul cunoscut astăzi ca Brazda lui Novac', 'Cu o columnă', 'Cu podul lui Apolodor', 'Cu cetatea de la Butuceni'] },
  // m5-t5
  'h10m5-t5-1': { prompt: 'Asociază termenul cu filozoful la care apare pentru prima dată.', left: ['liceu', 'academie'], right: ['Aristotel', 'Platon', 'Socrate'] },
  'h10m5-t5-2': { prompt: 'Cine a inventat, potrivit manualului, hârtia în China?', options: ['Eunucul Cai Lin', 'Confucius', 'Împăratul Qin Shi Huangdi', 'Lao Zi'] },
  'h10m5-t5-3': { prompt: 'Când și pe ce cale a ajuns hârtia în Europa?', options: ['Abia în secolul XIII, prin Arabia', 'În secolul I, prin Roma', 'În secolul V, prin Constantinopol', 'În secolul XVIII, pe mare'] },
  'h10m5-t5-4': { prompt: 'Ce monede au ajuns să fie folosite pe larg în Europa în Antichitate?', options: ['Drahma grecească și denarul roman', 'Solidul și florinul', 'Talerul și ducatul', 'Rubla și leul'] },
  'h10m5-t5-5': { prompt: 'Completează spațiile libere.', text: 'Democrația este „puterea poporului”: demos – „___”, kratos – „___”.', blanks: [{ accepted: ['popor', 'poporul'] }, { accepted: ['putere', 'puterea'] }] },
  // m6-t1
  'h10m6-t1-1': { prompt: 'Cine a lansat noțiunea de „Ev Mediu”?', options: ['Italienii, în timpul Renașterii', 'Romanii, în timpul lui Constantin', 'Francii, în timpul lui Carol cel Mare', 'Iluminiștii din secolul XIX'] },
  'h10m6-t1-2': { prompt: 'Ce limite cronologice ale Evului Mediu a propus istoricul din secolul XV Flavio Biondo?', options: ['Anii 500–1500, până la cucerirea Constantinopolului (1453)', 'Anii 476–1492', 'Anii 1000–1789', 'Anii 313–1066'] },
  'h10m6-t1-3': { prompt: 'Cum se numește sistemul social și politic medieval în care pământul și țăranii erau în stăpânirea aristocrației agrare și militare?', options: ['Feudalism', 'Absolutism', 'Democrație', 'Sclavagism'] },
  'h10m6-t1-4': { prompt: 'Unde s-a dezvoltat cel mai complet feudalismul?', options: ['În Franța, în secolele IX–XIV', 'În Bizanț, în secolele IV–VII', 'În Moldova, în secolul XIV', 'În Anglia, în secolul XVII'] },
  'h10m6-t1-5': { prompt: 'Când a fost reabilitată noțiunea de „Ev Mediu”, devenind o perioadă idealizată?', options: ['În secolul al XIX-lea, în epoca romantismului', 'În secolul al XVIII-lea, în epoca Iluminismului', 'În secolul al XV-lea', 'În secolul al XX-lea'] },
  // m6-t2
  'h10m6-t2-1': { prompt: 'Ce origine are, potrivit manualului, poporul român?', options: ['Daco-romană', 'Slavă', 'Germanică', 'Turcică'] },
  'h10m6-t2-2': { prompt: 'Din cine a fost constituit suprastratul poporului român?', options: ['Din migratorii slavi', 'Din coloniștii romani', 'Din corăbierii greci', 'Din goți'] },
  'h10m6-t2-3': { prompt: 'Asociază factorul spiritual al etnogenezei cu ceea ce a determinat.', left: ['romanitatea', 'creștinismul'], right: ['profilul etnolingvistic, limba și conștiința de neam', 'mentalitatea romanică, spiritualitatea și unitatea poporului', 'fărâmițarea feudală'] },
  'h10m6-t2-4': { prompt: 'De la ce popor s-au păstrat în limba română cuvintele „nasture” și „tureatcă”?', options: ['De la goți', 'De la huni', 'De la slavi', 'De la greci'] },
  'h10m6-t2-5': { prompt: 'Când a început, potrivit manualului, perioada etnogenezei românești?', options: ['În secolul II î.H.', 'În anul 106', 'În secolul VIII', 'În secolul XIV'] },
  // m6-t3
  'h10m6-t3-1': { prompt: 'Ce susține teoria imigraționistă?', options: ['Românii nu sunt băștinași, s-au format la sud de Dunăre și apoi au migrat spre nord', 'Românii sunt urmașii romanilor și dacilor care au trăit neîntrerupt pe teritoriul lor', 'Românii au venit din Asia împreună cu hunii', 'Românii și moldovenii sunt două popoare diferite'] },
  'h10m6-t3-2': { prompt: 'Ce istoric a dezvoltat teoria imigraționistă în secolul XIX?', options: ['Istoricul austriac Robert Roesler', 'Nicolae Iorga', 'A.D. Xenopol', 'B.P. Hasdeu'] },
  'h10m6-t3-3': { prompt: 'Care cercetători au combătut teoria imigraționistă? Alege toate variantele corecte.', options: ['B.P. Hasdeu', 'A.D. Xenopol', 'Al. Philippide', 'Robert Roesler'] },
  'h10m6-t3-4': { prompt: 'Cine a insistat, în a doua jumătate a secolului XX, asupra „teoriei celor două popoare” (român și așa-numitul popor moldovenesc)?', options: ['Cercetătorii sovietici', 'Istoricii români din secolul XVIII', 'Cronicarii bizantini', 'Cronicarii maghiari'] },
  'h10m6-t3-5': { prompt: 'Asociază concepția cu secolul în care a apărut sau a fost promovată.', left: ['lansarea teoriei imigraționiste', 'concepția continuității poporului romanizat'], right: ['secolul XVIII', 'secolul XX', 'secolul V'] },
  // m6-t4
  'h10m6-t4-1': { prompt: 'Prin ce a rămas în istorie regele franc Clovis (481–511)?', options: ['A fost primul rege germanic convertit la creștinism', 'A cucerit Roma în anul 476', 'A întemeiat Constantinopolul', 'L-a învins pe Attila'] },
  'h10m6-t4-2': { prompt: 'Asociază regele cu poporul său.', left: ['Clovis', 'Teodoric', 'Genseric'], right: ['francii', 'ostrogoții', 'vandalii', 'anglo-saxonii'] },
  'h10m6-t4-3': { prompt: 'Pe care oameni de cultură și i-a ales Teodoric drept consilieri? Alege toate variantele corecte.', options: ['Boethius', 'Casiodor', 'Procopius', 'Tribonian'] },
  'h10m6-t4-4': { prompt: 'Ce oraș a fost capitala regatului vandal din 439 până în 533?', options: ['Cartagina', 'Ravenna', 'Toledo', 'Alexandria'] },
  'h10m6-t4-5': { prompt: 'Ce general bizantin a intrat în Roma și în Cartagina la porunca lui Iustinian?', options: ['Belizarie', 'Aetius', 'Stilicon', 'Odoacru'] },
  // m6-t5
  'h10m6-t5-1': { prompt: 'Prin ce tratat din anul 843 a fost împărțit imperiul lui Carol cel Mare între urmașii săi?', options: ['De la Verdun', 'De la Milano', 'De la Niceea', 'De la Westfalia'] },
  'h10m6-t5-2': { prompt: 'Ce parte a regatului i-a revenit fiecăruia dintre nepoții lui Carol cel Mare prin Tratatul de la Verdun?', left: ['Ludovic', 'Carol', 'Lothar'], right: ['partea răsăriteană', 'partea apuseană', 'partea mijlocie', 'Italia și Africa'] },
  'h10m6-t5-3': { prompt: 'Cine conducea comitatele – unitățile statului carolingian?', options: ['Comiții – reprezentanți ai autorității centrale', 'Episcopii', 'Consulii', 'Eforii'] },
  'h10m6-t5-4': { prompt: 'Cine a fost primul rege al dinastiei Capețienilor?', options: ['Hugo Capet', 'Ludovic cel Sfânt', 'Clovis', 'Carol cel Mare'] },
  'h10m6-t5-5': { prompt: 'Ce a provocat criza imperiului după moartea lui Carol cel Mare? Alege toate variantele corecte.', options: ['existența unor populații aflate pe trepte diferite de dezvoltare', 'lipsa unității economice', 'creșterea puterii feudalilor', 'împărțirea statului între urmași', 'adoptarea creștinismului'] },
  // m6-t6
  'h10m6-t6-1': { prompt: 'Când și unde a fost încoronat Carol cel Mare drept împărat roman?', options: ['La 25 decembrie 800, la Roma', 'În anul 843, la Verdun', 'În anul 768, la Aachen', 'În anul 476, la Ravenna'] },
  'h10m6-t6-2': { prompt: 'Unde a căzut Roland, care comanda ariergarda armatei lui Carol în anul 778?', options: ['În trecătoarea Roncevaux, atacat de basci', 'Lângă zidurile Zaragozei', 'În lupta cu avarii', 'La Aachen'] },
  'h10m6-t6-3': { prompt: 'Cum este numită epoca lui Carol cel Mare, în care au fost redescoperite artele liberale și gândirea lui Aristotel?', options: ['Renașterea carolingiană', 'Renașterea gotică', 'Renașterea italiană', 'Elenismul'] },
  'h10m6-t6-4': { prompt: 'Ce titlu i s-a dat lui Carol cel Mare?', options: ['„părintele Europei”', '„biciul lui Dumnezeu”', '„cel întocmai cu apostolii”', '„primul între egali”'] },
  'h10m6-t6-5': { prompt: 'În ce secol a fost creat „Cântecul lui Roland”?', options: ['În secolul al XI-lea', 'În secolul al VIII-lea', 'În secolul al XIV-lea', 'În secolul al V-lea'] },
  // m6-t7
  'h10m6-t7-1': { prompt: 'Care erau limba oficială și limba culturii în Imperiul Roman de Răsărit în secolele IV–VI?', options: ['Limba oficială – latina, limba culturii – greaca', 'Limba oficială – greaca, limba culturii – latina', 'Ambele – greaca', 'Limba oficială – aramaica'] },
  'h10m6-t7-2': { prompt: 'Cum se numea răscoala din Constantinopol, reprimată în forță de Iustinian?', options: ['Nika', 'Răscoala lui Spartacus', 'Jacqueria', 'Răscoala lui Ahtum'] },
  'h10m6-t7-3': { prompt: 'Ce a realizat juristul Tribonian?', options: ['A sistematizat dreptul roman în Corpus Iuris Civilis', 'A construit Catedrala Sfânta Sofia', 'A scris „Istoria secretă”', 'A condus armata în Africa'] },
  'h10m6-t7-4': { prompt: 'Cine au fost arhitecții Catedralei Sfânta Sofia? Alege toate variantele corecte.', options: ['Antim din Tralles', 'Isidor din Milet', 'Apolodor din Damasc', 'Belizarie'] },
  'h10m6-t7-5': { prompt: 'În favoarea cărui titlu a renunțat suveranul Bizanțului la titlul de imperator augustus?', options: ['Bazileu', 'Cezar', 'Rege', 'Consul'] },
  // m6-t8
  'h10m6-t8-1': { prompt: 'Ce este absolutismul?', options: ['O monarhie în care monarhul deține toate puterile (legislativă, executivă, judecătorească), fără niciun control din partea societății', 'Guvernarea unui parlament ales', 'Fărâmițarea statului în comitate', 'Puterea Adunării Poporului'] },
  'h10m6-t8-2': { prompt: 'Ce adunări de stări limitau autoritatea monarhică în secolele XVI–XVII? Alege toate variantele corecte.', options: ['Statele Generale', 'Parlamentul', 'Cortesurile', 'Ecclesia'] },
  'h10m6-t8-3': { prompt: 'Cine este, potrivit ideii absolutismului, sursa unică a autorității monarhice?', options: ['Dumnezeu', 'Poporul', 'Parlamentul', 'Papa de la Roma'] },
  'h10m6-t8-4': { prompt: 'Datorită cui a devenit Franța, în timpul lui Ludovic al XIII-lea, un simbol al monarhiei absolute?', options: ['Cardinalului de Richelieu', 'Cardinalului Mazarin', 'Regelui Henric al II-lea', 'Ioanei d’Arc'] },
  'h10m6-t8-5': { prompt: 'Aranjează în ordine cronologică regii francezi.', items: ['Carol al VIII-lea', 'Francisc I', 'Henric al II-lea', 'Ludovic al XIII-lea'] },
  // m6-t9
  'h10m6-t9-1': { prompt: 'Asociază elementul obștii sătești cu descrierea.', left: ['vatra', 'pământurile arabile', 'pământurile nearabile'], right: ['spațiul pe care se construiau locuințele țăranilor', 'proprietate privată, transmisă prin moștenire', 'proprietate comună, folosită de fiecare membru al obștii', 'pământurile coloniștilor romani'] },
  'h10m6-t9-2': { prompt: 'În ce ani și-a retras împăratul Aurelian trupele din Dacia?', options: ['271–275', '101–106', '395–402', '476–493'] },
  'h10m6-t9-3': { prompt: 'Câte cete de neam erau, în majoritatea cazurilor, într-o obște sătească?', options: ['Între 7 și 12', 'Între 2 și 3', 'Circa 100', 'Exact 40'] },
  'h10m6-t9-4': { prompt: 'Ce exemplu de obște sătească, formată din 12 cete de neam și cu o durată de 900 de ani, este dat în manual?', options: ['Obștea ce a precedat satul Hansca (raionul Ialoveni)', 'Butuceni (Orhei)', 'Căpriana', 'Costești'] },
  'h10m6-t9-5': { prompt: 'Care dintre aceste principii erau respectate în obștea sătească? Alege toate variantele corecte.', options: ['teritorial', 'agrar', 'sclavagist', 'imperial'] },
  // m6-t10
  'h10m6-t10-1': { prompt: 'Asociază voievodul cu voievodatul lui, descris în Gesta Hungarorum.', left: ['Menumorut', 'Glad', 'Gelu'], right: ['Crișana, cetatea Bihor', 'Banat, cetatea Cuvin', 'spațiul intracarpatic, cetatea Dăbâca de lângă Cluj', 'valea râului Moldova, Baia'] },
  'h10m6-t10-2': { prompt: 'Ce izvor descrie cele trei voievodate existente în Transilvania în anul 896?', options: ['Gesta Hungarorum a unui cronicar anonim', 'Cântecul Nibelungilor', 'Cronica de la Kiev', 'Letopisețul lui Grigore Ureche'] },
  'h10m6-t10-3': { prompt: 'În timpul cărui rege Ungaria devine, începând cu anul 1000, foarte activă în direcția Transilvaniei?', options: ['Ștefan I', 'Bela al IV-lea', 'Andrei al II-lea', 'Ludovic de Anjou'] },
  'h10m6-t10-4': { prompt: 'Ce erau comitatele regale instalate de regii maghiari în secolele XII–XIII?', options: ['Formațiuni teritoriale cu caracter administrativ și militar', 'Mănăstiri', 'Bresle de negustori', 'Voievodate românești'] },
  'h10m6-t10-5': { prompt: 'Ce le-a permis voievodatelor românești să opună rezistență incursiunilor maghiarilor?', options: ['Organizarea militară puternică: cavalerie, arcași și cetăți', 'Alianța cu Roma', 'Ajutorul Bizanțului', 'Lipsa armatei la maghiari'] },
  // m6-t11
  'h10m6-t11-1': { prompt: 'În ce operă din secolul XII se menționează o țară românească la răsărit de Carpați, în frunte cu ducele Ramunc?', options: ['În „Cântecul Nibelungilor”', 'În „Cântecul lui Roland”', 'În Cronica de la Kiev', 'În Gesta Hungarorum'] },
  'h10m6-t11-2': { prompt: 'Ce izvor amintește de Țara Tiverților?', options: ['Cronica de la Kiev', 'Gesta Hungarorum', 'Letopisețul lui Ureche', 'O scrisoare a Papei'] },
  'h10m6-t11-3': { prompt: 'Cine i-a scris în anul 1234 lui Bela al Ungariei despre românii care primesc tainele „de la pseudoepiscopi”?', options: ['Papa Grigore al IX-lea', 'Regele Andrei al II-lea', 'Nicolae Iorga', 'Dragoș'] },
  'h10m6-t11-4': { prompt: 'Unde își avea reședința voievodatul din Valea Moldovei, în frunte cu Dragoș?', options: ['La Baia', 'La Suceava', 'La Iași', 'La Curtea de Argeș'] },
  'h10m6-t11-5': { prompt: 'Cine a transformat, în secolul XIII, orașele de pe litoralul Mării Negre în centre ale comerțului european?', options: ['Genovezii', 'Ungurii', 'Tătarii', 'Bizantinii'] },
  // m6-t12
  'h10m6-t12-1': { prompt: 'Cine a numit parcursul formării statelor românești „de la sat la stat”?', options: ['Nicolae Iorga', 'Grigore Ureche', 'Miron Costin', 'D. Cantemir'] },
  'h10m6-t12-2': { prompt: 'Asociază statul cu anul obținerii independenței față de Coroana ungară.', left: ['Țara Românească', 'Moldova'], right: ['1330', '1359', '1453'] },
  'h10m6-t12-3': { prompt: 'Asociază statul cu orientarea politicii lui externe.', left: ['Țara Românească', 'Moldova'], right: ['Ungaria', 'Polonia și Lituania', 'Bizanțul'] },
  'h10m6-t12-4': { prompt: 'Prezența a circa câte țări și voievodate o menționează sursele?', options: ['Circa 25', 'Circa 3', 'Circa 100', 'Circa 12'] },
  'h10m6-t12-5': { prompt: 'De ce a fost exclusă Transilvania din procesul de unificare politică a românilor?', options: ['Din cauza instaurării timpurii a dominației regilor ungari', 'Din cauza incursiunilor tătarilor', 'Din cauza lipsei populației românești', 'Din cauza războiului cu Bizanțul'] },
  // m6-t13
  'h10m6-t13-1': { prompt: 'Ce înseamnă „descălecat” în versiunea cronicărească a formării Moldovei și Țării Românești?', options: ['Popularea unui teritoriu liber', 'Răscoala împotriva tătarilor', 'Încoronarea la Roma', 'Unirea cu Transilvania'] },
  'h10m6-t13-2': { prompt: 'De la numele cui provin, potrivit letopisețului lui Grigore Ureche, numele râului și al Țării Moldovei?', options: ['De la cățeaua Molda, care a murit în apele râului', 'De la voievodul Dragoș', 'De la zimbru', 'De la satul Boureni'] },
  'h10m6-t13-3': { prompt: 'Unde a mutat Radu Negru scaunul, potrivit lui Anonymus Valachicus?', options: ['La Curtea de Argeș', 'La Suceava', 'La Baia', 'La Craiova'] },
  'h10m6-t13-4': { prompt: 'Ce era reprezentat pe stema Moldovei, invocată în legenda lui Dragoș?', options: ['Un cap de bour', 'Un vultur', 'Un leu', 'O lupoaică'] },
  'h10m6-t13-5': { prompt: 'Cine este eroul versiunii cronicii lui Ioan de Târnave despre întemeierea Moldovei?', options: ['Bogdan, voievodul românilor din Maramureș', 'Dragoș', 'Radu Negru', 'Basarab'] },
  // m7-t1
  'h10m7-t1-1': { prompt: 'Ce permitea asolamentul trienal?', options: ['Strângerea a două recolte în perioade diferite ale anului', 'Renunțarea la îngrășarea solului', 'Obținerea recoltelor de orez', 'Scutirea de zeciuială'] },
  'h10m7-t1-2': { prompt: 'Care inovații țin de revoluția agrară a Evului Mediu? Alege toate variantele corecte.', options: ['asolamentul trienal', 'plugul cu brăzdar de fier, roți și cormană', 'grapa', '„colierul” rigid pentru cai', 'asolamentul bienal'] },
  'h10m7-t1-3': { prompt: 'Cui îi plăteau țăranii dependenți aceste obligații?', left: ['renta', 'zeciuiala'], right: ['nobililor (feudalilor)', 'bisericii', 'împăratului roman'] },
  'h10m7-t1-4': { prompt: 'De ce, din secolul IX, calul a început să fie înhămat cu un „colier” rigid?', options: ['Pentru a nu-l sufoca', 'Pentru a alerga mai repede', 'Pentru a-l apăra de frig', 'Pentru că așa cerea biserica'] },
  'h10m7-t1-5': { prompt: 'Negustorii din ce orașe italiene aduceau produse orientale în Franța, Germania și Țările de Jos?', options: ['Din Veneția și Genova', 'Din Roma și Napoli', 'Din Florența și Milano', 'Din Ravenna și Pisa'] },
  // m7-t2
  'h10m7-t2-1': { prompt: 'Ce însemna dreptul de depozit de care profitau negustorii din Lvov?', options: ['Comercianții aflați în tranzit erau obligați să staționeze 14 zile și să-și expună mărfurile', 'Negustorii își păstrau mărfurile gratuit', 'Orașul îi plătea regelui impozit în mărfuri', 'Comerțul era permis doar din depozitele regelui'] },
  'h10m7-t2-2': { prompt: 'Ce mări legau căile comerciale la încrucișarea cărora se afla orașul Lvov?', options: ['Marea Neagră și Marea Baltică', 'Marea Mediterană și Marea Roșie', 'Marea Neagră și Marea Caspică', 'Marea Nordului și Marea Baltică'] },
  'h10m7-t2-3': { prompt: 'De ce comerțul cu negustorii din Lvov a avut mult de suferit după anul 1484?', options: ['Otomanii au cucerit Chilia și Cetatea Albă', 'Lvovul a ars', 'Moldova a interzis comerțul', 'A început Războiul de 100 de Ani'] },
  'h10m7-t2-4': { prompt: 'Unde trebuiau să plătească vamă negustorii din Lvov, potrivit privilegiului acordat de Mircea cel Bătrân în 1403?', options: ['La Târgoviște', 'La Suceava', 'La Brăila', 'La Chilia'] },
  'h10m7-t2-5': { prompt: 'Ce cumpărau din Moldova măcelarii din Lvov?', options: ['Vite', 'Vin', 'Sare', 'Miere'] },
  // m7-t3
  'h10m7-t3-1': { prompt: 'Ce drumuri legau Cetatea Albă și Chilia, prin Moldova, cu Lvovul?', options: ['Drumul tătăresc și drumul moldovenesc', 'Drumul Mătăsii', 'Drumul „de la varegi la greci”', 'Drumul regal'] },
  'h10m7-t3-2': { prompt: 'Negustorilor din ce oraș le-a acordat Vladislav Vlaicu un privilegiu comercial, la 20 ianuarie 1368?', options: ['Din Brașov', 'Din Lvov', 'Din Sibiu', 'Din Genova'] },
  'h10m7-t3-3': { prompt: 'Ce cereale se cultivau în Țările Române? Alege toate variantele corecte.', options: ['grâu', 'mei', 'orz', 'secară', 'cartofi'] },
  'h10m7-t3-4': { prompt: 'Care era, în mod tradițional, principala marfă de export a Țărilor Române?', options: ['Animalele', 'Cerealele', 'Vinul', 'Țesăturile'] },
  'h10m7-t3-5': { prompt: 'De ce construiau domnitorii hambare?', options: ['Cele mai importante dări erau constituite din cereale', 'Pentru a păstra armele', 'Pentru comerțul cu Genova', 'Pentru mănăstiri'] },
  // m7-t4
  'h10m7-t4-1': { prompt: 'Asociază partea contractului de vasalitate cu conținutul ei.', left: ['omagiul', 'învestitura'], right: ['jurământul de credință', 'acordarea pământului vasalului', 'plata zeciuielii'] },
  'h10m7-t4-2': { prompt: 'De la ce cuvânt provine termenul „feudalism” și ce înseamnă acesta?', options: ['feudum – „pământ”', 'feudum – „război”', 'dominus – „stăpân”', 'vassalus – „slugă”'] },
  'h10m7-t4-3': { prompt: 'Cum se numea dania funciară condiționată, acordată de senior vasalului în schimbul serviciului?', options: ['Beneficiu', 'Zeciuială', 'Rentă', 'Colonat'] },
  'h10m7-t4-4': { prompt: 'Asociază tipul de nobilime cu modul de obținere a titlului.', left: ['nobilimea de spadă', 'nobilimea de robă'], right: ['prin naștere', 'prin cumpărare', 'acordat de biserică'] },
  'h10m7-t4-5': { prompt: 'În ce trei părți împărțea societatea episcopul Adalbert (secolul XI)?', options: ['Unii se roagă, alții se luptă, alții muncesc', 'Patricieni, plebei, sclavi', 'Brahmani, kșatrya, șudra', 'Rege, boieri, țărani'] },
  // m7-t5
  'h10m7-t5-1': { prompt: 'Cum era numită țărănimea liberă?', left: ['în Moldova', 'în Țara Românească'], right: ['răzeși', 'moșneni (megieși)', 'hiloți'] },
  'h10m7-t5-2': { prompt: 'Câți locuitori aveau cele trei Țări Românești în secolele XIV–XVII?', options: ['Circa trei milioane', 'Circa 300 de mii', 'Circa 30 de milioane', 'Circa un milion'] },
  'h10m7-t5-3': { prompt: 'Ce grupuri etnice, alături de români, trăiau în Transilvania? Alege toate variantele corecte.', options: ['maghiarii', 'sașii', 'secuii', 'tătarii'] },
  'h10m7-t5-4': { prompt: 'Ce a stabilit Tripartitumul lui Werbőczy din 1517 în privința țăranilor?', options: ['Au fost legați pe veci de glia stăpânilor și obligați să muncească pentru aceștia o zi pe săptămână', 'Au primit dreptul la strămutare', 'Au fost scutiți de impozite', 'Au primit dreptul de a-l alege pe voievod'] },
  'h10m7-t5-5': { prompt: 'În ce grupuri se diviza boierimea în funcție de proprietatea funciară și de posturile deținute?', options: ['Mare (pani, jupani) și mică (curteni, viteji)', 'Nobilimea de spadă și nobilimea de robă', 'Patricieni și plebei', 'Tarabostes și comati'] },
  // m7-t6
  'h10m7-t6-1': { prompt: 'Asociază adunarea reprezentativă cu țara.', left: ['Statele Generale', 'Cortesurile', 'Parlamentul', 'Sejmul'], right: ['Franța', 'Spania', 'Anglia', 'Polonia', 'Bizanțul'] },
  'h10m7-t6-2': { prompt: 'Cine a fost primul monarh occidental căruia i s-a atribuit un caracter de sacralitate, ca reprezentant al lui Dumnezeu pe Pământ?', options: ['Pepin cel Scurt', 'Carol cel Mare', 'Clovis', 'Ludovic al XIV-lea'] },
  'h10m7-t6-3': { prompt: 'Ce document din 1215 garanta că niciun om liber nu va fi reținut decât în urma judecății legiuite de către egalii lui?', options: ['Magna Charta Libertatum', 'Dictatus Papae', 'Tripartitumul', 'Tratatul de la Verdun'] },
  'h10m7-t6-4': { prompt: 'De ce, până în secolul XI, autoritatea puterii centrale era mai mult simbolică?', options: ['Din cauza dezvoltării relațiilor de vasalitate: „vasalul vasalului meu nu-mi este vasal”', 'Din cauza lipsei regelui', 'Din cauza puterii Senatului', 'Din cauza incursiunilor arabe'] },
  'h10m7-t6-5': { prompt: 'Ce rol avea Sfatul monarhului?', options: ['Consultativ: decizia finală îi aparținea regelui', 'Legislativ', 'Judecătoresc, cu hotărâri obligatorii pentru rege', 'Militar'] },
  // m7-t7
  'h10m7-t7-1': { prompt: 'Aranjează evenimentele în ordine cronologică.', items: ['Marea Schismă', 'Dictatus Papae al lui Grigore al VII-lea', 'Henric al IV-lea la Canossa', 'Concordatul de la Worms'] },
  'h10m7-t7-2': { prompt: 'Între cine s-a dus lupta pentru învestitură?', options: ['Între Papa Grigore al VII-lea și împăratul german Henric al IV-lea', 'Între papă și patriarhul de la Constantinopol', 'Între Franța și Anglia', 'Între Carol cel Mare și saxoni'] },
  'h10m7-t7-3': { prompt: 'Ce a stabilit Concordatul de la Worms din 1122?', options: ['Papa este singurul care numește episcopii și le oferă însemnele puterii spirituale', 'Împăratul îi numește pe papi', 'Divizarea Bisericii în catolică și ortodoxă', 'Începutul cruciadelor'] },
  'h10m7-t7-4': { prompt: 'Când a avut loc Marea Schismă – ruptura dintre Biserica Catolică și cea Ortodoxă?', options: ['La 16 iulie 1054', 'La 25 decembrie 800', 'În 1204', 'În 313'] },
  'h10m7-t7-5': { prompt: 'Ce mănăstire a fost numită de Mihai Eminescu „Ierusalimul neamului românesc”?', options: ['Putna', 'Căpriana', 'Voroneț', 'Neamț'] },
  // m7-t8
  'h10m7-t8-1': { prompt: 'Asociază dregătoria din Sfatul domnesc cu funcția ei.', left: ['logofătul', 'vistierul', 'spătarul', 'vornicul'], right: ['șeful cancelariei', 'administratorul vistieriei', 'comandantul cavaleriei domnești', 'conducătorul curții domnești', 'mitropolitul'] },
  'h10m7-t8-2': { prompt: 'Asociază dinastia domnească cu statul.', left: ['Basarabii', 'Mușatinii'], right: ['Țara Românească', 'Moldova', 'Transilvania'] },
  'h10m7-t8-3': { prompt: 'Ce însemna particula „Io” din titlul domnitorului?', options: ['„Cel ales de Dumnezeu”', '„Primul între egali”', '„Marele voievod”', '„Fiul cerurilor”'] },
  'h10m7-t8-4': { prompt: 'Cine a purtat primul titlul de mare voievod?', options: ['Basarab I', 'Mircea cel Bătrân', 'Ștefan cel Mare', 'Bogdan I'] },
  'h10m7-t8-5': { prompt: 'Unde se afla reședința domnească a Moldovei?', options: ['La Suceava', 'La Târgoviște', 'La Baia', 'La Iași'] },
  // m7-t9
  'h10m7-t9-1': { prompt: 'Asociază dinastia engleză cu simbolul de pe blazonul ei.', left: ['York', 'Lancaster'], right: ['trandafirul alb', 'trandafirul roșu', 'crinul'] },
  'h10m7-t9-2': { prompt: 'Cum s-a încheiat Războiul celor Două Roze?', options: ['Henric al VII-lea Tudor l-a învins pe Richard al III-lea la Bosworth, iar dinastiile s-au unit printr-o căsătorie', 'Cu victoria casei York și execuția tuturor membrilor casei Lancaster', 'Cu cucerirea Angliei de către Franța', 'Cu crearea unei republici'] },
  'h10m7-t9-3': { prompt: 'În ce an a început Războiul de 100 de Ani?', options: ['1337', '1455', '1066', '1453'] },
  'h10m7-t9-4': { prompt: 'Între cine s-a purtat războiul din Franța din anii 1562–1598?', options: ['Între catolici și calviniști (hughenoți)', 'Între casele York și Lancaster', 'Între Franța și Anglia', 'Între papă și împărat'] },
  'h10m7-t9-5': { prompt: 'Pe ce temei pretindea regele Angliei Eduard al III-lea tronul Franței?', options: ['Mama lui era fiica regelui francez Filip al IV-lea cel Frumos', 'Cucerise Parisul', 'Fusese ales de Statele Generale', 'Așa hotărâse papa'] },
  // m7-t10
  'h10m7-t10-1': { prompt: 'Aranjează evenimentele în ordine cronologică.', items: ['Mahomed fuge la Medina', 'Arabii ajung în Spania', 'Bătălia de la Poitiers', 'Conciliul de la Clermont', 'Cruciații cuceresc Ierusalimul'] },
  'h10m7-t10-2': { prompt: 'Cine a oprit înaintarea musulmanilor în lupta de la Poitiers, în anul 732?', options: ['Francii conduși de Carol Martel', 'Bizantinii conduși de Iustinian', 'Goții', 'Cruciații'] },
  'h10m7-t10-3': { prompt: 'Care papă a lansat, la Conciliul de la Clermont (1095), îndemnul de eliberare a Ierusalimului?', options: ['Urban al II-lea', 'Grigore al VII-lea', 'Leon al IX-lea', 'Grigore al IX-lea'] },
  'h10m7-t10-4': { prompt: 'Cine a fost întemeietorul religiei islamice?', options: ['Mahomed', 'Califul Omar', 'Carol Martel', 'Saladin'] },
  'h10m7-t10-5': { prompt: 'Ce realizări ale culturii arabe sunt numite în manual? Alege toate variantele corecte.', options: ['algebra și cifrele arabe', 'intervențiile chirurgicale cu anestezie', 'primele farmacii și spitale', '„O mie și una de nopți”', 'Corpus Iuris Civilis'] },
  // m8-t1
  'h10m8-t1-1': { prompt: 'În ce ani a domnit Mircea cel Bătrân în Țara Românească?', options: ['1386–1418', '1457–1504', '1593–1601', '1310–1352'] },
  'h10m8-t1-2': { prompt: 'Cu cine a încheiat Țara Românească tratatul de la Radom, la 10 decembrie 1389?', options: ['Cu Vladislav Jagello, regele Poloniei', 'Cu Sigismund, regele Ungariei', 'Cu sultanul Baiazid', 'Cu Alexandru cel Bun'] },
  'h10m8-t1-3': { prompt: 'Ce s-a constituit prin tratatul încheiat de Mircea cel Bătrân cu regele Ungariei la Brașov, la 7 martie 1395?', options: ['Prima alianță antiotomană din sud-estul Europei', 'Liga Sfântă', 'O alianță cu Moscova', 'Pacea cu Poarta'] },
  'h10m8-t1-4': { prompt: 'În ce mănăstiri a desfășurat Mircea cel Bătrân o intensă activitate culturală? Alege toate variantele corecte.', options: ['Cozia', 'Tismana', 'Dealul', 'Putna', 'Căpriana'] },
  'h10m8-t1-5': { prompt: 'Ce a atras reacția Imperiului Otoman împotriva lui Mircea cel Bătrân?', options: ['Includerea Dobrogei în Țara Românească și ajutorul acordat creștinilor la Kosovopolje (1389)', 'Alianța cu Moscova', 'Construirea Mănăstirii Putna', 'Refuzul de a plăti tribut Poloniei'] },
  // m8-t2
  'h10m8-t2-1': { prompt: 'Aranjează în ordine evenimentele luptei antiotomane.', items: ['Campania cea lungă', 'Pacea de la Seghedin', 'Bătălia de la Varna', 'Bătălia de la Kosovopolje', 'Apărarea Belgradului'] },
  'h10m8-t2-2': { prompt: 'Cum s-a încheiat bătălia de la Varna din 10 noiembrie 1444?', options: ['Cu înfrângerea oastei creștine și moartea regelui Ungariei', 'Cu victoria lui Iancu de Hunedoara', 'Cu cucerirea Adrianopolului', 'Cu o pace pentru zece ani'] },
  'h10m8-t2-3': { prompt: 'Cine l-a numit pe Iancu de Hunedoara, după victoria de la Belgrad, „atletul cel mai puternic, singurul, al lui Hristos”?', options: ['Papa Calixt al III-lea', 'Papa Eugen al IV-lea', 'Regele Matei Corvin', 'Ștefan cel Mare'] },
  'h10m8-t2-4': { prompt: 'Ce cuvinte sunt încrustate pe sarcofagul lui Iancu de Hunedoara din Alba Iulia?', options: ['„S-a stins lumina lumii”', '„Atletul lui Hristos”', '„Zidul creștinătății”', '„Părintele Europei”'] },
  'h10m8-t2-5': { prompt: 'Ce s-a întâmplat cu pacea de la Seghedin (iulie 1444)?', options: ['A fost denunțată la insistențele papalității', 'A durat zece ani', 'A fost semnată de Ștefan cel Mare', 'A dus la o alianță cu Poarta'] },
  // m8-t3
  'h10m8-t3-1': { prompt: 'Al cui tată a fost Iancu de Hunedoara?', options: ['Al regelui Ungariei Matei Corvin', 'Al lui Vlad Țepeș', 'Al lui Ștefan cel Mare', 'Al lui Mihai Viteazul'] },
  'h10m8-t3-2': { prompt: 'Ce scop avea Ordinul Dragonului, al cărui cavaler era tatăl lui Vlad Țepeș?', options: ['Oprirea expansiunii otomanilor în Europa', 'O cruciadă la Ierusalim', 'Paza papei', 'Lupta cu tătarii'] },
  'h10m8-t3-3': { prompt: 'Ce rudă îi era Vlad Țepeș lui Mircea cel Bătrân?', options: ['Nepot (de bunic)', 'Fiu', 'Văr', 'Ginere'] },
  'h10m8-t3-4': { prompt: 'Cum apreciază manualul romanul „Dracula” al lui Bram Stoker?', options: ['Ca pură ficțiune', 'Ca izvor veridic', 'Ca letopiseț din secolul XV', 'Ca document al Ordinului Dragonului'] },
  'h10m8-t3-5': { prompt: 'În ce iarnă a distrus Vlad Țepeș toate fortificațiile otomane de la Dunăre?', options: ['1461–1462', '1443–1444', '1475–1476', '1594–1595'] },
  // m8-t4
  'h10m8-t4-1': { prompt: 'În ce an a urcat Ștefan cel Mare pe tronul Moldovei?', options: ['1457', '1453', '1400', '1504'] },
  'h10m8-t4-2': { prompt: 'Ce cetăți a întărit Ștefan cel Mare? Alege toate variantele corecte.', options: ['Chilia', 'Neamț', 'Orhei', 'Soroca', 'Târgoviște'] },
  'h10m8-t4-3': { prompt: 'Cine a devenit baza „oștii mari” a lui Ștefan cel Mare?', options: ['Micii proprietari de pământ (răzeșii)', 'Mercenarii străini', 'Marii boieri', 'Cavaleria tătară'] },
  'h10m8-t4-4': { prompt: 'Tradiția îi atribuie lui Ștefan 44 de biserici. Câte zidiri sunt cunoscute în mod cert?', options: ['32', '44', '12', '60'] },
  'h10m8-t4-5': { prompt: 'Cui i-a încredințat Ștefan conducerea administrativ-judecătorească a ținuturilor?', options: ['Pârcălabilor de cetăți', 'Mitropoliților', 'Negustorilor străini', 'Vornicilor'] },
  // m8-t5
  'h10m8-t5-1': { prompt: 'Cu cine s-a căsătorit Elena, fiica lui Ștefan cel Mare?', options: ['Cu Ivan Ivanovici (cel Tânăr), fiul lui Ivan al III-lea', 'Cu Ivan al III-lea', 'Cu Vasile al III-lea', 'Cu regele Poloniei'] },
  'h10m8-t5-2': { prompt: 'Sub influența cui Ivan al III-lea l-a numit cneaz, în 1502, pe Vasile în locul lui Dimitrie?', options: ['A Sofiei Paleolog', 'A Elenei Voloșanca', 'A hanului Crimeei', 'A lui Ștefan cel Mare'] },
  'h10m8-t5-3': { prompt: 'Aranjează în ordine evenimentele din viața Elenei Voloșanca.', items: ['Logodna la Suceava', 'Nunta la Moscova', 'Încoronarea fiului ei Dimitrie', 'Întemnițarea', 'Moartea Elenei'] },
  'h10m8-t5-4': { prompt: 'Ce scop politic urmărea acest mariaj?', options: ['O alianță între Moldova și Moscova în contextul expansiunii otomane', 'Alipirea Moldovei la Moscova', 'O alianță împotriva Poloniei', 'Obținerea tronului bizantin'] },
  'h10m8-t5-5': { prompt: 'Unde a fost înmormântată Elena Voloșanca?', options: ['La Mănăstirea Voznesenskaia', 'La Mănăstirea Putna', 'La Suceava', 'La Kiev'] },
  // m8-t6
  'h10m8-t6-1': { prompt: 'Ce s-a întâmplat la 29 august 1526, în bătălia de la Mohács?', options: ['Soliman Magnificul a zdrobit oastea ungară', 'Mihai Viteazul i-a învins pe turci', 'Turcii au cucerit Constantinopolul', 'Ștefan cel Mare i-a învins pe unguri'] },
  'h10m8-t6-2': { prompt: 'Ce tratat politic și de diplomație i-a dedicat fiului său domnitorul Neagoe Basarab?', options: ['„Învățăturile lui Neagoe Basarab către fiul său Teodosie”', '„Letopisețul Țării Moldovei”', '„Descrierea Moldovei”', '„Istoria secretă”'] },
  'h10m8-t6-3': { prompt: 'Asociază categoria de teritorii din concepția otomană cu semnificația ei.', left: ['Casa Islamului', 'Casa Războiului', 'Casa Păcii'], right: ['teritoriile care aparțineau imperiului', 'teritoriile care urmau a fi cucerite', 'teritoriile dobândite prin tratate cu obligații reciproce', 'teritoriile Habsburgilor'] },
  'h10m8-t6-4': { prompt: 'Cine a fost primul domn al Țării Românești impus la tron direct de turci?', options: ['Mircea Ciobanul', 'Neagoe Basarab', 'Radu de la Afumați', 'Radu cel Mare'] },
  'h10m8-t6-5': { prompt: 'De numele cărui domnitor este legată ctitorirea bisericii de la Curtea de Argeș?', options: ['Neagoe Basarab', 'Mircea cel Bătrân', 'Mihai Viteazul', 'Vlad Țepeș'] },
  // m8-t7
  'h10m8-t7-1': { prompt: 'În ce an a urcat Mihai Viteazul pe tronul Țării Românești?', options: ['1593', '1600', '1595', '1611'] },
  'h10m8-t7-2': { prompt: 'Cine făcea parte din alianța antiotomană Liga Sfântă? Alege toate variantele corecte.', options: ['Statul Papal', 'Spania', 'Austria', 'Transilvania', 'Polonia'] },
  'h10m8-t7-3': { prompt: 'De ce tratatul de la Alba Iulia (20 mai 1595) îl dezavantaja pe Mihai Viteazul?', options: ['Îl transforma în vasal al principelui Transilvaniei Sigismund Báthory', 'Ceda Dobrogea turcilor', 'Interzicea ortodoxia', 'Îl făcea vasal al Poloniei'] },
  'h10m8-t7-4': { prompt: 'Cu ce a declanșat Mihai Viteazul lupta antiotomană la 13 noiembrie 1594?', options: ['Cu lichidarea creditorilor levantini și a garnizoanelor otomane din București', 'Cu cucerirea Belgradului', 'Cu înfrângerea tătarilor la Putineiu', 'Cu intrarea în Alba Iulia'] },
  'h10m8-t7-5': { prompt: 'Ce a făcut marele vizir Ferhad Pașa la 14 mai 1595?', options: ['A abolit autonomia celor două state românești, declarându-le provincii ale Porții', 'A încheiat pace cu Mihai', 'L-a recunoscut pe Mihai ca domnitor', 'A restituit Dobrogea'] },
  // m8-t8
  'h10m8-t8-1': { prompt: 'Aranjează evenimentele în ordine.', items: ['Bătălia de la Șelimbăr', 'Intrarea lui Mihai în Alba Iulia', 'Pătrunderea lui Mihai în Moldova', 'Bătălia de la Mirăslău'] },
  'h10m8-t8-2': { prompt: 'Cu ce a echivalat înfrângerea de la Mirăslău din 18 septembrie 1600?', options: ['Cu pierderea Transilvaniei', 'Cu pierderea Țării Românești', 'Cu unirea celor trei țări', 'Cu moartea lui Mihai'] },
  'h10m8-t8-3': { prompt: 'Asupra cui a obținut victorie Mihai Viteazul în bătălia de la Șelimbăr (1599)?', options: ['Asupra lui Andrei Báthory', 'Asupra lui Ieremia Movilă', 'Asupra lui Ferhad Pașa', 'Asupra generalului Basta'] },
  'h10m8-t8-4': { prompt: 'Ce măsuri a luat Mihai Viteazul pentru consolidarea Unirii? Alege toate variantele corecte.', options: ['a acordat înlesniri preoților și iobagilor români', 'a construit o biserică ortodoxă românească la Alba Iulia', 'a adoptat aceeași stemă', 'a emis acte și în limba română', 'a mutat capitala la Constantinopol'] },
  'h10m8-t8-5': { prompt: 'A cui oaste l-a readus pe tronul Moldovei pe Ieremia Movilă?', options: ['A hatmanului polon Zamoyski', 'A generalului Basta', 'A lui Sigismund Báthory', 'A hanului Crimeei'] },
  // m8-t9
  'h10m8-t9-1': { prompt: 'Cine ajungeau tot mai des domni în Țările Române după moartea lui Mihai Viteazul?', options: ['Greci numiți de la Istanbul', 'Magnați polonezi', 'Generali habsburgici', 'Țărani aleși'] },
  'h10m8-t9-2': { prompt: 'Ca vasal al cui a fost învestit pe tronul Țării Românești Radu Șerban, susținut de boierii Buzești?', options: ['Al Casei de Austria (Habsburgii)', 'Al Poloniei', 'Al Porții', 'Al Transilvaniei'] },
  'h10m8-t9-3': { prompt: 'Ce a obținut principele Transilvaniei Gabriel Bethlen la 1 iulie 1614, în schimbul plății tributului?', options: ['Un ahidname de la sultan', 'Coroana Ungariei', 'Moldova', 'Titlul „atletul lui Hristos”'] },
  'h10m8-t9-4': { prompt: 'Până la ce sumă a crescut tributul Transilvaniei în anul 1658?', options: ['Până la 40 de mii de galbeni', 'Până la 15 mii de galbeni', 'Până la 92 de mii de galbeni', 'Până la 400 de mii de florini'] },
  'h10m8-t9-5': { prompt: 'Pe cine l-a înscăunat Poarta în Moldova în anul 1611?', options: ['Pe Ștefan Tomșa al II-lea', 'Pe Radu Mihnea', 'Pe Simion Movilă', 'Pe Gabriel Báthory'] },
  // m9-t1
  'h10m9-t1-1': { prompt: 'Interacțiunea căror trei elemente de bază a format cultura medievală occidentală? Alege toate variantele corecte.', options: ['creștinismul', 'moștenirea Antichității', 'spiritualitatea lumii barbare (celto-germanice)', 'islamul', 'hinduismul'] },
  'h10m9-t1-2': { prompt: 'Cine a descris, în lucrarea „Despre căsătoria lui Mercurius cu Filologia”, sistemul celor șapte arte liberale?', options: ['Martianus Capella', 'Tertulian', 'Aureliu Augustin', 'Boethius'] },
  'h10m9-t1-3': { prompt: 'Al cui poem a fost adaptat în imnul studențesc „Gaudeamus”?', options: ['Al goliarzilor (vaganților) – poeți rătăcitori', 'Al călugărilor de la Cluny', 'Al împăraților bizantini', 'Al trubadurilor din Provența'] },
  'h10m9-t1-4': { prompt: 'Asociază instituția de învățământ din Bizanț cu orașul.', left: ['Școala de drept', 'Școala de medicină', 'Academia (până în anul 529)'], right: ['Beirut', 'Alexandria', 'Atena', 'Roma'] },
  'h10m9-t1-5': { prompt: 'În ce limbă se realiza învățământul în Occidentul medieval?', options: ['În latină', 'În greacă', 'În franceză', 'În slavonă'] },
  // m9-t2
  'h10m9-t2-1': { prompt: 'Cum se numea universitatea medievală, matricea celei moderne?', options: ['Studium generale', 'Collegium', 'Auditorium', 'Liceu'] },
  'h10m9-t2-2': { prompt: 'Ce facultăți „superioare” existau în universitatea medievală? Alege toate variantele corecte.', options: ['teologia', 'medicina', 'dreptul', 'retorica', 'arta militară'] },
  'h10m9-t2-3': { prompt: 'În ce an a fost fondată Universitatea Oxford?', options: ['1167', '1088', '1229', '1453'] },
  'h10m9-t2-4': { prompt: 'Cum puteau obține tinerii de 15–16 ani titlul de bacalaureat?', options: ['Susținând un examen după doi ani de studii', 'Cumpărându-l de la rector', 'Făcând serviciul militar', 'Prin naștere'] },
  'h10m9-t2-5': { prompt: 'Ce le conferea universităților din secolul XIII un caracter internațional?', options: ['Studiile se făceau în limba latină', 'Erau finanțate de papă', 'Erau gratuite', 'În ele învățau doar călugări'] },
  // m9-t3
  'h10m9-t3-1': { prompt: 'Asociază autorul de literatură în limba slavonă cu opera sau funcția lui.', left: ['Filotei Monahul', 'Grigore Țamblac', 'Gavriil Protul'], right: ['logofăt al lui Mircea cel Bătrân', 'creator de hagiografii', 'panegiricul lui Neagoe Basarab', 'Letopisețul Țării Moldovei'] },
  'h10m9-t3-2': { prompt: 'Ce este considerat astăzi, potrivit lui Constantin C. Giurescu, printre capodoperele artei europene?', options: ['Picturile exterioare ale ctitoriilor moldovenești din secolul al XVI-lea', 'Columna lui Traian', 'Castelul Huniazilor', 'Biserica Neagră din Brașov'] },
  'h10m9-t3-3': { prompt: 'Despre ce lăcaș scria cu admirație călătorul Paul de Alep (1655)?', options: ['Despre Mănăstirea Curtea de Argeș', 'Despre Catedrala Sfânta Sofia', 'Despre catedrala din Aachen', 'Despre Mănăstirea Putna'] },
  'h10m9-t3-4': { prompt: 'Care este, potrivit manualului, cea mai importantă lucrare în limba slavonă?', options: ['„Învățăturile lui Neagoe Basarab către fiul său Teodosie”', '„Cântecul lui Roland”', '„Miorița”', '„Descrierea Moldovei”'] },
  'h10m9-t3-5': { prompt: 'Ce a devenit, mai ales din secolele XIII–XIV, materialul pentru operele de artă?', options: ['Piatra', 'Lemnul', 'Lutul', 'Bronzul'] },
  // m9-t4
  'h10m9-t4-1': { prompt: 'Ce stiluri arhitecturale specific românești sunt numite în manual? Alege toate variantele corecte.', options: ['moldovenesc', 'muntenesc', 'brâncovenesc', 'romanic', 'baroc'] },
  'h10m9-t4-2': { prompt: 'Ce cetate este cunoscută ca nefiind cucerită niciodată, deși a fost asediată de 15 ori?', options: ['Făgăraș', 'Suceava', 'Hotin', 'Tighina'] },
  'h10m9-t4-3': { prompt: 'Cine a construit Cetatea Sucevei, fortificată peste aproape o sută de ani de Ștefan cel Mare?', options: ['Petru I Mușat', 'Alexandru cel Bun', 'Bogdan I', 'Mircea cel Bătrân'] },
  'h10m9-t4-4': { prompt: 'Asociază stilul cu monumentul.', left: ['stilul bizantin', 'stilul gotic'], right: ['biserica Sfântul Nicolae Domnesc din Curtea de Argeș', 'Biserica Neagră din Brașov', 'Mănăstirea Putna'] },
  'h10m9-t4-5': { prompt: 'Care dintre aceste cetăți se aflau în Moldova? Alege toate variantele corecte.', options: ['Neamț', 'Suceava', 'Hotin', 'Tighina', 'Bran'] },
  // m9-t5
  'h10m9-t5-1': { prompt: 'Din ce an datează prima mențiune documentară a Căprianei?', options: ['1420', '1429', '1471', '1698'] },
  'h10m9-t5-2': { prompt: 'Ce domnitor i-a acordat Căprianei, în 1429, statutul de mănăstire domnească?', options: ['Alexandru cel Bun', 'Ștefan cel Mare', 'Petru Rareș', 'Vasile Lupu'] },
  'h10m9-t5-3': { prompt: 'Cărei mănăstiri i-a fost închinată Căpriana în 1698?', options: ['Mănăstirii Zografu de pe Muntele Athos', 'Mănăstirii Putna', 'Mănăstirii Neamț', 'Lavrei Pecerska din Kiev'] },
  'h10m9-t5-4': { prompt: 'Ce domnitor a realizat, potrivit cronicii lui Grigore Ureche, ample lucrări de restaurare la Căpriana, refăcând biserica?', options: ['Petru Rareș', 'Ștefan cel Mare', 'Alexandru Lăpușneanu', 'Alexandru cel Bun'] },
  'h10m9-t5-5': { prompt: 'Ce hram avea prima biserică din piatră a Căprianei?', options: ['Adormirea Maicii Domnului', 'Sfântul Nicolae', 'Sfântul Andrei', 'Înălțarea Domnului'] },
  // m9-t6
  'h10m9-t6-1': { prompt: 'Ce capodopere ale creației populare sunt numite în manual drept exemple ale dăinuirii noastre ca popor? Alege toate variantele corecte.', options: ['„Miorița”', '„Meșterul Manole”', '„Soarele și Luna”', '„Toma Alimoș”', '„Cântecul Nibelungilor”'] },
  'h10m9-t6-2': { prompt: 'În ce constă, potrivit manualului, unicitatea poziției românilor?', options: ['Sunt singurii creștini ortodocși printre popoarele latine și singurul popor latin în spațiul ortodox', 'Sunt singurul popor fără stat', 'Sunt singurul popor slav de la Dunăre', 'Sunt singurul popor din Europa care a adoptat islamul'] },
  'h10m9-t6-3': { prompt: 'În ce tradiție s-a integrat pictura medievală românească?', options: ['Bizantină', 'Gotică', 'Renascentistă', 'Arabă'] },
  'h10m9-t6-4': { prompt: 'Ce a imprimat o neobișnuită vitalitate culturii populare a românilor?', options: ['Caracterul rural al comunităților românești', 'Influența orașelor', 'Influența Imperiului Otoman', 'Universitățile'] },
  'h10m9-t6-5': { prompt: 'Cu ce cuvinte intră în biserică, potrivit manualului, orice locuitor al acestui pământ?', options: ['„Te rog de mă iartă!”', '„Slavă Domnului!”', '„Doamne, miluiește!”', '„Amin!”'] },
  // m9-t7
  'h10m9-t7-1': { prompt: 'Ce baladă populară este numită în manual o capodoperă a literaturii române?', options: ['„Miorița”', '„Iliada”', '„Cântecul lui Roland”', '„Epopeea lui Ghilgameș”'] },
  'h10m9-t7-2': { prompt: 'Asociază termenul din tradiția de nuntă cu semnificația lui.', left: ['zestre', 'naș'], right: ['averea pe care mireasa o aduce la căsătorie', 'nașul de cununie, părintele spiritual al mirilor', 'bărbatul care se căsătorește'] },
  'h10m9-t7-3': { prompt: 'Care dintre aceste dansuri sunt numite în manual printre cele mai cunoscute la sărbătorile de azi? Alege toate variantele corecte.', options: ['Hora', 'Sârba', 'Bătuta', 'Alunelul', 'Valsul'] },
  'h10m9-t7-4': { prompt: 'Ce lucrare a lui Dimitrie Cantemir este propusă pentru cercetarea tradițiilor de nuntă?', options: ['„Descrierea Moldovei”', '„Letopisețul Țării Moldovei”', '„Învățături către fiu”', '„Gesta Hungarorum”'] },
  'h10m9-t7-5': { prompt: 'Ce amenință astăzi, potrivit manualului, tradițiile vieții satului?', options: ['Asaltul nivelator al civilizației contemporane', 'Războaiele', 'Epidemiile', 'Interdicțiile autorităților'] },
  // m10-t1
  'h10m10-t1-1': { prompt: 'Unde au fost înființate primele bănci (la Genova, Siena și Florența)?', options: ['În Italia', 'În Țările de Jos', 'În Anglia', 'În Germania'] },
  'h10m10-t1-2': { prompt: 'În cadrul căror asociații își dezvoltau meșteșugarii activitățile?', options: ['Al breslelor', 'Al obștilor sătești', 'Al universităților', 'Al mănăstirilor'] },
  'h10m10-t1-3': { prompt: 'Ce reprezintă, potrivit manualului, stadiul inițial de acumulare a capitalului?', options: ['Apariția manufacturilor și a băncilor', 'Cruciadele', 'Fărâmițarea feudală', 'Introducerea zeciuielii'] },
  'h10m10-t1-4': { prompt: 'În ce țări s-a dezvoltat mai ales comerțul maritim în secolul XVI? Alege toate variantele corecte.', options: ['Anglia', 'Franța', 'Țările de Jos', 'Moldova', 'Polonia'] },
  'h10m10-t1-5': { prompt: 'În ce țară au câștigat teren, la începutul secolului XVI, noile relații economice și sociale, apropiind revoluția industrială?', options: ['În Olanda', 'În Spania', 'În Imperiul Otoman', 'În Polonia'] },
  // m10-t2
  'h10m10-t2-1': { prompt: 'Asociază navigatorul cu realizarea lui.', left: ['Bartolomeo Diaz', 'Vasco da Gama', 'Cristofor Columb', 'Fernando Magellan'], right: ['Capul Bunei Speranțe', 'drumul maritim spre India', 'descoperirea Americii', 'expediția în jurul lumii', 'Polul Nord'] },
  'h10m10-t2-2': { prompt: 'Cu ce caravele a plecat Columb în „căutarea Indiei”? Alege toate variantele corecte.', options: ['„Pinta”', '„Santa Maria”', '„Niña”', '„Victoria”'] },
  'h10m10-t2-3': { prompt: 'Ce corabie, ușor de manevrat datorită forței vântului, a fost creată în anul 1440?', options: ['Caravela', 'Galera', 'Trirema', 'Drakkarul'] },
  'h10m10-t2-4': { prompt: 'De ce au început europenii să caute un nou drum maritim spre India?', options: ['Ocuparea centrelor comerciale și a porturilor mediteraneene de către turci a blocat căile comerciale', 'Drumul Mătăsii a fost închis de chinezi', 'Așa a cerut Marco Polo', 'Europenilor li s-a interzis comerțul cu arabii'] },
  'h10m10-t2-5': { prompt: 'Aranjează expedițiile în ordine cronologică.', items: ['Bartolomeo Diaz ajunge la Capul Bunei Speranțe', 'Columb descoperă America', 'Vasco da Gama ajunge în India', 'Expediția lui Magellan în jurul lumii'] },
  // m10-t3
  'h10m10-t3-1': { prompt: 'Asociază autorul din epoca Renașterii cu opera lui.', left: ['Dante Alighieri', 'Giovanni Boccaccio', 'François Rabelais', 'Miguel de Cervantes'], right: ['„Divina comedie”', '„Decameronul”', '„Gargantua și Pantagruel”', '„Don Quijote”', '„Hamlet”'] },
  'h10m10-t3-2': { prompt: 'În ce țară s-a produs inițial tranziția spre Renaștere?', options: ['În Italia', 'În Franța', 'În Anglia', 'În Țările de Jos'] },
  'h10m10-t3-3': { prompt: 'Ce a pus Umanismul în centrul preocupărilor sale?', options: ['Omul, interesele lui, încrederea în puterea și virtutea sa', 'Viața de apoi', 'Puterea papei', 'Arta militară'] },
  'h10m10-t3-4': { prompt: 'Împotriva cui era îndreptat Umanismul, născut în secolul al XIV-lea?', options: ['Împotriva sistemului feudal și a învățăturii scolastice', 'Împotriva Reformei', 'Împotriva tiparului', 'Împotriva descoperirilor geografice'] },
  'h10m10-t3-5': { prompt: 'Ce invenție a permis răspândirea accelerată a ideilor umaniștilor?', options: ['Tiparul lui Johann Gutenberg', 'Busola lui Marco Polo', 'Caravela', 'Hârtia lui Cai Lin'] },
  // m10-t4
  'h10m10-t4-1': { prompt: 'Asociază cărturarul cu lucrarea lui.', left: ['Grigore Ureche', 'Miron Costin', 'Dimitrie Cantemir'], right: ['„Letopisețul Țării Moldovei” (până în 1595)', '„De neamul moldovenilor, din ce țară au ieșit strămoșii lor”', '„Istoria creșterii și descreșterii Imperiului Otoman”', '„Decameronul”'] },
  'h10m10-t4-2': { prompt: 'Al cărei academii a fost membru de onoare Dimitrie Cantemir?', options: ['Al Academiei din Berlin', 'Al Academiei din Paris', 'Al Academiei din Atena', 'Al Academiei de Arte din Sankt Petersburg'] },
  'h10m10-t4-3': { prompt: 'Cui îi aparțin cuvintele „De la Râm ne tragem și cu a lor cuvinte ni-i mestecat graiul”?', options: ['Lui Grigore Ureche', 'Lui Ion Neculce', 'Lui Nicolae Milescu-Spătaru', 'Lui Mihai Eminescu'] },
  'h10m10-t4-4': { prompt: 'Al cui letopiseț l-a continuat Ion Neculce, mare hatman în timpul lui Dimitrie Cantemir?', options: ['Al lui Miron Costin', 'Al lui Grigore Ureche', 'Al lui Dimitrie Cantemir', 'Analele de la Putna'] },
  'h10m10-t4-5': { prompt: 'Care dintre acești cărturari a călătorit neobosit prin Europa și Asia, întreținând o bogată corespondență diplomatică?', options: ['Nicolae Milescu-Spătaru', 'Grigore Ureche', 'Miron Costin', 'Ion Neculce'] },
  // m10-t5
  'h10m10-t5-1': { prompt: 'Împotriva cui erau îndreptate cele 95 de teze ale lui Martin Luther (1517)?', options: ['Împotriva indulgențelor', 'Împotriva tiparului', 'Împotriva turcilor', 'Împotriva calvinismului'] },
  'h10m10-t5-2': { prompt: 'Pe ce idee era axat protestantismul lui Luther?', options: ['Izbăvirea pornește din credință și harul lui Dumnezeu, iar preotul nu este necesar ca intermediar', 'Izbăvirea poate fi cumpărată prin indulgență', 'Papa este o instituție divină', 'Biserica trebuie să fie mai presus de stat'] },
  'h10m10-t5-3': { prompt: 'Unde s-a conturat calvinismul la mijlocul secolului XVI?', options: ['La Geneva', 'La Wittenberg', 'La Roma', 'La Londra'] },
  'h10m10-t5-4': { prompt: 'Unde a tradus Luther Noul Testament în limba germană, sub ocrotirea principelui său?', options: ['La fortăreața din Wartburg', 'La Roma', 'La Geneva', 'La Canossa'] },
  'h10m10-t5-5': { prompt: 'Ce cauze religioase ale Reformei sunt numite în manual? Alege toate variantele corecte.', options: ['bogăția excesivă a preoților', 'cumpărarea și vânzarea funcțiilor bisericești', 'inventarea caravelei', 'căderea Constantinopolului'] },
  // m10-t6
  'h10m10-t6-1': { prompt: 'Asociază alianța din 1608 cu conducătorul ei.', left: ['Uniunea Evanghelică', 'Liga Catolică'], right: ['Friederich al V-lea, electorul Palatin', 'Maximilian, ducele Bavariei', 'Albrecht von Wallenstein'] },
  'h10m10-t6-2': { prompt: 'Ce s-a întâmplat în anul 1620, în Bătălia de la Muntele Alb?', options: ['Armata cehă a fost spulberată', 'Protestanții au cucerit Viena', 'Danemarca a ieșit din război', 'A fost semnată pacea'] },
  'h10m10-t6-3': { prompt: 'Aranjează evenimentele în ordine.', items: ['Pacea de la Augsburg', 'Crearea Uniunii Evanghelice și a Ligii Catolice', 'Bătălia de la Muntele Alb', 'Perioada daneză a războiului'] },
  'h10m10-t6-4': { prompt: 'De ce Franța catolică a intrat în război de partea protestanților?', options: ['Din cauza rivalității cu Habsburgii', 'Din cauza convertirii regelui la protestantism', 'Din cauza alianței cu turcii', 'Din cauza amenințării daneze'] },
  'h10m10-t6-5': { prompt: 'Ce general se afla în fruntea armatei habsburgice?', options: ['Albrecht von Wallenstein', 'Friederich al V-lea', 'Maximilian de Bavaria', 'Richelieu'] },
  // m10-t7
  'h10m10-t7-1': { prompt: 'Asociază statul cu tributul plătit Porții, în galbeni, către sfârșitul secolului XVI.', left: ['Țara Românească', 'Țara Moldovei', 'Transilvania'], right: ['155 000', '65 000', '15 000', '400 000'] },
  'h10m10-t7-2': { prompt: 'Prin ce fusese consolidată autoritatea economică a boierimii către secolul XVI?', options: ['Prin slăbirea țărănimii libere', 'Prin comerțul cu America', 'Prin manufacturi', 'Prin bănci'] },
  'h10m10-t7-3': { prompt: 'Care rămâneau ocupațiile de bază în societatea românească?', options: ['Agricultura și păstoritul; meșteșugurile păstrau un caracter casnic', 'Comerțul maritim', 'Producția manufacturieră', 'Activitatea bancară'] },
  'h10m10-t7-4': { prompt: 'Unde a fost înmormântat, potrivit letopisețului lui Grigore Ureche, Ștefan cel Mare?', options: ['La Mănăstirea Putna, zidită de el însuși', 'La Suceava', 'La Căpriana', 'La Curtea de Argeș'] },
  'h10m10-t7-5': { prompt: 'Domniile căror domnitori din prima jumătate a secolului XVII sunt date în manual ca exemplu de luare în considerare a intereselor diplomatice ale vecinilor?', options: ['Vasile Lupu și Matei Basarab', 'Mircea cel Bătrân și Alexandru cel Bun', 'Vlad Țepeș și Ștefan cel Mare', 'Radu Negru și Dragoș'] },
}
