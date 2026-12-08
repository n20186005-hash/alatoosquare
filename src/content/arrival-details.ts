import type { Locale } from '../i18n';

type Translation = Record<Locale, string>;
const t = (en: string, ky: string, ru: string): Translation => ({ en, ky, ru });

interface Arrival {
  entry: Translation;
  hours?: Translation;
  shortHours?: Translation;
  admission?: Translation;
  source?: string;
}

export const placeArrival: Readonly<Partial<Record<string, Arrival>>> = {
  'osh-bazaar': {
    entry: t('Use the market approach on Toktogul Street. The city lists the Osh-Bazary shopping centre administration at No. 259; use it as a landmark for the covered trading rows.', 'Базарга Токтогул көчөсү тараптан келиңиз. Мэрия «Ош-Базары» соода борборунун администрациясын 259-даректе көрсөтөт. Бул дарек жабык соода катарларына багыт алууга жардам берет.', 'Подходите к рынку со стороны улицы Токтогула. Мэрия указывает администрацию ТЦ «Ош-Базары» в доме 259. Используйте этот адрес как ориентир к крытым рядам.'),
    source: 'https://www.bishkek.gov.kg/ru/post/23966',
  },
  'dordoy-bazaar': {
    entry: t('For the footwear rows, use the World of Shoes section, second passage. If arriving by minibus, save the Dordoy–Eurasia minibus stand as your return point.', 'Бут кийим катарлары үчүн «Бут кийим дүйнөсү» («Мир обуви») бөлүмүнүн экинчи өтмөгүнө барыңыз. Маршрутка менен келсеңиз, кайтуу үчүн «Дордой–Евразия» аялдамасын сактаңыз.', 'Для обувных рядов ориентируйтесь на второй проход секции «Мир обуви». Если приезжаете на маршрутке, сохраните стоянку «Дордой–Евразия» для обратной поездки.'),
    source: 'https://umai.kg/terminal-list',
  },
  'panfilov-park': {
    entry: t('For the amusement area, approach from Mikhail Frunze Street and use the marked park entrance. Read the ride notices at the entrance before buying individual tickets.', 'Аттракциондорго Михаил Фрунзе көчөсү тараптан келип, парктын белгиленген кире беришин колдонуңуз. Билет алардан мурда аттракциондордун жарыяларын караңыз.', 'К аттракционам подходите со стороны улицы Михаила Фрунзе и пользуйтесь обозначенным входом. Перед покупкой отдельных билетов посмотрите объявления у входа.'),
    source: 'https://www.bishkek.gov.kg/ru/post/24194',
  },
  'victory-square': {
    entry: t('Approach the memorial on foot from Shopokov Street and cross at a marked crossing. The municipal parking area on that street is separate from the pedestrian approach to the Eternal Flame.', 'Мемориалга Шопоков көчөсү тараптан жөө келип, белгиленген өтмөктөн өтүңүз. Ошол көчөдөгү муниципалдык унаа токтотуучу жай Өчпөс отко барчу жөө жолдон өзүнчө.', 'Подходите к мемориалу пешком со стороны улицы Шопокова и пользуйтесь размеченным переходом. Муниципальная парковка на этой улице расположена отдельно от прохода к Вечному огню.'),
    source: 'https://www.bishkek.gov.kg/ru/post/33963',
  },
  'erkindik-boulevard': {
    entry: t('Join the promenade at the marked crossing on Chüy Avenue. For the northern section, join at Abdymomunov Street and continue toward Jibek Jolu Avenue.', 'Чүй проспектисиндеги белгиленген өтмөктөн бульварга чыгыңыз. Түндүк бөлүк үчүн Абдымомунов көчөсүнөн кирип, Жибек Жолу проспектисине карай басыңыз.', 'Выходите на бульвар по обозначенному переходу с проспекта Чуй. Для северного участка начните у улицы Абдымомунова и идите к проспекту Жибек Жолу.'),
    source: 'https://www.bishkek.gov.kg/ru/post/29831',
  },
  'old-square': {
    entry: t('Walk north from Chüy Avenue on Razzakov Street toward Frunze Street. Use the public pavement to view the square and the former Government House façade.', 'Чүй проспектисинен Раззаков көчөсү менен түндүккө, Фрунзе көчөсүнө карай басыңыз. Аянтты жана мурдагы Өкмөт үйүнүн фасадын жалпы тротуардан көрүңүз.', 'Идите от проспекта Чуй на север по улице Раззакова к улице Фрунзе. Осматривайте площадь и фасад бывшего Дома правительства с общедоступного тротуара.'),
    source: 'https://www.bishkek.gov.kg/ru/post/11804',
  },
  'national-philharmonic': {
    entry: t('Use the Chüy Avenue approach to the Philharmonic forecourt and follow the venue signs to the hall or box office.', 'Филармониянын алдындагы аянтка Чүй проспектиси тараптан келип, залга же кассага көрсөткүчтөрдү ээрчиңиз.', 'Подходите к филармонии со стороны проспекта Чуй и следуйте указателям к залу или кассе.'),
    shortHours: t('Box office 09:00–18:00', 'Касса 09:00–18:00', 'Касса 09:00–18:00'),
    hours: t('The ticketing partner lists box-office hours as 09:00–18:00 daily. Use the selected event’s start time for hall admission.', 'Билет сатуу өнөктөшүнүн маалыматы боюнча касса күн сайын 09:00–18:00 иштейт. Залга кирүүнү тандаган иш-чаранын башталышына жараша пландаңыз.', 'Билетный партнёр указывает, что касса работает ежедневно с 09:00 до 18:00. Для входа в зал ориентируйтесь на время выбранного концерта.'),
    admission: t('Select an event and seat in the programme to see the ticket price. The box office can be reached at +996 312 61 40 15.', 'Билеттин баасын көрүү үчүн афишадан иш-чараны жана орунду тандаңыз. Кассанын телефону: +996 312 61 40 15.', 'Цена билета указана при выборе события и места в афише. Телефон кассы: +996 312 61 40 15.'),
    source: 'https://ticketon.kg/place/nacionalnaya-filarmoniya-kr',
  },
  'opera-ballet-theatre': {
    entry: t('Enter from the theatre forecourt at 167 Abdrakhmanov Street. For an evening performance, follow the entrance on your ticket.', 'Абдрахманов көчөсү 167 дарегиндеги театр алдындагы аянттан кириңиз. Кечки спектаклге билетте көрсөтүлгөн эшикти колдонуңуз.', 'Подходите через площадку перед театром по адресу Абдрахманова, 167. На вечерний спектакль входите со стороны, указанной в билете.'),
    hours: t('Use the theatre’s dated programme for curtain times and entry. Box office: +996 312 66 18 41.', 'Спектаклдин башталышын жана кирүү тартибин театрдын датасы көрсөтүлгөн афишасынан караңыз. Касса: +996 312 66 18 41.', 'Время начала и порядок входа смотрите в афише театра на выбранную дату. Касса: +996 312 66 18 41.'),
    admission: t('Follow the ticket link for the selected performance and choose a seat to see its price.', 'Тандаган спектаклдин билет шилтемесин ачып, баасын көрүү үчүн орунду тандаңыз.', 'Откройте билетную ссылку выбранного спектакля и выберите место, чтобы увидеть цену.'),
    source: 'https://linktr.ee/kgopera',
  },
  'oak-park': {
    entry: t('For the sculpture paths, approach the park on foot from Erkindik Boulevard, near Abdumomunov Street. Use the internal paths toward the art museum.', 'Айкелдерге баруу үчүн Эркиндик бульварынан Абдумомунов көчөсүнүн жанынан жөө кириңиз. Ички жолдор менен көркөм сүрөт музейине карай басыңыз.', 'К скульптурным аллеям подходите пешком с бульвара Эркиндик, у улицы Абдумомунова. По дорожкам парка можно пройти к музею искусств.'),
    source: 'https://www.bishkek.gov.kg/ru/post/34112',
  },
  'kyrgyz-state-circus': {
    entry: t('Use the forecourt of the A. Izibaev State Circus at 119 Jumabek Street. For shows, take your ticket to the entrance indicated by the venue staff.', 'Жумабек көчөсү 119 дарегиндеги А. Изибаев атындагы цирктин алдындагы аянтка келиңиз. Көрсөтүүгө билетиңиз менен кызматкерлер көрсөткөн эшиктен кириңиз.', 'Подходите через площадку перед цирком имени А. Изибаева по адресу Жумабека, 119. На представление входите с билетом через дверь, указанную сотрудниками.'),
    hours: t('Showtimes are published by date. Choose a session in the ticketing programme before travelling to the circus.', 'Көрсөтүү сааттары даталар боюнча жарыяланат. Циркке чыгаарда билет афишасынан сеансты тандаңыз.', 'Начало представлений публикуют по датам. До поездки выберите сеанс в билетной афише.'),
    admission: t('Ticket prices are set for the selected show and seat. The ticketing page displays the amount before purchase.', 'Билеттин баасы көрсөтүүгө жана орунга жараша коюлат. Билет барагы төлөмгө чейин сумманы көрсөтөт.', 'Цена зависит от выбранного представления и места. Сумма отображается на билетной странице до оплаты.'),
    source: 'https://kassir.kg/kg/session/5036-tsirk-karavan-chudes',
  },
  'russian-drama-theatre': {
    entry: t('Use the theatre approach at 122 Tynystanov Street. Follow the signs for the box office or the auditorium entrance.', 'Тыныстанов көчөсү 122деги театрдын кире беришине келиңиз. Кассага же залга көрсөткүчтөрдү ээрчиңиз.', 'Подходите к театру со стороны улицы Тыныстанова, 122. Следуйте указателям к кассе или входу в зрительный зал.'),
    shortHours: t('Box office Tue–Sun', 'Касса шейшемби–жекшемби', 'Касса вт–вс'),
    hours: t('Box office: Tuesday–Wednesday 12:00–18:00, Thursday–Friday 12:00–19:00, Saturday–Sunday 10:00–19:00. Closed Monday. Performance times are in the programme.', 'Касса: шейшемби–шаршемби 12:00–18:00, бейшемби–жума 12:00–19:00, ишемби–жекшемби 10:00–19:00. Дүйшөмбү жабык. Спектаклдин убактысын афишадан караңыз.', 'Касса: вторник–среда 12:00–18:00, четверг–пятница 12:00–19:00, суббота–воскресенье 10:00–19:00. Понедельник — выходной. Начало спектаклей смотрите в афише.'),
    admission: t('Choose the performance in the official programme or ask the box office on +996 312 66 20 32 for seat prices.', 'Расмий афишадан спектаклди тандаңыз же орундун баасын +996 312 66 20 32 номери боюнча кассадан сураңыз.', 'Выберите спектакль в официальной афише или узнайте цены на места в кассе по номеру +996 312 66 20 32.'),
    source: 'https://rusteatr.kg/',
  },
  'bishkek-ii-station': {
    entry: t('Follow Erkindik Boulevard south to the station forecourt at 1A. Use the main passenger entrance for the ticket desks and departure boards.', 'Эркиндик бульвары менен түштүккө, 1А дарегиндеги вокзал аянтына барыңыз. Кассалар жана поезддердин таблосу үчүн жүргүнчүлөрдүн башкы кире беришин колдонуңуз.', 'Идите на юг по бульвару Эркиндик к привокзальной площади у дома 1А. К кассам и табло отправлений ведёт главный пассажирский вход.'),
    admission: t('Check the fare and platform for your train through Kyrgyz Railways. The operator also sells tickets at the Bishkek II station ticket desks.', 'Поездиңиздин жол киресин жана платформасын «Кыргыз темир жолу» аркылуу текшериңиз. Билеттер Бишкек II бекетинин кассаларында да сатылат.', 'Стоимость билета и платформу уточняйте у «Кыргыз темир жолу». Перевозчик также продаёт билеты в кассах вокзала Бишкек II.'),
    source: 'https://railway.kg/news/jme4jjmmzmqux7gy29012026111118',
  },
  'bishkek-city-hall': {
    entry: t('For the exterior stop, use the public pavement in front of 166 Chüy Avenue. For a municipal appointment, confirm which department or service counter you need before entering.', 'Фасадды Чүй проспектиси 166нын алдындагы коомдук тротуардан көрүңүз. Мэрияга иш менен келсеңиз, кирерден мурда керектүү бөлүмдү же кабыл алуу жайын тактаңыз.', 'Для осмотра фасада подойдите по тротуару к проспекту Чуй, 166. Если идёте на приём, заранее уточните нужный отдел или окно обслуживания.'),
    source: 'https://www.bishkek.gov.kg/ru/post/34297',
  },
  'ala-archa-national-park': {
    entry: t('Drive south through Kashka-Suu to the park checkpoint. Pay for admission there and follow the signs for parking or onward park transport.', 'Кашка-Суу аркылуу түштүккө, парктын өткөрмө бекетине барыңыз. Кирүү акысын ошол жерден төлөп, унаа токтотуучу жай же парк транспорту үчүн көрсөткүчтөрдү ээрчиңиз.', 'Езжайте на юг через Кашка-Суу к КПП парка. Оплатите вход на КПП и следуйте указателям к парковке или транспорту парка.'),
    hours: t('The park office is open Monday–Friday 09:00–17:30. For checkpoint access, call +996 312 883 205; office hours refer to the office only.', 'Парк кеңсеси дүйшөмбү–жума 09:00–17:30 иштейт. Өткөрмө бекет боюнча +996 312 883 205 номерине чалыңыз. Бул сааттар кеңсеге гана тиешелүү.', 'Офис парка работает по будням с 09:00 до 17:30. Режим КПП уточняйте по телефону +996 312 883 205. Указанные часы относятся только к офису.'),
    source: 'https://alaarchapark.com/contacts',
  },
  'burana-tower': {
    entry: t('Approach the Burana museum grounds from Tokmok and leave your vehicle in the designated parking area. Continue through the museum-complex entrance toward the tower and stone monuments.', 'Токмок тараптан Бурана музейине келип, унааны белгиленген токтотуучу жайга калтырыңыз. Комплекстин кире беришинен мунара менен таш эстеликтерге жөө өтүңүз.', 'Подъезжайте к музею Бурана со стороны Токмока и оставьте машину на отведённой стоянке. Через вход музейного комплекса пройдите к башне и каменным изваяниям.'),
  },
  'issyk-ata-gorge': {
    entry: t('Use the road to the Issyk-Ata Sanatorium as your drop-off. For the gorge walk, continue on the foot approach; resort facilities have their own access arrangements.', 'Унаадан Ысык-Ата санаторийине барчу жолдун аягында түшүңүз. Капчыгайга жөө жол менен улантыңыз. Санаторийдин жайларына кирүү тартиби өзүнчө.', 'Подъезжайте к санаторию «Иссык-Ата» как к ориентиру для высадки. Дальше в ущелье идите по пешеходному подходу. У объектов санатория отдельный порядок посещения.'),
    admission: t('Pay separately for any resort accommodation or facilities you book. Use the sanatorium tariff for those services.', 'Санаторийден брондогон түнөк же кызматтар үчүн өзүнчө төлөңүз. Алардын баасын санаторийдин тарифинен караңыз.', 'Проживание и забронированные услуги санатория оплачиваются отдельно по его тарифам.'),
    source: 'https://ysykata.resorts.kg/',
  },
  'kegeti-gorge': {
    entry: t('Use the mapped lower-gorge road approach near the waterfall. Park off the traffic lane and follow the checkpoint signs if continuing deeper into the gorge.', 'Шаркыратмага жакын картадагы төмөнкү кирме жолду колдонуңуз. Унааны өтмөктөн тышкары токтотуп, капчыгайдын ичине улантсаңыз, өткөрмө бекеттин белгилерин ээрчиңиз.', 'Пользуйтесь отмеченным на карте нижним подъездом у водопада. Оставьте машину вне проезжей части и следуйте указателям КПП, если едете дальше в ущелье.'),
  },
  'ata-beyit': {
    entry: t('Set your destination to the memorial complex in Tash-Dobo rather than the village centre. Start your walk from the signed complex entrance.', 'Айылдын борборун эмес, Таш-Дөбөдөгү мемориалдык комплексти картадан тандаңыз. Сейилди комплекстин белгиленген кире беришинен баштаңыз.', 'Прокладывайте маршрут к мемориальному комплексу в Таш-Дёбё. Начинайте прогулку у обозначенного входа на территорию.'),
    source: 'https://ucentralasia.edu.kg/media/pqsefcrs/museums-bishkek-kyr-2024.pdf#page=67',
  },
  'resurrection-cathedral': {
    entry: t('Approach the cathedral from Jibek Jolu Avenue and use the courtyard entrance. Leave the worshippers’ route clear during services.', 'Соборго Жибек Жолу проспектисинен келип, короонун кире беришин колдонуңуз. Кызмат учурунда сыйынуучулардын жолун бош калтырыңыз.', 'Подходите к собору с проспекта Жибек Жолу через вход во двор. Во время службы оставляйте проход свободным для прихожан.'),
    hours: t('The diocese publishes the weekly service schedule. For a quiet interior visit, choose a time between services.', 'Епархия диний кызматтын жумалык жадыбалын жарыялайт. Ичин тынч көрүү үчүн кызматтардын ортосундагы убакытты тандаңыз.', 'Епархия публикует еженедельное расписание богослужений. Для спокойного осмотра внутри выберите время между службами.'),
    source: 'https://pravoslavie.kg/pages/raspisanie_bogosluzhenij',
  },
  'bishkek-central-mosque': {
    entry: t('Follow the mapped Imam Sarakhsi Central Mosque entrance to the courtyard. Use the visitor signs there for access to the prayer hall.', 'Картадагы Имам Сарахси атындагы борбордук мечиттин кире бериши менен короого өтүңүз. Намаз залына кирүүдө келүүчүлөр үчүн белгилерди ээрчиңиз.', 'Подойдите к отмеченному на карте входу во двор Центральной мечети имени Имама Сарахси. Дальше ориентируйтесь на указатели для посетителей молитвенного зала.'),
  },
  'karagach-grove': {
    entry: t('Use the mapped Kara-Jygach Park point on the north side of Bishkek. Start on a marked park path and save the same entrance for your return pickup.', 'Бишкектин түндүгүндөгү картада белгиленген Кара-Жыгач токоюн тандаңыз. Белгиленген жолдон сейил баштап, кайтууда унаа күтчү кире беришти сактаңыз.', 'Выберите на карте Карагачёвую рощу на севере Бишкека. Начните по обозначенной дорожке и сохраните место входа для обратной посадки.'),
    source: 'https://www.bishkek.gov.kg/ru/post/33970',
  },
  'national-library': {
    entry: t('Approach the library at 208 Abdrakhmanov Street, near Frunze Street. For reading rooms, go to reader registration inside the main entrance.', 'Китепканага Фрунзе көчөсүнүн кесилишине жакын Абдрахманов көчөсү 208ден келиңиз. Окуу залына барсаңыз, башкы кире бериштен өтүп, окурмандарды каттоо жайына кайрылыңыз.', 'Подходите к библиотеке по адресу Абдрахманова, 208, у улицы Фрунзе. Для читального зала обращайтесь в пункт регистрации внутри главного входа.'),
    source: 'https://nlkr.gov.kg/',
  },
  'alley-of-youth': {
    entry: t('Join the pedestrian alley near the university quarter from Ryskulov Street. The alley is an outdoor walkway rather than a gated venue.', 'Университет кварталынын жанындагы аллеяга Рыскулов көчөсүнөн кириңиз. Аллея — ачык жөө жол.', 'На пешеходную аллею у университетского квартала выходите со стороны улицы Рыскулова. Это открытый пешеходный проход.'),
  },
  'ala-too-cinema': {
    entry: t('Use the cinema entrance at 53 Erkindik Boulevard just off Chüy Avenue. The cinema’s contact number is +996 312 62 03 01.', 'Чүй проспектисине жакын Эркиндик бульвары 53төгү кинотеатрдын кире беришин колдонуңуз. Телефон: +996 312 62 03 01.', 'Вход в кинотеатр расположен по адресу бульвар Эркиндик, 53, у проспекта Чуй. Телефон: +996 312 62 03 01.'),
    hours: t('The cinema posts the schedule by date; choose the screening time before you set out.', 'Кинотеатр сеанстарды даталар боюнча жарыялайт. Жолго чыгаарда сеанстын убактысын тандаңыз.', 'Кинотеатр публикует расписание по датам. Перед выходом выберите время сеанса.'),
    admission: t('Use “Buy ticket” on the cinema schedule to see the price for your screening.', 'Сеанстын баасын көрүү үчүн кинотеатрдын жадыбалынан «Билет сатып алуу» баскычын басыңыз.', 'Нажмите «Купить билет» в расписании кинотеатра, чтобы узнать цену выбранного сеанса.'),
    source: 'https://alatoocinema.com/schedule',
  },
  'bishkek-i-station': {
    entry: t('Set the map destination to Bishkek I in western Bishkek and approach the passenger building from its forecourt. On the rail timetable, look for the Bishkek I stop.', 'Картадан Бишкектин батышындагы Бишкек I бекетин тандап, жүргүнчү имаратына аянт тараптан келиңиз. Темир жол жадыбалынан Бишкек I аялдамасын караңыз.', 'Постройте маршрут до Бишкек I в западной части города и подходите к пассажирскому зданию с привокзальной площади. В расписании ищите остановку Бишкек I.'),
    source: 'https://railway.kg/content?lang=ru&slug_name=raspisanie-poezdov23032024164405',
  },
  'chon-kemin-valley': {
    entry: t('Use Shabdan village as the arrival point for this valley guide. Meet your driver or host there and confirm the trail or park access point for your outing.', 'Бул өрөөндөгү сапар үчүн Шабдан айылын келүү чекити катары тандаңыз. Айдоочу же кабыл алуучу менен ошол жерде жолугуп, сокмоктун же парктын кире беришин тактаңыз.', 'Используйте село Шабдан как точку прибытия в долину. Встретьтесь там с водителем или принимающей стороной и согласуйте выход на тропу или вход в природный парк.'),
    hours: t('The district tourism office identifies May–October as the main visitor season. Plan valley walks in daylight and arrange the return from Shabdan in advance.', 'Райондун туристтик маалыматы боюнча негизги сезон майдан октябрга чейин. Өрөөндө күн жарыкта жүрүп, Шабдандан кайтууну алдын ала сүйлөшүңүз.', 'Районная администрация указывает май–октябрь как основной сезон. Планируйте прогулки по долине в светлое время и заранее договаривайтесь о транспорте из Шабдана.'),
    source: 'https://kemin.gov.kg/ru/туристам/',
  },
  'bishkek-botanical-garden': {
    entry: t('The E. Gareev Botanical Garden lists 1A Akhunbaev Street. At the visitor gate follow the designated excursion paths; children under 12 must be accompanied by an adult.', 'Э. Гареев атындагы ботаникалык бактын дареги — Ахунбаев көчөсү 1А. Дарбазадан кирип, экскурсиялык жолдор менен жүрүңүз. 12 жашка чейинки балдар чоң киши менен кирет.', 'Ботанический сад имени Э. Гареева указывает адрес: улица Ахунбаева, 1А. От ворот идите по экскурсионным дорожкам. Дети до 12 лет посещают сад со взрослыми.'),
    shortHours: t('Mon–Fri 09:00–17:00', 'Дүйшөмбү–жума 09:00–17:00', 'Пн–пт 09:00–17:00'),
    hours: t('Visitor hours are Monday–Friday 09:00–17:00. For guided arboretum or greenhouse visits, the garden takes calls on weekdays 11:00–16:00.', 'Бакка дүйшөмбү–жума 09:00–17:00 кирүүгө болот. Дендрарий же күнөскана экскурсиясына жазылуу үчүн иш күндөрү 11:00–16:00 чалыңыз.', 'Часы посещения: понедельник–пятница 09:00–17:00. На экскурсии в дендрарий или оранжерею записывают по телефону в будни с 11:00 до 16:00.'),
    admission: t('Book a guided arboretum visit on +996 556 95 17 57 or a greenhouse visit on +996 558 400 658. Ask for the tariff for your selected visit when booking.', 'Дендрарий экскурсиясына +996 556 95 17 57, күнөсканага +996 558 400 658 номери менен жазылыңыз. Катталганда тандаган экскурсиянын баасын сураңыз.', 'Для экскурсии в дендрарий звоните по номеру +996 556 95 17 57, в оранжерею — +996 558 400 658. Стоимость выбранной экскурсии уточните при записи.'),
    source: 'https://botanica.kg/p1531313020/',
  },
  'kyrgyzstan-azerbaijan-friendship-park': {
    entry: t('Approach from Baitik Baatyr Street, on the southeast side of Bishkek. Use the main landscaped walkway as your starting point and return to the same street for pickup.', 'Бишкектин түштүк-чыгышындагы Байтик Баатыр көчөсү тараптан келиңиз. Сейилди негизги аллеядан баштап, унаага ошол эле көчөдөн түшүңүз.', 'Подходите со стороны улицы Байтик Баатыра в юго-восточной части Бишкека. Начните с главной аллеи и возвращайтесь на ту же улицу для посадки.'),
    source: 'https://www.bishkek.gov.kg/ru/post/29815',
  },
  'fuchik-park': {
    entry: t('Start near the junction of Fuchik and Moskovskaya streets, where City Hall locates the park. Cross at a marked crossing before joining the park paths.', 'Мэрия парктын ордун Фучик жана Москва көчөлөрүнүн кесилишинде көрсөтөт. Парктын жолдоруна өтөрдөн мурда белгиленген өтмөктү колдонуңуз.', 'Начните у пересечения улиц Фучика и Московской, где мэрия указывает местоположение парка. Перед выходом на аллеи воспользуйтесь обозначенным переходом.'),
    source: 'https://www.bishkek.gov.kg/ru/resolution/107',
  },
};

export const entryLabel: Translation = t('Visitor entrance or approach', 'Кире бериш же жетүү жолу', 'Вход или подход');
export const entrySourceLabel: Translation = t('Entrance and visitor source', 'Кире бериш жана келүүчүлөр үчүн маалымат', 'Источник сведений о входе и посещении');
