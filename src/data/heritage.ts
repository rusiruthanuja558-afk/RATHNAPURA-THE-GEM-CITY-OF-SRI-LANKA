import {
  CultureItem,
  FoodItem,
  HistoryMilestone,
  LocalizedText,
  ReligiousSite,
} from '../types/content';

export const ABOUT_STATS: {
  value: string;
  numericTarget: number;
  suffix: string;
  label: LocalizedText;
}[] = [
  {
    value: '3,275 km²',
    numericTarget: 3275,
    suffix: ' km²',
    label: { en: 'District Area (Sabaragamuwa)', si: 'දිස්ත්‍රික් විශාලත්වය' },
  },
  {
    value: '2,243 m',
    numericTarget: 2243,
    suffix: ' m',
    label: { en: 'Sri Pada Summit Elevation', si: 'ශ්‍රී පාද කඳු මුදුනේ උස' },
  },
  {
    value: '101 km',
    numericTarget: 101,
    suffix: ' km',
    label: { en: 'Distance from Colombo (A4)', si: 'කොළඹ සිට දුර (A4)' },
  },
  {
    value: '2,000+ yrs',
    numericTarget: 2000,
    suffix: '+ yrs',
    label: { en: 'Recorded Gem Trade Heritage', si: 'මැණික් වෙළඳ ඉතිහාසය' },
  },
];

export const ABOUT_PILLARS: {
  title: LocalizedText;
  body: LocalizedText;
}[] = [
  {
    title: { en: 'Location & Geography', si: 'පිහිටීම සහ භූගෝලීය ලක්ෂණ' },
    body: {
      en: 'Capital of Sabaragamuwa Province, Ratnapura lies along the Kalu Ganga basin in southwestern Sri Lanka. Surrounded by emerald mountain ranges including Peak Wilderness and Sinharaja, its wet-zone valleys receive abundant monsoon rainfall that fuels lush vegetation and waterfalls.',
      si: 'සබරගමුව පළාතේ අගනගරය වන රත්නපුර නිරිතදිග ශ්‍රී ලංකාවේ කළු ගඟ නිම්නයේ පිහිටා ඇත. සමනල අඩවිය සහ සිංහරාජය වැනි කඳු පන්තිවලින් වටවූ මෙම තෙත් කලාපීය නිම්නයට ඉහළ වර්ෂාපතනයක් ලැබෙන අතර එය දිය ඇලි සහ හරිත පරිසරය පෝෂණය කරයි.',
    },
  },
  {
    title: { en: 'Gemstone Economy & Trade', si: 'මැණික් ආර්ථිකය සහ වෙළඳාම' },
    body: {
      en: 'The name Ratnapura derives from the Sanskrit words ratna (gem) and pura (city). Beneath its rice fields and riverbeds sit ancient metamorphic gravels rich in blue sapphire, star sapphire, ruby, chrysoberyl cat’s eye, alexandrite, spinel, garnet, and topaz — alongside tea, rubber, and paddy farming.',
      si: 'රත්නපුර යන නාමය සංස්කෘත "රත්න" (මැණික්) සහ "පුර" (නගරය) යන වචනවලින් බිඳී ඇත. ගංගා පතුල් සහ කුඹුරු යට පවතින ඉල්ලම් තට්ටුවල නිල් මැණික්, තරු මැණික්, රතු, වෛරෝඩි, ඇලෙක්සැන්ඩ්‍රයිට්, ස්පිනල්, රබහ සහ ටෝපාස් බහුලව හමුවේ. තේ, රබර් සහ වී ගොවිතැන ද ප්‍රධාන ආර්ථික කුළුණු වේ.',
    },
  },
  {
    title: { en: 'Cultural & Ecological Importance', si: 'සංස්කෘතික හා පාරිසරික වැදගත්කම' },
    body: {
      en: 'From Sabaragamuwa traditional dance and the annual Maha Saman Devalaya Esala Perahera to the multi-faith ascent of Sri Pada, Ratnapura embodies living Sri Lankan heritage. Its district uniquely bridges UNESCO primary rainforest (Sinharaja) and dry-zone elephant plains (Udawalawe).',
      si: 'සබරගමු නර්තන කලාව, මහා සමන් දේවාලයේ ඇසළ පෙරහැර සහ සර්ව ආගමික ශ්‍රී පාද වන්දනාව හරහා රත්නපුරය ශ්‍රී ලංකාවේ ජීවමාන උරුමය පිළිබිඹු කරයි. යුනෙස්කෝ සිංහරාජ වැසි වනාන්තරයත් උඩවලව වනෝද්‍යානයත් එකම දිස්ත්‍රික්කයක පිහිටීම විශේෂත්වයකි.',
    },
  },
];

