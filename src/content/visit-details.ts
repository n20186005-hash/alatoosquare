import type { Locale } from '../i18n';
import type { GuideCopy } from './nearby';

type Translation = Record<Locale, string>;
const t = (en: string, ky: string, ru: string): Translation => ({ en, ky, ru });

interface VisitDetails {
  hours: Translation;
  admission: Translation;
  shortHours?: Translation;
  source?: string;
  hoursSource?: string;
}

const outdoor = {
  hours: t('Visit in daylight for a clear view of the paths and surrounding buildings.', 'Жолдорду жана айланадагы имараттарды даана көрүү үчүн күн жарыкта келиңиз.', 'Приходите в светлое время, чтобы хорошо видеть дорожки и окружающие здания.'),
  admission: t('The itinerary covers the public outdoor area. Budget separately for rides, exhibitions or other services.', 'Бул каттам коомдук ачык аймакты камтыйт. Аттракциондорго, көргөзмөлөргө жана башка кызматтарга өзүнчө каражат бөлүңүз.', 'Маршрут проходит по открытой общественной территории. Аттракционы, выставки и другие услуги оплачиваются отдельно.'),
};
const cultural = {
  hours: t('Plan the exterior stop during daylight. For a performance, use the start time and admission information on the programme.', 'Имараттын сыртын күн жарыкта көрүңүз. Спектаклдин башталышы менен залга кирүү убактысын афишадан караңыз.', 'Фасад осматривайте в светлое время. Время начала представления и входа в зал смотрите в афише.'),
  admission: t('The exterior stop uses public space. Buy a ticket for the specific screening or performance if you are going inside.', 'Имаратты коомдук аймактан көрүңүз. Залга кирүү үчүн тандаган сеанска же спектаклге билет алыңыз.', 'Фасад можно осмотреть с общедоступной площадки. Для входа в зал купите билет на конкретный сеанс или спектакль.'),
};
const market = {
  hours: t('Go in the morning for food stalls and an unhurried walk through the rows. Individual sellers set their trading hours.', 'Азык-түлүк катарларын шашпай кыдыруу үчүн эртең менен келиңиз. Ар бир сатуучу соода саатын өзү белгилейт.', 'Приходите утром, чтобы спокойно пройти по продуктовым рядам. Время торговли зависит от продавца.'),
  admission: t('Set aside cash in small denominations for purchases. Ask the seller for the price and unit before paying.', 'Соода кылууга майда купюраларды алыңыз. Төлөөрдө баа килограммгабы же даанагабы деп сураңыз.', 'Возьмите мелкие купюры для покупок. Перед оплатой уточните у продавца цену и единицу измерения.'),
};
const valley = {
  hours: t('Start early enough to reach your turnaround point and return before dark. Plan any indoor stop around its own visitor hours.', 'Кайрылчу чекитке жетип, караңгыга чейин кайтуу үчүн эрте чыгыңыз. Имаратка кирүүнү анын иш саатына ылайыктаңыз.', 'Выезжайте пораньше, чтобы успеть до точки разворота и обратно до темноты. Посещение помещений планируйте по их собственному расписанию.'),
  admission: t('Budget separately for transport and for any facility, guided activity or protected area you enter.', 'Унаага жана кире турган жайга, гид кызматына же корукка өзүнчө каражат бөлүңүз.', 'Заложите отдельные расходы на транспорт, посещаемые объекты, экскурсии и вход на охраняемые территории.'),
};

