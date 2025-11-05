import type { SchoolData, Story, Direction, Specialist, Event, Price, Promotion, Review, Faq, VideoReview, Product } from './types';
import { GroupStatus, StoryCtaType } from './types';

export const defaultSchoolData: SchoolData = {
  name: 'Загрузка...',
  subtitle: 'Детский центр',
  logoUrl: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2250%22 ry=%2250%22 fill=%22%23f3f4f6%22/></svg>',
  address: 'Загрузка адреса...',
  howToFind: '',
  coverImageLowQualityUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  coverImageHighQualityUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  about: 'Загрузка информации о школе...',
  contacts: {
    phone: '',
    website: '#',
    vk: '#',
    telegram: '#',
    whatsapp: '#',
    aiChat: true,
  }
};

export const stories: Story[] = [
  { 
    id: 1, 
    author: 'Тренировка', 
    imageUrl: 'https://optim.tildacdn.com/tild3362-3062-4133-b761-613438393132/-/resize/602x/-/format/webp/photo.png.webp', 
    viewed: false,
    cta: { text: 'Записаться на пробное', type: StoryCtaType.BOOK_TRIAL }
  },
  { 
    id: 2, 
    author: 'Наши победы', 
    imageUrl: 'https://optim.tildacdn.com/tild3439-6266-4235-b231-633831366133/-/resize/582x/-/format/webp/photo.png.webp', 
    viewed: false,
    cta: { text: 'Записаться на турнир', type: StoryCtaType.BOOK_EVENT, details: { eventTitle: 'Внутришкольный турнир' } }
  },
  { 
    id: 3, 
    author: 'Летний сбор', 
    imageUrl: 'https://static.tildacdn.com/tild3966-3264-4166-a533-336433323234/_1.png', 
    viewed: false,
    cta: { text: 'Помощь AI-ассистента', type: StoryCtaType.AI_ASSISTANT }
  },
  { 
    id: 4, 
    author: 'Командный дух', 
    imageUrl: 'https://optim.tildacdn.com/tild3631-3462-4432-b665-396233646163/-/format/webp/_3.png.webp', 
    viewed: false,
    cta: { text: 'Оставить заявку', type: StoryCtaType.REQUEST_CALLBACK }
  },
  { 
    id: 5, 
    author: 'Первый бросок', 
    imageUrl: 'https://optim.tildacdn.com/tild6439-3763-4536-b166-393265633137/-/resize/602x/-/format/webp/_.png.webp', 
    viewed: false 
  },
];

export const directions: Direction[] = [];

export const specialists: Specialist[] = [];

export const events: Event[] = [
  { 
    id: 1, 
    title: 'Осенний лагерь', 
    dateDescription: '27 октября - 2 ноября 2025', 
    description: 'Будет проходить в лагере Ленинградец.', 
    imageUrl: 'https://sun9-57.userapi.com/s/v1/ig2/UwdmFP88aV2bVSawxd1wwxTc6x6NQxx35Nr9_ju4hF21BFZBjZKtU8fKuoRSl2qzALhSL9qeCJ5y7wNDWyP6deEs.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,960x1280&from=bu&cs=960x0' 
  },
  { 
    id: 2, 
    title: 'Лига Выше Всех сезон 25/26', 
    dateDescription: '29 ноября 2025 - 15 марта 2026', 
    description: 'В лиге 2 дивизиона: Синий и Оранжевый.\nКоманды филиала принимают участие в Синем дивизионе.\n\nВ каждом дивизионе 2 возрастные группы: 8-11 и 12-15.\n\nИгры будут проходить в ЦОП им. Кондрашина по адресу: Загребский бульвар, 30.', 
    imageUrl: 'https://sun9-6.userapi.com/s/v1/if2/X8dboNhjrk7SutN66UyUTG2ckybVM2ma9eJ82lEx84NikCkEWd7j16kCZzcG-sqpyEWMogeYW-d7eAsFwFUve1C9.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2560x1707&from=bu&cs=2560x0' 
  },
];

export const prices: Price[] = [
    { id: 1, title: 'Пробное занятие', price: 'Бесплатно', period: '', features: ['Знакомство с тренером', 'Оценка навыков ребенка', 'Море эмоций и новых друзей'] },
    { id: 2, title: 'Разовое занятие', price: '1 400 ₽', period: '/ занятие', features: ['Посещение любой тренировки по расписанию'] },
    { id: 3, title: 'Абонемент на месяц', price: '7 600 ₽', period: '/ месяц', features: ['8 занятий', '2 раза в неделю', 'До 2 переносов пропущенных занятий по справке'] },
    { id: 4, title: 'Абонемент на месяц', price: '5 600 ₽', period: '/ месяц', features: ['4 занятия', '1 раз в неделю', '1 перенос пропущенных занятий по справке'] },
];

