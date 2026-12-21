import { GemstoneItem, LocalizedText } from '../types/content';

export const GEMSTONES: GemstoneItem[] = [
  {
    id: 'blue-sapphire',
    name: { en: 'Blue Sapphire', si: 'නිල් මැණික (කොරන්ඩම්)' },
    sinhalaSubtitle: 'නිල් මැණික',
    mineralFamily: { en: 'Corundum (Al₂O₃)', si: 'කොරන්ඩම් (Al₂O₃)' },
    mohsHardness: '9.0',
    crystalSystem: { en: 'Trigonal (Hexagonal)', si: 'ත්‍රිකෝණාකාර (ෂඩාස්‍රාකාර)' },
    image: '/images/gem_blue_sapphire.jpg',
    imageCredit: 'Logan Sapphire (422.99 ct Sri Lankan blue sapphire) — Smithsonian / Wikimedia Commons',
    accentHex: '#2563EB',
    description: {
      en: 'Ceylon blue sapphires unearthed in Ratnapura’s alluvial gravels (illam) are celebrated globally for their cornflower to velvety royal blue hue, exceptional brilliance, and clarity.',
      si: 'රත්නපුරයේ දියළු ඉල්ලම් තට්ටු වලින් හමුවන ලංකා නිල් මැණික්, ඒවායේ දීප්තිමත් කෝන්ෆ්ලවර් සහ රාජකීය නිල් පැහැය, ඉහළ පැහැදිලි බව සහ අසමසම ආලෝක පරාවර්තනය නිසා ලොව පුරා ප්‍රකටය.',
    },
    characteristics: {
      en: 'Trace elements of iron and titanium create the signature blue colour. With a Mohs hardness of 9, it is second only to diamond in natural mineral durability and exhibits strong pleochroism.',
      si: 'යකඩ සහ ටයිටේනියම් අංශු මගින් නිල් වර්ණය ජනිත වේ. මෝස් දෘඪතා පරිමාණයෙන් 9 ක් වන අතර, දියමන්තියට පමණක් දෙවැනි වන ස්වභාවික දෘඪතාවකින් සහ වර්ණ විවිධත්වයකින් යුක්තය.',
    },
    colourVariations: {
      en: 'Cornflower blue, vivid sky blue, royal velvety blue, indigo, and pastel Ceylon blue.',
      si: 'කෝන්ෆ්ලවර් නිල්, දීප්තිමත් අහස් නිල්, රාජකීය තද නිල් සහ ලා නිල් ප්‍රභේද.',
    },
    historicalImportance: {
      en: 'Sri Lanka supplied historic blue sapphires to royal courts across Europe, the Middle East, and Asia for over two millennia, including the famed 422.99-carat Logan Sapphire displayed in Washington, D.C.',
      si: 'වසර දෙදහසකට අධික කාලයක් යුරෝපයේ, මැද පෙරදිග සහ ආසියාවේ රාජ සභාවන් සඳහා ශ්‍රී ලංකාවෙන් නිල් මැණික් සැපයුණු අතර කැරට් 422.99 ක් බරැති ලෝගන් සැෆයර් (Logan Sapphire) ඊට කදිම නිදසුනකි.',
    },
  },
  {
    id: 'star-sapphire',
    name: { en: 'Star Sapphire', si: 'අර්නූල් / තරු නිල් මැණික' },
    sinhalaSubtitle: 'තරු මැණික (අර්නූල්)',
    mineralFamily: { en: 'Corundum (Rutile-bearing)', si: 'කොරන්ඩම් (රූටයිල් අඩංගු)' },
    mohsHardness: '9.0',
    crystalSystem: { en: 'Trigonal (Cabochon-cut)', si: 'ත්‍රිකෝණාකාර (කැබොෂොන් කැපුම)' },
    image: '/images/gem_star_sapphire.jpg',
    imageCredit: 'Star of India (563.35 ct Sri Lankan star sapphire) — Wikimedia Commons',
    accentHex: '#60A5FA',
    description: {
      en: 'When microscopic rutile silk needles intersect along three crystallographic axes inside a sapphire, cutting it as a domed cabochon reveals a luminous six-rayed star gliding across its surface.',
      si: 'නිල් මැණික තුළ පවතින සියුම් රූටයිල් (සිල්ක්) ඉඳිකටු අක්ෂ තුනක් ඔස්සේ ඡේදනය වීම නිසා කැබොෂොන් ආකාරයෙන් කැපූ විට එහි මතුපිට කිරණ හයක තරු ආලෝකයක් (Asterism) දිස් වේ.',
    },
    characteristics: {
      en: 'This optical phenomenon, called asterism, appears sharpest under a single direct light source such as sunlight or a penlight. Translucent silk density balances star sharpness with rich body colour.',
      si: 'මෙම ප්‍රකාශ සංසිද්ධිය ඇස්ටරිසම් (Asterism) ලෙස හැඳින්වෙන අතර හිරු එළිය හෝ ඍජු ආලෝක ධාරාවක් යටතේ තරු කිරණ ඉතා පැහැදිලිව දිස් වේ.',
    },
    colourVariations: {
      en: 'Steel blue, deep violet-blue, silver-grey, black, pink, and rare golden-yellow star sapphires.',
      si: 'වානේ නිල්, තද නිල්, රිදී අළු, කළු, රෝස සහ දුර්ලභ රන්වන් පැහැති තරු මැණික්.',
    },
    historicalImportance: {
      en: 'The Star of India (563.35 carats), one of the largest and best-known star sapphires ever recorded, originated in Sri Lanka and is housed at the American Museum of Natural History.',
      si: 'ලොව වාර්තා වූ විශාලතම තරු නිල් මැණික් අතරින් එකක් වන කැරට් 563.35 ක් බරැති "ස්ටාර් ඔෆ් ඉන්ඩියා" (Star of India) මැණික ශ්‍රී ලංකාවෙන් හමුවී ඇත.',
    },
  },
  {
    id: 'ruby',
    name: { en: 'Ruby', si: 'රතු මැණික (පද්මරාග / කුරුවින්ද)' },
    sinhalaSubtitle: 'රතු මැණික',
    mineralFamily: { en: 'Corundum (Al₂O₃:Cr)', si: 'කොරන්ඩම් (ක්‍රෝමියම් අඩංගු)' },
    mohsHardness: '9.0',
    crystalSystem: { en: 'Trigonal', si: 'ත්‍රිකෝණාකාර' },
    image: '/images/gem_ruby.jpg',
    imageCredit: 'Corundum var. Ruby specimen — Rob Lavinsky / iRocks, Wikimedia Commons',
    accentHex: '#DC2626',
    description: {
      en: 'Sharing the exact same corundum mineral family as sapphire, ruby earns its crimson fire from trace chromium. Sri Lankan rubies are prized for bright brilliance and pinkish-red to vivid raspberry hues.',
      si: 'නිල් මැණික මෙන්ම කොරන්ඩම් කුලයට අයත් රතු මැණිකට එහි දීප්තිමත් රතු වර්ණය ලැබෙන්නේ ක්‍රෝමියම් අංශු මගිනි. ලංකා රතු මැණික් ඒවායේ දීප්තිය සහ රාස්ප්බෙරි-රතු පැහැය නිසා ප්‍රශංසාවට ලක් වේ.',
    },
    characteristics: {
      en: 'Natural Sri Lankan rubies frequently show delicate rutile needles and remarkable daylight fluorescence, creating a glowing internal warmth even in overcast conditions.',
      si: 'ස්වභාවික ශ්‍රී ලාංකේය රතු මැණික් තුළ සියුම් රූටයිල් රේඛා සහ ප්‍රබල ප්‍රතිදීප්තියක් (Fluorescence) පවතින බැවින් සාමාන්‍ය ආලෝකයේදී පවා උණුසුම් දීප්තියක් විහිදුවයි.',
    },
    colourVariations: {
      en: 'Vivid pinkish-red, raspberry red, crimson, purplish-red, and rare star rubies.',
      si: 'දීප්තිමත් රෝස-රතු, රාස්ප්බෙරි රතු, තද රතු, දම්-රතු සහ දුර්ලභ තරු රතු මැණික්.',
    },
    historicalImportance: {
      en: 'Medieval Arab, Persian, and Chinese traders referenced Sri Lanka as the “Island of Rubies” (Jazirat al-Yaqut), while Ratnapura itself translates in Sanskrit-derived Sinhala as the “City of Gems.”',
      si: 'මධ්‍යකාලීන අරාබි, පර්සියානු සහ චීන වෙළඳුන් ශ්‍රී ලංකාව "රතු මැණික් දිවයින" ලෙස හැඳින්වූ අතර රත්නපුර යන්නෙහි අර්ථය "මැණික් පුරවරය" යන්නයි.',
    },
  },
  {
    id: 'cats-eye',
    name: { en: "Cat's Eye", si: 'වෛරෝඩි (ක්‍රිසොබෙරිල්)' },
    sinhalaSubtitle: 'වෛරෝඩි මැණික',
    mineralFamily: { en: 'Chrysoberyl (BeAl₂O₄)', si: 'ක්‍රිසොබෙරිල් (BeAl₂O₄)' },
    mohsHardness: '8.5',
    crystalSystem: { en: 'Orthorhombic', si: 'ඕර්තොරොම්බික්' },
    image: '/images/gem_cats_eye.jpg',
    imageCredit: 'Chrysoberyl specimen — Wikimedia Commons',
    accentHex: '#CA8A04',
    description: {
      en: 'Chrysoberyl Cat’s Eye — locally known as Wairodi — displays a sharp, silvery line of light down the center of a smooth dome, resembling the slit pupil of a watchful feline.',
      si: 'දේශීයව වෛරෝඩි ලෙස හඳුන්වන ක්‍රිසොබෙරිල් කැට්ස් අයි මැණිකෙහි කැබොෂොන් මතුපිට මැදින් බළලෙකුගේ ඇසක මෙන් තියුණු රිදී පැහැති ආලෝක රේඛාවක් ගමන් කරයි.',
    },
    characteristics: {
      en: 'Dense parallel microscopic channels produce crisp chatoyancy. The finest specimens exhibit the classic “milk and honey” effect where one side of the stone glows pale gold and the other deepens to warm amber.',
      si: 'සමාන්තර සියුම් නාලිකා මගින් චැටොයන්සි (Chatoyancy) ලක්ෂණය ඇති වේ. උසස්ම වෛරෝඩි මැණික් "කිරි සහ මී පැණි" (Milk and Honey) ආලෝක බෙදීම පෙන්නුම් කරයි.',
    },
    colourVariations: {
      en: 'Honey yellow, apple green, olive green, golden brown, and deep greenish-grey.',
      si: 'මී පැණි කහ, ඇපල් කොළ, ඔලිව් කොළ, රන්වන් දුඹුරු සහ කොළ-අළු පැහැයන්.',
    },
    historicalImportance: {
      en: 'Southern and Sabaragamuwa Sri Lanka have long been considered the global benchmark for fine chrysoberyl cat’s eye, deeply woven into traditional South Asian astrology and gemstone lore.',
      si: 'දකුණු හා සබරගමු පළාත්වලින් ලැබෙන වෛරෝඩි මැණික් ලොව උසස්ම ප්‍රමිතිය ලෙස සලකන අතර දකුණු ආසියානු සාම්ප්‍රදායික ජ්‍යෝතිෂ්‍යයේද සුවිශේෂී තැනක් ගනී.',
    },
  },
  {
    id: 'alexandrite',
    name: { en: 'Alexandrite', si: 'ඇලෙක්සැන්ඩ්‍රයිට්' },
    sinhalaSubtitle: 'ඇලෙක්සැන්ඩ්‍රයිට් (කෘෂණ-වර්ණ විපර්යාස)',
    mineralFamily: { en: 'Chrysoberyl (BeAl₂O₄:Cr)', si: 'ක්‍රිසොබෙරිල් (ක්‍රෝමියම් අඩංගු)' },
    mohsHardness: '8.5',
    crystalSystem: { en: 'Orthorhombic', si: 'ඕර්තොරොම්බික්' },
    image: '/images/gem_alexandrite.jpg',
    imageCredit: 'Faceted 26.75 ct Alexandrite — Wikimedia Commons',
    accentHex: '#0D9488',
    description: {
      en: 'Often described as “emerald by day, ruby by night,” alexandrite is one of the rarest colour-change gemstones on Earth, prized among collectors for dramatic optical shifts.',
      si: '"දහවලට මරකත – රාත්‍රියට රතු මැණික" ලෙස විරුදාවලි ලත් ඇලෙක්සැන්ඩ්‍රයිට් ලොව දුර්ලභතම වර්ණ වෙනස් වන මැණික් අතරින් එකකි.',
    },
    characteristics: {
      en: 'Selective light absorption caused by chromium shifts the stone from bluish-green or mossy green in natural daylight to purplish-red or raspberry under warm incandescent light.',
      si: 'ක්‍රෝමියම් මගින් ආලෝකය අවශෝෂණය වන ආකාරය නිසා ස්වභාවික හිරු එළියේදී නිල්-කොළ පැහැයෙන්ද, උණුසුම් විදුලි ආලෝකයේදී දම්-රතු පැහැයෙන්ද දිස් වේ.',
    },
    colourVariations: {
      en: 'Teal green to purplish-red, olive green to brownish-red, and rare chatoyant (cat’s eye) alexandrite.',
      si: 'නිල්-කොළ සිට දම්-රතු, ඔලිව් කොළ සිට දුඹුරු-රතු සහ දුර්ලභ වෛරෝඩි ඇලෙක්සැන්ඩ්‍රයිට්.',
    },
    historicalImportance: {
      en: 'Following the depletion of 19th-century Ural Mountain deposits, Sri Lanka’s Ratnapura gem fields emerged as one of the world’s premier historic sources of large, fine-quality alexandrite.',
      si: '19 වන සියවසේ යූරල් කඳුකරයේ නිධි අවසන් වීමෙන් පසු විශාල හා උසස් තත්ත්වයේ ඇලෙක්සැන්ඩ්‍රයිට් සඳහා රත්නපුර මැණික් නිධි ලොව ප්‍රමුඛතම මූලාශ්‍රයක් බවට පත් විය.',
    },
  },
  {
    id: 'spinel',
    name: { en: 'Spinel', si: 'සිනිං / ස්පිනල් මැණික' },
    sinhalaSubtitle: 'ස්පිනල් (සිංහලෙන්: සිනිං)',
    mineralFamily: { en: 'Spinel (MgAl₂O₄)', si: 'ස්පිනල් (MgAl₂O₄)' },
    mohsHardness: '8.0',
    crystalSystem: { en: 'Cubic (Octahedral)', si: 'ඝනකාකාර (අෂ්ටතල)' },
    image: '/images/gem_spinel.jpg',
    imageCredit: 'Spinel crystal in calcite — Rob Lavinsky / iRocks, Wikimedia Commons',
    accentHex: '#E11D48',
    description: {
      en: 'Frequently recovered alongside corundum in Ratnapura’s ancient river beds, spinel is admired by gemmologists for its high refractive index, sharp clarity, and rich untreated colour palette.',
      si: 'රත්නපුරයේ පුරාණ ගංගා පතුල්වල කොරන්ඩම් සමඟ හමුවන ස්පිනල් මැණික්, එහි ඉහළ වර්තනාංකය, පැහැදිලි බව සහ ස්වභාවික වර්ණ පරාසය නිසා මැණික් විද්‍යාඥයන්ගේ ප්‍රසාදයට ලක්ව ඇත.',
    },
    characteristics: {
      en: 'Unlike corundum, spinel is singly refractive and forms natural octahedral crystals. Almost all gem spinel reaches the market completely unheated and untreated.',
      si: 'කොරන්ඩම් මෙන් නොව ස්පිනල් ඒක-වර්තන ගුණයෙන් යුක්ත වන අතර ස්වභාවික අෂ්ටතල ස්ඵටික ලෙස සෑදේ. බොහෝ ස්පිනල් මැණික් කිසිදු තාප පිරියම් කිරීමකින් තොරව ස්වභාවිකවම භාවිතයට ගැනේ.',
    },
    colourVariations: {
      en: 'Flame red, cobalt blue, lavender, violet, dusty rose, peach, and deep charcoal-grey.',
      si: 'දීප්තිමත් රතු, කෝබෝල්ට් නිල්, ලැවෙන්ඩර්, දම්, රෝස, පීච් සහ තද අළු පැහැයන්.',
    },
    historicalImportance: {
      en: 'For centuries, large red spinels were mistaken for rubies in crown jewels around the world. Sri Lanka’s gravel beds remain a respected source of vivid violet, pink, and cobalt-toned spinels.',
      si: 'සියවස් ගණනක් පුරා ලොව රාජ ඔටුනුවල ඇති විශාල රතු ස්පිනල් මැණික් රතු මැණික් ලෙස වරදවා හඳුනාගනු ලැබීය. ශ්‍රී ලංකාව දම්, රෝස සහ නිල් ස්පිනල් සඳහා ප්‍රසිද්ධය.',
    },
  },
  {
    id: 'garnet',
    name: { en: 'Garnet', si: 'රබහ / ගාර්නට්' },
    sinhalaSubtitle: 'රබහ මැණික',
    mineralFamily: { en: 'Silicate Mineral Group', si: 'සිලිකේට් ඛනිජ සමූහය' },
    mohsHardness: '6.5 – 7.5',
    crystalSystem: { en: 'Cubic (Dodecahedral)', si: 'ඝනකාකාර (ද්වාදශතල)' },
    image: '/images/gem_garnet.jpg',
    imageCredit: 'Natural garnet specimen — Wikimedia Commons',
    accentHex: '#991B1B',
    description: {
      en: 'Known in Sinhala as Rabaha, garnet is one of the most abundant gemstones in Sri Lanka’s gem gravels, spanning warm wine-red almandine, glowing rhodolite, and golden-orange hessonite.',
      si: 'සිංහලෙන් රබහ ලෙස හැඳින්වෙන ගාර්නට්, ශ්‍රී ලංකාවේ මැණික් ඉල්ලම්වල බහුලව හමුවන මැණික් වර්ගයක් වන අතර වයින් රතු ඇල්මැන්ඩින්, රොඩොලයිට් සහ තැඹිලි-රන්වන් හෙසොනයිට් ඊට අයත්ය.',
    },
    characteristics: {
      en: 'Garnet forms a diverse group of closely related silicate minerals, prized for high dispersion, silky inclusions in hessonite (“treacle” effect), and vibrant lustre without enhancements.',
      si: 'හෙසොනයිට් වර්ගයේ පැණි වැනි සියුම් ඇතුළත් කිරීම් සහ ඉහළ ආලෝක විසුරුම නිසා ගාර්නට් මැණික් කිසිදු පිරියම් කිරීමකින් තොරවම අලංකාර දීප්තියක් ලබා දෙයි.',
    },
    colourVariations: {
      en: 'Cinnamon-orange (hessonite), deep burgundy (almandine), magenta-red (rhodolite), and rare colour-change garnet.',
      si: 'කුරුඳු-තැඹිලි (හෙසොනයිට්), තද රතු (ඇල්මැන්ඩින්), රෝස-රතු (රොඩොලයිට්) සහ වර්ණ වෙනස් වන ගාර්නට්.',
    },
    historicalImportance: {
      en: 'Known historically across Sri Lanka as the “cinnamon stone” (Gomedha), Ratnapura and southern Sri Lanka remain celebrated for warm hessonite garnets traded along ancient Indian Ocean routes.',
      si: 'ඉතිහාසයේ "කුරුඳු ගල" (ගෝමේද) ලෙස හැඳින්වූ හෙසොනයිට් ගාර්නට් පුරාණ ඉන්දියන් සාගර වෙළඳ මාර්ග ඔස්සේ ලොව පුරා වෙළඳාම් කෙරිණි.',
    },
  },
  {
    id: 'topaz',
    name: { en: 'Topaz', si: 'පුෂ්පරාග / ටෝපාස්' },
    sinhalaSubtitle: 'ටෝපාස්',
    mineralFamily: { en: 'Fluorosilicate (Al₂SiO₄(F,OH)₂)', si: 'ෆ්ලෝරෝසිලිකේට්' },
    mohsHardness: '8.0',
    crystalSystem: { en: 'Orthorhombic', si: 'ඕර්තොරොම්බික්' },
    image: '/images/gem_topaz.jpg',
    imageCredit: 'Natural Topaz crystal — Wikimedia Commons',
    accentHex: '#D97706',
    description: {
      en: 'Water-clear, ice-blue, and honey-golden topaz pebbles — historically rolled smooth by mountain streams — are among the cleanest, largest crystal gemstones found in Sabaragamuwa.',
      si: 'කඳුකර ඇළ දොළවල ගසාගෙන ගොස් සුමට වූ පළිඟු-පැහැදිලි, අයිස් නිල් සහ මී පැණි රන්වන් ටෝපාස් මැණික් සබරගමුවෙන් හමුවන පිරිසිදුම හා විශාලතම ස්ඵටික මැණික් අතර වේ.',
    },
    characteristics: {
      en: 'Topaz combines hardness (8 on the Mohs scale) with glass-like transparency and silky heft. Because it exhibits perfect basal cleavage, Sri Lankan cutters align facets carefully to protect the stone.',
      si: 'මෝස් පරිමාණයේ 8 ක දෘඪතාවක් සහ වීදුරු වැනි පැහැදිලි බවක් ඇත. එහි ස්ඵටික බෙදුම් තලය නිසා දේශීය මැණික් කපන්නන් ඉතා සියුම් ලෙස කෝණ සකස් කර කැපුම් කරති.',
    },
    colourVariations: {
      en: 'Colourless (“water sapphire”), pale sky blue, champagne, golden sherry, and warm amber.',
      si: 'වර්ණ රහිත, ලා අහස් නිල්, ෂැම්පේන්, රන්වන් කහ සහ උණුසුම් ඇම්බර් වර්ණ.',
    },
    historicalImportance: {
      en: 'In local alluvial pits, large water-worn colourless topaz crystals have been excavated for generations and expertly faceted into bright, crisp heirloom stones.',
      si: 'පරම්පරා ගණනාවක් පුරා රත්නපුරයේ දියළු පතල් වලින් විශාල වර්ණ රහිත ටෝපාස් ස්ඵටික හමුවී දක්ෂ ලෙස ඔප දමා ආභරණ සඳහා භාවිතා කර ඇත.',
    },
  },
];