export const visitByKind: Record<keyof GuideCopy['kinds'], VisitDetails> = {
  park: outdoor,
  square: outdoor,
  theatre: cultural,
  market,
  nature: valley,
  museum: {
    hours: t('Plan an indoor stop within the venue’s posted visiting hours and allow time before the last admission.', 'Имараттын ичин жарыяланган иш саатында көрүп, акыркы кирүүгө чейин убакыт калтырыңыз.', 'Планируйте посещение по расписанию площадки и приходите с запасом до последнего входа.'),
    admission: t('Use the site’s ticket desk or its published booking link. Check whether special exhibitions have separate admission.', 'Музейдин кассасын же жарыяланган билет шилтемесин колдонуңуз. Атайын көргөзмөлөргө билет өзүнчө сатыларын караңыз.', 'Пользуйтесь кассой или ссылкой на билеты самой площадки. Уточняйте, нужен ли отдельный билет на временную выставку.'),
  },
  station: {
    hours: t('View the exterior during daylight. For a train journey, plan your arrival around the departure on your ticket.', 'Фасадды күн жарыкта көрүңүз. Поездге барсаңыз, билеттеги жөнөө убактысына жараша келиңиз.', 'Осматривайте фасад в светлое время. Если едете поездом, ориентируйтесь на время отправления в билете.'),
    admission: t('The route stops at the public station forecourt. Train tickets and any controls on platform access are handled by the rail operator.', 'Каттам бекеттин алдындагы коомдук аянтта аяктайт. Поезд билеттерин жана перронго кирүүнү темир жол мекемеси жөнгө салат.', 'Маршрут заканчивается на привокзальной площади. Билеты и порядок выхода на платформу определяет перевозчик.'),
  },
  worship: {
    hours: t('Visit the exterior in daylight and time any indoor visit around services or prayers.', 'Сыртын күн жарыкта көрүп, ичке кирүүнү диний кызматтан же намаздан тышкаркы убакытка пландаңыз.', 'Осматривайте здание снаружи в светлое время, а вход планируйте между службами или молитвами.'),
    admission: t('Use the entrance designated for visitors and follow the dress, entry and photography rules displayed there.', 'Келүүчүлөр үчүн белгиленген эшикти колдонуп, кирүү, кийим жана сүрөткө тартуу эрежелерин сактаңыз.', 'Воспользуйтесь входом для посетителей и следуйте вывешенным правилам входа, одежды и съёмки.'),
  },
};

