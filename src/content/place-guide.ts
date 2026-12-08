import type { Locale } from '../i18n';
import editorial from '../data/place-editorial.json';
import coordinates from '../data/place-coordinates.json';
import extraPhotos from '../data/place-extra-photos.json';

export const placeEditorial: Record<string, Record<Locale, {
  history: string; walk: string; photo: string; tip: string;
}>> = editorial;

export const placeCoordinates: Readonly<Partial<Record<string, string>>> = coordinates;
export const placeExtraPhotos: Readonly<Partial<Record<string, { image: string; source: string }>>> = extraPhotos;

const city = { en: 'Bishkek City Hall', ky: 'Бишкек мэриясы', ru: 'Мэрия Бишкека' };
const parks = { en: 'Bishkekzelenstroy municipal landscaping service', ky: '«Бишкекжашылкурулуш» муниципалдык ишканасы', ru: 'МП «Бишкекзеленстрой»' };
const railway = { en: 'Kyrgyz Railways', ky: 'Кыргыз темир жолу', ru: 'Кыргыз темир жолу' };
const kyrgyzEnvironment = 'https://www.mnr.gov.kg/ru/posts/news/prirodnyi-park-con-kemin-fotoreportaz';
export const placeAuthorities: Readonly<Partial<Record<string, {
  name: Record<Locale, string>; source: string; role?: 'maintenance' | 'contact';
}>>> = {
  'oak-park': { name: parks, source: 'https://www.bishkek.gov.kg/ru/post/34112', role: 'maintenance' },
  'victory-square': { name: parks, source: 'https://www.bishkek.gov.kg/ru/post/31119', role: 'maintenance' },
  'karagach-grove': { name: parks, source: 'https://www.bishkek.gov.kg/ru/post/34768', role: 'maintenance' },
  'fuchik-park': { name: city, source: 'https://www.bishkek.gov.kg/ru/resolution/107', role: 'maintenance' },
  'erkindik-boulevard': { name: city, source: 'https://www.bishkek.gov.kg/ru/post/22593', role: 'maintenance' },
  'old-square': { name: city, source: 'https://en.wikipedia.org/wiki/Turdakun_Usubaliev_Square', role: 'maintenance' },
  'panfilov-park': { name: city, source: 'https://www.bishkek.gov.kg/ru/post/34058', role: 'contact' },
  'kyrgyzstan-azerbaijan-friendship-park': {
    name: { en: 'Bishkek municipal property department', ky: 'Бишкек мэриясынын муниципалдык мүлк департаменти', ru: 'Департамент муниципального имущества мэрии Бишкека' },
    source: 'https://www.bishkek.gov.kg/ru/post/29815',
    role: 'contact',
  },
  'frunze-museum': {
    name: { en: 'Mikhail Frunze Memorial House Museum', ky: 'Михаил Фрунзенин мемориалдык үй-музейи', ru: 'Мемориальный дом-музей М. В. Фрунзе' },
    source: 'https://zakupki.gov.kg/popp/view/order/view.xhtml?id=630237999',
  },
  'ata-beyit': {
    name: { en: 'Ata-Beyit National Historical Memorial Complex', ky: '«Ата-Бейит» улуттук тарыхый-мемориалдык комплекси', ru: 'Национальный историко-мемориальный комплекс «Ата-Бейит»' },
    source: 'https://kabar.kg/news/abdraxmanov-taryxtagy-zhetishkendikter-menen-katar-tragediyaluu-okuyalardy-da-unutpashybyz-kerek/',
  },
  'osh-bazaar': {
    name: { en: 'Osh-Bazary shopping centre administration', ky: '«Ош-Базары» соода борборунун администрациясы', ru: 'Администрация торгового центра «Ош-Базары»' },
    source: 'https://www.bishkek.gov.kg/ru/post/23966',
    role: 'contact',
  },
  'national-library': {
    name: { en: 'Alykul Osmonov National Library of the Kyrgyz Republic', ky: 'Алыкул Осмонов атындагы Кыргыз Республикасынын Улуттук китепканасы', ru: 'Национальная библиотека Кыргызской Республики имени Алыкула Осмонова' },
    source: 'https://nlkr.gov.kg/',
  },
  'ala-too-cinema': {
    name: { en: 'Ala-Too Cinema', ky: '«Ала-Тоо» кинотеатры', ru: 'Кинотеатр «Ала-Тоо»' },
    source: 'https://alatoocinema.com/contacts',
  },
  'national-philharmonic': {
    name: { en: 'Toktogul Satylganov Kyrgyz National Philharmonic', ky: 'Токтогул Сатылганов атындагы Кыргыз улуттук филармониясы', ru: 'Кыргызская национальная филармония имени Токтогула Сатылганова' },
    source: 'https://ticketon.kg/place/nacionalnaya-filarmoniya-kr',
  },
  'bishkek-i-station': { name: railway, source: 'https://railway.kg/' },
  'ala-archa-national-park': {
    name: { en: 'Ala-Archa State Nature Park administration', ky: 'Ала-Арча мамлекеттик жаратылыш паркынын администрациясы', ru: 'Администрация государственного природного парка Ала-Арча' },
    source: 'https://alaarchapark.com/contacts',
  },
  'burana-tower': {
    name: { en: 'Burana Tower museum complex', ky: '«Бурана мунарасы» музей комплекси', ru: 'Музейный комплекс «Башня Бурана»' },
    source: 'https://ru.kabar.kg/news/tolgonaj-tokombaeva-naznachena-direktorom-muzejnogo-kompleksa-bashnya-burana/',
  },
  'resurrection-cathedral': {
    name: { en: 'Orthodox Diocese of Bishkek', ky: 'Бишкек православ епархиясы', ru: 'Бишкекская епархия Русской православной церкви' },
    source: 'https://pravoslavie.kg/blagochiniya/1',
  },
  'chon-kemin-valley': {
    name: { en: 'Ministry of Natural Resources, Ecology and Technical Supervision · nature park information', ky: 'Жаратылыш ресурстары, экология жана техникалык көзөмөл министрлиги · жаратылыш паркы боюнча маалымат', ru: 'Министерство природных ресурсов, экологии и технического надзора · сведения о природном парке' },
    source: kyrgyzEnvironment,
    role: 'contact',
  },
};