export const HISTORY_TIMELINE: HistoryMilestone[] = [
  {
    id: 'prehistoric',
    era: { en: 'Prehistoric Era', si: 'ප්‍රාග් ඓතිහාසික යුගය' },
    period: { en: '~38,000 – 12,000 BP', si: 'වසර 38,000 – 12,000 ට පෙර' },
    title: { en: 'Ancient Settlements & Balangoda Culture', si: 'පැරණි ජනාවාස සහ බලංගොඩ සංස්කෘතිය' },
    summary: {
      en: 'Archaeological excavations in Ratnapura District — notably Batadombalena cave near Kuruwita and open-air sites in the Balangoda region — uncovered microlithic quartz tools, shell ornaments, and early human remains known as Balangoda Man (Homo sapiens balangodensis).',
      si: 'රත්නපුර දිස්ත්‍රික්කයේ කුරුවිට බටදොඹලෙන ගුහාව සහ බලංගොඩ ප්‍රදේශයේ කැණීම් මගින් ක්ෂුද්‍ර ශිලා ආයුධ, බෙල්ලන්ගෙන් සෑදූ ආභරණ සහ "බලංගොඩ මානවයා" (Homo sapiens balangodensis) ලෙස හඳුන්වන මුල්කාලීන මානව සාධක හමුවී ඇත.',
    },
    image: '/images/balangoda_nature.jpg',
  },
  {
    id: 'ancient-gem-trade',
    era: { en: 'Ancient Maritime Trade', si: 'පුරාණ සමුද්‍ර වෙළඳාම' },
    period: { en: '1st Millennium BCE – 10th c. CE', si: 'ක්‍රි.පූ. 1 වන සහස්‍රය – ක්‍රි.ව. 10 වන සියවස' },
    title: { en: 'Island of Gems Along Ocean Routes', si: 'සාගර වෙළඳ මාර්ගයේ මැණික් දිවයින' },
    summary: {
      en: 'Ancient Greek, Roman, Arab, Persian, and Chinese chroniclers noted Sri Lanka’s sapphires, rubies, and beryls sourced from the island’s central and southwestern interior. Gemstones carried via the Kalu Ganga and coastal ports travelled as far as the Mediterranean and Imperial China.',
      si: 'පුරාණ ග්‍රීක, රෝම, අරාබි, පර්සියානු සහ චීන වාර්තාවල නිරිතදිග ශ්‍රී ලංකාවෙන් ලබාගත් නිල් මැණික්, රතු මැණික් සහ අනෙකුත් අගනා ගල් පිළිබඳව සඳහන් වේ. කළු ගඟ ඔස්සේ වරායන් වෙත ගෙන ගිය මැණික් මධ්‍යධරණී කලාපය හා චීනය දක්වා වෙළඳාම් කෙරිණි.',
    },
    image: '/images/gem_blue_sapphire.jpg',
  },
  {
    id: 'sabaragamuwa-kingdom',
    era: { en: 'Dambadeniya & Sitawaka Periods', si: 'දඹදෙණි සහ සීතාවක යුග' },
    period: { en: '13th – 16th Century', si: '13 – 16 වන සියවස' },
    title: { en: 'Maha Saman Devalaya & Sabaragamuwa Heritage', si: 'මහා සමන් දේවාලය සහ සබරගමු උරුමය' },
    summary: {
      en: 'During the reign of King Parakramabahu II of Dambadeniya (13th century), the revered Sabaragamuwa Maha Saman Devalaya was established. Centuries later, the region stood at the crossroads of the Kingdom of Kotte, the Kingdom of Sitawaka, and later Kandyan provinces.',
      si: '13 වන සියවසේ දඹදෙණියේ දෙවන පරාක්‍රමබාහු රජු සමයේ සබරගමුව මහා සමන් දේවාලය ඉදිකෙරිණි. පසුකාලීනව සබරගමුව කෝට්ටේ, සීතාවක සහ උඩරට රාජධානිවල වැදගත් පාලන හා ආරක්ෂක ප්‍රදේශයක් ලෙස පැවතුණි.',
    },
    image: '/images/maha_saman_devalaya.jpg',
  },
  {
    id: 'colonial',
    era: { en: 'Colonial Period', si: 'යටත් විජිත යුගය' },
    period: { en: '16th – Mid-20th Century', si: '16 – 20 වන සියවස මැද භාගය' },
    title: { en: 'Plantations, Roads & District Administration', si: 'වැවිලි ආර්ථිකය, මාර්ග සහ දිස්ත්‍රික් පාලනය' },
    summary: {
      en: 'Portuguese, Dutch, and British eras reshaped local governance. Under British rule, Ratnapura became the administrative capital of Sabaragamuwa Province in 1889; rubber and low-grown Ceylon tea plantations expanded alongside the historic railway spur and A4 highway.',
      si: 'පෘතුගීසි, ලන්දේසි සහ බ්‍රිතාන්‍ය පාලන සමයන් තුළ පරිපාලන ව්‍යුහය වෙනස් විය. 1889 දී රත්නපුරය සබරගමුව පළාතේ පරිපාලන අගනගරය ලෙස ප්‍රකාශයට පත් වූ අතර රබර්, තේ වගාවන් සහ A4 මාර්ග පද්ධතිය ව්‍යාප්ත විය.',
    },
    image: '/images/history_sripada_1890.jpg',
  },
  {
    id: 'modern',
    era: { en: 'Modern Ratnapura', si: 'නූතන රත්නපුරය' },
    period: { en: '1948 – Present', si: '1948 – වර්තමානය' },
    title: { en: 'Global Gem Hub & Eco-Tourism Gateway', si: 'ගෝලීය මැණික් කේන්ද්‍රය සහ පරිසර සංචාරක ද්වාරය' },
    summary: {
      en: 'Today Ratnapura blends artisanal open-air gem trading with regulated export standards under Sri Lanka’s National Gem and Jewellery Authority (NGJA). Meanwhile, conservation milestones — including Sinharaja’s 1988 UNESCO World Heritage status and Udawalawe National Park (1972) — anchor sustainable tourism.',
      si: 'වර්තමානයේ රත්නපුරය ජාතික මැණික් හා ස්වර්ණාභරණ අධිකාරියේ (NGJA) නියාමනය යටතේ සාම්ප්‍රදායික හා ජාත්‍යන්තර මැණික් වෙළඳාම ඒකාබද්ධ කරයි. සිංහරාජය (1988 යුනෙස්කෝ ලෝක උරුමය) සහ උඩවලව (1972) තිරසාර සංචාරක ව්‍යාපාරයට පදනම සපයයි.',
    },
    image: '/images/ratnapura_town.jpg',
  },
];

