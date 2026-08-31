// Simple client-side localization (RO / EN)
// Strings may contain markup (<em>, <strong>, <br>) and are applied via innerHTML;
// the dictionary is static, trusted content shipped with the site.
const I18N = {
  ro: {
    'meta.title': 'Business Corporate Investigations — Risk Advisory & Strategic Investigations',
    'meta.description': 'Servicii specializate de due diligence reputațional, comercial, KYC/AML și corporate intelligence pentru companii, investitori și instituții financiare din România.',

    'nav.menuOpen': 'Deschide meniul',
    'nav.about': 'Despre',
    'nav.services': 'Servicii',
    'nav.why': 'De ce noi',
    'nav.contact': 'Contact',
    'nav.langLabel': 'Selectați limba',

    'hero.kicker': 'Servicii Business Corporate',
    'hero.title': 'Risk Advisory &amp;<br><em>Strategic Investigations</em>',
    'hero.sub': 'Due diligence operațional, reputațional, comercial, financiar și juridic — informații esențiale pentru decizii strategice fundamentate.',
    'hero.ctaServices': 'Serviciile noastre',
    'hero.ctaConsult': 'Solicitați o consultație',

    'about.kicker': 'Prezentare generală',
    'about.title': 'O imagine completă asupra riscurilor <em>și oportunităților</em>',
    'about.p1': 'Oferim servicii specializate de <strong>due diligence operațional, reputațional, comercial, financiar și juridic</strong>, concepute pentru a sprijini companiile, investitorii, instituțiile financiare și persoanele fizice în evaluarea riguroasă a oportunităților de afaceri, a partenerilor comerciali și a potențialelor investiții.',
    'about.p2': 'Scopul nostru este de a oferi clienților o imagine completă asupra contextului operațional, financiar, juridic și reputațional al persoanelor sau entităților verificate — inclusiv asupra riscurilor ascunse și a oportunităților asociate unei colaborări, investiții sau tranzacții.',
    'about.p3': 'Toate serviciile sunt realizate cu respectarea strictă a legislației aplicabile privind <strong>protecția datelor și confidențialitatea informațiilor</strong>.',
    'about.sideTitle': 'Metodologii conforme cu standardele internaționale',

    'purpose.title': 'Furnizăm informații esențiale pentru:',
    'purpose.i1': 'Selecția partenerilor de afaceri',
    'purpose.i2': 'Investiții și achiziții de companii',
    'purpose.i3': 'Prevenirea fraudelor și a conflictelor de interese',
    'purpose.i4': 'Gestionarea riscurilor reputaționale',
    'purpose.i5': 'Conformitatea cu cerințele KYC / AML',
    'purpose.i6': 'Monitorizarea continuă a partenerilor și furnizorilor',

    'sp.kicker': 'Serviciu emblematic',
    'sp.tagline': 'Cunoaște persoanele care influențează deciziile de afaceri',
    'sp.intro1': 'SmartProfile oferă o imagine completă asupra influenței, reputației, conexiunilor și riscurilor asociate persoanelor-cheie din mediul de afaceri. Analizăm informații relevante din surse publice și profesionale pentru a vă ajuta să luați decizii informate și să reduceți expunerea la riscuri.',
    'sp.intro2': 'Succesul unei companii depinde nu doar de performanța financiară, ci și de oamenii care o conduc, o controlează sau o influențează. Fie că evaluați un partener de afaceri, un investitor, un furnizor, un membru al conducerii sau un candidat pentru o funcție importantă, este esențial să înțelegeți profilul și impactul acestuia.',
    'sp.slogan1': '„Înțelege persoana. Evaluează riscul. Ia decizia potrivită.”',

    'sp.an.title': 'Ce analizează SmartProfile?',
    'sp.p1.title': 'Profil profesional și experiență',
    'sp.p1.li1': 'Funcții deținute în companii și organizații',
    'sp.p1.li2': 'Experiență profesională și roluri executive',
    'sp.p1.li3': 'Participarea în structuri de conducere',
    'sp.p1.li4': 'Istoricul activităților profesionale',
    'sp.p2.title': 'Participații și interese economice',
    'sp.p2.li1': 'Calitatea de asociat, acționar sau beneficiar real',
    'sp.p2.li2': 'Participații directe și indirecte în companii',
    'sp.p2.li3': 'Legături cu grupuri de firme și entități afiliate',
    'sp.p2.li4': 'Structuri de control și influență',
    'sp.p3.title': 'Reputație și integritate',
    'sp.p3.li1': 'Apariții în surse publice și relevante',
    'sp.p3.li2': 'Riscuri reputaționale identificate',
    'sp.p3.li3': 'Indicatori privind integritatea și conformitatea',
    'sp.p3.li4': 'Evenimente cu potențial impact asupra imaginii publice',
    'sp.p4.title': 'Conexiuni și rețele de afaceri',
    'sp.p4.li1': 'Relații profesionale și corporative',
    'sp.p4.li2': 'Poziționarea în ecosistemul de afaceri',
    'sp.p4.li3': 'Legături cu alte persoane și entități relevante',
    'sp.p4.li4': 'Analiza influenței și a cercului de interese',
    'sp.p5.title': 'Riscuri și semnale de alertă',
    'sp.p5.li1': 'Litigii și proceduri publice relevante',
    'sp.p5.li2': 'Implicarea în companii aflate în dificultate',
    'sp.p5.li3': 'Insolvențe sau alte incidente corporative',
    'sp.p5.li4': 'Factori care pot afecta stabilitatea unei relații de afaceri',

    'sp.aud.title': 'Cui se adresează?',
    'sp.aud.i1': 'Companiilor care derulează procese de due diligence',
    'sp.aud.i2': 'Departamentelor de conformitate și management al riscului',
    'sp.aud.i3': 'Instituțiilor financiare',
    'sp.aud.i4': 'Investitorilor și fondurilor de investiții',
    'sp.aud.i5': 'Auditorilor și consultanților',
    'sp.aud.i6': 'Organizațiilor care realizează verificări prealabile ale partenerilor',
    'sp.aud.i7': 'Companiilor implicate în procese de recrutare pentru poziții de conducere',

    'sp.ben.title': 'Beneficiile SmartProfile',
    'sp.ben.i1': 'Înțelegerea rapidă a profilului unei persoane-cheie',
    'sp.ben.i2': 'Identificarea timpurie a riscurilor reputaționale și de integritate',
    'sp.ben.i3': 'Sprijin pentru procesele de Due Diligence și Enhanced Due Diligence (EDD)',
    'sp.ben.i4': 'Reducerea riscurilor asociate parteneriatelor și investițiilor',
    'sp.ben.i5': 'Fundamentarea deciziilor pe informații relevante și verificabile',
    'sp.ben.i6': 'Creșterea nivelului de conformitate și transparență',

    'sp.feat.title': 'Caracteristici principale',
    'sp.f1.title': 'Cercetare completă a antecedentelor',
    'sp.f1.desc': 'Analiză aprofundată a istoricului social și profesional, a funcțiilor de conducere deținute și a modelelor de comportament.',
    'sp.f2.title': 'Cartografiere extinsă a rețelelor și influenței',
    'sp.f2.desc': 'Identificarea și analiza detaliată a rețelelor profesionale, sociale și politice relevante.',
    'sp.f3.title': 'Imagine de ansamblu asupra participațiilor și activelor',
    'sp.f3.desc': 'Examinare detaliată a tuturor intereselor financiare și de afaceri cunoscute, inclusiv a potențialelor conflicte de interese.',
    'sp.f4.title': 'Evaluare aprofundată a riscurilor',
    'sp.f4.desc': 'Analiză extinsă a riscurilor juridice, de reglementare, de conformitate și reputaționale.',
    'sp.f5.title': 'Analiza rețelelor sociale și de afaceri',
    'sp.f5.desc': 'Diagrame vizuale care ilustrează conexiunile sociale și comerciale, oferind informații utile pentru înțelegerea relațiilor-cheie și a centrelor de influență.',
    'sp.f6.title': 'Recomandări strategice',
    'sp.f6.desc': 'Orientări personalizate pentru valorificarea factorilor de influență relevanți, diminuarea riscurilor potențiale și exploatarea oportunităților emergente.',

    'sp.deliv.title': 'Livrabile',
    'sp.d1.title': 'Raport Complet',
    'sp.d1.desc': 'O analiză detaliată și aprofundată a persoanei evaluate: experiență profesională, funcții deținute, influență în rețelele de afaceri, interese economice, participații, conexiuni relevante și riscuri asociate — o imagine de ansamblu asupra profilului și a impactului pe care îl poate avea asupra unei organizații, investiții sau relații de afaceri.',
    'sp.d2.title': 'Sinteză Executivă / Executive Deck',
    'sp.d2.desc': 'O prezentare concisă, orientată către factorii de decizie, care evidențiază principalele concluzii, evaluarea riscurilor, informațiile esențiale și recomandările strategice — concepută pentru a facilita înțelegerea rapidă și pentru a susține luarea deciziilor într-un timp scurt.',
    'sp.d3.title': 'Hartă Relațională One-Page',
    'sp.d3.desc': 'Un instrument vizual sintetic și intuitiv: persoana analizată este poziționată în centru, iar conexiunile sale profesionale, corporative și de afaceri sunt reprezentate vizual, completate de o matrice de risc codificată prin culori care evidențiază atât asocierile cu risc ridicat, cât și relațiile cu valoare strategică — pentru identificarea rapidă a zonelor de atenție și prioritizarea acțiunilor.',

    'sp.slogan2': '„Înțelege oamenii. Descoperă conexiunile. Anticipează riscurile.”',
    'sp.outro': 'SmartProfile transformă volume mari de informații în analize clare și ușor de utilizat, permițând organizațiilor să ia decizii informate și strategice printr-o înțelegere detaliată a rolului, influenței și impactului persoanelor-cheie — pentru gestionarea proactivă a riscurilor, valorificarea oportunităților de afaceri și o creștere sustenabilă pe termen lung.',

    'opi.tagline': 'O cale clară către decizii mai inteligente',
    'opi.p1': 'One Page Intelligence transformă volume mari de date și informații complexe într-o diagramă unică — o reprezentare vizuală concisă care sintetizează principalele conexiuni și relații din ecosistemul de afaceri analizat, evidențiind rapid influențele semnificative, zonele de risc și oportunitățile de dezvoltare.',
    'opi.int.title': 'Reprezentarea integrează:',
    'opi.int.i1': 'Persoane-cheie cu putere de decizie, influență sau control',
    'opi.int.i2': 'Instituții, autorități și organizații relevante pentru mediul de afaceri analizat',
    'opi.int.i3': 'Companii, participații, active și interese economice cu impact asupra ecosistemului organizațional',
    'opi.int.i4': 'Relații, conexiuni și potențiale zone de risc care pot influența procesele decizionale',
    'opi.ben.title': 'Beneficii pentru conducerea executivă',
    'opi.ben.i1': 'Identificarea rapidă a centrelor de influență și a factorilor de decizie relevanți',
    'opi.ben.i2': 'Vizualizarea conexiunilor critice dintre persoane, organizații și interese economice',
    'opi.ben.i3': 'Evidențierea riscurilor reputaționale, operaționale și de conformitate',
    'opi.ben.i4': 'Susținerea proceselor de due diligence, investiții, parteneriate și management al riscurilor',
    'opi.ben.i5': 'Fundamentarea deciziilor strategice pe baza unei imagini integrate și ușor de interpretat',
    'opi.outro': 'One Page Intelligence oferă ceea ce contează cel mai mult: o imagine completă, elegant sintetizată, asupra factorilor care pot influența valoarea, reputația și succesul pe termen lung al organizației.',

    'services.kicker': 'Lista serviciilor oferite',
    'services.title': 'Serviciile <em>noastre</em>',
    'services.note': 'Fiecare misiune este adaptată complexității investigației, volumului informațiilor analizate, gradului de risc și termenului de livrare solicitat.',
    'services.deliverables': 'Livrabile:',

    's1.title': 'Due Diligence Reputațional',
    's1.desc': 'Identificarea și evaluarea riscurilor reputaționale asociate persoanelor fizice, companiilor, investitorilor sau partenerilor strategici.',
    's1.li1': 'Analiză reputațională',
    's1.li2': 'Verificarea antecedentelor comerciale și profesionale',
    's1.li3': 'Identificarea litigiilor, sancțiunilor și incidentelor relevante',
    's1.li4': 'Identificarea conexiunilor cu persoane sau entități cu risc ridicat',
    's1.li5': 'Evaluarea riscurilor reputaționale și de integritate',
    's1.deliv': 'raport profesional de due diligence reputațional · scor de risc și recomandări executive',

    's2.title': 'Due Diligence Comercial &amp; Parteneri de Afaceri',
    's2.desc': 'Verificarea furnizorilor, clienților, subcontractorilor și partenerilor comerciali înainte de inițierea unei relații contractuale.',
    's2.li1': 'Verificarea istoricului comercial',
    's2.li2': 'Analiza indicatorilor de stabilitate și continuitate',
    's2.li3': 'Verificarea incidentelor comerciale și a datoriilor',
    's2.li4': 'Analiza comportamentului contractual',
    's2.li5': 'Evaluarea riscului de insolvență, fraudă și neconformitate',
    's2.deliv': 'raport de business due diligence · profil de risc comercial',

    's3.title': 'Verificări Pre-Angajare pentru Funcții Sensibile',
    's3.desc': 'Destinat pozițiilor de management, funcțiilor financiare și pozițiilor cu acces la informații confidențiale sau expuse riscurilor operaționale și reputaționale.',
    's3.li1': 'Verificarea istoricului profesional',
    's3.li2': 'Validarea studiilor și certificărilor',
    's3.li3': 'Analiza integrității și reputației',
    's3.li4': 'Identificarea conflictelor de interese',
    's3.li5': 'Evaluarea riscurilor de fraudă internă',
    's3.li6': 'Screening pentru funcțiile de încredere',
    's3.deliv': 'raport de verificare pre-angajare · concluzii și recomandări privind nivelul de risc',

    's4.title': 'Verificări Asociați, Acționari și Administratori',
    's4.desc': 'Verificări de conformitate în domeniul prevenirii și combaterii spălării banilor și al finanțării activităților ilicite.',
    's4.li1': 'Screening persoane expuse politic (PEP)',
    's4.li2': 'Verificări liste de sancțiuni și watchlists',
    's4.li3': 'Analiza beneficiarilor reali (UBO)',
    's4.li4': 'Identificarea legăturilor cu jurisdicții offshore',
    's4.li5': 'Analiza expunerii la riscuri AML',
    's4.li6': 'Verificarea antecedentelor economice și reputaționale',
    's4.deliv': 'raport complet KYC/AML due diligence · matrice de risc și recomandări de conformitate',

    's5.title': 'Due Diligence pentru Achiziții de Companii',
    's5.desc': 'Verificarea investitorilor și a companiilor implicate în procese de achiziție, fuziune sau preluare.',
    's5.li1': 'Analiză operațională și organizațională',
    's5.li2': 'Evaluarea contractelor-cheie și a relațiilor comerciale',
    's5.li3': 'Verificarea litigiilor și a expunerilor juridice',
    's5.li4': 'Analiza managementului și a factorilor reputaționali',
    's5.li5': 'Identificarea riscurilor ascunse',
    's5.li6': 'Maparea rețelelor de influență și interese',
    's5.li7': 'Evaluarea riscurilor ESG și de conformitate',
    's5.deliv': 'raport corporate due diligence executive · rezumat strategic pentru investitori și management',

    's6.title': 'Monitorizarea Continuă a Partenerilor de Afaceri',
    's6.desc': 'Monitorizare permanentă a profilului de risc al partenerilor, furnizorilor și investițiilor existente.',
    's6.li1': 'Monitorizare reputațională',
    's6.li2': 'Monitorizare litigii și proceduri de insolvență',
    's6.li3': 'Urmărirea schimbărilor în structura acționariatului',
    's6.li4': 'Monitorizarea incidentelor de conformitate',
    's6.li5': 'Alerte privind apariția unor evenimente negative',
    's6.li6': 'Rapoarte periodice de risc',
    's6.deliv': 'dashboard de monitorizare și raport periodic · sistem de alertă timpurie privind riscurile emergente',

    'why.kicker': 'De ce să alegeți serviciile noastre',
    'why.title': 'Rigoare, discreție, <em>rezultate</em>',
    'why.a1.title': 'Metodologii moderne',
    'why.a1.desc': 'Corporate Intelligence și Business Investigations la standarde actuale.',
    'why.a2.title': 'Orientare strategică',
    'why.a2.desc': 'Analize orientate spre decizii strategice și investiționale.',
    'why.a3.title': 'Standarde internaționale',
    'why.a3.desc': 'Practici aliniate cerințelor KYC, AML și ESG.',
    'why.a4.title': 'Confidențialitate deplină',
    'why.a4.desc': 'Protecția informațiilor sensibile pe întreg parcursul investigației.',
    'why.a5.title': 'Livrabile executive',
    'why.a5.desc': 'Rapoarte clare, ușor de utilizat în procesul decizional.',

    'contact.kicker': 'Contact',
    'contact.title': 'Discutați <em>confidențial</em> cu un consultant',
    'contact.note': 'Fiecare solicitare este tratată cu discreție absolută, în conformitate cu legislația privind protecția datelor.',
    'contact.email': 'E-mail',

    'footer.country': 'România',
    'footer.note': 'Toate serviciile respectă legislația aplicabilă privind protecția datelor și confidențialitatea informațiilor.'
  },

  en: {
    'meta.title': 'Business Corporate Investigations — Risk Advisory & Strategic Investigations',
    'meta.description': 'Specialized reputational, commercial and KYC/AML due diligence and corporate intelligence services for companies, investors and financial institutions in Romania.',

    'nav.menuOpen': 'Open menu',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.why': 'Why us',
    'nav.contact': 'Contact',
    'nav.langLabel': 'Select language',

    'hero.kicker': 'Business Corporate Services',
    'hero.title': 'Risk Advisory &amp;<br><em>Strategic Investigations</em>',
    'hero.sub': 'Operational, reputational, commercial, financial and legal due diligence — essential intelligence for well-founded strategic decisions.',
    'hero.ctaServices': 'Our services',
    'hero.ctaConsult': 'Request a consultation',

    'about.kicker': 'Overview',
    'about.title': 'A complete picture of the risks <em>and opportunities</em>',
    'about.p1': 'We provide specialized <strong>operational, reputational, commercial, financial and legal due diligence</strong> services, designed to support companies, investors, financial institutions and individuals in the rigorous assessment of business opportunities, commercial partners and potential investments.',
    'about.p2': 'Our goal is to give clients a complete picture of the operational, financial, legal and reputational context of the persons or entities under review — including the hidden risks and the opportunities associated with a partnership, investment or transaction.',
    'about.p3': 'All services are carried out in strict compliance with the applicable legislation on <strong>data protection and information confidentiality</strong>.',
    'about.sideTitle': 'Methodologies aligned with international standards',

    'purpose.title': 'We deliver essential intelligence for:',
    'purpose.i1': 'Selecting business partners',
    'purpose.i2': 'Investments and company acquisitions',
    'purpose.i3': 'Preventing fraud and conflicts of interest',
    'purpose.i4': 'Managing reputational risks',
    'purpose.i5': 'Compliance with KYC / AML requirements',
    'purpose.i6': 'Ongoing monitoring of partners and suppliers',

    'sp.kicker': 'Flagship service',
    'sp.tagline': 'Know the people who influence business decisions',
    'sp.intro1': 'SmartProfile delivers a complete picture of the influence, reputation, connections and risks associated with key figures in the business environment. We analyze relevant information from public and professional sources to help you make informed decisions and reduce your exposure to risk.',
    'sp.intro2': 'A company’s success depends not only on financial performance, but also on the people who lead, control or influence it. Whether you are assessing a business partner, an investor, a supplier, a member of management or a candidate for a key position, understanding their profile and impact is essential.',
    'sp.slogan1': '“Understand the person. Assess the risk. Make the right decision.”',

    'sp.an.title': 'What does SmartProfile analyze?',
    'sp.p1.title': 'Professional profile and experience',
    'sp.p1.li1': 'Positions held in companies and organizations',
    'sp.p1.li2': 'Professional experience and executive roles',
    'sp.p1.li3': 'Participation in governance structures',
    'sp.p1.li4': 'History of professional activities',
    'sp.p2.title': 'Shareholdings and economic interests',
    'sp.p2.li1': 'Status as associate, shareholder or ultimate beneficial owner',
    'sp.p2.li2': 'Direct and indirect shareholdings in companies',
    'sp.p2.li3': 'Links to corporate groups and affiliated entities',
    'sp.p2.li4': 'Structures of control and influence',
    'sp.p3.title': 'Reputation and integrity',
    'sp.p3.li1': 'Appearances in public and relevant sources',
    'sp.p3.li2': 'Identified reputational risks',
    'sp.p3.li3': 'Integrity and compliance indicators',
    'sp.p3.li4': 'Events with potential impact on public image',
    'sp.p4.title': 'Connections and business networks',
    'sp.p4.li1': 'Professional and corporate relationships',
    'sp.p4.li2': 'Position within the business ecosystem',
    'sp.p4.li3': 'Links to other relevant persons and entities',
    'sp.p4.li4': 'Analysis of influence and circles of interest',
    'sp.p5.title': 'Risks and red flags',
    'sp.p5.li1': 'Relevant litigation and public proceedings',
    'sp.p5.li2': 'Involvement in companies in difficulty',
    'sp.p5.li3': 'Insolvencies and other corporate incidents',
    'sp.p5.li4': 'Factors that may affect the stability of a business relationship',

    'sp.aud.title': 'Who is it for?',
    'sp.aud.i1': 'Companies running due diligence processes',
    'sp.aud.i2': 'Compliance and risk management departments',
    'sp.aud.i3': 'Financial institutions',
    'sp.aud.i4': 'Investors and investment funds',
    'sp.aud.i5': 'Auditors and consultants',
    'sp.aud.i6': 'Organizations conducting prior checks on partners',
    'sp.aud.i7': 'Companies recruiting for leadership positions',

    'sp.ben.title': 'SmartProfile benefits',
    'sp.ben.i1': 'Quickly understand the profile of a key person',
    'sp.ben.i2': 'Early identification of reputational and integrity risks',
    'sp.ben.i3': 'Support for Due Diligence and Enhanced Due Diligence (EDD) processes',
    'sp.ben.i4': 'Reduced risks associated with partnerships and investments',
    'sp.ben.i5': 'Decisions grounded in relevant, verifiable information',
    'sp.ben.i6': 'Increased compliance and transparency',

    'sp.feat.title': 'Key features',
    'sp.f1.title': 'Comprehensive background research',
    'sp.f1.desc': 'In-depth analysis of social and professional history, leadership positions held and patterns of behavior.',
    'sp.f2.title': 'Extended network and influence mapping',
    'sp.f2.desc': 'Detailed identification and analysis of relevant professional, social and political networks.',
    'sp.f3.title': 'Overview of shareholdings and assets',
    'sp.f3.desc': 'Detailed examination of all known financial and business interests, including potential conflicts of interest.',
    'sp.f4.title': 'In-depth risk assessment',
    'sp.f4.desc': 'Extensive analysis of legal, regulatory, compliance and reputational risks.',
    'sp.f5.title': 'Social and business network analysis',
    'sp.f5.desc': 'Visual diagrams illustrating social and commercial connections, offering useful insight into key relationships and centers of influence.',
    'sp.f6.title': 'Strategic recommendations',
    'sp.f6.desc': 'Tailored guidance for leveraging relevant influence factors, mitigating potential risks and capturing emerging opportunities.',

    'sp.deliv.title': 'Deliverables',
    'sp.d1.title': 'Full Report',
    'sp.d1.desc': 'A detailed, in-depth analysis of the person under review: professional experience, positions held, influence within business networks, economic interests, shareholdings, relevant connections and associated risks — a complete picture of their profile and of the impact they may have on an organization, investment or business relationship.',
    'sp.d2.title': 'Executive Summary / Executive Deck',
    'sp.d2.desc': 'A concise presentation aimed at decision-makers, highlighting the main conclusions, the risk assessment, essential information and strategic recommendations — designed to enable a fast grasp of what matters and to support decision-making on short timelines.',
    'sp.d3.title': 'One-Page Relationship Map',
    'sp.d3.desc': 'A synthetic, intuitive visual tool: the person under review sits at the center, with their professional, corporate and business connections represented visually, complemented by a color-coded risk matrix highlighting both high-risk associations and relationships of strategic value — for quickly identifying areas of attention and prioritizing action.',

    'sp.slogan2': '“Understand the people. Uncover the connections. Anticipate the risks.”',
    'sp.outro': 'SmartProfile turns large volumes of information into clear, easy-to-use analyses, enabling organizations to make informed, strategic decisions through a detailed understanding of the role, influence and impact of key individuals — for proactive risk management, capturing business opportunities and sustainable long-term growth.',

    'opi.tagline': 'A clear path to smarter decisions',
    'opi.p1': 'One Page Intelligence distills large volumes of data and complex information into a single diagram — a concise visual representation of the key connections and relationships in the business ecosystem under review, quickly highlighting significant influences, risk areas and development opportunities.',
    'opi.int.title': 'The representation integrates:',
    'opi.int.i1': 'Key individuals with decision-making power, influence or control',
    'opi.int.i2': 'Institutions, authorities and organizations relevant to the business environment under review',
    'opi.int.i3': 'Companies, shareholdings, assets and economic interests impacting the organizational ecosystem',
    'opi.int.i4': 'Relationships, connections and potential risk areas that may influence decision-making processes',
    'opi.ben.title': 'Benefits for executive leadership',
    'opi.ben.i1': 'Rapid identification of centers of influence and relevant decision-makers',
    'opi.ben.i2': 'Visualization of critical connections between people, organizations and economic interests',
    'opi.ben.i3': 'Highlighting of reputational, operational and compliance risks',
    'opi.ben.i4': 'Support for due diligence, investment, partnership and risk management processes',
    'opi.ben.i5': 'Strategic decisions grounded in an integrated, easy-to-read picture',
    'opi.outro': 'One Page Intelligence delivers what matters most: a complete, elegantly distilled picture of the factors that can influence the value, reputation and long-term success of your organization.',

    'services.kicker': 'Our service portfolio',
    'services.title': 'Our <em>services</em>',
    'services.note': 'Every engagement is tailored to the complexity of the investigation, the volume of information analyzed, the level of risk and the requested delivery timeline.',
    'services.deliverables': 'Deliverables:',

    's1.title': 'Reputational Due Diligence',
    's1.desc': 'Identifying and assessing the reputational risks associated with individuals, companies, investors or strategic partners.',
    's1.li1': 'Reputational analysis',
    's1.li2': 'Verification of commercial and professional background',
    's1.li3': 'Identification of relevant litigation, sanctions and incidents',
    's1.li4': 'Identification of connections to high-risk persons or entities',
    's1.li5': 'Assessment of reputational and integrity risks',
    's1.deliv': 'professional reputational due diligence report · risk score and executive recommendations',

    's2.title': 'Commercial &amp; Business Partner Due Diligence',
    's2.desc': 'Screening of suppliers, clients, subcontractors and commercial partners before entering a contractual relationship.',
    's2.li1': 'Verification of commercial track record',
    's2.li2': 'Analysis of stability and continuity indicators',
    's2.li3': 'Verification of commercial incidents and outstanding debts',
    's2.li4': 'Analysis of contractual behavior',
    's2.li5': 'Assessment of insolvency, fraud and non-compliance risk',
    's2.deliv': 'business due diligence report · commercial risk profile',

    's3.title': 'Pre-Employment Screening for Sensitive Positions',
    's3.desc': 'Intended for management roles, financial functions and positions with access to confidential information or exposed to operational and reputational risks.',
    's3.li1': 'Verification of professional history',
    's3.li2': 'Validation of education and certifications',
    's3.li3': 'Integrity and reputation analysis',
    's3.li4': 'Identification of conflicts of interest',
    's3.li5': 'Assessment of internal fraud risks',
    's3.li6': 'Screening for positions of trust',
    's3.deliv': 'pre-employment screening report · conclusions and recommendations on the level of risk',

    's4.title': 'Screening of Associates, Shareholders and Directors',
    's4.desc': 'Compliance screening in the field of preventing and combating money laundering and the financing of illicit activities.',
    's4.li1': 'Politically exposed persons (PEP) screening',
    's4.li2': 'Sanctions lists and watchlist checks',
    's4.li3': 'Ultimate beneficial owner (UBO) analysis',
    's4.li4': 'Identification of links to offshore jurisdictions',
    's4.li5': 'Analysis of AML risk exposure',
    's4.li6': 'Verification of economic and reputational background',
    's4.deliv': 'complete KYC/AML due diligence report · risk matrix and compliance recommendations',

    's5.title': 'Due Diligence for Company Acquisitions',
    's5.desc': 'Screening of investors and companies involved in acquisition, merger or takeover processes.',
    's5.li1': 'Operational and organizational analysis',
    's5.li2': 'Assessment of key contracts and commercial relationships',
    's5.li3': 'Verification of litigation and legal exposure',
    's5.li4': 'Analysis of management and reputational factors',
    's5.li5': 'Identification of hidden risks',
    's5.li6': 'Mapping of networks of influence and interests',
    's5.li7': 'Assessment of ESG and compliance risks',
    's5.deliv': 'executive corporate due diligence report · strategic summary for investors and management',

    's6.title': 'Ongoing Monitoring of Business Partners',
    's6.desc': 'Continuous monitoring of the risk profile of existing partners, suppliers and investments.',
    's6.li1': 'Reputational monitoring',
    's6.li2': 'Monitoring of litigation and insolvency proceedings',
    's6.li3': 'Tracking changes in shareholding structure',
    's6.li4': 'Monitoring of compliance incidents',
    's6.li5': 'Alerts on the occurrence of adverse events',
    's6.li6': 'Periodic risk reports',
    's6.deliv': 'monitoring dashboard and periodic report · early-warning system for emerging risks',

    'why.kicker': 'Why choose our services',
    'why.title': 'Rigor, discretion, <em>results</em>',
    'why.a1.title': 'Modern methodologies',
    'why.a1.desc': 'Corporate Intelligence and Business Investigations at today’s standards.',
    'why.a2.title': 'Strategic focus',
    'why.a2.desc': 'Analyses geared toward strategic and investment decisions.',
    'why.a3.title': 'International standards',
    'why.a3.desc': 'Practices aligned with KYC, AML and ESG requirements.',
    'why.a4.title': 'Full confidentiality',
    'why.a4.desc': 'Protection of sensitive information throughout the investigation.',
    'why.a5.title': 'Executive deliverables',
    'why.a5.desc': 'Clear reports, easy to use in the decision-making process.',

    'contact.kicker': 'Contact',
    'contact.title': 'Speak <em>confidentially</em> with a consultant',
    'contact.note': 'Every request is handled with absolute discretion, in accordance with data protection legislation.',
    'contact.email': 'E-mail',

    'footer.country': 'Romania',
    'footer.note': 'All services comply with the applicable legislation on data protection and information confidentiality.'
  }
};

const LANG_STORAGE_KEY = 'bci-lang';

function detectLanguage() {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && I18N[stored]) return stored;
  } catch (e) { /* storage unavailable — fall through to browser detection */ }
  const browserLangs = navigator.languages || [navigator.language || 'ro'];
  for (const l of browserLangs) {
    const code = String(l).toLowerCase().slice(0, 2);
    if (I18N[code]) return code;
  }
  return 'ro';
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.ro;

  document.documentElement.lang = lang;
  document.title = dict['meta.title'];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict['meta.description']);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  // data-i18n-attr="attrName:key" (multiple pairs separated by ";")
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && dict[key] !== undefined) el.setAttribute(attr, dict[key]);
    });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  // Restore the dynamic year inside the re-rendered footer text
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  applyLanguage(lang);
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

applyLanguage(detectLanguage());