export const promotions: Promotion[] = [
    { id: 1, title: 'Первый абонемент', description: '10% скидка на покупку абонемента в день пробного занятия.' },
    { id: 2, title: 'Семейная скидка', description: 'Скидка 30% на второй и последующие абонементы для детей из одной семьи.' },
    { id: 3, title: 'Скидка за продление', description: '5% скидка на продление абонемента на следующий месяц до 25 числа текущего месяца.' },
];

export const products: Product[] = [
  { id: 1, name: 'Фирменная форма', price: '3 500 ₽', imageUrl: 'https://static.tildacdn.com/tild3365-6665-4637-a131-323435666463/2025-10-24_184014.jpg' },
  { id: 2, name: 'Бутылочка для воды', price: '1 200 ₽', imageUrl: 'https://sun9-12.userapi.com/s/v1/ig2/IGOVFUlenxpkv2p_bafi4V5BJ0PNG-46OXllYYIV3qZN74E0PuBAqDiRQ5tuV7rIuxXm-gwOOBuey7xo2kude6BH.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,1800x1800&from=bu&u=IYl6_PqRp72UKm3iCdyLLXhlmWwC_zFJ3rS49dovzzw&cs=540x0' },
  { id: 3, name: 'Спортивный рюкзак', price: '2 500 ₽', imageUrl: 'https://sun9-30.userapi.com/s/v1/ig2/i0T3jyIQgt6Cd41zJ5T8rADoBCXfv80a-FXb5dRETfAf0IVXFVawBCHNn8ZbvdjAPjVI4BgYTd6bwNdsbyb95Ghh.jpg?quality=96&as=32x48,48x72,72x108,108x162,160x240,240x360,360x540,480x720,540x810,640x960,720x1080,1080x1620,1280x1920,1440x2160&from=bu&u=5iwkbI4__6Fx0Zu-kEUQJCo9D3jVWR8Gxn_of-m-tIU&cs=540x0' },
  { id: 4, name: 'Кружка болельщика', price: '800 ₽', imageUrl: 'https://sun9-60.userapi.com/s/v1/ig2/vfPXdboTMQx1PaLU69CO_e8svoClB5dVRQV-6dxCGXtMpQn7Bk-PiycC98E-JyRw99r1jDtojYOanFpeZq6zJ1AM.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,2160x2160&from=bu&u=tbO78N5gIscM_vC3ZacRJ2YuSdbQxnIsF55wyVcc-go&cs=540x0' },
  { id: 5, name: 'Силиконовый браслет', price: '300 ₽', imageUrl: 'https://sun9-57.userapi.com/s/v1/ig2/4mg4HPXwnGi1EJOA7X_C5W5n8Ra1383qIHaN8HrIHjzekg9-9fb-u4Pa4Rv_sgVDm3zFxpXBsLqQ0OKXYAaSHEMo.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,1800x1800&from=bu&u=QLVK6IDUzShUvdesR4X4U25zwPev4HMSZ34Au-bvZ9w&cs=540x0' },
];

export const branchReviews: Review[] = [
    { 
        id: 1, 
        author: 'Надежда Р.', 
        rating: 5, 
        date: '21 декабря 2024 года',
        text: 'Прекрасная школа!!!\nДочка начала ходить с сентября, влюбилась в этот вид спорта.\nТренерам отдельная благодарность) Даша и Матвей, спасибо большое!\n\nУдобное расписание, два раза в неделю.\nМожно купить форму, при желании, и участвовать в соревнованиях)',
        url: 'https://yandex.ru/maps/org/183188355273/reviews?reviews%5BpublicId%5D=nc6ada2q9bnycqaph81e8xdz80&si=7f9zfe67pbbqkc995pbx598mec&utm_source=review' 
    },
    { 
        id: 2, 
        author: 'Тамара Борискина', 
        rating: 5, 
        date: '26 февраля 2025 года',
        text: 'Замечательный детский баскетбольный клуб!! Креатианые, высоко профессиональные тренера!! Очень доброжелательная атмосфера!! Детям с любым уровнем подготовки интересно и весело на тренировках... ✌💯',
        url: 'https://yandex.ru/maps/org/183188355273/reviews?reviews%5BpublicId%5D=vvt0h6mj0fy76xmc17netdkze0&si=7f9zfe67pbbqkc995pbx598mec&utm_source=review' 
    },
    { 
        id: 3, 
        author: 'Екатерина Екатерининская', 
        rating: 5, 
        date: '26 октября 2024',
        text: 'Сын ходил на баскетбол,занимался с удовольствием,отличные тренера,замечательный коллектив.Территориально расположен рядом с м.Лесная.Ушли по семейным обстоятельствам.Спасибо за работу.Рекомендую👍',
        url: 'https://yandex.ru/maps/org/183188355273/reviews?reviews%5BpublicId%5D=2enad9dj2u6zrgpmbukn9mau78&si=7f9zfe67pbbqkc995pbx598mec&utm_source=review' 
    },
];