export const GEM_HERITAGE_PILLARS: {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    id: 'mining',
    title: {
      en: 'Traditional Alluvial Gem Mining',
      si: 'සාම්ප්‍රදායික ඉල්ලම් මැණික් පතල් කැණීම',
    },
    description: {
      en: 'For centuries, Ratnapura’s miners have extracted gem-bearing gravel (illam) using sustainable, hand-dug timber-lined vertical pits (pathal) and shallow river-bed dredging. After washing gravel inside woven bamboo baskets (gem baskets), stones are carefully hand-sorted under natural daylight — preserving surrounding rice paddies and returning excavated earth once a pit closes.',
      si: 'සියවස් ගණනක් පුරා රත්නපුර පතල්කරුවන් දැවයෙන් ආවරණය කළ සාම්ප්‍රදායික පතල් වළවල් සහ ගංගා පතුල් මගින් ඉල්ලම් පස් ලබා ගනී. වේවැල් කූඩ (නෑඹිලි / පතල් කූඩ) භාවිතයෙන් ඉල්ලම් සෝදා ස්වභාවික දිවා ආලෝකයේදී අතින් මැණික් වෙන් කර ගැනීම සිදු කරන අතර, පතල අවසන් වූ පසු නැවත පස් පුරවා පරිසරය සුරකිනු ලැබේ.',
    },
  },
  {
    id: 'cutting',
    title: {
      en: 'Precision Cutting & Faceting',
      si: 'සියුම් මැණික් කැපීම සහ ඔප දැමීම',
    },
    description: {
      en: 'Master lapidaries in Ratnapura and Pelmadulla preserve multi-generational techniques — reading natural crystal axes, minimizing weight loss, and balancing internal brilliance with deep hue. From classic cushion and oval cuts to traditional hand-wheel (Hanaporiya) polishing, Sri Lankan craftsmanship elevates rough crystals into world-class treasures.',
      si: 'රත්නපුර සහ පැල්මඩුල්ල ප්‍රදේශවල ප්‍රවීණ මැණික් කපන්නන් පරම්පරා ගණනක දැනුම රැක ගනිමින් ස්ඵටික අක්ෂ හඳුනාගෙන අවම බර හානියකින් උපරිම දීප්තිය ලබා දෙන ලෙස මැණික් කපති. සාම්ප්‍රදායික හණපෝරුවේ සිට නවීන ඔප දැමීමේ යන්ත්‍ර දක්වා මෙම ශිල්පය විකාශනය වී ඇත.',
    },
  },
  {
    id: 'heritage',
    title: {
      en: 'Ratnapura’s Global Gem Legacy',
      si: 'රත්නපුරයේ ගෝලීය මැණික් උරුමය',
    },
    description: {
      en: 'Historically referenced by Marco Polo, Ibn Battuta, and ancient Indian Ocean merchants, Ratnapura hosts one of the oldest continuous open-air gem trading traditions in the world. Official regulation and certification are overseen nationally by Sri Lanka’s National Gem and Jewellery Authority (NGJA) to support ethical mining and buyer confidence.',
      si: 'මාර්කෝ පෝලෝ, ඉබන් බතූතා සහ පුරාණ ඉන්දියන් සාගර වෙළඳුන්ගේ වාර්තාවල සඳහන් රත්නපුරය ලොව පැරණිතම අඛණ්ඩ මැණික් වෙළඳ සම්ප්‍රදායන්ගෙන් එකකි. සදාචාරාත්මක කැණීම් සහ ගැණුම්කරුවන්ගේ විශ්වාසය තහවුරු කිරීම සඳහා ජාතික මැණික් හා ස්වර්ණාභරණ අධිකාරිය (NGJA) මගින් කර්මාන්තය නියාමනය කරනු ලැබේ.',
    },
  },
];
