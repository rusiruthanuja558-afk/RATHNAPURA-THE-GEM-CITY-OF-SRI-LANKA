import { BusinessCategory, GalleryItem, ItineraryDay, LocalizedText } from '../types/content';

export const TRANSPORT_MODES: {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  duration: LocalizedText;
}[] = [
  {
    id: 'road-a4',
    title: { en: 'By Road via A4 High-Level Highway', si: 'A4 හයි-ලෙවල් මාර්ගය ඔස්සේ' },
    summary: {
      en: 'The main arterial route links Colombo directly to Ratnapura via Homagama, Avissawella, and Kuruwita, continuing eastward toward Pelmadulla, Balangoda, and Badulla.',
      si: 'හෝමාගම, අවිස්සාවේල්ල සහ කුරුවිට හරහා කොළඹ සිට රත්නපුරයට ඍජුව පැමිණිය හැකි ප්‍රධාන මාර්ගය වන අතර එය පැල්මඩුල්ල, බලංගොඩ සහ බදුල්ල දක්වා දිවේ.',
    },
    duration: { en: 'Approx. 101 km · 2.5–3.5 hours from Colombo', si: 'ආසන්නව කි.මී. 101 · පැය 2.5–3.5 ක ගමන් කාලය' },
  },
  {
    id: 'bus',
    title: { en: 'Public & Intercity Buses (Route 122)', si: 'පොදු සහ අන්තර් පළාත් බස් රථ (122 මාර්ගය)' },
    summary: {
      en: 'Frequent CTB and private buses run daily between Colombo Pettah/Makumbura MMC and Ratnapura, Embilipitiya, and Balangoda along Route 122 and connecting highland lines.',
      si: 'කොළඹ පිටකොටුව සහ මාකුඹුර බහුවිධ ප්‍රවාහන මධ්‍යස්ථානයේ සිට රත්නපුර, ඇඹිලිපිටිය සහ බලංගොඩ දක්වා 122 බස් රථ නිරන්තරයෙන් ධාවනය වේ.',
    },
    duration: { en: 'Frequent daily departures from dawn to dusk', si: 'උදෑසන සිට රාත්‍රිය දක්වා නිරන්තර ධාවනය' },
  },
  {
    id: 'regional',
    title: { en: 'Regional Connectors (Southern & Hill Country)', si: 'දකුණු සහ කඳුකර සම්බන්ධතා මාර්ග' },
    summary: {
      en: 'From Galle/Matara or the Southern Expressway, travellers reach Ratnapura via Embilipitiya (A18) or Kalawana/Sinharaja. From Kandy/Hatton, routes descend past Avissawella or Balangoda.',
      si: 'දකුණු අධිවේගී මාර්ගයෙන් ඇඹිලිපිටිය (A18) හෝ කලවාන හරහා රත්නපුරයට පැමිණිය හැක. මහනුවර/හැටන් සිට අවිස්සාවේල්ල හෝ බලංගොඩ ඔස්සේ ළඟා විය හැක.',
    },
    duration: { en: 'Scenic wet-zone & highland drives', si: 'සුන්දර තෙත් කලාපීය සහ කඳුකර ගමන් මාර්ග' },
  },
];