export const visitByPlace: Readonly<Partial<Record<string, VisitDetails>>> = {
  'frunze-museum': {
    shortHours: t('11:00–16:30', '11:00–16:30', '11:00–16:30'),
    hours: t('Daily 11:00–16:30, with last entry at 16:00. The museum closes on the last Friday of each month for maintenance.', 'Күн сайын 11:00–16:30, акыркы кирүү 16:00дө. Айдын акыркы жума күнү музей санитардык тазалоого жабылат.', 'Ежедневно 11:00–16:30, последний вход в 16:00. В последнюю пятницу месяца музей закрыт на санитарный день.'),
    admission: t('Buy the admission ticket at the museum on the day of your visit. Bring ID supporting any discount you intend to use.', 'Кирүү билетин барган күнү музейдин кассасынан алыңыз. Жеңилдикке укугуңуз болсо, тастыктаган документти алып келиңиз.', 'Входной билет покупают в кассе музея в день посещения. Для льготного билета возьмите подтверждающий документ.'),
    source: 'https://domfrunze.kg/правила-посещения/',
  },
  'state-history-museum': {
    shortHours: t('Winter Tue–Sun 10:00–18:00', 'Кышында шейшемби–жекшемби 10:00–18:00', 'Зимой вт–вс 10:00–18:00'),
    hours: t('Winter hours are Tuesday to Sunday 10:00–18:00; Monday is closed. The winter schedule began on 15 September 2026.', 'Кышкы иш убактысы шейшембиден жекшембиге чейин 10:00–18:00, дүйшөмбү жабык. Кышкы тартип 2026-жылдын 15-сентябрында башталган.', 'Зимой музей открыт со вторника по воскресенье с 10:00 до 18:00, понедельник — выходной. Зимнее расписание действует с 15 сентября 2026 года.'),
    hoursSource: 'https://caravan-info.kg/ru/culture/531561-natsionalnyy-istoricheskiy-muzey-pereshel-na-zimniy-rezhim-raboty.html',
    admission: t('Buy admission to the permanent exhibition through the national ticket service or at the museum. The permanent-exhibition ticket is valid during museum hours.', 'Туруктуу экспозициянын билетин улуттук билет кызматы аркылуу же музейден алыңыз. Ал музейдин иш убагында жарактуу.', 'Билет на постоянную экспозицию можно приобрести через национальную билетную систему или в музее. Он действует в часы работы экспозиции.'),
    source: 'https://nebs.gov.kg/en/events/086ebd83-1975-47c4-b8b7-24457911c1a8',
  },
  'fine-arts-museum': {
    shortHours: t('Tue–Sun 11:00–18:00', 'Шейшемби–жекшемби 11:00–18:00', 'Вт–вс 11:00–18:00'),
    hours: t('Tuesday to Sunday 11:00–18:00; closed Monday. For a particular exhibition, check its entry information before setting out.', 'Шейшембиден жекшембиге чейин 11:00–18:00, дүйшөмбү жабык. Белгилүү көргөзмөгө барарда анын кирүү маалыматын караңыз.', 'Со вторника по воскресенье 11:00–18:00, понедельник — выходной. Для отдельной выставки проверьте условия входа перед выходом.'),
    admission: t('Buy a museum ticket for the galleries you plan to visit. Temporary exhibitions and guided visits can have their own arrangements.', 'Көрө турган залдарга музей билетин алыңыз. Убактылуу көргөзмөлөргө же экскурсияларга өзүнчө тартип колдонулушу мүмкүн.', 'Купите билет в музей на выбранные залы. У временных выставок и экскурсий могут быть отдельные условия.'),
    source: 'https://kyrgyzseasons.com/museum-of-fine-arts',
  },
  'ala-archa-national-park': {
    ...valley,
    admission: t('The listed entry fee is 250 som for adults and 180 som for ages 7–14; children under 7 enter free. Bring a cashless payment option for the checkpoint.', 'Көрсөтүлгөн кирүү акысы чоңдорго 250 сом, 7–14 жаштагыларга 180 сом, 7 жашка чейинкилерге акысыз. Өткөрмө бекетке накталай эмес төлөм каражатын алыңыз.', 'Опубликованный тариф: взрослые — 250 сомов, дети 7–14 лет — 180, до 7 лет — бесплатно. На КПП подготовьте безналичную оплату.'),
    source: 'https://alaarchapark.com/visit',
  },
  'old-square': { ...outdoor, admission: t('The guide covers the square and exterior views from public space.', 'Колдонмо аянтты жана коомдук жерден көрүнгөн фасаддарды камтыйт.', 'Маршрут охватывает площадь и внешний осмотр зданий с общедоступной территории.') },
  'bishkek-city-hall': { ...outdoor, admission: t('View the façade from Chüy Avenue. The itinerary is an exterior architecture stop.', 'Фасадды Чүй проспектисинен көрүңүз. Каттам имараттын сыртын көрүүгө арналган.', 'Осмотрите фасад с проспекта Чуй. Маршрут предусматривает внешний осмотр здания.') },
  'national-library': {
    ...visitByKind.museum,
    hours: t('View the exterior in daylight. For the reading rooms, use the library’s reader-service schedule.', 'Сыртын күн жарыкта көрүңүз. Окуу залына барсаңыз, китепкананын окурмандар үчүн иш саатын караңыз.', 'Осматривайте здание снаружи в светлое время. Для читальных залов ориентируйтесь на расписание обслуживания читателей.'),
    admission: t('The exterior visit is from the public approach. Ask the library about registration before using the reading rooms.', 'Имараттын сыртын коомдук жерден көрүңүз. Окуу залын колдонуудан мурда китепканадан катталуу тартибин сураңыз.', 'Внешний осмотр проводится с общедоступной площадки. Перед посещением читального зала узнайте порядок регистрации.'),
  },
  'dordoy-bazaar': {
    ...market,
    hours: t('Plan a morning visit and start with the section you came to see. Wholesale rows and retail stalls can keep different hours.', 'Эртең менен барып, өзүңүзгө керектүү бөлүмдөн баштаңыз. Дүң жана чекене соода катарларынын иш сааты айырмаланат.', 'Запланируйте утренний визит и начните с нужной секции. Оптовые и розничные ряды могут работать по разным графикам.'),
  },
  'bishkek-botanical-garden': {
    ...outdoor,
    hours: t('Use the visitor gate at the mapped entrance and plan your walk during daylight. Follow the schedule displayed at the gate.', 'Картадагы келүүчүлөрдүн дарбазасын колдонуп, сейилди күн жарыкка пландаңыз. Дарбазадагы иш тартибин сактаңыз.', 'Войдите через отмеченные на карте ворота и планируйте прогулку в светлое время. Ориентируйтесь на расписание у входа.'),
    admission: t('Check the visitor gate for the garden’s admission procedure and keep to paths through the research collections.', 'Кирүү тартибин дарбазадан карап, изилдөө коллекцияларынын ичинде белгиленген жолдор менен жүрүңүз.', 'Уточните порядок входа у ворот и ходите по дорожкам среди научных коллекций.'),
  },
};