export const NATURE_PILLARS: {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
}[] = [
  {
    id: 'rainforests',
    title: { en: 'Lowland & Cloud Rainforests', si: 'පහතරට සහ කඳුකර වැසි වනාන්තර' },
    description: {
      en: 'Spanning from the towering dipterocarp canopy of Sinharaja UNESCO Reserve to the mist-draped Peak Wilderness Sanctuary around Sri Pada, Ratnapura protects Sri Lanka’s richest remaining wet-zone forests.',
      si: 'යුනෙස්කෝ සිංහරාජ වනාන්තරයේ සිට ශ්‍රී පාද සමනල අඩවියේ මීදුම් බර වලාකුළු වනාන්තර දක්වා ශ්‍රී ලංකාවේ වටිනාම තෙත් කලාපීය වන සම්පත රත්නපුරය තුළ සුරැකී පවතී.',
    },
    image: '/images/sinharaja_panorama.jpg',
  },
  {
    id: 'wildlife',
    title: { en: 'Endemic Wildlife & Elephants', si: 'ආවේණික වනජීවීන් සහ වන අලින්' },
    description: {
      en: 'The district uniquely hosts both rare rainforest endemics — including the Sri Lanka Blue Magpie, tree frogs, and Cyathea sinuata tree ferns — and vast herds of wild Sri Lankan elephants roaming Udawalawe National Park.',
      si: 'ශ්‍රී ලංකා කැහිබෙල්ලා, ගස් ගෙම්බන් සහ දුර්ලභ මීවන වර්ග වැනි වැසි වනාන්තර ජීවීන් මෙන්ම උඩවලව ජාතික වනෝද්‍යානයේ නිදැල්ලේ සැරිසරන වන අලි රංචුද මෙම දිස්ත්‍රික්කයේ සුවිශේෂී සම්පතකි.',
    },
    image: '/images/sinharaja_fern.jpg',
  },
  {
    id: 'mountains-rivers',
    title: { en: 'Mountains, Rivers & Conservation', si: 'කඳුකරය, ගංගා සහ පරිසර සංරක්ෂණය' },
    description: {
      en: 'Highland catchments feed the Kalu Ganga, Kuru Ganga, and Walawe rivers, sustaining wetlands, agriculture, and drinking water across southern Sri Lanka. Responsible eco-tourism directly supports local forest protection and river restoration.',
      si: 'කඳුකර ජල පෝෂක කලාප කළු ගඟ, කුරු ගඟ සහ වලවේ ගංගා පෝෂණය කරමින් දකුණු ශ්‍රී ලංකාවේ කෘෂිකර්මාන්තය සහ පානීය ජලය සුරකී. වගකිවයුතු පරිසර සංචාරක ව්‍යාපාරය වනාන්තර සංරක්ෂණයට ඍජු සහයක් ලබා දෙයි.',
    },
    image: '/images/maskeliya_highlands.jpg',
  },
];

