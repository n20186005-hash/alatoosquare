import type { Locale } from '../i18n';

export const walkPath = 'routes/bishkek-half-day-walk';
export const walkStops = [
  { slug: 'oak-park', minutes: '20–30', map: 'Oak Park, Bishkek' },
  { slug: 'fine-arts-museum', minutes: '60–90', map: 'Gapar Aitiev National Museum of Fine Arts, 196 Jusup Abdrakhmanov Street, Bishkek', source: 'https://www.artmuseum.kg/' },
  { slug: 'opera-ballet-theatre', minutes: '10–15', map: 'Kyrgyz National Opera and Ballet Theatre, 167 Jusup Abdrakhmanov Street, Bishkek', source: 'https://linktr.ee/kgopera' },
  { slug: 'victory-square', minutes: '20–30', map: 'Victory Square Eternal Flame, Bishkek' },
] as const;

interface WalkCopy {
  title: string;
  description: string;
  timing: string;
  start: string;
  shortlist: string;
  backups: string;
  directions: string;
  stopsHeading: string;
  shortHeading: string;
  entry: string;
  official: string;
  stops: readonly [string, string, string, string];
}

export const walkCopy: Record<Locale, WalkCopy> = {
  en: {
    title: 'Bishkek half-day walk from Oak Park to Victory Square',
    description: 'Walk through Oak Park, visit the Gapar Aitiev Fine Arts Museum, see the opera house façade and finish at Victory Square. Allow about 2½–3½ hours with stops.',
    timing: 'About 2½–3½ hours, including the museum, street crossings and a short break. The opera stop is outside. If you book a performance, plan it separately.',
    start: 'From Ala-Too Square, head east along Chüy Avenue and use marked crossings to reach the Erkindik Boulevard side of Oak Park. The walk finishes at the Eternal Flame in Victory Square.',
    shortlist: 'With 75–100 minutes, spend about 15 minutes in Oak Park and 30–40 minutes in one museum gallery. Skip the opera forecourt as a separate stop and leave 10–15 minutes for Victory Square, plus walking time.',
    backups: 'If the museum is closed, take a longer sculpture loop in Oak Park, then see the opera house from the street and finish at Victory Square.',
    directions: 'Open walking directions in Google Maps',
    stopsHeading: 'Four stops in walking order',
    shortHeading: 'Short on time?',
    entry: 'Approach and entrance',
    official: 'Visitor information',
    stops: [
      'Enter from the Erkindik Boulevard side and follow the park paths past the open-air sculptures. Leave on the east side toward Jusup Abdrakhmanov Street.',
      'Go to the visitor entrance at 196 Jusup Abdrakhmanov Street. Check the current hours and ticket information before setting out. Pick Kyrgyz painting or decorative arts first if you want time for both outdoor stops at the end.',
      'Cross Jusup Abdrakhmanov Street at a marked crossing and approach the front of the theatre at No. 167. View the colonnade from the forecourt. For an indoor visit, check the theatre programme and the entry instructions on your ticket.',
      'Continue east toward Shopokov Street and enter the open plaza from the city-centre side. Walk around the memorial to see the yurt-shaped arches and finish by the Eternal Flame.',
    ],
  },
  ru: {
    title: 'Бишкек за полдня пешком от Дубового парка до площади Победы',
    description: 'Пройдите через Дубовый парк, посетите музей имени Гапара Айтиева, осмотрите фасад театра оперы и балета и завершите маршрут на площади Победы. С остановками — около 2½–3½ часа.',
    timing: 'Около 2½–3½ часа с осмотром музея, переходами и коротким отдыхом. У театра запланирован осмотр снаружи. На спектакль выделите отдельное время.',
    start: 'От площади Ала-Тоо идите на восток по проспекту Чуй и по обозначенным переходам выйдите к Дубовому парку со стороны бульвара Эркиндик. Маршрут заканчивается у Вечного огня на площади Победы.',
    shortlist: 'Если есть 75–100 минут, проведите около 15 минут в Дубовом парке и 30–40 минут в одном зале музея. Пройдите мимо театра без отдельной остановки и оставьте 10–15 минут на площадь Победы плюс время на переходы.',
    backups: 'Если музей закрыт, дольше погуляйте среди скульптур Дубового парка, затем осмотрите театр с улицы и закончите прогулку на площади Победы.',
    directions: 'Открыть пеший маршрут в Google Картах',
    stopsHeading: 'Четыре остановки по порядку',
    shortHeading: 'Если времени мало',
    entry: 'Подход и вход',
    official: 'Информация для посетителей',
    stops: [
      'Войдите со стороны бульвара Эркиндик и пройдите по дорожкам мимо скульптур под открытым небом. Выйдите с восточной стороны в направлении улицы Юсупа Абдрахманова.',
      'Воспользуйтесь входом для посетителей по адресу ул. Юсупа Абдрахманова, 196. Перед прогулкой проверьте часы работы и билеты. Начните с кыргызской живописи или декоративного искусства, чтобы успеть на обе остановки под открытым небом.',
      'Перейдите улицу Юсупа Абдрахманова по обозначенному переходу и подойдите к главному фасаду театра у дома 167. Колоннаду лучше осмотреть с площадки перед зданием. Для посещения зала проверьте афишу и указания в билете.',
      'Продолжайте на восток к улице Шопокова и выйдите на открытую площадь со стороны центра. Обойдите мемориал, чтобы увидеть арки в форме каркаса юрты, и завершите прогулку у Вечного огня.',
    ],
  },
  ky: {
    title: 'Бишкекте жарым күндүк жөө каттам: Эмен багынан Жеңиш аянтына чейин',
    description: 'Эмен багынан өтүп, Гапар Айтиев атындагы музейге кириңиз, опера жана балет театрынын маңдайын көрүп, Жеңиш аянтында сапарды аяктаңыз. Аялдамалар менен 2½–3½ саат бөлүңүз.',
    timing: 'Музейге кирүү, көчөлөрдөн өтүү жана кыска эс алуу менен 2½–3½ сааттай кетет. Театрды сыртынан көрөсүз. Спектакль үчүн өзүнчө убакыт бөлүңүз.',
    start: 'Ала-Тоо аянтынан Чүй проспектиси менен чыгышты көздөй басып, белгиленген жөө өтмөктөр аркылуу Эмен багына Эркиндик бульвары тараптан жетиңиз. Каттам Жеңиш аянтындагы Өчпөс оттун жанында аяктайт.',
    shortlist: '75–100 мүнөт болсо, Эмен багына 15 мүнөттөй, музейдин бир залына 30–40 мүнөт бөлүңүз. Театрдын алдынан токтобой өтүп, Жеңиш аянтына 10–15 мүнөт жана жөө жолго кошумча убакыт калтырыңыз.',
    backups: 'Музей жабык болсо, Эмен багындагы айкелдерди кененирээк кыдырып, театрды көчөдөн караңыз да, сейилди Жеңиш аянтында аяктаңыз.',
    directions: 'Google Карталардан жөө каттамды ачуу',
    stopsHeading: 'Төрт аялдаманын ирети',
    shortHeading: 'Убакыт аз болсо',
    entry: 'Жетүү жолу жана кире бериш',
    official: 'Келүүчүлөр үчүн маалымат',
    stops: [
      'Эркиндик бульвары тараптан кирип, ачык асман алдындагы айкелдердин жанынан парк жолдору менен өтүңүз. Чыгыш тарабынан Жусуп Абдрахманов көчөсүн көздөй чыгыңыз.',
      'Жусуп Абдрахманов көчөсү 196 дарегиндеги келүүчүлөрдүн кире беришине барыңыз. Жолго чыгаарда иш убактысын жана билет маалыматын караңыз. Сырттагы эки аялдамага жетиш үчүн кыргыз живописинен же жасалга өнөрүнөн баштаңыз.',
      'Жусуп Абдрахманов көчөсүн белгиленген өтмөктөн кесип өтүп, 167-үйдөгү театрдын маңдайына барыңыз. Мамычаларды имарат алдындагы аянттан караңыз. Залга кирүү үчүн афишаны жана билеттеги көрсөтмөнү караңыз.',
      'Чыгышты көздөй Шопоков көчөсүнө чейин басып, аянтка шаардын борбору тараптан кириңиз. Боз үйдүн керегесин элестеткен ийри тирөөчтөрдү көрүү үчүн мемориалды айланып, Өчпөс оттун жанында сейилди аяктаңыз.',
    ],
  },
};