export const placeAddresses: Readonly<Partial<Record<string, Translation>>> = {
  'state-history-museum': t('203 Chüy Avenue, Bishkek', 'Чүй проспектиси 203, Бишкек', 'проспект Чуй, 203, Бишкек'),
  'old-square': t('23 Razzakov Street, Bishkek', 'Раззаков көчөсү 23, Бишкек', 'улица Раззакова, 23, Бишкек'),
  'bishkek-city-hall': t('166 Chüy Avenue, Bishkek', 'Чүй проспектиси 166, Бишкек', 'проспект Чуй, 166, Бишкек'),
  'national-philharmonic': t('253 Chüy Avenue, Bishkek', 'Чүй проспектиси 253, Бишкек', 'проспект Чуй, 253, Бишкек'),
  'opera-ballet-theatre': t('167 Jusup Abdrakhmanov Street, Bishkek', 'Жусуп Абдрахманов көчөсү 167, Бишкек', 'улица Юсупа Абдрахманова, 167, Бишкек'),
  'oak-park': t('205 Abdumomunov Street, Bishkek', 'Абдумомунов көчөсү 205, Бишкек', 'улица Абдумомунова, 205, Бишкек'),
  'kyrgyz-state-circus': t('119 Jumabek Street, Bishkek', 'Жумабек көчөсү 119, Бишкек', 'улица Жумабека, 119, Бишкек'),
  'russian-drama-theatre': t('122 Tynystanov Street, Bishkek', 'Тыныстанов көчөсү 122, Бишкек', 'улица Тыныстанова, 122, Бишкек'),
  'resurrection-cathedral': t('497 Jibek Jolu Avenue, Bishkek', 'Жибек Жолу проспектиси 497, Бишкек', 'проспект Жибек Жолу, 497, Бишкек'),
  'national-library': t('208 Jusup Abdrakhmanov Street, Bishkek', 'Жусуп Абдрахманов көчөсү 208, Бишкек', 'улица Юсупа Абдрахманова, 208, Бишкек'),
  'ala-too-cinema': t('53 Erkindik Boulevard, Bishkek', 'Эркиндик бульвары 53, Бишкек', 'бульвар Эркиндик, 53, Бишкек'),
  'erkindik-boulevard': t('Erkindik Boulevard, Bishkek', 'Эркиндик бульвары, Бишкек', 'бульвар Эркиндик, Бишкек'),
  'fuchik-park': t('Fučík Street, Bishkek', 'Фучик көчөсү, Бишкек', 'улица Фучика, Бишкек'),
  'victory-square': t('Victory Square, near Shopokov Street, Bishkek', 'Жеңиш аянты, Шопоков көчөсүнө жакын, Бишкек', 'площадь Победы, у улицы Шопокова, Бишкек'),
  'ata-beyit': t('Ata-Beyit memorial approach, Tash-Dobo', 'Ата-Бейит мемориалына кирме жол, Таш-Дөбө', 'подъезд к мемориалу Ата-Бейит, Таш-Дёбё'),
  'kyrgyzstan-azerbaijan-friendship-park': t('Baitik Baatyr Street, Bishkek', 'Байтик Баатыр көчөсү, Бишкек', 'улица Байтик Баатыра, Бишкек'),
  'chon-kemin-valley': t('Shabdan approach, Chüy Region', 'Шабдан тараптан кирме жол, Чүй облусу', 'подъезд через Шабдан, Чуйская область'),
  'issyk-ata-gorge': t('Resort approach, Issyk-Ata Gorge', 'Курортко кирме жол, Ысык-Ата капчыгайы', 'подъезд к курорту, ущелье Иссык-Ата'),
  'kegeti-gorge': t('Lower gorge approach near the waterfall', 'Шаркыратмага жакын төмөнкү кирме жол', 'нижний подъезд в ущелье у водопада'),
};

