// كل المدن والبلدات المغربية مصنفة حسب الجهات الاثنتي عشرة (تقسيم إداري).
// الأسماء فقط — لا محطات ولا أثمنة. المحطات كلها كتجي من قاعدة البيانات بعد المراجعة.

export const REGIONS = [
  { id: 'casablanca-settat', ar: 'الدار البيضاء - سطات', fr: 'Casablanca-Settat' },
  { id: 'rabat-sale-kenitra', ar: 'الرباط - سلا - القنيطرة', fr: 'Rabat-Salé-Kénitra' },
  { id: 'marrakech-safi', ar: 'مراكش - آسفي', fr: 'Marrakech-Safi' },
  { id: 'fes-meknes', ar: 'فاس - مكناس', fr: 'Fès-Meknès' },
  { id: 'tanger-tetouan-alhoceima', ar: 'طنجة - تطوان - الحسيمة', fr: 'Tanger-Tétouan-Al Hoceïma' },
  { id: 'souss-massa', ar: 'سوس - ماسة', fr: 'Souss-Massa' },
  { id: 'oriental', ar: 'الشرق', fr: 'Oriental' },
  { id: 'beni-mellal-khenifra', ar: 'بني ملال - خنيفرة', fr: 'Béni Mellal-Khénifra' },
  { id: 'draa-tafilalet', ar: 'درعة - تافيلالت', fr: 'Drâa-Tafilalet' },
  { id: 'laayoune-sakia-elhamra', ar: 'العيون - الساقية الحمراء', fr: 'Laâyoune-Sakia El Hamra' },
  { id: 'dakhla-oued-eddahab', ar: 'الداخلة - وادي الذهب', fr: 'Dakhla-Oued Ed-Dahab' },
  { id: 'guelmim-oued-noun', ar: 'كلميم - واد نون', fr: 'Guelmim-Oued Noun' },
]