export const ITINERARY_ONE_DAY: ItineraryDay[] = [
  {
    id: 'day-1-only',
    dayLabel: { en: 'One-Day Circuit', si: 'එක්දින සංචාරය' },
    title: { en: 'Gems, Sacred Heritage & Bopath Ella', si: 'මැණික්, පූජනීය උරුමය සහ බෝපත් ඇල්ල' },
    stops: [
      {
        time: '08:00',
        title: { en: 'Ratnapura Traditional Gem Quarter', si: 'රත්නපුර මැණික් වෙළඳපොළ' },
        note: { en: 'Watch morning daylight sorting and learn how NGJA certification protects buyers.', si: 'උදෑසන දිවා ආලෝකයේදී මැණික් පරීක්ෂාව සහ NGJA සහතිකකරණය නරඹන්න.' },
      },
      {
        time: '10:00',
        title: { en: 'Ratnapura National Museum (Ehelepola Walawwa)', si: 'රත්නපුර ජාතික කෞතුකාගාරය' },
        note: { en: 'Explore prehistoric fossils, ancient stone tools, and Sabaragamuwa artefacts.', si: 'ප්‍රාග් ඓතිහාසික පොසිල සහ සබරගමු පුරාවස්තු නරඹන්න.' },
      },
      {
        time: '11:45',
        title: { en: 'Sabaragamuwa Maha Saman Devalaya', si: 'සබරගමුව මහා සමන් දේවාලය' },
        note: { en: 'Walk the historic 13th-century courtyard dedicated to guardian deity Sumana Saman.', si: '13 වන සියවසේ සුමන සමන් දේවාල පරිශ්‍රය වන්දනා කරන්න.' },
      },
      {
        time: '13:15',
        title: { en: 'Local Rice & Curry Lunch', si: 'දේශීය බත් සහ ව්‍යංජන දිවා ආහාරය' },
        note: { en: 'Sample traditional Sabaragamuwa jackfruit, leafy mallung, and kithul desserts.', si: 'සාම්ප්‍රදායික පොළොස්, මැල්ලුම් සහ කිතුල් අතුරුපස රස විඳින්න.' },
      },
      {
        time: '15:00',
        title: { en: 'Bopath Ella Falls (Kuruwita)', si: 'බෝපත් ඇල්ල (කුරුවිට)' },
        note: { en: 'Relax along viewing decks overlooking the iconic 30-metre Bo-leaf waterfall.', si: 'මීටර් 30 ක බෝපත් ඇල්ල නැරඹුම් වේදිකාවෙන් නරඹන්න.' },
      },
    ],
  },
];

export const ITINERARY_TWO_DAY: ItineraryDay[] = [
  {
    id: 'day-1-of-2',
    dayLabel: { en: 'Day 01', si: '01 වන දිනය' },
    title: { en: 'City Heritage, Gem Craft & Waterfalls', si: 'නගර උරුමය, මැණික් කලාව සහ දිය ඇලි' },
    stops: [
      {
        time: '08:30',
        title: { en: 'Morning Gem Trade & Museum', si: 'උදෑසන මැණික් වෙළඳපොළ සහ කෞතුකාගාරය' },
        note: { en: 'Observe traditional daylight trading followed by Ehelepola Walawwa exhibits.', si: 'දිවා ආලෝකයේ මැණික් වෙළඳාම සහ ඇහැළේපොල වලව්ව නැරඹීම.' },
      },
      {
        time: '11:30',
        title: { en: 'Maha Saman Devalaya & Katugas Ella', si: 'මහා සමන් දේවාලය සහ කටුගස් ඇල්ල' },
        note: { en: 'Visit the revered shrine and enjoy a calm forested detour to Katugas Ella.', si: 'පූජනීය දේවාලය සහ නිහඬ කටුගස් ඇල්ල නරඹන්න.' },
      },
      {
        time: '15:00',
        title: { en: 'Bopath Ella & Kuru Ganga Valley', si: 'බෝපත් ඇල්ල සහ කුරු ගඟ නිම්නය' },
        note: { en: 'Afternoon light at Bopath Ella before resting near Ratnapura or Kalawana.', si: 'සවස් යාමයේ බෝපත් ඇල්ල නරඹා රාත්‍රී නවාතැන් ගන්න.' },
      },
    ],
  },
  {
    id: 'day-2-of-2',
    dayLabel: { en: 'Day 02', si: '02 වන දිනය' },
    title: { en: 'Choose Rainforest (Sinharaja) or Safari (Udawalawe)', si: 'සිංහරාජ වැසි වනාන්තරය හෝ උඩවලව සෆාරිය' },
    stops: [
      {
        time: '06:00',
        title: { en: 'Option A: Sinharaja via Nivithigala & Kudawa', si: 'විකල්පය A: නිවිතිගල / කුඩව ඔස්සේ සිංහරාජය' },
        note: { en: 'Guided UNESCO rainforest hike spotting endemic bird flocks and towering trees.', si: 'මාර්ගෝපදේශකයෙකු සමඟ ආවේණික පක්ෂීන් සහ ශාක නැරඹීමේ චාරිකාව.' },
      },
      {
        time: '06:00',
        title: { en: 'Option B: Udawalawe Safari via Pelmadulla & Embilipitiya', si: 'විකල්පය B: පැල්මඩුල්ල ඔස්සේ උඩවලව සෆාරිය' },
        note: { en: 'Dawn jeep safari through open grasslands to observe wild elephant herds.', si: 'උදෑසන සෆාරියකින් වන අලි රංචු නැරඹීම.' },
      },
      {
        time: '15:30',
        title: { en: 'Eastern Return Option: Balangoda & Pahanthudawa', si: 'නැගෙනහිර විකල්පය: බලංගොඩ සහ පහන්තුඩාව' },
        note: { en: 'Combine highland tea vistas around Balangoda with the oil-lamp waterfall at Belihuloya.', si: 'බලංගොඩ තේ වතු දසුන් සහ පහන්තුඩාව ඇල්ල සමඟ ආපසු ගමන.' },
      },
    ],
  },
];