export const visitLabels = {
  en: {
    intro: 'Explore the site', tips: 'Visit tips', highlights: 'What to look for', access: 'Opening hours', admission: 'Tickets and costs',
    discover: 'History, design and local context', stay: 'Where to stay', reviews: 'Visitor ratings and reviews',
    hoursSource: 'Published schedule', coordinate: 'Navigation coordinates', country: 'Country', visitSource: 'Visitor information and tickets',
    photoQuestion: 'Where can I take the clearest photo?', baseQuestion: 'Where should I base myself for this visit?',
    hoursQuestion: 'When should I arrive?',
  },
  ky: {
    intro: 'Жайды кыдыруу', tips: 'Келүүчүлөргө кеңеш', highlights: 'Эмнеге көңүл буруу керек?', access: 'Иш убактысы', admission: 'Билеттер жана чыгымдар',
    discover: 'Тарыхы, түзүлүшү жана жергиликтүү өзгөчөлүгү', stay: 'Кайсы жерде түнөгөн ыңгайлуу?', reviews: 'Келүүчүлөрдүн баалары жана пикирлери',
    hoursSource: 'Жарыяланган иш убактысы', coordinate: 'Багыт үчүн координаттар', country: 'Өлкө', visitSource: 'Келүүчүлөр үчүн маалымат жана билеттер',
    photoQuestion: 'Кайсы жерден жакшы сүрөткө тартса болот?', baseQuestion: 'Бул сапар үчүн кайсы жерде түнөгөн ыңгайлуу?',
    hoursQuestion: 'Кайсы убакта келген оң?',
  },
  ru: {
    intro: 'Знакомство с местом', tips: 'Советы по посещению', highlights: 'На что обратить внимание', access: 'Часы работы', admission: 'Билеты и расходы',
    discover: 'История, архитектура и местный контекст', stay: 'Где остановиться', reviews: 'Оценки и отзывы посетителей',
    hoursSource: 'Опубликованное расписание', coordinate: 'Координаты для навигации', country: 'Страна', visitSource: 'Информация для посетителей и билеты',
    photoQuestion: 'Откуда лучше фотографировать?', baseQuestion: 'Где удобнее остановиться для этой поездки?',
    hoursQuestion: 'В какое время лучше прийти?',
  },
} satisfies Record<Locale, Record<string, string>>;

const cityStay = t(
  'Stay near Ala-Too Square or Erkindik Boulevard to reach the central sights on foot. For a late performance, choose accommodation with a simple return from the venue.',
  'Борбордук жайларга жөө баруу үчүн Ала-Тоо аянтына же Эркиндик бульварына жакын түнөгүңүз. Кечки спектаклден кийин оңой кайта турган жай тандаңыз.',
  'Для прогулок пешком остановитесь у площади Ала-Тоо или бульвара Эркиндик. Если идёте на вечерний спектакль, выбирайте жильё с удобным обратным маршрутом.',
);
export const stayByZone: Record<keyof GuideCopy['zones'], Translation> = {
  central: cityStay,
  east: t('Choose a base near Abdrakhmanov Street or Ala-Too Square to link the museum, theatre and nearby parks on foot.', 'Музей, театр жана парктарды жөө кыдыруу үчүн Абдрахманов көчөсүнө же Ала-Тоо аянтына жакын түнөгүңүз.', 'Выбирайте жильё у улицы Абдрахманова или площади Ала-Тоо, чтобы связать музей, театр и парки пешком.'),
  west: t('A base near Chüy Avenue west of the square suits an early start. Pick accommodation near a marked crossing or a convenient public transport stop.', 'Эрте чыгыш үчүн аянттан батыштагы Чүй проспектисине жакын түнөгүңүз. Жөө өтмөккө же ыңгайлуу аялдамага жакын жай тандаңыз.', 'Для раннего выезда остановитесь у проспекта Чуй к западу от площади, рядом с переходом или удобной остановкой.'),
  north: t('Stay in central Bishkek and arrange transport to the exact entrance. Save the pickup point for the return, especially after a market visit.', 'Бишкектин борборунда түнөп, белгилүү кире беришке унаа уюштуруңуз. Айрыкча базардан кайтууда унаа күтчү чекитти сактаңыз.', 'Остановитесь в центре Бишкека и закажите транспорт до конкретного входа. Сохраните точку посадки для обратной поездки, особенно после рынка.'),
  chuy: t('Use Bishkek as a base for a day trip. For a longer valley stay, book near your chosen approach and arrange the next day’s pickup in advance.', 'Бир күндүк сапарга Бишкектен чыгыңыз. Өрөөндө узагыраак калсаңыз, кирме жолго жакын түнөк алып, кийинки күнкү унааны алдын ала сүйлөшүңүз.', 'Для однодневной поездки остановитесь в Бишкеке. Для ночёвки в долине выбирайте жильё у нужного подъезда и заранее договаривайтесь о транспорте.'),
};