export const coachReviews: Review[] = [
    { id: 1, coachId: 1, author: 'Ольга С.', avatarUrl: 'https://i.pravatar.cc/150?u=olga', rating: 5, text: 'Иван Сергеев - тренер от бога! Очень требовательный, но справедливый. Мой сын стал гораздо дисциплинированнее и увереннее в себе.' },
    { id: 2, coachId: 3, author: 'Петр Л.', avatarUrl: 'https://i.pravatar.cc/150?u=petr', rating: 5, text: 'Огромная благодарность Ольге Васильевой за работу над физической подготовкой. Результаты заметны уже через пару месяцев. Ребенок стал сильнее и выносливее.' },
    { id: 3, coachId: 2, author: 'Елена Б.', avatarUrl: 'https://i.pravatar.cc/150?u=elena', rating: 5, text: 'Алексей Ковалев просто чудо! Умеет увлечь самых маленьких. Дочка сначала боялась мяча, а теперь не можем дождаться следующей тренировки.' },
];

export const videoReviews: VideoReview[] = [
    { id: 1, author: 'Мама Артема', childInfo: 'сын, 7 лет', thumbnailUrl: 'https://i.ytimg.com/vi/h4s0lledl_E/maxresdefault.jpg', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
    { id: 2, author: 'Папа Софии', childInfo: 'дочь, 10 лет', thumbnailUrl: 'https://cdn.dribbble.com/users/104883/screenshots/2358589/media/1385f850e3314483f120f2795f3b7c4d.png', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
    { id: 3, author: 'Мама Максима', childInfo: 'сын, 5 лет', thumbnailUrl: 'https://i.ytimg.com/vi/ZdPosP2aJjI/maxresdefault.jpg', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
]

export const faqs: Faq[] = [
  { id: 1, question: 'Что нужно взять с собой на пробное занятие?', answer: 'На пробное занятие достаточно взять удобную спортивную форму (шорты, футболка) и сменную обувь (кроссовки). Бутылочка с водой также не будет лишней. Весь необходимый инвентарь, включая мячи, мы предоставляем.' },
  { id: 2, question: 'Нужна ли предварительная подготовка?', answer: 'Абсолютно нет! Мы принимаем детей с любым уровнем подготовки, в том числе и с нулевым. Наши тренеры найдут подход к каждому ребенку и помогут освоить основы баскетбола в комфортном темпе.' },
  { id: 3, question: 'Что делать, если ребенок заболел и пропустит занятие?', answer: 'Если вы приобрели абонемент, пропущенные по болезни занятия (при наличии справки от врача) можно отработать с другой группой или перенести на следующий месяц. Все переносы осуществляются в рамках лимитов, предусмотренных вашим абонементом. Пожалуйста, предупредите администратора о пропуске заранее.' },
  { id: 4, question: 'Могут ли родители присутствовать на тренировках?', answer: 'Мы рекомендуем родителям не присутствовать на тренировках, чтобы не отвлекать детей. Однако, раз в 3 месяца мы проводим мероприятие "День семьи" для младших групп (3-8 лет), где родители могут потренироваться вместе с детьми. Для старших групп есть лига, где можно наблюдать за прогрессом во время игр.' },
  { id: 5, question: 'Есть ли у вас скидки или специальные предложения?', answer: 'Да, у нас действует семейная скидка 30% на второй и последующие абонементы, 10% скидка на покупку абонемента в день пробного занятия, а также 5% скидка на продление абонемента на следующий месяц до 25 числа текущего месяца.' },
];