export const SAFETY_TIPS: LocalizedText[] = [
  {
    en: 'Monsoon Awareness: Heavy rain triggers sudden river swells and slippery rocks at waterfalls — check local weather before bathing or hiking.',
    si: 'මෝසම් අවධානය: තද වැසි සමඟ ගංගා ජල මට්ටම හදිසියේ ඉහළ යා හැකි බැවින් දිය ඇලි අසල කාලගුණය පරීක්ෂා කරන්න.',
  },
  {
    en: 'Verified Gem Buying: Purchase gemstones only from NGJA-licensed dealers and always request independent laboratory certification.',
    si: 'විශ්වාසනීය මැණික් මිලදී ගැනීම: NGJA බලපත්‍රලාභී වෙළෙන්දන්ගෙන් පමණක් සහතිකලත් මැණික් මිලදී ගන්න.',
  },
  {
    en: 'Responsible Eco-Tourism: Leave no plastics inside Sinharaja, Udawalawe, Sri Pada, or waterfall trails; support licensed local trackers.',
    si: 'වගකිවයුතු පරිසර සංචාරක: සිංහරාජය, උඩවලව, ශ්‍රී පාදය සහ දිය ඇලි අසල ප්ලාස්ටික් කසළ දැමීමෙන් වළකින්න.',
  },
  {
    en: 'Cultural Respect: Dress modestly at temples, devalayas, kovils, mosques, and churches, and ask permission before photographing worshippers.',
    si: 'සංස්කෘතික ගෞරවය: සියලුම ආගමික ස්ථානවලදී සුදුසු ඇඳුම් අඳින්න; ඡායාරූප ගැනීමට පෙර අවසර ගන්න.',
  },
];

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    id: 'hotels',
    name: { en: 'Hotels & Boutique Stays', si: 'හෝටල් සහ සුඛෝපභෝගී නවාතැන්' },
    description: {
      en: 'Search verified hotels and riverfront properties across Ratnapura town, Kuruwita, Balangoda, and Embilipitiya.',
      si: 'රත්නපුර නගරය, කුරුවිට, බලංගොඩ සහ ඇඹිලිපිටිය ප්‍රදේශවල සත්‍යාපිත හෝටල් සොයන්න.',
    },
    guidance: {
      en: 'Check Sri Lanka Tourism Development Authority (SLTDA) registration and recent guest reviews before booking.',
      si: 'වෙන්කිරීමට පෙර SLTDA ලියාපදිංචිය සහ මෑතකාලීන අමුත්තන්ගේ අදහස් පරීක්ෂා කරන්න.',
    },
    mapsSearchQuery: 'hotels in Ratnapura Sri Lanka',
  },
  {
    id: 'guesthouses',
    name: { en: 'Guesthouses & Eco-Lodges', si: 'තානායම් සහ පරිසර හිතකාමී නවාතැන්' },
    description: {
      en: 'Family-run homestays and rainforest eco-lodges near Kudawa (Sinharaja), Belihuloya, and Udawalawe.',
      si: 'සිංහරාජය (කුඩව), බෙලිහුල්ඔය සහ උඩවලව අසල පරිසර හිතකාමී නවාතැන් සහ ගෘහස්ථ නවාතැන්.',
    },
    guidance: {
      en: 'Confirm guided rainforest transport and meal arrangements directly with the host prior to arrival.',
      si: 'පැමිණීමට පෙර ආහාර සහ මාර්ගෝපදේශක ප්‍රවාහන පහසුකම් නවාතැන සමඟ තහවුරු කර ගන්න.',
    },
    mapsSearchQuery: 'guesthouses eco lodges Ratnapura District Sri Lanka',
  },
  {
    id: 'restaurants',
    name: { en: 'Restaurants & Local Eateries', si: 'ආපනශාලා සහ දේශීය භෝජනාගාර' },
    description: {
      en: 'Discover authentic Sabaragamuwa rice-and-curry buffets, bakery stops, tea lounges, and fresh fruit juice cafes.',
      si: 'සාම්ප්‍රදායික සබරගමු බත් සහ ව්‍යංජන, බේකරි, තේ පාන සහ නැවුම් පලතුරු බීම හල් සොයන්න.',
    },
    guidance: {
      en: 'Look for busy local dining spots around Main Street and bus-stand corridors for freshly cooked meals.',
      si: 'නැවුම්ව පිසූ ආහාර සඳහා ප්‍රධාන වීදිය අවට කාර්යබහුල දේශීය ආපනශාලා තෝරා ගන්න.',
    },
    mapsSearchQuery: 'restaurants in Ratnapura Sri Lanka',
  },
  {
    id: 'gem-museums',
    name: { en: 'Gem Museums & Laboratories', si: 'මැණික් කෞතුකාගාර සහ රසායනාගාර' },
    description: {
      en: 'Educational gem museums, lapidary viewing galleries, and accredited gemmological testing laboratories.',
      si: 'අධ්‍යාපනික මැණික් කෞතුකාගාර, කැපුම් ප්‍රදර්ශනාගාර සහ පිළිගත් මැණික් පරීක්ෂණ රසායනාගාර.',
    },
    guidance: {
      en: 'Always request written mineral identification reports when purchasing high-value sapphires or chrysoberyl.',
      si: 'වටිනා මැණික් මිලදී ගැනීමේදී සෑම විටම ලිඛිත රසායනාගාර හඳුනාගැනීමේ වාර්තාවක් ලබා ගන්න.',
    },
    mapsSearchQuery: 'gem museum testing lab Ratnapura Sri Lanka',
  },
  {
    id: 'gem-exhibitions',
    name: { en: 'Licensed Gem Shops & Exhibitions', si: 'බලපත්‍රලාභී මැණික් අලෙවිසැල් සහ ප්‍රදර්ශන' },
    description: {
      en: 'Locate authorized gemstone showrooms, cutting centres, and seasonal trade exhibitions across Ratnapura.',
      si: 'රත්නපුරයේ බලපත්‍රලාභී මැණික් ප්‍රදර්ශනාගාර, කැපුම් මධ්‍යස්ථාන සහ ප්‍රදර්ශන සොයන්න.',
    },
    guidance: {
      en: 'Verify valid NGJA licensing and retain official export invoices for customs clearance.',
      si: 'වලංගු NGJA බලපත්‍රය සහ රේගු නිෂ්කාශනය සඳහා නිල ඉන්වොයිස්පත රඳවා ගන්න.',
    },
    mapsSearchQuery: 'gem shop jewellery Ratnapura Sri Lanka',
  },
  {
    id: 'crafts-services',
    name: { en: 'Craft Shops & Tourist Services', si: 'අත්කම් අලෙවිසැල් සහ සංචාරක සේවා' },
    description: {
      en: 'Local artisan handicrafts, spice cooperatives, licensed safari jeep operators, and registered tour guides.',
      si: 'දේශීය අත්කම්, කුළුබඩු අලෙවිසැල්, සෆාරි ජීප් රථ සේවා සහ ලියාපදිංචි සංචාරක මාර්ගෝපදේශකයන්.',
    },
    guidance: {
      en: 'Confirm official guide ID cards and transparent daily rates before confirming excursions.',
      si: 'ගමන් ආරම්භ කිරීමට පෙර නිල මාර්ගෝපදේශක හැඳුනුම්පත සහ පැහැදිලි ගාස්තු තහවුරු කර ගන්න.',
    },
    mapsSearchQuery: 'tourist information guide Ratnapura Sri Lanka',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-sripada-sunrise',
    category: 'nature',
    title: { en: 'Dawn Shadow of Sri Pada', si: 'ශ්‍රී පාද හිරු උදාවේ සෙවනැල්ල' },
    location: { en: 'Peak Wilderness Sanctuary', si: 'සමනල අඩවිය' },
    image: '/images/sri_pada_sunrise.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-bopath',
    category: 'waterfalls',
    title: { en: 'Bopath Ella Falls', si: 'බෝපත් ඇල්ල' },
    location: { en: 'Kuruwita, Ratnapura', si: 'කුරුවිට, රත්නපුර' },
    image: '/images/bopath_ella.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-sapphire',
    category: 'gems',
    title: { en: 'Logan Blue Sapphire (Sri Lankan Origin)', si: 'ලෝගන් නිල් මැණික (ශ්‍රී ලංකාව)' },
    location: { en: 'Smithsonian / Archive', si: 'ලේඛනාගාර ඡායාරූපය' },
    image: '/images/gem_blue_sapphire.jpg',
    credit: 'Smithsonian Institution / Wikimedia Commons',
    license: 'CC0 / Public Domain',
    aspect: 'square',
  },
  {
    id: 'g-mining',
    category: 'gems',
    title: { en: 'Hand-Sorting Washed Gem Gravel', si: 'සේදූ ඉල්ලම් පස් අතින් වෙන් කිරීම' },
    location: { en: 'Pelmadulla, Ratnapura District', si: 'පැල්මඩුල්ල, රත්නපුර' },
    image: '/images/gem_mining_pelmadulla.jpg',
    credit: 'Wikimedia Commons (2026)',
    license: 'CC BY-SA 4.0',
    aspect: 'tall',
  },
  {
    id: 'g-saman',
    category: 'heritage',
    title: { en: 'Sabaragamuwa Maha Saman Devalaya', si: 'සබරගමුව මහා සමන් දේවාලය' },
    location: { en: 'Ratnapura', si: 'රත්නපුර' },
    image: '/images/maha_saman_devalaya.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-sinharaja',
    category: 'nature',
    title: { en: 'Sinharaja Primary Rainforest', si: 'සිංහරාජ ප්‍රාථමික වැසි වනාන්තරය' },
    location: { en: 'Ratnapura District (UNESCO)', si: 'රත්නපුර දිස්ත්‍රික්කය (යුනෙස්කෝ)' },
    image: '/images/sinharaja_forest.jpg',
    credit: 'Dan Lundberg / Wikimedia Commons',
    license: 'CC BY-SA 2.0',
    aspect: 'wide',
  },
  {
    id: 'g-pahanthudawa',
    category: 'waterfalls',
    title: { en: 'Pahanthudawa Waterfall', si: 'පහන්තුඩාව ඇල්ල' },
    location: { en: 'Belihuloya, Ratnapura District', si: 'බෙලිහුල්ඔය, රත්නපුර' },
    image: '/images/pahanthudawa_ella.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'square',
  },
  {
    id: 'g-udawalawe',
    category: 'nature',
    title: { en: 'Udawalawe Elephant Habitat', si: 'උඩවලව වන අලි වාසභූමිය' },
    location: { en: 'Udawalawe National Park', si: 'උඩවලව ජාතික වනෝද්‍යානය' },
    image: '/images/udawalawe_elephant.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-star-sapphire',
    category: 'gems',
    title: { en: 'Star of India (Sri Lankan Star Sapphire)', si: 'ස්ටාර් ඔෆ් ඉන්ඩියා තරු මැණික' },
    location: { en: 'Archive Specimen', si: 'කෞතුකාගාර නිදර්ශකය' },
    image: '/images/gem_star_sapphire.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'square',
  },
  {
    id: 'g-dance',
    category: 'culture',
    title: { en: 'Classical Sri Lankan Dance Tradition', si: 'සාම්ප්‍රදායික ශ්‍රී ලාංකේය නර්තනය' },
    location: { en: 'Cultural Heritage', si: 'සංස්කෘතික උරුමය' },
    image: '/images/sabaragamuwa_dance.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-food-curry',
    category: 'food',
    title: { en: 'Traditional Sri Lankan Rice & Curry', si: 'සාම්ප්‍රදායික බත් සහ ව්‍යංජන' },
    location: { en: 'Regional Cuisine', si: 'දේශීය ආහාර' },
    image: '/images/food_rice_curry.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-food-dodol',
    category: 'food',
    title: { en: 'Kalu Dodol Traditional Sweet', si: 'කළු දොදොල් සාම්ප්‍රදායික රසකැවිල්ල' },
    location: { en: 'Sabaragamuwa Festivities', si: 'සබරගමු උත්සව ආහාර' },
    image: '/images/food_kalu_dodol.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'square',
  },
  {
    id: 'g-clocktower',
    category: 'heritage',
    title: { en: 'Ratnapura Town Clock Tower', si: 'රත්නපුර නගර ඔරලෝසු කණුව' },
    location: { en: 'Ratnapura City Centre', si: 'රත්නපුර නගර මධ්‍යය' },
    image: '/images/ratnapura_town.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'tall',
  },
  {
    id: 'g-kalu-ganga',
    category: 'nature',
    title: { en: 'Kalu Ganga River Basin', si: 'කළු ගඟ නිම්නය' },
    location: { en: 'Sabaragamuwa Province', si: 'සබරගමුව පළාත' },
    image: '/images/kalu_ganga.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-tea',
    category: 'nature',
    title: { en: 'Low-Grown Sabaragamuwa Tea Hills', si: 'සබරගමු පහතරට තේ වතු' },
    location: { en: 'Pettiagalla, Ratnapura District', si: 'පෙට්ටියගල, රත්නපුර' },
    image: '/images/ceylon_tea.jpg',
    credit: 'Wikimedia Commons Contributor',
    license: 'CC BY-SA',
    aspect: 'wide',
  },
  {
    id: 'g-sripada-1890',
    category: 'heritage',
    title: { en: 'Archival View of Sri Pada (c. 1890)', si: 'ශ්‍රී පාදයේ පැරණි ඡායාරූපය (1890)' },
    location: { en: 'Historical Archive', si: 'ඓතිහාසික ලේඛනාගාරය' },
    image: '/images/history_sripada_1890.jpg',
    credit: 'Historical Archive / Wikimedia Commons',
    license: 'Public Domain',
    aspect: 'square',
  },
];

export const HERO_SLIDES = [
  {
    image: '/images/sri_pada_sunrise.jpg',
    caption: { en: 'Sri Pada (Adam’s Peak) at Dawn', si: 'හිරු උදාවේ ශ්‍රී පාදය' },
  },
  {
    image: '/images/bopath_ella.jpg',
    caption: { en: 'Bopath Ella Falls, Kuruwita', si: 'බෝපත් ඇල්ල, කුරුවිට' },
  },
  {
    image: '/images/sinharaja_forest.jpg',
    caption: { en: 'Sinharaja UNESCO Rainforest', si: 'සිංහරාජ යුනෙස්කෝ වැසි වනාන්තරය' },
  },
  {
    image: '/images/udawalawe_park.jpg',
    caption: { en: 'Udawalawe National Park', si: 'උඩවලව ජාතික වනෝද්‍යානය' },
  },
  {
    image: '/images/maha_saman_devalaya.jpg',
    caption: { en: 'Sabaragamuwa Maha Saman Devalaya', si: 'සබරගමුව මහා සමන් දේවාලය' },
  },
];