export const RELIGIOUS_SITES: ReligiousSite[] = [
  {
    id: 'sri-pada-sacred',
    tradition: 'buddhist',
    traditionLabel: { en: 'Multi-Faith Sacred Summit', si: 'සර්ව ආගමික පූජනීය කඳු මුදුන' },
    name: { en: 'Sri Pada (Samanalakanda)', si: 'ශ්‍රී පාදය (සමනල කන්ද)' },
    location: { en: 'Peak Wilderness Sanctuary', si: 'සමනල අඩවිය රක්ෂිතය' },
    description: {
      en: 'Revered across Sri Lanka as a sacred footprint pilgrimage by Buddhists, Hindus, Muslims, and Christians for more than a millennium.',
      si: 'බෞද්ධ, හින්දු, ඉස්ලාම් සහ ක්‍රිස්තියානි යන ප්‍රධාන ආගම් හතරේම බැතිමතුන් සහස්‍ර ගණනක් පුරා එකම ගෞරවයෙන් වන්දනාමාන කරන පූජනීය කඳු මුදුනයි.',
    },
    festival: { en: 'Pilgrimage Season: Unduvap to Vesak Poya', si: 'වන්දනා සමය: උඳුවප් පෝය සිට වෙසක් පෝය දක්වා' },
    image: '/images/sri_pada_peak.jpg',
    mapQuery: 'Sri Pada Adams Peak Sri Lanka',
  },
  {
    id: 'maha-saman-sacred',
    tradition: 'devalaya',
    traditionLabel: { en: 'Devalaya & Buddhist Shrine', si: 'දේවාලය සහ බෞද්ධ පුදබිම' },
    name: { en: 'Sabaragamuwa Maha Saman Devalaya', si: 'සබරගමුව මහා සමන් දේවාලය' },
    location: { en: 'Ratnapura', si: 'රත්නපුර' },
    description: {
      en: 'Centuries-old shrine dedicated to deity Sumana Saman, uniting traditional Sabaragamuwa drumming, ritual offerings, and community unity.',
      si: 'සුමන සමන් දෙවියන් වෙනුවෙන් කැප වූ, සබරගමු වාදන, පූජා විධි සහ සමාජ සමගිය විදහා දක්වන පැරණිතම පුදබිමකි.',
    },
    festival: { en: 'Annual Maha Saman Devalaya Esala Perahera', si: 'වාර්ෂික ඇසළ පෙරහැර මංගල්‍යය' },
    image: '/images/maha_saman_devalaya.jpg',
    mapQuery: 'Sabaragamuwa Maha Saman Devalaya Ratnapura',
  },
  {
    id: 'buddhist-temples',
    tradition: 'buddhist',
    traditionLabel: { en: 'Buddhist Heritage', si: 'බෞද්ධ උරුමය' },
    name: { en: 'Historic Viharayas Across the District', si: 'දිස්ත්‍රික්කයේ ඓතිහාසික විහාරස්ථාන' },
    location: { en: 'Potgul, Sankhapala & Rural Sabaragamuwa', si: 'පොත්ගුල් විහාරය, සංඛපාල සහ ග්‍රාමීය පුදබිම්' },
    description: {
      en: 'Across Ratnapura, serene Buddhist temples preserve Kandyan-era murals, stone inscriptions, pirivena learning traditions, and Vesak / Poson lantern observances.',
      si: 'රත්නපුර දිස්ත්‍රික්කය පුරා පිහිටි පුරාණ විහාරස්ථානවල බිතුසිතුවම්, සෙල්ලිපි, පිරිවෙන් අධ්‍යාපන උරුමය සහ වෙසක්/පොසොන් ආගමික චාරිත්‍ර සුරැකී පවතී.',
    },
    festival: { en: 'Vesak, Poson & Esala Poya Observances', si: 'වෙසක්, පොසොන් සහ ඇසළ පෝය උත්සව' },
    mapQuery: 'Potgul Viharaya Ratnapura Sri Lanka',
  },
  {
    id: 'hindu-kovils',
    tradition: 'hindu',
    traditionLabel: { en: 'Hindu Heritage', si: 'හින්දු උරුමය' },
    name: { en: 'Hindu Kovils of Ratnapura & Estate Communities', si: 'රත්නපුර හා වතුකර ප්‍රජාවගේ හින්දු කෝවිල්' },
    location: { en: 'Ratnapura Town & Tea Highland Communities', si: 'රත්නපුර නගරය සහ තේ වතු ප්‍රදේශ' },
    description: {
      en: 'Colourful kovils serve Tamil Hindu communities across Ratnapura town and surrounding tea estates, celebrating vibrant chariot processions and devotional music.',
      si: 'රත්නපුර නගරයේ සහ අවට තේ වතු ප්‍රදේශවල දෙමළ හින්දු බැතිමතුන්ගේ ආගමික මධ්‍යස්ථාන වන කෝවිල්වල තේර් උත්සව සහ භක්ති ගීත සංස්කෘතිය මැනවින් දිස්වේ.',
    },
    festival: { en: 'Thai Pongal, Maha Shivaratri & Deepavali', si: 'තෛපොංගල්, මහා ශිවරාත්‍රී සහ දීපවාලි' },
    mapQuery: 'Hindu Temple Kovil Ratnapura Sri Lanka',
  },
  {
    id: 'mosques',
    tradition: 'islamic',
    traditionLabel: { en: 'Islamic Heritage', si: 'ඉස්ලාම් උරුමය' },
    name: { en: 'Mosques & Historic Muslim Communities', si: 'මුස්ලිම් පල්ලි සහ ඓතිහාසික ප්‍රජාව' },
    location: { en: 'Ratnapura Town, Pelmadulla & Balangoda', si: 'රත්නපුර, පැල්මඩුල්ල සහ බලංගොඩ' },
    description: {
      en: 'Muslim communities have played a vital, centuries-old role in Ratnapura’s gemstone trade and commerce. Local mosques welcome respectful visitors and anchor charity and community life.',
      si: 'සියවස් ගණනක් පුරා රත්නපුරයේ මැණික් වෙළඳාමට සහ ආර්ථිකයට දායක වූ මුස්ලිම් ප්‍රජාවගේ පල්ලි, දානමය කටයුතු සහ සමාජ සමගිය සංකේතවත් කරයි.',
    },
    festival: { en: 'Eid-ul-Fitr (Ramazan) & Eid-ul-Adha (Hajj)', si: 'ඊදුල් ෆිතර් (රාමසාන්) සහ ඊදුල් අල්හා (හජ්)' },
    mapQuery: 'Mosque Ratnapura Sri Lanka',
  },
  {
    id: 'churches',
    tradition: 'christian',
    traditionLabel: { en: 'Christian Heritage', si: 'ක්‍රිස්තියානි උරුමය' },
    name: { en: 'Churches of Ratnapura District', si: 'රත්නපුර දිස්ත්‍රික්කයේ කිතුනු දේවස්ථාන' },
    location: { en: 'Ratnapura Town & Sabaragamuwa Towns', si: 'රත්නපුර නගරය සහ සබරගමු නගර' },
    description: {
      en: 'Historic Catholic and Christian parishes across Ratnapura foster education, social welfare, and peaceful interfaith coexistence throughout the province.',
      si: 'අධ්‍යාපනය, සමාජ සුභසාධනය සහ සර්ව ආගමික සමගිය වර්ධනය කරන ඓතිහාසික කතෝලික සහ ක්‍රිස්තියානි දේවස්ථාන දිස්ත්‍රික්කය පුරා පිහිටා ඇත.',
    },
    festival: { en: 'Christmas, Easter & Annual Feast Days', si: 'නත්තල්, පාස්කු සහ වාර්ෂික මංගල්‍යයන්' },
    mapQuery: 'Church Ratnapura Sri Lanka',
  },
];