export const placeGuideLabels = {
  en: {
    about: 'About', maintenance: 'Public-space upkeep', operator: 'Site operator', contact: 'Visitor information',
    plan: 'Suggested walking order', photo: 'Where to take photos',
    practical: 'Before you set out', accessQuestion: 'What should I plan for this stop?', directory: 'Browse all nearby places',
    homeHeading: 'Plan your next stop', mapDetails: 'Address and directions',
    choose: 'From Ala-Too Square', transport: 'Getting there',
  },
  ky: {
    about: 'Жай жөнүндө', maintenance: 'Коомдук аймакты кароо', operator: 'Жайды башкарган мекеме', contact: 'Келүүчүлөр үчүн маалымат',
    plan: 'Сунушталган жөө жол', photo: 'Сүрөткө тартуучу жерлер',
    practical: 'Жолго чыгаарда', accessQuestion: 'Бул аялдамага эмнени пландаш керек?', directory: 'Жакынкы жайлардын баарын көрүү',
    homeHeading: 'Кийинки аялдаманы тандаңыз', mapDetails: 'Дарек жана багыт',
    choose: 'Ала-Тоо аянтынан', transport: 'Кантип жетсе болот',
  },
  ru: {
    about: 'О месте', maintenance: 'Благоустройство территории', operator: 'Управляющая организация', contact: 'Информация для посетителей',
    plan: 'Рекомендуемый порядок прогулки', photo: 'Точки для фотографий',
    practical: 'Перед выходом', accessQuestion: 'Что учесть при планировании этой остановки?', directory: 'Все места поблизости',
    homeHeading: 'Выберите следующую остановку', mapDetails: 'Адрес и маршрут',
    choose: 'От площади Ала-Тоо', transport: 'Как добраться',
  },
} satisfies Record<Locale, Record<string, string>>;
