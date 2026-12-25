import type { QuickItem } from '@/types'

/**
 * History grade 10, module 5 "Великое переселение народов и закат античного мира".
 * Written from the text of textbook ctice 653 (2024, ru); every item cites the printed page.
 * Not asked: the year paper was invented (the textbook prints "105 BC").
 */
const b = { subjectId: 'history', status: 'approved', lang: 'ru' } as const
const T = (n: number) => `hist10-m5-t${n}`

export const history10M5Items: QuickItem[] = [
  // t1 Кризис античного общества (p. 116–117)
  { ...b, id: 'h10m5-t1-1', topicId: T(1), difficulty: 'intermediate', type: 'match', source: { page: 116 },
    prompt: 'Соотнеси понятие времён Диоклетиана с его значением.',
    left: ['тетрархия', 'диоцезы', 'доминат'],
    right: ['правление двух Августов и двух Цезарей', '12 административных единиц из провинций', 'абсолютная власть императора', 'Народное собрание'],
    pairs: [0, 1, 2] },
  { ...b, id: 'h10m5-t1-2', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 117 },
    prompt: 'На месте какой греческой колонии Константин основал новую столицу?',
    options: ['Византий', 'Истрия', 'Херсонес', 'Синоп'], correct: 0 },
  { ...b, id: 'h10m5-t1-3', topicId: T(1), difficulty: 'intermediate', type: 'match', source: { page: 117 },
    prompt: 'На какие группы разделилось римское общество при Константине?',
    left: ['honestiores', 'humiliores'],
    right: ['аристократы, всадники, состоятельные горожане', 'простые люди', 'рабы-гладиаторы'],
    pairs: [0, 1] },
  { ...b, id: 'h10m5-t1-4', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 116 },
    prompt: 'Сколько лет было Ромулу Августу, когда его возвели на престол?',
    options: ['13', '20', '30', '7'], correct: 0 },
  { ...b, id: 'h10m5-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'multi', source: { page: 116 },
    prompt: 'Какие реформы провёл Диоклетиан? Выбери все верные.',
    options: [
      'ввёл тетрархию',
      'сгруппировал провинции в 12 диоцезов',
      'ввёл общий налог для всех жителей, который можно было платить натурой',
      'издал Миланский эдикт',
    ], correct: [0, 1, 2] },

  // t2 Великое переселение народов (p. 118–119)
  { ...b, id: 'h10m5-t2-1', topicId: T(2), difficulty: 'basic', type: 'multi', source: { page: 118 },
    prompt: 'Какие народы учебник относит к народам германского происхождения? Выбери все верные.',
    options: ['готы', 'вандалы', 'франки', 'гунны', 'авары'], correct: [0, 1, 2] },
  { ...b, id: 'h10m5-t2-2', topicId: T(2), difficulty: 'intermediate', type: 'multi', source: { page: 118 },
    prompt: 'Какие народы учебник относит к народам азиатского происхождения? Выбери все верные.',
    options: ['гунны', 'авары', 'аланы', 'англы', 'лангобарды'], correct: [0, 1, 2] },
  { ...b, id: 'h10m5-t2-3', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 118 },
    prompt: 'Что учебник называет одной из причин успешных завоеваний варваров?',
    options: [
      'Присутствие варваров в составе римских легионов',
      'Отсутствие у Рима армии',
      'Союз Рима с гуннами',
      'Принятие варварами христианства',
    ], correct: 0 },
  { ...b, id: 'h10m5-t2-4', topicId: T(2), difficulty: 'basic', type: 'mcq', source: { page: 119 },
    prompt: 'К чему с политической точки зрения привёл распад Римской империи на Западе?',
    options: ['К образованию варварских (романо-германских) королевств', 'К созданию республики', 'К объединению с Персией', 'К возрождению полисов'], correct: 0 },
  { ...b, id: 'h10m5-t2-5', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 119 },
    prompt: 'Какие две группы, типичные для средневекового строя, выделились в обществе после миграций?',
    options: ['Землевладельцы и зависимые крестьяне', 'Патриции и плебеи', 'Граждане и метеки', 'Брахманы и шудры'], correct: 0 },

  // t3 Падение Западной Римской империи (p. 120)
  { ...b, id: 'h10m5-t3-1', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 120 },
    prompt: 'В каком году произошло окончательное разделение Римской империи на две части?',
    options: ['395', '313', '476', '330'], correct: 0 },
  { ...b, id: 'h10m5-t3-2', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 120 },
    prompt: 'Куда император Гонорий перенёс столицу из Рима в 402 году?',
    options: ['В Равенну', 'В Милан', 'В Константинополь', 'В Неаполь'], correct: 0 },
  { ...b, id: 'h10m5-t3-3', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 120 },
    prompt: 'Кто победил Аттилу в битве при Шалоне в 451 году?',
    options: ['Генерал Флавий Аэций', 'Флавий Стилихон', 'Одоакр', 'Теодорих'], correct: 0 },
  { ...b, id: 'h10m5-t3-4', topicId: T(3), difficulty: 'intermediate', type: 'order', source: { page: 120 },
    prompt: 'Расположи события в хронологическом порядке.',
    items: [
      'Окончательное разделение Римской империи',
      'Перенос столицы в Равенну',
      'Битва при Шалоне',
      'Свержение Ромула Августа Одоакром',
      'Убийство Одоакра Теодорихом',
    ] },
  { ...b, id: 'h10m5-t3-5', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 120 },
    prompt: 'Кто стал первым варварским правителем Италии?',
    options: ['Одоакр', 'Аттила', 'Теодорих', 'Стилихон'], correct: 0 },

  // t4 Константин Великий (p. 120–121)
  { ...b, id: 'h10m5-t4-1', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 121 },
    prompt: 'Кого Константин победил в битве у Мильвийского моста в 312 году?',
    options: ['Максенция', 'Лициния', 'Аттилу', 'Диоклетиана'], correct: 0 },
  { ...b, id: 'h10m5-t4-2', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 121 },
    prompt: 'Что было заложено на Вселенском Соборе в Никее в 325 году?',
    options: ['Догматические и канонические основы христианства (Символ Веры)', 'Разделение империи на две части', 'Тетрархия', 'Новая столица'], correct: 0 },
  { ...b, id: 'h10m5-t4-3', topicId: T(4), difficulty: 'basic', type: 'short', source: { page: 121 },
    prompt: 'Как называлась новая золотая монета, введённая Константином?',
    accepted: ['солид'] },
  { ...b, id: 'h10m5-t4-4', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 121 },
    prompt: 'Кто была мать Константина Великого?',
    options: ['Флавия Юлия Елена (Святая Елена)', 'Клеопатра', 'Олимпия', 'Нефертити'], correct: 0 },
  { ...b, id: 'h10m5-t4-5', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 121 },
    prompt: 'Чем Константин защитил возвращённые территории в Дакии?',
    options: ['Лимесом, известным сегодня как Вал Новака', 'Колонной', 'Мостом Аполлодора', 'Крепостью Бутучень'], correct: 0 },

  // t5 Вклад античной цивилизации (p. 122–123)
  { ...b, id: 'h10m5-t5-1', topicId: T(5), difficulty: 'basic', type: 'match', source: { page: 122 },
    prompt: 'Соотнеси понятие с философом, у которого оно впервые появилось.',
    left: ['лицей', 'академия'],
    right: ['Аристотель', 'Платон', 'Сократ'],
    pairs: [0, 1] },
  { ...b, id: 'h10m5-t5-2', topicId: T(5), difficulty: 'intermediate', type: 'mcq', source: { page: 122 },
    prompt: 'Кто, по учебнику, изобрёл бумагу в Китае?',
    options: ['Евнух Цай Лунь', 'Конфуций', 'Император Цинь Шихуанди', 'Лао-цзы'], correct: 0 },
  { ...b, id: 'h10m5-t5-3', topicId: T(5), difficulty: 'intermediate', type: 'mcq', source: { page: 122 },
    prompt: 'Когда и каким путём бумага достигла Европы?',
    options: ['Только в XIII веке, через Аравию', 'В I веке, через Рим', 'В V веке, через Константинополь', 'В XVIII веке, по морю'], correct: 0 },
  { ...b, id: 'h10m5-t5-4', topicId: T(5), difficulty: 'basic', type: 'mcq', source: { page: 123 },
    prompt: 'Какие монеты стали широко использоваться в Европе в эпоху Античности?',
    options: ['Греческая драхма и римский денарий', 'Солид и флорин', 'Талер и дукат', 'Рубль и лея'], correct: 0 },
  { ...b, id: 'h10m5-t5-5', topicId: T(5), difficulty: 'basic', type: 'cloze', source: { page: 122 },
    prompt: 'Заполни пропуски.',
    text: 'Демократия — «власть народа»: demos — «___», kratos — «___».',
    blanks: [{ accepted: ['народ'] }, { accepted: ['власть'] }] },
]