export const CULTURE_ITEMS: CultureItem[] = [
  {
    id: 'sabaragamuwa-dance',
    title: { en: 'Sabaragamuwa Traditional Dancing', si: 'සබරගමු සාම්ප්‍රදායික නර්තන කලාව' },
    subtitle: { en: 'Distinctive Classical Tradition of Sri Lanka', si: 'ශ්‍රී ලංකාවේ සුවිශේෂී සම්භාව්‍ය නර්තන සම්ප්‍රදාය' },
    description: {
      en: 'Recognised alongside Kandyan and Low-Country traditions as one of Sri Lanka’s three main classical dance styles, Sabaragamuwa dance features vigorous footwork, soaring leaps, rhythmic Dawul drums, and traditional ceremonial costumes performed at temple peraheras.',
      si: 'උඩරට සහ පහතරට සමඟ ශ්‍රී ලංකාවේ ප්‍රධාන සම්භාව්‍ය නර්තන සම්ප්‍රදායන් තුනෙන් එකක් වන සබරගමු නර්තනය, දවුල් බෙර නාදය, වේගවත් පාද චලනයන් සහ අලංකාර වෙස් නර්තන ඇඳුම් වලින් සමන්විත වේ.',
    },
    image: '/images/sabaragamuwa_dance.jpg',
  },
  {
    id: 'festivals',
    title: { en: 'Traditional Festivals & Peraheras', si: 'සාම්ප්‍රදායික උත්සව සහ පෙරහැර' },
    subtitle: { en: 'Esala Perahera & Sinhala–Tamil New Year', si: 'ඇසළ පෙරහැර සහ සිංහල–දෙමළ අලුත් අවුරුද්ද' },
    description: {
      en: 'Seasonal rhythms shape community life — from the grandeur of the Sabaragamuwa Maha Saman Devalaya Esala Perahera with whip-crackers and dancers, to April’s Aluth Avurudu games, sweets, and oil-lamp rituals.',
      si: 'කසකරුවන් සහ නර්තන ශිල්පීන්ගෙන් හැඩවුණු මහා සමන් දේවාල ඇසළ පෙරහැර මෙන්ම අප්‍රේල් මස පවත්වන සිංහල–දෙමළ අලුත් අවුරුදු චාරිත්‍ර හා ක්‍රීඩා ජන ජීවිතය වර්ණවත් කරයි.',
    },
    image: '/images/maha_saman_devalaya.jpg',
  },
  {
    id: 'crafts',
    title: { en: 'Gem Craftsmanship & Rural Crafts', si: 'මැණික් කර්මාන්තය සහ ග්‍රාමීය අත්කම්' },
    subtitle: { en: 'Lapidary Arts, Reed Weaving & Brasswork', si: 'මැණික් කැපුම් ශිල්පය, වේවැල් සහ පිත්තල කර්මාන්තය' },
    description: {
      en: 'Beyond world-renowned gem cutting and jewellery-making, Sabaragamuwa artisans craft woven bamboo gem-washing baskets, rush mats, clay pottery, and heirloom brassware rooted in village self-sufficiency.',
      si: 'ලෝක ප්‍රකට මැණික් කැපීම සහ ආභරණ සෑදීමට අමතරව ඉල්ලම් සෝදන වේවැල් කූඩ, පැදුරු විවීම, මැටි භාණ්ඩ සහ පාරම්පරික පිත්තල කර්මාන්තය සබරගමු ග්‍රාමීය ශිල්පීන් අතින් රැකී පවතී.',
    },
    image: '/images/gem_mining_pelmadulla.jpg',
  },
];

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 'rice-curry',
    category: 'meal',
    name: { en: 'Traditional Sri Lankan Rice & Curry', si: 'සාම්ප්‍රදායික බත් සහ ව්‍යංජන' },
    description: {
      en: 'Steaming red or white heirloom rice paired with coconut-milk jackfruit (polos), dhal, leafy mallung, spiced river fish, and tangy chutneys cooked in clay pots.',
      si: 'රතු හෝ සුදු සහල් බත් සමඟ පොළොස්, පරිප්පු, මැල්ලුම්, මැටි වළංවල පිසූ මාළු ඇඹුල් තියල් සහ චට්නි වර්ග.',
    },
    image: '/images/food_rice_curry.jpg',
  },
  {
    id: 'pol-sambol',
    category: 'meal',
    name: { en: 'Pol Sambol & Hoppers (Appa)', si: 'පොල් සම්බෝල සහ ආප්ප' },
    description: {
      en: 'Bowl-shaped crispy rice-flour hoppers served hot at dawn or dusk alongside freshly scraped coconut, red chilli, lime, and Maldive-fish pol sambol.',
      si: 'උදෑසන හෝ සවස් වරුවේ උණුසුම්ව පිළිගන්වන හැපෙනසුළු ආප්ප සහ දෙහි, මිරිස්, පොල් මුසු නැවුම් පොල් සම්බෝල.',
    },
    image: '/images/food_hoppers.jpg',
  },
  {
    id: 'kiribath',
    category: 'meal',
    name: { en: 'Kiribath (Milk Rice)', si: 'කිරිබත්' },
    description: {
      en: 'Auspicious diamond-cut rice simmered slowly in thick coconut milk, prepared across Ratnapura for New Year mornings, weddings, and pilgrimage send-offs.',
      si: 'අලුත් අවුරුදු, මංගල උත්සව සහ සුබ කටයුතුවලදී උකු පොල් කිරෙන් පිසින සාම්ප්‍රදායික කිරිබත්.',
    },
    image: '/images/food_kiribath.jpg',
  },
  {
    id: 'kalu-dodol',
    category: 'sweet',
    name: { en: 'Kalu Dodol & Kithul Treacle Sweets', si: 'කළු දොදොල් සහ කිතුල් පැණි රසකැවිලි' },
    description: {
      en: 'Rich dark caramel confection slow-stirred with coconut milk, rice flour, and Sabaragamuwa kithul palm jaggery — deeply fragrant with cardamom and cashews.',
      si: 'සබරගමුවේ පිරිසිදු කිතුල් හකුරු, පොල් කිරි, හාල් පිටි සහ කජු එක්කර මඳ ගින්නේ හැඳිගාමින් සාදන රසවත් කළු දොදොල්.',
    },
    image: '/images/food_kalu_dodol.jpg',
  },
  {
    id: 'kavum-kokis',
    category: 'sweet',
    name: { en: 'Konda Kavum & Kokis', si: 'කොණ්ඩ කැවුම් සහ කොකිස්' },
    description: {
      en: 'Iconic festive sweets made from rice flour and kithul treacle (kavum) alongside crisp floral-shaped kokis fried in coconut oil for April celebrations.',
      si: 'හාල් පිටි සහ කිතුල් පැණි යොදා සාදන කොණ්ඩ කැවුම් සහ හැපෙනසුළු කොකිස් අවුරුදු කෑම මේසයේ අනිවාර්ය අංග වේ.',
    },
    image: '/images/food_kavum.jpg',
  },
  {
    id: 'regional-produce',
    category: 'produce',
    name: { en: 'Sabaragamuwa Tea, Kithul & Tropical Fruit', si: 'සබරගමු තේ, කිතුල් සහ පලතුරු' },
    description: {
      en: 'The district produces bold low-grown Ceylon tea, pure kithul treacle and jaggery tapped from fish-tail palms, black pepper, cinnamon, rambutans, mangosteen, and Embilipitiya bananas.',
      si: 'පහතරට කළු තේ, පිරිසිදු කිතුල් පැණි සහ හකුරු, ගම්මිරිස්, කුරුඳු, රඹුටන්, මැංගුස් සහ ඇඹිලිපිටිය කෙසෙල් දිස්ත්‍රික්කයේ ප්‍රධාන කෘෂි නිෂ්පාදන වේ.',
    },
    image: '/images/ceylon_tea.jpg',
  },
];