export const stayByPlace: Readonly<Partial<Record<string, Translation>>> = {
  'chon-kemin-valley': t('For an overnight valley visit, choose a guesthouse around Shabdan. Agree on the walking or riding route and the driver’s meeting point before setting out.', 'Өрөөндө түнөсөңүз, Шабдан тараптан конок үйүн тандаңыз. Жолго чыгаардан мурда жөө же ат менен жүрчү багытты жана айдоочу менен жолугушчу жерди сүйлөшүңүз.', 'Для ночёвки в долине выберите гостевой дом в районе Шабдана. Заранее согласуйте прогулку или конный маршрут и точку встречи с водителем.'),
  'burana-tower': t('For a single stop, stay in Bishkek and make a day trip. If combining Burana with a morning visit east of the city, look for a base around Tokmok.', 'Бир аялдама үчүн Бишкекте түнөп, күндүз барып келиңиз. Буранадан кийин чыгыштагы эртең мененки сапар болсо, Токмок тарапты караңыз.', 'Для одной остановки остановитесь в Бишкеке и съездите на день. Если после Бураны планируется утренний выезд дальше на восток, подберите жильё в районе Токмока.'),
  'bishkek-ii-station': t('For an early train, choose accommodation near the southern end of Erkindik Boulevard and confirm the station number on your ticket.', 'Эртең мененки поездге Эркиндик бульварынын түштүк четине жакын түнөп, билеттеги бекеттин номерин текшериңиз.', 'Для раннего поезда выбирайте жильё у южного конца бульвара Эркиндик и сверяйте номер вокзала в билете.'),
};

const southernBishkek = t('Southern Bishkek', 'Бишкектин түштүк бөлүгү', 'Южная часть Бишкека');
export const localArea: Readonly<Partial<Record<string, Translation>>> = {
  'bishkek-botanical-garden': southernBishkek,
  'kyrgyzstan-azerbaijan-friendship-park': southernBishkek,
};

export const transitByPlace: Readonly<Partial<Record<string, Translation>>> = {
  'bishkek-botanical-garden': t('From the centre, take a taxi or public transport toward Akhunbaev Street. Use the garden entrance marked on this page for the last stretch.', 'Борбордон Ахунбаев көчөсү тарапка такси же коомдук транспорт менен барыңыз. Акыркы бөлүктө ушул беттеги бактын кире беришин колдонуңуз.', 'Из центра поезжайте на такси или общественном транспорте в сторону улицы Ахунбаева. На последнем участке ориентируйтесь на отмеченный здесь вход в сад.'),
  'kyrgyzstan-azerbaijan-friendship-park': t('Take a taxi or public transport south along Baitik Baatyr Street. Save the park entrance as your return pickup point.', 'Байтик Баатыр көчөсү менен түштүккө такси же коомдук транспорт менен барыңыз. Кайтууда жолугуу үчүн парктын кире беришин сактаңыз.', 'Поезжайте на такси или общественном транспорте на юг по улице Байтик Баатыра. Сохраните вход в парк как точку обратной посадки.'),
};