export const CITIES = [
  // ── الدار البيضاء - سطات ──
  { id: 'casablanca', ar: 'الدار البيضاء', fr: 'Casablanca', region: 'casablanca-settat', major: true },
  { id: 'mohammedia', ar: 'المحمدية', fr: 'Mohammedia', region: 'casablanca-settat', major: true },
  { id: 'el-jadida', ar: 'الجديدة', fr: 'El Jadida', region: 'casablanca-settat', major: true },
  { id: 'settat', ar: 'سطات', fr: 'Settat', region: 'casablanca-settat' },
  { id: 'berrechid', ar: 'برشيد', fr: 'Berrechid', region: 'casablanca-settat' },
  { id: 'sidi-bennour', ar: 'سيدي بنور', fr: 'Sidi Bennour', region: 'casablanca-settat' },
  { id: 'benslimane', ar: 'بنسليمان', fr: 'Benslimane', region: 'casablanca-settat' },
  { id: 'bouznika', ar: 'بوزنيقة', fr: 'Bouznika', region: 'casablanca-settat' },
  { id: 'nouaceur', ar: 'النواصر', fr: 'Nouaceur', region: 'casablanca-settat' },
  { id: 'mediouna', ar: 'مديونة', fr: 'Mediouna', region: 'casablanca-settat' },
  { id: 'ain-harrouda', ar: 'عين حرودة', fr: 'Aïn Harrouda', region: 'casablanca-settat' },
  { id: 'bouskoura', ar: 'بوسكورة', fr: 'Bouskoura', region: 'casablanca-settat' },
  { id: 'dar-bouazza', ar: 'دار بوعزة', fr: 'Dar Bouazza', region: 'casablanca-settat' },
  { id: 'lahraouyine', ar: 'الهراويين', fr: 'Lahraouyine', region: 'casablanca-settat' },
  { id: 'tit-mellil', ar: 'تيط مليل', fr: 'Tit Mellil', region: 'casablanca-settat' },
  { id: 'had-soualem', ar: 'حد السوالم', fr: 'Had Soualem', region: 'casablanca-settat' },
  { id: 'ben-ahmed', ar: 'بن أحمد', fr: 'Ben Ahmed', region: 'casablanca-settat' },
  { id: 'el-brouj', ar: 'البروج', fr: 'El Brouj', region: 'casablanca-settat' },
  { id: 'sidi-rahhal', ar: 'سيدي رحال', fr: 'Sidi Rahhal', region: 'casablanca-settat' },

  // ── الرباط - سلا - القنيطرة ──
  { id: 'rabat', ar: 'الرباط', fr: 'Rabat', region: 'rabat-sale-kenitra', major: true },
  { id: 'sale', ar: 'سلا', fr: 'Salé', region: 'rabat-sale-kenitra', major: true },
  { id: 'kenitra', ar: 'القنيطرة', fr: 'Kénitra', region: 'rabat-sale-kenitra', major: true },
  { id: 'temara', ar: 'تمارة', fr: 'Témara', region: 'rabat-sale-kenitra' },
  { id: 'skhirat', ar: 'الصخيرات', fr: 'Skhirat', region: 'rabat-sale-kenitra' },
  { id: 'sidi-kacem', ar: 'سيدي قاسم', fr: 'Sidi Kacem', region: 'rabat-sale-kenitra' },
  { id: 'sidi-slimane', ar: 'سيدي سليمان', fr: 'Sidi Slimane', region: 'rabat-sale-kenitra' },
  { id: 'khemisset', ar: 'الخميسات', fr: 'Khémisset', region: 'rabat-sale-kenitra' },
  { id: 'tiflet', ar: 'تيفلت', fr: 'Tiflet', region: 'rabat-sale-kenitra' },
  { id: 'ain-el-aouda', ar: 'عين العودة', fr: 'Aïn El Aouda', region: 'rabat-sale-kenitra' },
  { id: 'rommani', ar: 'الرماني', fr: 'Rommani', region: 'rabat-sale-kenitra' },
  { id: 'oulmes', ar: 'ولماس', fr: 'Oulmès', region: 'rabat-sale-kenitra' },
  { id: 'sidi-yahya-el-gharb', ar: 'سيدي يحيى الغرب', fr: 'Sidi Yahya El Gharb', region: 'rabat-sale-kenitra' },
  { id: 'souk-el-arbaa', ar: 'سوق الأربعاء', fr: 'Souk El Arbaa', region: 'rabat-sale-kenitra' },

  // ── مراكش - آسفي ──
  { id: 'marrakech', ar: 'مراكش', fr: 'Marrakech', region: 'marrakech-safi', major: true },
  { id: 'safi', ar: 'آسفي', fr: 'Safi', region: 'marrakech-safi', major: true },
  { id: 'essaouira', ar: 'الصويرة', fr: 'Essaouira', region: 'marrakech-safi' },
  { id: 'kelaa-des-sraghna', ar: 'قلعة السراغنة', fr: 'El Kelâa des Sraghna', region: 'marrakech-safi' },
  { id: 'chichaoua', ar: 'شيشاوة', fr: 'Chichaoua', region: 'marrakech-safi' },
  { id: 'youssoufia', ar: 'اليوسفية', fr: 'Youssoufia', region: 'marrakech-safi' },
  { id: 'benguerir', ar: 'بنجرير', fr: 'Benguerir', region: 'marrakech-safi' },
  { id: 'tahannaout', ar: 'تحناوت', fr: 'Tahannaout', region: 'marrakech-safi' },
  { id: 'ait-ourir', ar: 'أيت أورير', fr: 'Aït Ourir', region: 'marrakech-safi' },
  { id: 'amizmiz', ar: 'أمزميز', fr: 'Amizmiz', region: 'marrakech-safi' },
  { id: 'asni', ar: 'أسني', fr: 'Asni', region: 'marrakech-safi' },
  { id: 'ouirgane', ar: 'وريكان', fr: 'Ouirgane', region: 'marrakech-safi' },
  { id: 'tamansourt', ar: 'تامنصورت', fr: 'Tamansourt', region: 'marrakech-safi' },
  { id: 'imintanoute', ar: 'إمنتانوت', fr: 'Imintanoute', region: 'marrakech-safi' },
  { id: 'sidi-bou-othmane', ar: 'سيدي بوعثمان', fr: 'Sidi Bou Othmane', region: 'marrakech-safi' },

  // ── فاس - مكناس ──
  { id: 'fes', ar: 'فاس', fr: 'Fès', region: 'fes-meknes', major: true },
  { id: 'meknes', ar: 'مكناس', fr: 'Meknès', region: 'fes-meknes', major: true },
  { id: 'ifrane', ar: 'إفران', fr: 'Ifrane', region: 'fes-meknes' },
  { id: 'azrou', ar: 'أزرو', fr: 'Azrou', region: 'fes-meknes' },
  { id: 'el-hajeb', ar: 'الحاجب', fr: 'El Hajeb', region: 'fes-meknes' },
  { id: 'sefrou', ar: 'صفرو', fr: 'Sefrou', region: 'fes-meknes' },
  { id: 'bhalil', ar: 'بهاليل', fr: 'Bhalil', region: 'fes-meknes' },
  { id: 'moulay-yacoub', ar: 'مولاي يعقوب', fr: 'Moulay Yacoub', region: 'fes-meknes' },
  { id: 'taza', ar: 'تازة', fr: 'Taza', region: 'fes-meknes' },
  { id: 'taounate', ar: 'تاونات', fr: 'Taounate', region: 'fes-meknes' },
  { id: 'boulemane', ar: 'بولمان', fr: 'Boulemane', region: 'fes-meknes' },
  { id: 'outat-el-haj', ar: 'أوطاط الحاج', fr: 'Outat El Haj', region: 'fes-meknes' },
  { id: 'tissa', ar: 'تيسة', fr: 'Tissa', region: 'fes-meknes' },
  { id: 'ain-taoujdat', ar: 'عين تاوجطات', fr: 'Aïn Taoujdat', region: 'fes-meknes' },
  { id: 'missour', ar: 'ميسور', fr: 'Missour', region: 'fes-meknes' },

  // ── طنجة - تطوان - الحسيمة ──
  { id: 'tanger', ar: 'طنجة', fr: 'Tanger', region: 'tanger-tetouan-alhoceima', major: true },
  { id: 'tetouan', ar: 'تطوان', fr: 'Tétouan', region: 'tanger-tetouan-alhoceima', major: true },
  { id: 'martil', ar: 'مرتيل', fr: 'Martil', region: 'tanger-tetouan-alhoceima' },
  { id: 'mdiq', ar: 'المضيق', fr: "M'diq", region: 'tanger-tetouan-alhoceima' },
  { id: 'fnideq', ar: 'الفنيدق', fr: 'Fnideq', region: 'tanger-tetouan-alhoceima' },
  { id: 'asilah', ar: 'أصيلة', fr: 'Asilah', region: 'tanger-tetouan-alhoceima' },
  { id: 'larache', ar: 'العرائش', fr: 'Larache', region: 'tanger-tetouan-alhoceima' },
  { id: 'ksar-el-kebir', ar: 'القصر الكبير', fr: 'Ksar El Kébir', region: 'tanger-tetouan-alhoceima' },
  { id: 'ksar-sghir', ar: 'قصر الصغير', fr: 'Ksar Sghir', region: 'tanger-tetouan-alhoceima' },
  { id: 'chefchaouen', ar: 'شفشاون', fr: 'Chefchaouen', region: 'tanger-tetouan-alhoceima' },
  { id: 'al-hoceima', ar: 'الحسيمة', fr: 'Al Hoceïma', region: 'tanger-tetouan-alhoceima' },
  { id: 'imzouren', ar: 'إمزورن', fr: 'Imzouren', region: 'tanger-tetouan-alhoceima' },
  { id: 'ouezzane', ar: 'وزان', fr: 'Ouezzane', region: 'tanger-tetouan-alhoceima' },
  { id: 'targuist', ar: 'تارجيست', fr: 'Targuist', region: 'tanger-tetouan-alhoceima' },
  { id: 'bab-berred', ar: 'باب برد', fr: 'Bab Berred', region: 'tanger-tetouan-alhoceima' },

  // ── سوس - ماسة ──
  { id: 'agadir', ar: 'أكادير', fr: 'Agadir', region: 'souss-massa', major: true },
  { id: 'inezgane', ar: 'إنزكان', fr: 'Inezgane', region: 'souss-massa' },
  { id: 'ait-melloul', ar: 'أيت ملول', fr: 'Aït Melloul', region: 'souss-massa' },
  { id: 'taroudant', ar: 'تارودانت', fr: 'Taroudant', region: 'souss-massa' },
  { id: 'oulad-teima', ar: 'أولاد تايمة', fr: 'Oulad Teïma', region: 'souss-massa' },
  { id: 'biougra', ar: 'بيوكرى', fr: 'Biougra', region: 'souss-massa' },
  { id: 'tiznit', ar: 'تزنيت', fr: 'Tiznit', region: 'souss-massa' },
  { id: 'tata', ar: 'طاطا', fr: 'Tata', region: 'souss-massa' },
  { id: 'aourir', ar: 'أورير', fr: 'Aourir', region: 'souss-massa' },
  { id: 'taghazout', ar: 'تغازوت', fr: 'Taghazout', region: 'souss-massa' },
  { id: 'tamraght', ar: 'تمراغت', fr: 'Tamraght', region: 'souss-massa' },

  // ── الشرق ──
  { id: 'oujda', ar: 'وجدة', fr: 'Oujda', region: 'oriental', major: true },
  { id: 'nador', ar: 'الناظور', fr: 'Nador', region: 'oriental' },
  { id: 'berkane', ar: 'بركان', fr: 'Berkane', region: 'oriental' },
  { id: 'saidia', ar: 'السعيدية', fr: 'Saïdia', region: 'oriental' },
  { id: 'ahfir', ar: 'أحفير', fr: 'Ahfir', region: 'oriental' },
  { id: 'driouch', ar: 'الدريوش', fr: 'Driouch', region: 'oriental' },
  { id: 'guercif', ar: 'جرسيف', fr: 'Guercif', region: 'oriental' },
  { id: 'taourirt', ar: 'تاوريرت', fr: 'Taourirt', region: 'oriental' },
  { id: 'jerada', ar: 'جرادة', fr: 'Jerada', region: 'oriental' },
  { id: 'figuig', ar: 'فكيك', fr: 'Figuig', region: 'oriental' },
  { id: 'bouarfa', ar: 'بوعرفة', fr: 'Bouarfa', region: 'oriental' },

  // ── بني ملال - خنيفرة ──
  { id: 'beni-mellal', ar: 'بني ملال', fr: 'Béni Mellal', region: 'beni-mellal-khenifra', major: true },
  { id: 'khouribga', ar: 'خريبكة', fr: 'Khouribga', region: 'beni-mellal-khenifra' },
  { id: 'fquih-ben-salah', ar: 'الفقيه بن صالح', fr: 'Fquih Ben Salah', region: 'beni-mellal-khenifra' },
  { id: 'azilal', ar: 'أزيلال', fr: 'Azilal', region: 'beni-mellal-khenifra' },
  { id: 'kasba-tadla', ar: 'قصبة تادلة', fr: 'Kasba Tadla', region: 'beni-mellal-khenifra' },
  { id: 'oued-zem', ar: 'واد زم', fr: 'Oued Zem', region: 'beni-mellal-khenifra' },
  { id: 'demnate', ar: 'دمنات', fr: 'Demnate', region: 'beni-mellal-khenifra' },
  { id: 'bejaad', ar: 'أبي الجعد', fr: 'Bejaad', region: 'beni-mellal-khenifra' },
  { id: 'el-ksiba', ar: 'القصيبة', fr: 'El Ksiba', region: 'beni-mellal-khenifra' },
  { id: 'souk-sebt', ar: 'سوق السبت', fr: 'Souk Sebt', region: 'beni-mellal-khenifra' },
  { id: 'zaouiat-cheikh', ar: 'زاوية الشيخ', fr: 'Zaouiat Cheikh', region: 'beni-mellal-khenifra' },

  // ── درعة - تافيلالت ──
  { id: 'errachidia', ar: 'الرشيدية', fr: 'Errachidia', region: 'draa-tafilalet' },
  { id: 'ouarzazate', ar: 'ورزازات', fr: 'Ouarzazate', region: 'draa-tafilalet' },
  { id: 'zagora', ar: 'زاكورة', fr: 'Zagora', region: 'draa-tafilalet' },
  { id: 'tinghir', ar: 'تنغير', fr: 'Tinghir', region: 'draa-tafilalet' },
  { id: 'midelt', ar: 'ميدلت', fr: 'Midelt', region: 'draa-tafilalet' },
  { id: 'rissani', ar: 'الريصاني', fr: 'Rissani', region: 'draa-tafilalet' },
  { id: 'erfoud', ar: 'أرفود', fr: 'Erfoud', region: 'draa-tafilalet' },
  { id: 'merzouga', ar: 'مرزوكة', fr: 'Merzouga', region: 'draa-tafilalet' },
  { id: 'agdz', ar: 'أكدز', fr: 'Agdz', region: 'draa-tafilalet' },
  { id: 'alnif', ar: 'ألنيف', fr: 'Alnif', region: 'draa-tafilalet' },
  { id: 'boumalne-dades', ar: 'بومالن دادس', fr: 'Boumalne Dades', region: 'draa-tafilalet' },

  // ── العيون - الساقية الحمراء ──
  { id: 'laayoune', ar: 'العيون', fr: 'Laâyoune', region: 'laayoune-sakia-elhamra' },
  { id: 'boujdour', ar: 'بوجدور', fr: 'Boujdour', region: 'laayoune-sakia-elhamra' },
  { id: 'tarfaya', ar: 'طرفاية', fr: 'Tarfaya', region: 'laayoune-sakia-elhamra' },
  { id: 'es-semara', ar: 'السمارة', fr: 'Es-Semara', region: 'laayoune-sakia-elhamra' },
  { id: 'el-marsa', ar: 'المرسى', fr: 'El Marsa', region: 'laayoune-sakia-elhamra' },

  // ── الداخلة - وادي الذهب ──
  { id: 'dakhla', ar: 'الداخلة', fr: 'Dakhla', region: 'dakhla-oued-eddahab' },
  { id: 'aousserd', ar: 'أوسرد', fr: 'Aousserd', region: 'dakhla-oued-eddahab' },
  { id: 'el-argoub', ar: 'العرقوب', fr: 'El Argoub', region: 'dakhla-oued-eddahab' },

  // ── كلميم - واد نون ──
  { id: 'guelmim', ar: 'كلميم', fr: 'Guelmim', region: 'guelmim-oued-noun' },
  { id: 'tan-tan', ar: 'طانطان', fr: 'Tan-Tan', region: 'guelmim-oued-noun' },
  { id: 'sidi-ifni', ar: 'سيدي إفني', fr: 'Sidi Ifni', region: 'guelmim-oued-noun' },
  { id: 'assa', ar: 'آسا', fr: 'Assa', region: 'guelmim-oued-noun' },
  { id: 'zag', ar: 'الزاك', fr: 'Zag', region: 'guelmim-oued-noun' },
  { id: 'el-ouatia', ar: 'الوطية', fr: 'El Ouatia', region: 'guelmim-oued-noun' },
]

const BY_ID = new Map(CITIES.map((c) => [c.id, c]))
const REGION_BY_ID = new Map(REGIONS.map((r) => [r.id, r]))

export function cityById(id) {
  return (id && BY_ID.get(id)) || null
}

export function regionById(id) {
  return (id && REGION_BY_ID.get(id)) || null
}

export function cityName(city, lang) {
  if (!city) return ''
  return lang === 'fr' ? city.fr : city.ar
}

export function regionName(regionId, lang) {
  const region = regionById(regionId)
  if (!region) return ''
  return lang === 'fr' ? region.fr : region.ar
}

export function citiesOfRegion(regionId) {
  return CITIES.filter((c) => c.region === regionId)
}

/** يحذف التشكيل والهمزات باش البحث يخدم بالكتابة العادية */
export function normalizeSearch(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ؤئ]/g, 'ي')
    .replace(/[’'`´-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
