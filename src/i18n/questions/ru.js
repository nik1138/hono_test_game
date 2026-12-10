// Hono questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Для какого рода фреймворков прежде всего предназначен Hono?",
    "options": [
      "Библиотека пользовательского интерфейса с виртуальным DOM",
      "ORM для баз данных со встроенными миграциями",
      "Сверхбыстрый веб-фреймворк, построенный на веб-стандартах и работающий во многих JavaScript-рантаймах",
      "Набор инструментов для настольных графических интерфейсов"
    ],
    "correctIndex": 2,
    "explanation": "Hono — это небольшой серверный веб-фреймворк на основе веб-стандартов, таких как Request и Response, поэтому он может работать в Workers, Bun, Deno, Node.js и других средах.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Как определить простой маршрут GET в Hono?",
    "options": [
      "Через app.route(path) и строку SQL-запроса",
      "Через app.get(path, handler), где обработчик получает Context",
      "Только внутри компонента React",
      "Путём редактирования файла routes.json"
    ],
    "correctIndex": 1,
    "explanation": "app.get регистрирует обработчик для пути; обработчик получает объект Context в качестве первого аргумента.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Что объявляет параметр пути, например /users/:id?",
    "options": [
      "Именованный сегмент, значение которого извлекается из URL",
      "Ключ строки запроса, который клиент обязан отправить",
      "Имя файла с регулярным выражением",
      "Статический файл, отдаваемый с диска"
    ],
    "correctIndex": 0,
    "explanation": "Сегменты с префиксом в виде двоеточия — это параметры пути, доступные в обработчиках через c.req.param('id').",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Как записываются необязательные сегменты маршрута в Hono?",
    "options": [
      "Квадратными скобками, скопированными из файловой системы",
      "Добавлением необязательного флага в new Hono()",
      "Они вообще не поддерживаются",
      "Вопросительным знаком после параметра, например /posts/:id?"
    ],
    "correctIndex": 3,
    "explanation": "Hono поддерживает необязательные параметры с синтаксисом ':param?' в пути маршрута.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Для чего используются маршруты с подстановкой (wildcard) в Hono?",
    "options": [
      "Для сопоставления только числовых идентификаторов",
      "Для отклонения запросов без cookie",
      "Для сопоставления любого оставшегося суффикса пути, например /static/*",
      "Для сортировки маршрутов по алфавиту"
    ],
    "correctIndex": 2,
    "explanation": "Сегмент-подстановка, например *, захватывает оставшуюся часть пути и обычно используется для статических ресурсов или универсальных обработчиков.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что делает app.route('/api', subApp)?",
    "options": [
      "Запускает TCP-сервер на порту 80",
      "Монтирует маршруты вложенного приложения под префиксом /api",
      "Копирует routes.json в проект",
      "Регистрирует /api как статическую папку"
    ],
    "correctIndex": 1,
    "explanation": "app.route монтирует другое приложение Hono (или маршруты) под префиксом, что помогает разделить большой API на модули.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Что такое объект Context в Hono?",
    "options": [
      "Объект на каждый запрос, дающий доступ к запросу, помощникам ответа, переменным и привязкам окружения",
      "Глобальный синглтон, общий для всех запросов",
      "Пул соединений с базой данных",
      "Дерево компонентов в стиле React"
    ],
    "correctIndex": 0,
    "explanation": "Новый Context создаётся для каждого запроса и содержит c.req, c.env, помощники c.var и конструкторы ответов.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Как прочитать заголовок запроса в обработчике Hono?",
    "options": [
      "Через c.env.header('Header-Name')",
      "Через process.headers.get('Header-Name')",
      "Через c.header.req('Header-Name')",
      "Через c.req.header('Header-Name')"
    ],
    "correctIndex": 3,
    "explanation": "c.req.header(name) возвращает указанный заголовок входящего запроса или undefined, если его нет.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Как прочитать параметр строки запроса в обработчике Hono?",
    "options": [
      "Только через c.req.param('name')",
      "Через c.queryString.name",
      "Через c.req.query('name')",
      "Через c.env.query('name')"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query() читает значения строки запроса, а c.req.param() — параметры пути.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Что возвращает c.json(object, status)?",
    "options": [
      "Обычный объект JavaScript, который рантайм сериализует позже",
      "Response с телом в формате JSON и заданным кодом состояния",
      "Перенаправление на URL объекта",
      "Потоковый текстовый фрагмент"
    ],
    "correctIndex": 1,
    "explanation": "c.json создаёт полноценный Response по веб-стандартам с Content-Type application/json.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что возвращает c.text('hello')?",
    "options": [
      "Response с text/plain, содержащий эту строку",
      "HTML-страницу",
      "JSON-массив символов",
      "Ответ 204 No Content"
    ],
    "correctIndex": 0,
    "explanation": "c.text — это удобный помощник, создающий обычный текстовый Response.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Как middleware может передать данные более позднему обработчику того же запроса?",
    "options": [
      "Через глобальную переменную на уровне модуля",
      "Изменением строки запроса в URL",
      "Только через process.env",
      "Через c.set(key, value) и c.get(key), обычно с типизацией через Variables"
    ],
    "correctIndex": 3,
    "explanation": "c.set/c.get хранят значения в рамках запроса, поэтому middleware может делиться такими данными, как аутентифицированный пользователь, с обработчиками.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Что такое middleware в Hono?",
    "options": [
      "Скрипт миграции базы данных",
      "Только компрессор статических ресурсов",
      "Функция, выполняющаяся перед обработчиками (и при желании после них), которая может проверять или изменять запрос и ответ",
      "Замена обработчиков маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Middleware получает (c, next); вызов await next() продолжает цепочку, а код после него выполняется на обратном пути.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Что произойдёт, если middleware никогда не вызовет next() и вернёт Response?",
    "options": [
      "Hono в любом случае автоматически вызовет следующий обработчик",
      "Его Response прервёт цепочку, и более поздние обработчики не запустятся",
      "Запрос зависнет до тайм-аута",
      "Всегда будет выброшена ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Возврат Response без вызова next() останавливает обработку — так middleware аутентификации отклоняет запросы.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "В каком порядке выполняются несколько middleware, зарегистрированных через app.use?",
    "options": [
      "В порядке регистрации на входе и в обратном порядке после await next()",
      "По алфавиту имени функции",
      "В обратном порядке регистрации на входе",
      "Случайно для каждого запроса"
    ],
    "correctIndex": 0,
    "explanation": "Middleware образуют «луковицу»: более ранние регистрации оборачивают более поздние, поэтому код после next() выполняется в обратном порядке.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Как ограничить применение middleware префиксом пути?",
    "options": [
      "Middleware всегда применяется ко всем маршрутам и не может быть ограничено",
      "Вызовом app.get только с этим middleware",
      "Отдельным экземпляром Hono для каждого маршрута",
      "Через app.use('/api/*', middleware) или соответствующий шаблон пути"
    ],
    "correctIndex": 3,
    "explanation": "app.use принимает необязательный шаблон пути, чтобы middleware защищало только соответствующие маршруты.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что такое обработчик (handler) в Hono?",
    "options": [
      "Только фабрика middleware",
      "Класс сервера WebSocket",
      "Функция, создающая Response для сопоставленного маршрута и получающая (c, next)",
      "Плагин сборки для Vite"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики — это функции вида (c) => c.json(...), регистрируемые через app.get, app.post и подобные методы.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Какие HTTP-методы имеют специальные помощники регистрации у приложения Hono?",
    "options": [
      "Только get и post",
      "get, post, put, patch, delete, options и head (плюс app.on и all)",
      "Только REST-методы, заданные в файле конфигурации",
      "Методы можно добавлять только через app.use"
    ],
    "correctIndex": 1,
    "explanation": "Hono предоставляет помощники для отдельных методов, а также app.on([...methods], path, handler) и app.all для всех методов.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Что делает возврат без значения (undefined) из обработчика?",
    "options": [
      "Это ошибка: обработчики должны возвращать Response (или вызывать next), иначе поведение не определено/ошибочно",
      "Hono автоматически отправляет пустой ответ 200",
      "Hono повторно запускает предыдущий обработчик",
      "Hono возвращает тело запроса"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик должен возвращать Response; возврат undefined обычно приводит к ошибке, и этого следует избегать.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "error-handling"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Как обработчик получает доступ к проверенным входным данным после валидатора?",
    "options": [
      "Через c.req.json(), который всегда перезаписывает валидацию",
      "Через c.validated.input",
      "Результаты валидации только записываются в журнал",
      "Через c.req.valid('json') (или 'query', 'param', 'header', 'form')"
    ],
    "correctIndex": 3,
    "explanation": "Валидаторы сохраняют типизированные результаты, которые обработчики читают обратно через c.req.valid(target).",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "handlers"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Что такое c.req?",
    "options": [
      "Объект исходящего Response",
      "Объект привязок окружения",
      "Обёртка HonoRequest вокруг входящего Request с помощниками param/query/header/json",
      "Конструктор запросов к базе данных"
    ],
    "correctIndex": 2,
    "explanation": "c.req расширяет стандартный Request помощниками Hono, такими как param(), query() и valid().",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Как прочитать разобранное тело JSON без валидатора?",
    "options": [
      "Через c.req.query('body')",
      "Через await c.req.json()",
      "Синхронно через c.json(req.body)",
      "Тела JSON в Hono прочитать нельзя"
    ],
    "correctIndex": 1,
    "explanation": "c.req.json() асинхронно разбирает тело JSON; учтите, что поток тела обычно можно прочитать только один раз.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Что создаёт c.redirect(url)?",
    "options": [
      "Response-перенаправление с заголовком Location",
      "Тело JSON с URL",
      "Ответ 404",
      "Вызов next() в middleware"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect создаёт Response, указывающий клиенту перейти по заданному URL.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Что создаёт c.html(markup)?",
    "options": [
      "Строку JSON, содержащую разметку",
      "Обычный текстовый ответ",
      "Элемент JSX, который нужно рендерить в другом месте",
      "HTML-ответ с типом содержимого text/html"
    ],
    "correctIndex": 3,
    "explanation": "c.html создаёт HTML-ответ, обычно используемый с помощником html или выводом JSX.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "context",
      "jsx-and-html"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Почему Hono делает упор на веб-стандарты Request/Response?",
    "options": [
      "Чтобы везде заставлять использовать API http из Node.js",
      "Чтобы убрать необходимость в TypeScript",
      "Чтобы один и тот же код приложения мог работать в Workers, Bun, Deno, адаптерах для Node.js и других рантаймах",
      "Чтобы каждое приложение было статическим сайтом"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку Hono построен на объектах Request/Response из fetch API, адаптеры преобразуют специфику платформы, а код приложения остаётся переносимым.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Какова цель middleware-валидатора, например zValidator?",
    "options": [
      "Он сжимает тело ответа",
      "Он проверяет входные данные запроса по схеме и предоставляет типизированные значения обработчику",
      "Он запускает HTTP-сервер",
      "Он генерирует миграции базы данных"
    ],
    "correctIndex": 1,
    "explanation": "zValidator (из @hono/zod-validator) проверяет json/query/param и т. д. по схеме Zod до запуска обработчика.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Какие цели валидации помимо json поддерживает семейство валидаторов Hono?",
    "options": [
      "query, header, param, cookie и form",
      "Только cookie",
      "Только фрагменты URL",
      "Только заголовки ответа"
    ],
    "correctIndex": 0,
    "explanation": "Цели включают 'json', 'query', 'form', 'header', 'param' и 'cookie', каждая читается через c.req.valid(target).",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Что делает написанный вручную помощник validator() из hono/validator?",
    "options": [
      "Полностью заменяет Zod",
      "Проверяет только cookie",
      "Запускает завершение TLS",
      "Позволяет писать собственную логику валидации для цели и возвращать значение или Response"
    ],
    "correctIndex": 3,
    "explanation": "validator(target, fn) запускает вашу функцию с разобранным значением; верните значение, чтобы продолжить, или Response, чтобы отклонить запрос.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Что должно быть истинным для хорошей работы вывода типов RPC-клиента?",
    "options": [
      "Маршруты можно регистрировать где угодно без цепочек",
      "Клиент должен вызывать серверные функции напрямую",
      "Маршруты должны быть связаны цепочкой на экземпляре Hono, а тип приложения экспортирован (например, export type AppType = typeof app)",
      "Для RPC нужен отдельный файл OpenAPI"
    ],
    "correctIndex": 2,
    "explanation": "Клиент Hono выводит типы входных и выходных данных из связанных цепочек определений маршрутов и валидаторов, поэтому объявления в цепочке важны.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Что даёт hc<AppType>(baseUrl) из hono/client?",
    "options": [
      "Прямой вызов обработчиков внутри процесса",
      "Типобезопасный клиент, вызовы которого повторяют серверные маршруты и валидаторы",
      "Клиент базы данных",
      "Только автоматически сгенерированный хук React"
    ],
    "correctIndex": 1,
    "explanation": "hc создаёт клиент на базе fetch, типизированный от AppType, что даёт автодополнение и проверку типов для путей, входных и выходных данных.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что такое AppType в примерах RPC с Hono?",
    "options": [
      "Экспортированный тип приложения, обычно записываемый как export type AppType = typeof app",
      "Рантайм-класс, запускающий сервер",
      "Тип утилиты CSS",
      "Имя целевой среды развёртывания"
    ],
    "correctIndex": 0,
    "explanation": "typeof app захватывает типы маршрутов в цепочке, которые затем использует hc<AppType>.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Какова основная задача middleware аутентификации в Hono?",
    "options": [
      "Автоматически хешировать пароли для хранения",
      "Отдавать статические файлы",
      "С нуля генерировать JWT для каждого маршрута",
      "Проверять учётные данные или токены до запуска защищённых обработчиков и отклонять неаутентифицированные запросы"
    ],
    "correctIndex": 3,
    "explanation": "Middleware аутентификации проверяет учётные данные/токены и либо вызывает next(), либо возвращает Response в стиле 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Какую схему ожидает middleware bearer-auth?",
    "options": [
      "Только cookie с именем token",
      "Basic-аутентификацию в пути URL",
      "Заголовок Authorization: Bearer <token>, сверяемый с функцией проверки или токеном",
      "Параметр строки запроса автоматически"
    ],
    "correctIndex": 2,
    "explanation": "bearerToken/bearerAuth читают заголовок Authorization, отбрасывают префикс Bearer и проверяют токен.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что проверяет middleware basic-auth?",
    "options": [
      "Подпись JWT",
      "Учётные данные HTTP Basic (имя пользователя/пароль) из заголовка Authorization",
      "Токен обновления OAuth",
      "Токен CSRF"
    ],
    "correctIndex": 1,
    "explanation": "basicAuth сверяет декодированные учётные данные Basic с переданным колбэком проверки.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Что такое JWT в контексте middleware jwt в Hono?",
    "options": [
      "Подписанный JSON Web Token, утверждения которого (например, exp и sub) проверяет middleware",
      "Неподписанное значение cookie",
      "Захешированный пароль",
      "Сертификат TLS"
    ],
    "correctIndex": 0,
    "explanation": "Middleware jwt проверяет подпись и срок действия по секрету/алгоритму и сохраняет полезную нагрузку для обработчиков.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Где обработчик может прочитать проверенную полезную нагрузку JWT после middleware jwt?",
    "options": [
      "Из c.req.param('jwtPayload')",
      "Всегда из c.env.jwtPayload",
      "Она отбрасывается после проверки",
      "Из c.get('jwtPayload')"
    ],
    "correctIndex": 3,
    "explanation": "Middleware jwt в Hono устанавливает jwtPayload в Context, который читается через c.get('jwtPayload').",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Какие параметры обычно требует middleware jwt в Hono?",
    "options": [
      "URL базы данных",
      "Путь к публичной папке",
      "Секрет (и при желании алгоритм/параметры алгоритма и имя cookie)",
      "Номер порта"
    ],
    "correctIndex": 2,
    "explanation": "jwt({ secret, alg }) проверяет токены; токены могут поступать из заголовка Authorization или настроенной cookie.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Как подписать JWT в Hono?",
    "options": [
      "Через c.json({ token: ... })",
      "Помощником sign() из hono/jwt (асинхронно, с выбранным алгоритмом и секретом)",
      "Подписание невозможно, его нужно делать в другом месте",
      "Только через app.use(jwt())"
    ],
    "correctIndex": 1,
    "explanation": "hono/jwt экспортирует помощники sign, verify и decode, чтобы обработчики могли выдавать токены при входе.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Чем полезен app.request в тестах?",
    "options": [
      "Он пропускает Request через приложение внутри процесса без открытия сетевого порта",
      "Для него нужен запущенный продакшн-сервер",
      "Он тестирует только статические файлы",
      "Он заменяет необходимость в утверждениях"
    ],
    "correctIndex": 0,
    "explanation": "app.request(input, init, env, executionCtx) возвращает Promise<Response> для удобных утверждений в Vitest/Jest и т. п.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Что предоставляет testClient(app) из hono/testing?",
    "options": [
      "Драйвер браузерной автоматизации",
      "Инструмент нагрузочного тестирования",
      "Способ развёртывания в Workers",
      "Типизированный внутрипроцессный клиент, похожий на hc, для вызова маршрутов в тестах"
    ],
    "correctIndex": 3,
    "explanation": "testClient оборачивает app.request в типизированные RPC-вызовы, когда маршруты связаны цепочкой.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Как задать поддельные привязки окружения (c.env) в тестах с app.request?",
    "options": [
      "Только правкой process.env",
      "Привязки нельзя подделывать",
      "Передав объект env третьим аргументом в app.request",
      "Вызовом c.set до создания приложения"
    ],
    "correctIndex": 2,
    "explanation": "app.request(path, init, env) позволяет подставить привязки в стиле KV/секретов для обработчиков, читающих c.env.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Что настраивает app.onError((err, c) => ...)?",
    "options": [
      "Только ответы 404",
      "Response, создаваемый, когда обработчик или middleware выбрасывает ошибку",
      "Отдачу статических файлов",
      "Ошибки рукопожатия TLS"
    ],
    "correctIndex": 1,
    "explanation": "onError перехватывает выброшенные в цепочке ошибки и позволяет построить согласованный Response ошибки.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Что настраивает app.notFound(handler)?",
    "options": [
      "Response для запросов, не совпавших ни с одним маршрутом",
      "Только выброшенные ошибки",
      "Успешные ответы",
      "Обновления WebSocket"
    ],
    "correctIndex": 0,
    "explanation": "notFound обрабатывает пути без совпадения, заменяя ответ 404 по умолчанию.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Как выбросить HTTP-ошибку с конкретным статусом в Hono?",
    "options": [
      "Вызвать c.throw(status), который Hono всегда предоставляет",
      "Установить process.exitCode",
      "Вернуть next()",
      "Выбросить HTTPException из hono/exceptions или вернуть Response ошибки напрямую"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException несёт статус и необязательные message/cause; onError может его отформатировать, иначе Hono отправит его статус/текст.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Для чего нужно middleware-логгер Hono?",
    "options": [
      "Для сохранения журналов в базу данных",
      "Для шифрования ответов",
      "Для вывода в консоль каждого запроса (метод, путь, статус, время)",
      "Для проверки JWT"
    ],
    "correctIndex": 2,
    "explanation": "logger() из hono/logger печатает строки запросов; его обычно добавляют первым, чтобы регистрировались и сбои.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Что настраивает middleware CORS?",
    "options": [
      "Сертификаты сервера",
      "Межсайтовые заголовки, такие как Access-Control-Allow-Origin, и обработку preflight",
      "Секреты подписи cookie",
      "Порядок маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "cors() добавляет заголовки, нужные браузерам для межсайтовых вызовов, и может ограничивать источники/методы/учётные данные.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Почему Hono поставляет множество небольших встроенных middleware вместо одного огромного ядра фреймворка?",
    "options": [
      "Чтобы приложения импортировали только то, что используют, сохраняя пакеты небольшими на edge-рантаймах",
      "Потому что пользователи не могут писать middleware",
      "Чтобы избежать типов TypeScript",
      "Чтобы требовать каждую функцию на каждом маршруте"
    ],
    "correctIndex": 0,
    "explanation": "Встроенные средства (logger, cors, etag, secure-headers и др.) — это необязательные импорты, сохраняющие ядро крошечным.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "В чём идея SmartRouter/RegExpRouter в Hono?",
    "options": [
      "Маршруты сопоставляются сканированием файлов на диске",
      "Маршрутизация выполняется запросом к базе данных",
      "Разрешён только один статический маршрут",
      "RegExpRouter компилирует маршруты в быстрое регулярное выражение; SmartRouter выбирает подходящий роутер, поддерживающий шаблоны"
    ],
    "correctIndex": 3,
    "explanation": "RegExpRouter по умолчанию в Hono очень быстр; SmartRouter откатывается к роутерам, поддерживающим все возможности шаблонов.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "На что делает упор пресет hono/tiny?",
    "options": [
      "Полноценную панель администратора",
      "Встроенную поддержку баз данных",
      "Минимум возможностей с минимальным размером пакета",
      "Рендеринг React по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "hono/tiny — это урезанный пресет для edge-развёртываний, чувствительных к размеру; многие возможности импортируются отдельно.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Что делает c.header(name, value)?",
    "options": [
      "Читает заголовок запроса",
      "Устанавливает (или добавляет при опции append) заголовок ответа у Response контекста",
      "Автоматически устанавливает cookie",
      "Меняет URL запроса"
    ],
    "correctIndex": 1,
    "explanation": "c.header меняет заголовки, которые будут отправлены с ответом, созданным помощниками вроде c.json.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Дано: app.get('/hello', (c) => c.text('Hello')); запрос GET /hello возвращает что?",
    "options": [
      "200 с телом 'Hello' и текстовым типом содержимого",
      "404 Not Found",
      "JSON-объект {\"text\":\"Hello\"}",
      "Перенаправление на /hello"
    ],
    "correctIndex": 0,
    "explanation": "c.text создаёт обычный текстовый Response со статусом 200 по умолчанию.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Дано: app.get('/users/:id', (c) => c.json({ id: c.req.param('id') })); GET /users/42 возвращает какой JSON?",
    "options": [
      "{\"id\":42}",
      "{\"id\":\"users\"}",
      "Ошибка об отсутствующем запросе",
      "{\"id\":\"42\"} (параметр — строка)"
    ],
    "correctIndex": 3,
    "explanation": "Параметры пути захватываются из сегментов URL как строки.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Дано middleware: app.use(async (c, next) => { c.set('user', 'ada'); await next() }); обработчик читает c.get('user'). Что он увидит?",
    "options": [
      "undefined, потому что set работает только в обработчиках",
      "Глобальное значение, видимое последующим запросам",
      "'ada' для этого запроса",
      "Строку 'user'"
    ],
    "correctIndex": 2,
    "explanation": "c.set/c.get передают значения в рамках запроса от middleware обработчику.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Дано: app.use(async (c, next) => { await next(); c.res.headers.append('X-After', '1') }); обработчик возвращает c.text('ok'). Клиент увидит заголовок X-After?",
    "options": [
      "Нет, заголовки нельзя менять после next()",
      "Да, '1', добавленное после нижестоящей обработки",
      "Только если обработчик также его установит",
      "Оно заменит тело на '1'"
    ],
    "correctIndex": 1,
    "explanation": "Код после next() может изменять заголовки c.res до завершения обработки.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Дано: app.use((c, next) => c.text('blocked', 401)); app.get('/', ...) . GET / возвращает что?",
    "options": [
      "401 'blocked'; обработчик / никогда не запустится",
      "200 от обработчика /",
      "404 Not Found",
      "Оба ответа, склеенные вместе"
    ],
    "correctIndex": 0,
    "explanation": "Возврат Response без next() прерывает нижестоящие обработчики.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Проверка порядка: app.use(A); app.use(B); обработчик H, все ведут журнал вокруг await next(). Последовательность?",
    "options": [
      "B-in, A-in, H, A-out, B-out",
      "Сначала H, затем middleware",
      "A, B, H без выходов",
      "A-in, B-in, H, B-out, A-in-reverse (A-out после B-out)"
    ],
    "correctIndex": 3,
    "explanation": "Модель «луковицы»: порядок регистрации на входе, обратный порядок на выходе после await next().",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Дано: const res = await app.request('/missing'); без обработчика notFound. res.status равен?",
    "options": [
      "200",
      "500",
      "404",
      "204"
    ],
    "correctIndex": 2,
    "explanation": "Маршруты без совпадения проходят к обработке 404 по умолчанию.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Дано: app.notFound((c) => c.json({ error: 'nope' }, 404)); GET /missing — тело?",
    "options": [
      "Текст '404 Not Found'",
      "{\"error\":\"nope\"} со статусом 404",
      "Выброшенная ошибка",
      "Пустое тело со статусом 200"
    ],
    "correctIndex": 1,
    "explanation": "notFound позволяет настроить форму Response для маршрутов без совпадения.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Дано: app.onError((err, c) => c.json({ error: 'boom' }, 500)); обработчик выбрасывает new Error('x'). Ответ?",
    "options": [
      "500 {\"error\":\"boom\"}",
      "Страница выброшенной ошибки без обработки",
      "404",
      "200 с 'x'"
    ],
    "correctIndex": 0,
    "explanation": "onError превращает выброшенные ошибки в выбранный вами Response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Дано: throw new HTTPException(403, { message: 'Forbidden' }) при обработке по умолчанию (без пользовательского onError). Статус?",
    "options": [
      "Всегда 500",
      "401",
      "200",
      "403 с сообщением исключения"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException передаёт свой статус/сообщение в ответ ошибки по умолчанию.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Дано: app.get('/q', (c) => c.json({ name: c.req.query('name') })); GET /q?name=kim сериализует в JSON?",
    "options": [
      "{\"name\":\"/q\"}",
      "Ошибку, потому что query нужен валидатор",
      "{\"name\":\"kim\"}",
      "{\"name\":undefined}"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query('name') читает параметр строки запроса name без валидатора.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Дано повторяющийся запрос: GET /t?tag=a&tag=b и обработчик c.req.queries('tag'). Результат?",
    "options": [
      "'a&tag=b'",
      "['a', 'b']",
      "'a'",
      "['tag=a','tag=b']"
    ],
    "correctIndex": 1,
    "explanation": "queries(name) собирает каждое вхождение повторяющегося ключа строки запроса.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Дано обработчик POST: const body = await c.req.json(); return c.json(body). Клиент отправляет JSON {\"n\":1} с Content-Type application/json. Ответ?",
    "options": [
      "Отражение {\"n\":1}",
      "Пустой объект, потому что JSON нужен валидатор",
      "Всегда 400",
      "Необработанная строка '{\"n\":1}' как текст"
    ],
    "correctIndex": 0,
    "explanation": "Без валидатора c.req.json() разбирает тело для обработчика, чтобы тот его отразил.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Дано: app.post('/x', validator('json', (v, c) => typeof v.n === 'number' ? v : c.json({ error: 'bad' }, 400)), handler) и тело {\"n\":\"s\"} возвращает?",
    "options": [
      "200 с отражением тела",
      "Сбой с кодом 500",
      "Обработчик запускается с преобразованным v.n",
      "400 {\"error\":\"bad\"} от валидатора; обработчик не запускается"
    ],
    "correctIndex": 3,
    "explanation": "Валидатор, возвращающий Response, отклоняет запрос до обработчика.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Дано zValidator('query', z.object({ page: z.coerce.number() })) и обработчик c.req.valid('query').page для ?page=2. Тип/значение?",
    "options": [
      "Всегда строка '2'",
      "undefined, потому что query остаётся строкой",
      "Число 2 (числовой тип в рантайме после приведения)",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "z.coerce.number() преобразует строку запроса в число в проверенном результате.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Дано: используется c.req.valid('json'), но middleware валидации не запускалось. Что произойдёт/чего ожидать?",
    "options": [
      "Он автоматически запускает Zod",
      "Он волшебным образом не проверяет; нужно зарегистрировать валидатор (или поведение не является проверенным путём)",
      "Он всегда равен c.req.json()",
      "Hono блокирует запрос"
    ],
    "correctIndex": 1,
    "explanation": "valid() читает результаты, сохранённые middleware валидации; без него нет проверенного значения, которому можно доверять.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Дано: app.get('/a', h1); app.get('/a', h2) зарегистрированы дважды. Какой обработчик обслужит GET /a (при отсутствии next())?",
    "options": [
      "Первый совпавший обработчик, возвращающий Response без вызова next()",
      "Запустятся оба, и тела сольются",
      "Всегда молча выигрывает последний зарегистрированный",
      "При запуске выбрасывается ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Сопоставление маршрутов берёт первое совпадение, чей обработчик не вызывает next() дальше.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Дано подстановка: app.get('/static/*', (c) => c.text(c.req.param('*'))) и GET /static/css/a.css. Параметр '*' равен?",
    "options": [
      "'static'",
      "undefined, потому что подстановки безымянны",
      "['css','a.css']",
      "'css/a.css'"
    ],
    "correctIndex": 3,
    "explanation": "Подстановка '*' захватывает оставшийся суффикс пути.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Дано необязательный параметр маршрута '/posts/:id?' и запрос GET /posts. Обработчик c.req.param('id') равен?",
    "options": [
      "404, потому что id обязателен",
      "Гарантированно пустая строка ''",
      "undefined (сегмент отсутствует, но маршрут совпадает)",
      "Строка 'posts'"
    ],
    "correctIndex": 2,
    "explanation": "Маршруты с необязательным '?param' совпадают с сегментом и без него; отсутствующие параметры равны undefined.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Дано app.route('/api', api), где у api есть get('/items'). Полный путь?",
    "options": [
      "//items",
      "/api/items",
      "/items (префикс игнорируется)",
      "Только /api//items"
    ],
    "correctIndex": 1,
    "explanation": "app.route добавляет к путям вложенного приложения префикс точки монтирования.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Дано: app.get('/', (c) => c.redirect('/login')). Клиент увидит?",
    "options": [
      "Response-перенаправление (по умолчанию 302) с Location: /login",
      "200 JSON с URL",
      "404",
      "Потоковое тело"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect создаёт перенаправление с заголовком Location.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Дано middleware устанавливает c.header('X-Env', 'test') перед c.json({ ok: true }). Заголовки ответа включают?",
    "options": [
      "Только Content-Type, заранее заданные заголовки отбрасываются",
      "X-Env как заголовок запроса",
      "Ошибку",
      "X-Env: test вместе с типом содержимого JSON"
    ],
    "correctIndex": 3,
    "explanation": "Заранее заданные заголовки Context сливаются в ответы, созданные помощниками.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Дано c.status(201), затем return c.json({ id: 1 }). Статус?",
    "options": [
      "200, потому что значения по умолчанию c.json переопределяют предустановки",
      "204",
      "201",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "c.status заранее задаёт статус, который позже применяют помощники ответа.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Дано на верхнем уровне: const client = hc<AppType>('http://localhost:8787'); const res = await client.posts.$get({ query: { id: '1' } }); res.ok true означает?",
    "options": [
      "true семантически гарантирует существование поста",
      "Сервер ответил 2xx; типизированное сужение позволяет прочитать форму успешного JSON",
      "ok — это флаг только на этапе компиляции",
      "res.ok у hc всегда true"
    ],
    "correctIndex": 1,
    "explanation": "hc оборачивает Response от fetch; ok повторяет успешность HTTP и включает типизированное сужение ветвей.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Дано сервер: .post('/login', zValidator('json', schema), (c) => c.json({ token }, 200)) и клиент hc. Вызов client.login.$post({ json: {...} }) отправляет?",
    "options": [
      "Тело JSON, построенное из аргумента и типизированное схемой",
      "Параметры строки запроса",
      "Поле формы с именем json",
      "Никакого тела"
    ],
    "correctIndex": 0,
    "explanation": "hc сериализует аргументы в цель валидатора, объявленную на маршруте (здесь json).",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Дано маршрут, зарегистрированный без цепочки (const app = new Hono(); app.get(...)), переданный в hc через typeof app. Вывод типов RPC?",
    "options": [
      "Идеальный вывод типов в любом случае",
      "Ошибка в рантайме при импорте",
      "hc генерирует его из OpenAPI",
      "В основном потерян/слаб для этого маршрута; документация рекомендует цепочки для полного вывода"
    ],
    "correctIndex": 3,
    "explanation": "Определения в цепочке на экземпляре — это то, что видит typeof-захват для вывода типов на уровне маршрутов.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Дано: await app.request('/items', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({name:'x'}) }) для POST с валидацией json. Обработчик увидит?",
    "options": [
      "Пустой объект, потому что app.request отбрасывает тела",
      "404",
      "Проверенные входные данные через c.req.valid('json'), включая name 'x'",
      "Только заголовки"
    ],
    "correctIndex": 2,
    "explanation": "Тесты должны отправлять соответствующий Content-Type, иначе разбор JSON даст пустой вход.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Дано: const res = await app.request('/x?name=a'); await res.json(). Это работает без серверного порта, потому что?",
    "options": [
      "Оно тайно привязывает порт 3000",
      "app.request выполняет обработку внутри процесса и возвращает fetch-Response",
      "Hono глобально подменяет fetch",
      "Vitest подставляет сокеты"
    ],
    "correctIndex": 1,
    "explanation": "app.request — это помощник внутрипроцессной обработки, возвращающий Promise<Response>.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Дано app.request('/x', {}, { SECRET: 's' }), и обработчик читает c.env.SECRET. Обработчик увидит?",
    "options": [
      "'s' из поддельного аргумента env",
      "Только настоящий process.env.SECRET",
      "Всегда undefined в тестах",
      "Выброшенную ошибку привязок"
    ],
    "correctIndex": 0,
    "explanation": "Третий аргумент app.request становится c.env для этой обработки.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Дано middleware jwt и обработчик, возвращающий c.get('jwtPayload'). Запрос с валидным токеном даёт?",
    "options": [
      "Необработанный заголовок Authorization",
      "undefined, потому что payload нужно декодировать вручную",
      "Секрет подписи",
      "Декодированный проверенный объект полезной нагрузки (утверждения)"
    ],
    "correctIndex": 3,
    "explanation": "Middleware jwt проверяет и сохраняет утверждения как jwtPayload в Context.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Дано истёкший JWT, отправленный на маршрут, защищённый jwt. Ожидаемый результат?",
    "options": [
      "Обработчик запускается; exp носит рекомендательный характер",
      "Ошибка 500",
      "Отклонение (в стиле 401) до запуска обработчика",
      "Токен обновляется автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Проверка включает срок действия; недействительные/истёкшие токены отклоняются middleware.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Дано bearerAuth({ verifyToken: async (token, c) => token === 'good' }) и заголовок 'Bearer bad'. Результат?",
    "options": [
      "200, потому что любой Bearer-токен проходит",
      "401, и обработчик не запускается",
      "403 с полезной нагрузкой",
      "Перенаправление на /login"
    ],
    "correctIndex": 1,
    "explanation": "False-результат колбэка проверки приводит к отклонению как неавторизованный.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Дано проверка basicAuth вернула false при неверном пароле. Ответ?",
    "options": [
      "401 Unauthorized",
      "200",
      "500",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Неверные учётные данные Basic отклоняются как неавторизованные.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Дано cors() по умолчанию и межсайтовый GET с другого источника (простой запрос). Браузеру нужно?",
    "options": [
      "Preflight всегда для простых GET",
      "Cookie на стороне сервера",
      "JWT",
      "Access-Control-Allow-Origin в фактическом ответе, который добавляет middleware cors"
    ],
    "correctIndex": 3,
    "explanation": "Middleware CORS проставляет заголовки allow-origin; preflight обрабатывает не-простые запросы.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Дано cors({ origin: 'https://app.example', credentials: true }) и preflight с этого источника. Allow-Origin равен?",
    "options": [
      "'*', потому что credentials игнорируются",
      "Отсутствует",
      "https://app.example (отражённый конкретный источник)",
      "Хост сервера"
    ],
    "correctIndex": 2,
    "explanation": "CORS с учётными данными отражает доверенный конкретный источник, а не '*'.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Дано logger() первым, и обработчик выбрасывает ошибку, обработанную onError с возвратом 500. Логгер увидел?",
    "options": [
      "Ничего, потому что ошибки пропускают логирование, заданное первым",
      "Строку журнала для запроса (включая обработку финального статуса)",
      "Журналируются только успешные запросы",
      "Всегда печатается стек-трейс"
    ],
    "correctIndex": 1,
    "explanation": "Ранняя регистрация logger означает, что он оборачивает нижестоящее, включая ответы с ошибками.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Дано обработчик streamSSE пишет { data: 'hello' }. Клиент получает строку SSE, начинающуюся с?",
    "options": [
      "'data: hello' (фрейминг SSE)",
      "Только необработанный JSON '{\"data\":\"hello\"}'",
      "'event: hello'",
      "Заголовки HTTP-чанков вручную"
    ],
    "correctIndex": 0,
    "explanation": "streamSSE обрамляет записи как строки данных Server-Sent Events.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Дано stream(c, async (stream) => { await stream.write('a'); await stream.write('b') }). Тело?",
    "options": [
      "Только последняя запись 'b'",
      "Массив чанков",
      "JSON-массив",
      "Склеенные чанки 'ab' по мере записи"
    ],
    "correctIndex": 3,
    "explanation": "Потоковые писатели дописывают чанки в тело ответа по порядку.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Дано вход для Node: import { serve } from '@hono/node-server'; serve({ fetch: app.fetch, port: 3000 }). Это делает?",
    "options": [
      "Экспортирует приложение для Workers",
      "Запускает миграции",
      "Запускает HTTP-сервер Node, адаптирующий обработчик fetch app.fetch",
      "Открывает только WebSocket"
    ],
    "correctIndex": 2,
    "explanation": "Адаптер для Node сопрягает http из Node с интерфейсом fetch по веб-стандартам.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Дано вход для Workers — просто export default app. Кто вызывает app.fetch?",
    "options": [
      "app.listen внутри обработчика",
      "Рантайм Cloudflare Workers на каждый входящий запрос",
      "Адаптер для Node",
      "Браузер разработчика"
    ],
    "correctIndex": 1,
    "explanation": "Workers автоматически вызывают обработчик fetch из экспорта по умолчанию.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Дано обработчик возвращает c.html('<h1>Hi</h1>'). Content-Type равен?",
    "options": [
      "text/html (помимо вариантов charset)",
      "application/json",
      "text/plain",
      "Отсутствует"
    ],
    "correctIndex": 0,
    "explanation": "c.html устанавливает тип содержимого HTML для серверно отрендеренной разметки.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Дано html`<p>${userInput}</p>`, где userInput равен '<script>'. Вывод экранирует его в?",
    "options": [
      "<script>, выполняющийся как разметка",
      "Ошибку",
      "Кодировку JSON",
      "'&lt;script&gt;' внутри абзаца (экранировано, а не необработанный HTML)"
    ],
    "correctIndex": 3,
    "explanation": "Помощник html экранирует интерполированные значения, чтобы предотвратить случайную инъекцию разметки.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Дано getCookie(c, 'session') после того, как клиент отправил Cookie: session=abc. Результат?",
    "options": [
      "['session=abc']",
      "Всегда undefined",
      "'abc'",
      "c.env.session"
    ],
    "correctIndex": 2,
    "explanation": "getCookie разбирает заголовок Cookie в поисках именованной cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Дано setCookie(c, 'sid', 'v', { httpOnly: true, path: '/' }). Ответ включает?",
    "options": [
      "Присваивание document.cookie",
      "Заголовок Set-Cookie: sid=v; HttpOnly; Path=/",
      "Поле JSON",
      "Изменение заголовка c.req"
    ],
    "correctIndex": 1,
    "explanation": "setCookie отправляет заголовок Set-Cookie через Response контекста.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Дано app.use('/admin/*', authMiddleware); app.get('/admin/users', h). GET /public пропускает auth, потому что?",
    "options": [
      "Шаблон пути middleware совпадает только с маршрутами /admin/*",
      "auth запускается для всех маршрутов независимо",
      "/public совпадает с /admin/*",
      "Пути middleware игнорируются"
    ],
    "correctIndex": 0,
    "explanation": "Ограниченные шаблоны app.use ограничивают middleware соответствующими путями.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Дано new Hono<{ Variables: { userId: string } }>() и c.var.userId после c.set('userId','7'). Гарантия типа?",
    "options": [
      "Всегда any",
      "Число 7",
      "Ошибка компиляции, потому что var не типизирован",
      "string (типизировано через Variables), значение '7'"
    ],
    "correctIndex": 3,
    "explanation": "Дженерик Variables типизирует ключи/значения c.var для приложения.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Дано new Hono<{ Bindings: { KV: KVNamespace } }>() и обработчик c.env.KV.get('k'). Типизация KV берётся из?",
    "options": [
      "Обнаружения в рантайме",
      "process.env",
      "Дженерика Bindings, объявленного вами для c.env",
      "Глобальной переменной KV"
    ],
    "correctIndex": 2,
    "explanation": "Дженерик Bindings описывает привязки платформы, подставляемые как c.env.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Дано обработчик: return c.json({ ok: true }, 201) против c.json({ ok: true }). Разница в статусе по умолчанию?",
    "options": [
      "Оба 201",
      "201 явно против 200 по умолчанию",
      "Оба 204",
      "Первый становится 500"
    ],
    "correctIndex": 1,
    "explanation": "Второй аргумент c.json переопределяет статус 200 по умолчанию.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "rpc-client"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Дано маршрут app.get('/files/*', ...), но запрос GET /files (без завершающего сегмента). Совпадает?",
    "options": [
      "Как правило нет: '/*' ожидает наличия части с подстановкой, как зарегистрировано",
      "Да, '*' всегда совпадает с пустым",
      "Он перенаправляет на /files/",
      "Он совпадает с каждым маршрутом"
    ],
    "correctIndex": 0,
    "explanation": "Шаблоны с подстановкой требуют своей структуры сегментов; зарегистрируйте также '/files', если важен голый доступ.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Дано middleware, которое дважды делает await next() (второй вызов после нижестоящего). Ожидайте?",
    "options": [
      "Нижестоящее запускается дважды, производя склеенные тела",
      "Сервер перезапускается",
      "Создаётся второй ответ",
      "Нижестоящее запускается один раз; второй next() фактически является no-op/ошибочным misuse — не полагайтесь на него"
    ],
    "correctIndex": 3,
    "explanation": "next() один раз продолжает цепочку; повторные вызовы — это misuse, и нижестоящие обработчики не должны запускаться повторно.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Как обрабатывается разница маршрутов с завершающим слэшем и без него?",
    "options": [
      "Hono всегда автоматически убирает завершающие слэши",
      "Слэши игнорируются во всех рантаймах",
      "Пути сопоставляются как записано; зарегистрируйте оба варианта или подстановку, если нужна снисходительность",
      "Всегда генерируется 301"
    ],
    "correctIndex": 2,
    "explanation": "Hono сопоставляет зарегистрированный шаблон буквально, поэтому приложения часто явно регистрируют варианты, когда важна терпимость к завершающему слэшу.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Что возвращает c.req.param() при вызове без аргумента?",
    "options": [
      "Необработанную строку URL",
      "Объект со всеми именованными параметрами пути маршрута",
      "Только первый параметр",
      "Всегда undefined"
    ],
    "correctIndex": 1,
    "explanation": "Без ключа c.req.param() возвращает каждый захваченный параметр как объект.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Как получить несколько значений для одного ключа строки запроса, например ?tag=a&tag=b?",
    "options": [
      "Через c.req.queries('tag'), возвращающий массив",
      "c.req.query('tag') всегда возвращает массив",
      "c.req.param('tag')",
      "Их нельзя прочитать в Hono"
    ],
    "correctIndex": 0,
    "explanation": "queries(name) возвращает все значения повторяющегося ключа строки запроса, а query(name) возвращает первое/слитое строковое значение одного значения.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Что даёт c.req.raw?",
    "options": [
      "Node.js IncomingMessage",
      "Объект Response",
      "Привязки окружения",
      "Базовый стандартный объект Request"
    ],
    "correctIndex": 3,
    "explanation": "c.req.raw — это исходный fetch Request, полезный для API, не обёрнутых помощниками Hono (например, formData()).",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Как маршруты, зарегистрированные напрямую на свежем экземпляре приложения, часто связывают цепочкой для RPC?",
    "options": [
      "app.use(...).listen(...)",
      "Только внутри асинхронных функций",
      "new Hono().get(...).post(...) сохраняет поток выведенного типа к typeof app",
      "Через массив маршрутов, переданный в Hono()"
    ],
    "correctIndex": 2,
    "explanation": "Связывание методов маршрутов на экземпляре цепочкой сохраняет буквальные типы маршрутов/входов/выходов для hc и testClient.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какова роль next() в асинхронном middleware?",
    "options": [
      "Он безусловно пропускает все оставшиеся обработчики",
      "Он запускает нижестоящие middleware/обработчики и завершается, когда они завершат работу, что включает постобработку",
      "Он перезапускает сервер",
      "Он возвращает тело запроса"
    ],
    "correctIndex": 1,
    "explanation": "await next() передаёт управление нижестоящему, затем выполнение возобновляется, чтобы middleware могло изменить c.res или заголовки.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Может ли middleware изменить ответ после await next()?",
    "options": [
      "Да, через c.res (например, добавление заголовков) до отправки ответа",
      "Нет, ответы заморожены после запуска обработчиков",
      "Только повторной регистрацией маршрута",
      "Только в адаптере для Node.js"
    ],
    "correctIndex": 0,
    "explanation": "После next() c.res — это нижестоящий Response; middleware обычно добавляет там заголовки или записывает статус в журнал.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Что происходит, когда middleware выбрасывает ошибку?",
    "options": [
      "Hono всегда возвращает 200",
      "Ошибка молча поглощается",
      "Выбрасывать могут только обработчики маршрутов",
      "Она распространяется к обработке в app.onError, если не перехвачена внутри middleware"
    ],
    "correctIndex": 3,
    "explanation": "Выброшенные ошибки всплывают по цепочке к onError (или к ответу ошибки по умолчанию), если не обработаны локально.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Чем помогает createMiddleware из hono/factory?",
    "options": [
      "Создавать таблицы базы данных",
      "Запускать сервер WebSocket",
      "Писать переиспользуемые типизированные middleware и обработчики с общими дженериками/переменными",
      "Компилировать только JSX"
    ],
    "correctIndex": 2,
    "explanation": "createMiddleware/createFactory дают типизированные помощники для middleware/обработчиков и составления фабрик middleware.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Как дженерики Environment и Variables выглядят в new Hono<E>()?",
    "options": [
      "Это только параметры в рантайме",
      "new Hono<{ Variables: ...; Bindings: ... }>() типизирует c.var и c.env для обработчиков",
      "Их нужно передавать как строки",
      "Дженерики меняют сопоставление маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Hono<E> параметризует Context через Bindings (c.env) и Variables (c.var), что даёт автодополнение и проверку.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Какой тип вносит обработчик, возвращающий c.json(obj, 201), в вывод выходного типа RPC?",
    "options": [
      "Выведенный тип тела JSON плюс специализация статуса 201",
      "Только число статуса",
      "Ничего; hc не может выводить тела",
      "Всегда строку"
    ],
    "correctIndex": 0,
    "explanation": "hc выводит типы данных ответа из возвращаемых значений c.json, включая варианты, специфичные для статуса, при их использовании.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какую строгую настройку TypeScript руководство по RPC в Hono выделяет для монорепозиториев?",
    "options": [
      "Установить strict: false для вывода типов",
      "Отключить только noImplicitAny",
      "Использовать вместо этого allowJs",
      "Включить strict: true в обоих tsconfig.json — клиента и сервера"
    ],
    "correctIndex": 3,
    "explanation": "Типы RPC опираются на строгую проверку в пакетах; документация рекомендует строгий режим с обеих сторон.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Что делает zValidator('json', schema) при неудаче валидации по умолчанию?",
    "options": [
      "Выбрасывает ошибку и роняет процесс",
      "Вызывает обработчик с пустым телом",
      "Возвращает Response 400 с подробностями ошибки валидации до запуска обработчика",
      "Перенаправляет на /login"
    ],
    "correctIndex": 2,
    "explanation": "Middleware-валидатор Zod прерывает цепочку Response с ошибкой валидации при неудаче разбора.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Как настроить ответ валидатора при неудаче (например, hook в zValidator)?",
    "options": [
      "Валидаторы нельзя настраивать",
      "Передать опцию hook, получающую результат и Context и могущую вернуть пользовательский Response",
      "Только обёрткой всего приложения",
      "Правкой схемы"
    ],
    "correctIndex": 1,
    "explanation": "zValidator принимает hook (и валидаторы Standard Schema поддерживают похожие hook), чтобы формировать ответы с ошибками.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Что такое Standard Schema в истории валидаторов Hono?",
    "options": [
      "Общая спецификация, позволяющая библиотекам вроде Zod, Valibot или ArkType единообразно подключаться к валидаторам Hono",
      "Формат маршрутизации только для Hono",
      "Стандарт CSS",
      "Утверждение JWT"
    ],
    "correctIndex": 0,
    "explanation": "Помощники валидации Hono принимают валидаторы, совместимые с Standard Schema, поэтому несколько библиотек схем разделяют одну интеграцию.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Почему после валидации c.req.valid('json') предпочтительнее await c.req.json()?",
    "options": [
      "Он работает даже без валидатора",
      "Он не разбирает JSON",
      "Он возвращает строку",
      "Он возвращает уже разобранное, типизированное, проверенное значение без повторного чтения уже прочитанного потока тела"
    ],
    "correctIndex": 3,
    "explanation": "Тела читаются один раз; valid() возвращает сохранённый типизированный результат от middleware валидации.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Что должен вернуть ручной помощник validator, чтобы сигнализировать об отклонении?",
    "options": [
      "Пустой объект",
      "next()",
      "Response, который прерывает цепочку до обработчика",
      "Только число кода состояния"
    ],
    "correctIndex": 2,
    "explanation": "validator(target, fn) трактует возвращённый Response как отклонение, а любой другой результат — как проверенное значение.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Для каких целей при разборе валидаторами важен Content-Type?",
    "options": [
      "Только для строк запроса",
      "Для json и form, потому что тело разбирается только при совпадающих типах содержимого (например, application/json)",
      "Только для cookie",
      "Content-Type никогда не важен"
    ],
    "correctIndex": 1,
    "explanation": "Если Content-Type не совпадает с целью, Hono может передать валидатору пустой объект вместо тела.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Что делает клиент hc с входом валидатора POST?",
    "options": [
      "Отправляет аргумент как тело JSON (или полезную нагрузку цели) и типизирует вызов по схеме",
      "Игнорирует входы и отправляет GET",
      "Вызывает обработчики напрямую внутри процесса",
      "Всегда требует FormData"
    ],
    "correctIndex": 0,
    "explanation": "hc повторяет серверный контракт: аргументы сериализуются в цель (json/query/param...), объявленную валидатором.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Как hc обрабатывает ответ не-2xx в рантайме?",
    "options": [
      "Всегда выбрасывает на 404, поэтому типы не нужны",
      "Возвращает undefined",
      "Повторяет запрос бесконечно",
      "Завершается с результатом, похожим на Response, чьи ok/status отражают статус; типизированные ветви различают успех и ошибку"
    ],
    "correctIndex": 3,
    "explanation": "hc на базе fetch возвращает объекты ответа; типы RPC позволяют сузить res.ok перед чтением данных.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "В чём польза совместного использования AppType вместо дублирования типов на клиенте?",
    "options": [
      "Это убирает необходимость в fetch",
      "Это гарантирует проверку в рантайме на клиенте",
      "Вызовы клиента автоматически остаются синхронизированы с серверными маршрутами/валидаторами через вывод типов",
      "Это ускоряет сервер"
    ],
    "correctIndex": 2,
    "explanation": "AppType существует только на этапе компиляции: он выравнивает сигнатуры клиента с определениями сервера без шага генератора кода.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Как типизировать пользовательское значение Variables для c.get/c.set?",
    "options": [
      "Хранить его в process.env",
      "Объявить в дженерике Variables, например new Hono<{ Variables: { user: User } }>()",
      "Везде приводить c к any",
      "Variables всегда только строковые ключи"
    ],
    "correctIndex": 1,
    "explanation": "Дженерик Variables даёт c.set/c.get/c.var типизированные ключи для данных в рамках запроса.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Что содержит c.var?",
    "options": [
      "Быстрый доступ к значениям, установленным через c.set, поэтому c.var.user читает переменную 'user'",
      "Привязки окружения",
      "Параметры строки запроса",
      "Заголовки Set-Cookie"
    ],
    "correctIndex": 0,
    "explanation": "c.var проксирует c.get для известных ключей, давая точечный доступ, типизированный дженериком Variables.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Как в обработчиках получают доступ к привязкам в стиле Cloudflare?",
    "options": [
      "Через process.env на Workers",
      "Через c.req.env",
      "Привязки — это глобальные переменные",
      "Через c.env (типизировано дженериком Bindings), например c.env.KV или c.env.DB"
    ],
    "correctIndex": 3,
    "explanation": "c.env содержит привязки платформы, подставляемые рантаймом; приложения на Node часто отображают в него конфигурацию.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Что предоставляет c.executionCtx на Cloudflare Workers?",
    "options": [
      "Соединение с базой данных",
      "Полезную нагрузку JWT",
      "Доступ к ctx.waitUntil / passThroughOnException для продления работы после ответа",
      "Отдачу статических файлов"
    ],
    "correctIndex": 2,
    "explanation": "executionCtx раскрывает помощники ExecutionContext из Workers при работе на Cloudflare.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какова цель middleware secureHeaders?",
    "options": [
      "Оно шифрует тело запроса",
      "Оно устанавливает заголовки ответа, связанные с безопасностью, такие как X-Content-Type-Options и защита от фреймов",
      "Оно проверяет подписи JWT",
      "Оно сжимает HTML"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders() добавляет разумный набор укрепляющих заголовков и допускает переопределения по отдельному заголовку.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Что делает middleware bodyLimit?",
    "options": [
      "Отклоняет тела запросов больше заданного размера ответом в стиле 413",
      "Ограничивает глубину JSON ответа",
      "Ограничивает частоту по IP",
      "Устанавливает размер cookie"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit проверяет Content-Length/потоковый размер по maxSize до того, как обработчики прочитают огромные полезные нагрузки.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Что добавляет middleware etag?",
    "options": [
      "Проверку JWT",
      "CORS preflight",
      "Журналирование запросов",
      "Заголовки ETag и обработку условных запросов (304) для кешируемых ответов"
    ],
    "correctIndex": 3,
    "explanation": "etag() вычисляет/использует ETag, чтобы клиенты и прокси могли повторно проверять, а не скачивать тела заново.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Что делает middleware compress?",
    "options": [
      "Сжимает схемы JSON запроса",
      "Минифицирует маршруты JavaScript",
      "Сжимает ответы (например, gzip), когда клиент это принимает, обменивая процессорное время на пропускную способность",
      "Архивирует статические папки при запуске"
    ],
    "correctIndex": 2,
    "explanation": "compress() оборачивает ответы кодированием на основе CompressionStream там, где это поддерживается рантаймом.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Что включает middleware contextStorage?",
    "options": [
      "Глобальный доступ ко всем контекстам",
      "Доступ к текущему Context вне обработчиков через помощник хранения в рамках запроса",
      "Транзакции базы данных",
      "Кеш статических ресурсов"
    ],
    "correctIndex": 1,
    "explanation": "Оно сохраняет активный Context (в стиле AsyncLocalStorage), чтобы помощники могли достигать c, не пробрасывая его через каждый вызов.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какой помощник читает/пишет cookie в Hono?",
    "options": [
      "getCookie/setCookie (и deleteCookie) из hono/cookie",
      "Только c.req.cookie()",
      "document.cookie на сервере",
      "c.env.cookie"
    ],
    "correctIndex": 0,
    "explanation": "hono/cookie предоставляет серверные помощники для разбора заголовка Cookie и установки атрибутов Set-Cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Какие атрибуты может применить setCookie?",
    "options": [
      "Только имя и значение",
      "Алгоритм JWT",
      "Шаблон маршрута",
      "Опции, такие как path, domain, maxAge, secure, httpOnly и sameSite"
    ],
    "correctIndex": 3,
    "explanation": "setCookie(name, value, options) поддерживает обычные атрибуты cookie, обычно httpOnly + secure + sameSite для сессионных cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Для чего нужен stream() из hono/streaming?",
    "options": [
      "Только для отдачи файлов с диска",
      "Только для сообщений WebSocket",
      "Для построения преобразующего ответа ReadableStream по чанкам",
      "Для сжатия запросов"
    ],
    "correctIndex": 2,
    "explanation": "stream(c, executor) даёт писателя для отправки чанков внутри fetch Response.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Что предоставляет streamSSE поверх обычного стриминга?",
    "options": [
      "Автоматическую аутентификацию JWT",
      "Форматирование Server-Sent Events (строки data:, поля id/event) с помощниками heartbeat/close",
      "Сохранение данных в базе данных",
      "Гарантии server push по HTTP/2"
    ],
    "correctIndex": 1,
    "explanation": "streamSSE оборачивает поток фреймингом SSE и помощниками writeSSE для событийно-ориентированных конечных точек.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Как идиоматично вернуть поток из обработчика?",
    "options": [
      "Вернуть stream(c, async (s) => { await s.write(...) }) или варианты streamText/streamSSE",
      "Вернуть обычную строку всех чанков сразу, заранее",
      "Вызывать c.json на каждый чанк",
      "Выбросить ошибку после записи"
    ],
    "correctIndex": 0,
    "explanation": "Помощники стриминга возвращают Response, чьё тело лениво создаётся исполнителем.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "handlers"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какой адаптер рантайма нужен, чтобы запускать Hono на Node.js?",
    "options": [
      "Node запускает Hono нативно без адаптера",
      "Express нужно установить как сервер",
      "Конфигурация wrangler для Cloudflare",
      "@hono/node-server (serve(app) или getRequestListener), сопрягающий http из Node и fetch API"
    ],
    "correctIndex": 3,
    "explanation": "Node нативно не раскрывает форму обработчика fetch из Workers, поэтому @hono/node-server адаптирует запросы/ответы.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Как приложение Hono обычно экспортируют для Cloudflare Workers?",
    "options": [
      "Через app.listen(3000), обязательный на Workers",
      "Только через @hono/node-server",
      "Как экспорт по умолчанию (export default app), где обработкой fetch/request занимается рантайм",
      "Как вызов CommonJS module.exports"
    ],
    "correctIndex": 2,
    "explanation": "Workers вызывают экспортированный обработчик fetch; само приложение удовлетворяет этой форме, поэтому export default app идиоматично.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Почему один и тот же код приложения Hono переносится между Bun и Deno?",
    "options": [
      "Оба внутри используют Express",
      "Оба рантайма реализуют fetch API по веб-стандартам, на которые нацелен Hono",
      "Hono сам транспилирует себя на каждый запрос",
      "Перенос всегда требует переписывания обработчиков"
    ],
    "correctIndex": 1,
    "explanation": "Со стандартными Request/Response и глобальными переменными платформы вроде Bun.serve/Deno.serve обработчики остаются неизменными между рантаймами.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Что делает app.fetch?",
    "options": [
      "Это обработчик fetch, пропускающий Request через middleware и маршруты",
      "Он скачивает URL из интернета",
      "Он получает переменные окружения",
      "Он компилирует TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "app.fetch(request, env, executionCtx) — это точка входа, которую вызывают рантаймы; app.request — это удобная для тестов обёртка.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какую сигнатуру принимает app.request в тестах?",
    "options": [
      "app.request(host, port, body)",
      "app.request(schema)",
      "Он не принимает аргументов",
      "app.request(pathOrRequest, init?, env?, executionCtx?), возвращающий Promise<Response>"
    ],
    "correctIndex": 3,
    "explanation": "app.request имитирует вызов fetch к приложению внутри процесса, включая необязательные поддельные env/контекст исполнения.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какой стиль утверждений подходит тестам с app.request?",
    "options": [
      "Утверждать только по внутренним счётчикам вызовов middleware",
      "Читать c.var после запроса",
      "Утверждать по res.status и await res.json()/res.text() возвращённого Response",
      "Только утверждения на уровне сокетов"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку app.request возвращает настоящий Response, тесты утверждают как интеграционные тесты fetch без порта.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Когда тест должен устанавливать Content-Type: application/json вместе с app.request?",
    "options": [
      "Никогда; Hono игнорирует Content-Type",
      "Всякий раз при тестировании JSON POST-маршрута, чтобы валидатор/обработчик разобрали тело",
      "Только для GET-запросов",
      "Только в продакшн-коде"
    ],
    "correctIndex": 1,
    "explanation": "Валидаторы/обработчики разбирают тела JSON только при совпадающих типах содержимого; тесты должны отправлять заголовок явно.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Какова форма ответа notFound по умолчанию в обычном Hono?",
    "options": [
      "Ответ 404 с текстом '404 Not Found'",
      "Всегда JSON-объект ошибки",
      "Перенаправление на /",
      "Пустой 204"
    ],
    "correctIndex": 0,
    "explanation": "Без app.notFound запросы без совпадения получают текстовый ответ 404 по умолчанию из Hono.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Что делает поведение onError по умолчанию с выброшенным HTTPException(403)?",
    "options": [
      "Всегда отправляет 500, перезаписывая статус",
      "Возвращает 404",
      "Повторно выбрасывает ошибку в рантайм",
      "Отправляет статус 403 (с его сообщением) вместо общего 500"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException несёт собственный статус/разрешение; пользовательские обработчики onError часто форматируют err.getResponse().",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Чем полезен getResponse() у HTTPException?",
    "options": [
      "Разбирать cookie",
      "Подписывать JWT",
      "Строить Response исключения, включая пользовательские заголовки/тело, внутри onError",
      "Регистрировать маршруты"
    ],
    "correctIndex": 2,
    "explanation": "err.getResponse() возвращает Response, который представляет выброшенный HTTPException, что удобно в пользовательских обработчиках ошибок.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какой HTTP-статус использует успешный preflight CORS при обработке?",
    "options": [
      "200 с телом маршрута",
      "204 No Content (с заголовками CORS) для preflight OPTIONS",
      "Перенаправление 301",
      "401 unauthorized"
    ],
    "correctIndex": 1,
    "explanation": "Браузеры отправляют preflight OPTIONS; middleware cors отвечает на него до запуска фактического обработчика.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Почему cors({ credentials: true }) нельзя небрежно сочетать с подстановочными источниками?",
    "options": [
      "CORS с учётными данными запрещает в браузерах источники '*'; нужно перечислять конкретные источники",
      "CORS игнорирует флаг credentials",
      "Подстановка плюс credentials обязательна",
      "Это влияет только на небраузерных клиентов"
    ],
    "correctIndex": 0,
    "explanation": "С credentials Access-Control-Allow-Origin должен отражать конкретный доверенный источник, а не '*'.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Что добавляет middleware timing?",
    "options": [
      "Проверки срока действия JWT",
      "Уровни сжатия ответов",
      "Подпись cookie",
      "Заголовки Server-Timing (и данные о времени) для наблюдения за длительностью обработчиков/middleware"
    ],
    "correctIndex": 3,
    "explanation": "timing() записывает отметки начала/конца и отправляет записи Server-Timing для отладки производительности.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Почему при использовании app.route модулям маршрутов стоит экспортировать собственный AppType?",
    "options": [
      "Иначе app.route в рантайме стирает все типы",
      "Типы вложенных приложений нужны только для документации",
      "Чтобы клиент мог нацеливаться только на это вложенное приложение, или чтобы тип скомпонованного приложения в цепочке оставался выводимым",
      "Рантайм-маршрутизация нуждается в экспорте типа"
    ],
    "correctIndex": 2,
    "explanation": "Экспорт typeof каждого вложенного приложения поддерживает клиентские hc по модулям; связывание скомпонованного приложения цепочкой сохраняет полный вывод типов.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Какая распространённая причина разбивать API в Hono на вложенные приложения с помощью app.route()?",
    "options": [
      "Автоматическая распараллелизация запросов",
      "Организация: отдельные модули для authors, books, auth и т. д., смонтированные под префиксами",
      "Удаление middleware",
      "Замена валидаторов"
    ],
    "correctIndex": 1,
    "explanation": "app.route('/books', booksApp) компонует независимо разработанные модули маршрутов в одно приложение.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Дано: app.get('/n/:id', (c) => c.json({ doubled: Number(c.req.param('id')) * 2 })); GET /n/21 возвращает в JSON?",
    "options": [
      "{\"doubled\":42}",
      "{\"doubled\":\"2121\"}",
      "{\"doubled\":null}",
      "Ошибка: параметры — числа, а не строки"
    ],
    "correctIndex": 0,
    "explanation": "Параметры приходят как строки; Number() преобразует значение перед арифметикой.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Дано: await app.request('/users/7'); res = ...; обработчик вернул c.req.param('id'). Текст ответа res содержит?",
    "options": [
      "'users'",
      "undefined",
      "'/users/7'",
      "'7' — из пути"
    ],
    "correctIndex": 3,
    "explanation": "param('id') захватывает только сегмент :id.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "testing"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Дано middleware: c.res.headers.append после next(), и обработчик c.json. Как объединяются значения при повторном добавлении заголовка?",
    "options": [
      "Заменяет тело ответа обработчика",
      "Всегда выбрасывает TypeError",
      "Добавляется как дополнительное значение заголовка (объединяется по семантике заголовков Fetch)",
      "Удаляет другие заголовки"
    ],
    "correctIndex": 2,
    "explanation": "headers.append добавляет значения, а не перезаписывает их, согласно поведению Headers в Fetch API.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Дано: app.use('/api/*', async (c, next) => { await next(); c.header('X-API', '1') }); GET /api/x и GET /web. Где появляется X-API?",
    "options": [
      "В обоих ответах",
      "В ответе на /api/x; это middleware не добавит его для /web",
      "Ни в одном, потому что c.header после next() игнорируется",
      "Только в ответе на /web"
    ],
    "correctIndex": 1,
    "explanation": "Middleware, ограниченное путём, выполняется только для подходящих маршрутов; c.header после next() изменяет c.res.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Дано: validator hook возвращает c.json({ error: 'custom' }, 422). Каков ответ при неудачной валидации?",
    "options": [
      "422 с пользовательским телом от hook",
      "Всегда стандартные 400",
      "Ответ эхом от обработчика",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "Hook переопределяет стандартную форму и статус Response при ошибке валидации.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Дано: zValidator('json', z.object({ email: z.string().email() })) и тело {\"email\":\"nope\"}. Результат?",
    "options": [
      "200 с сохранением некорректного email",
      "500 из-за падения схемы",
      "Email исправлен автоматически",
      "400 — ошибка валидации; обработчик не вызывается"
    ],
    "correctIndex": 3,
    "explanation": "Валидация по схеме отклоняет некорректные email до запуска обработчиков.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Дано ручной validator('query', (v) => ({ q: v.q?.trim() ?? '' })) и ?q=%20hi%20. Что вернёт c.req.valid('query')?",
    "options": [
      "Исходный объект запроса без изменений",
      "undefined",
      "{ q: 'hi' } — обрезанное вашим validator",
      "Response"
    ],
    "correctIndex": 2,
    "explanation": "Ручные validator могут преобразовывать значения; valid() возвращает преобразованный результат.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Дано: в тесте POST json validator нет Content-Type (тело передано как строка). Что, вероятнее всего, увидит validator?",
    "options": [
      "Разобранный JSON как обычно",
      "Пустой объект, из-за чего не пройдёт валидация обязательных полей",
      "Поля формы",
      "Параметры запроса"
    ],
    "correctIndex": 1,
    "explanation": "Для разбора JSON нужен Content-Type application/json — частая ошибка в тестах с app.request.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Дано: вызов RPC-клиента client.items.$get({ query: { page: 2 } }), где схема приводит page к числу. Что отправляется по сети?",
    "options": [
      "page=2 в строке запроса (числа при передаче по сети сериализуются в строки)",
      "Тело JSON в GET-запросе",
      "page как параметр пути",
      "Ничего в запросе, потому что у GET нет входных данных"
    ],
    "correctIndex": 0,
    "explanation": "Цели query сериализуют значения в URL; приведение на сервере восстанавливает числа.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Дано: сервер возвращает c.json({ error: 'unsaved' }, 422). Что с res.ok и типизированным чтением в hc?",
    "options": [
      "res.ok равен true, потому что JSON успешно разобран",
      "hc автоматически выбрасывает исключение",
      "Статус скрыт от клиента",
      "res.ok равен false; форму ошибки нужно читать из ответа согласно суженным типам"
    ],
    "correctIndex": 3,
    "explanation": "Семантика Fetch: ok отражает диапазон 2xx; RPC-типы различают тела успешных и ошибочных ответов.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Дано: chained app: export const route = new Hono().get('/a', ...).post('/b', ...); export type RouteType = typeof route. К чему обращается hc<RouteType>?",
    "options": [
      "Только к последнему маршруту /b",
      "Ни к одному без OpenAPI",
      "К обоим маршрутам /a и /b с выведенными для них контрактами",
      "Только к маршрутам с validator"
    ],
    "correctIndex": 2,
    "explanation": "typeof переменной с цепочкой маршрутов захватывает типы всех маршрутов в цепочке.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Дано: экспортирован AppType подприложения и hc<SubType>('/authors'). Вызов client.$get обращается к маршрутам подприложения относительно этой базы?",
    "options": [
      "Нет, базовый URL должен точно совпадать с путём origin сервера вместе с суффиксом /authors",
      "Да, относительно переданного базового URL во время выполнения",
      "Он игнорирует baseUrl",
      "Он вызывает обработчики внутри процесса"
    ],
    "correctIndex": 1,
    "explanation": "Клиент разрешает пути маршрутов относительно базового URL, переданного в hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "sub-apps"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Дано: testClient(app).items.$post({ json: { name: 'x' } }) в Vitest. Как это выполняется?",
    "options": [
      "Внутри процесса через механизм app.request с типизированными сигнатурами",
      "По настоящему HTTP на localhost:3000",
      "Прямым вызовом функций обработчиков в обход middleware",
      "Только если был запущен app.listen"
    ],
    "correctIndex": 0,
    "explanation": "testClient диспетчеризует вызов через приложение внутри процесса, как hc, но без сети.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Дано: с testClient НЕ используются chained маршруты (отдельные вызовы app.get). Что ожидаемо с удобством разработки?",
    "options": [
      "Маршруты ломаются во время выполнения",
      "Выведение типов всё равно идеальное",
      "testClient выбрасывает исключение",
      "Типизация маршрутов в тестовом клиенте слабее или отсутствует, хотя во время выполнения всё работает"
    ],
    "correctIndex": 3,
    "explanation": "Выведение типов testClient опирается на chained-объявления; диспетчеризация во время выполнения при этом работает.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Дано: обработчик: const auth = c.req.header('Authorization'); if (!auth) return c.json({error:'x'},401). Что будет при отсутствующем заголовке?",
    "options": [
      "200 эхом",
      "500",
      "401 JSON {\"error\":\"x\"}",
      "Редирект"
    ],
    "correctIndex": 2,
    "explanation": "Ручные проверки заголовков обычно возвращают явные ошибочные Response.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "authentication",
      "handlers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Дано: secureHeaders() применён глобально. Какие заголовки получит обычный ответ на GET?",
    "options": [
      "Автоматически Set-Cookie с сессией",
      "X-Content-Type-Options (nosniff) и связанные защитные заголовки",
      "Эхо заголовка Authorization",
      "Только ETag"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders по умолчанию проставляет набор защитных заголовков ответа.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Дано: bodyLimit({ maxSize: 1024 }) и тело POST размером 2 КБ. Результат?",
    "options": [
      "Отказ (в духе 413) до того, как обработчик прочитает oversized-тело",
      "Обработчик получает полное тело",
      "Тело молча обрезается до 1024",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit обеспечивает ограничение максимального размера запроса.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Дано: etag() и обработчик GET возвращает то же тело, а клиент отправляет совпадающий If-None-Match. Результат?",
    "options": [
      "Всегда 200 с полным телом",
      "404",
      "401",
      "304 Not Modified без тела"
    ],
    "correctIndex": 3,
    "explanation": "Совпадающие etag позволяют middleware и кешам отвечать 304.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Дано: compress() и клиент отправляет Accept-Encoding: gzip для сжимаемого текстового ответа. Что в теле по сети?",
    "options": [
      "Всегда обычный текст",
      "JSON-массив числовых байтов",
      "Байты, закодированные gzip, с Content-Encoding: gzip (если позволяет рантайм)",
      "Зашифрованная запись TLS"
    ],
    "correctIndex": 2,
    "explanation": "Middleware сжатия кодирует ответы, которые принимает клиент.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Дано: logger() без другого middleware и GET / -> 200. Что включает строка в консоли?",
    "options": [
      "Пейлоад JWT",
      "Метод, путь и статус (формулировка может отличаться)",
      "Всегда тело запроса",
      "Стек вызовов"
    ],
    "correctIndex": 1,
    "explanation": "Logger печатает сводки запросов, а не тела и секреты по умолчанию.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Дано: middleware timing(). Что могут проверить отладочные клиенты?",
    "options": [
      "Записи заголовка Server-Timing для измеренных участков",
      "Только объект c.var timings",
      "Временные затраты базы данных",
      "performance.now клиента"
    ],
    "correctIndex": 0,
    "explanation": "timing() показывает длительности через заголовки ответа Server-Timing.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Дано: используется contextStorage(), и позже внутри обработки запроса helper вызывает storage.getStore(). Что он вернёт?",
    "options": [
      "Все контексты глобально",
      "undefined вне обработчиков по замыслу",
      "c.env",
      "Текущий Context запроса"
    ],
    "correctIndex": 3,
    "explanation": "Context storage предоставляет активный Context конкретного запроса более глубоким helper.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Дано: setCookie с sameSite: 'Lax', secure: true, httpOnly: true. Когда браузер отправит cookie?",
    "options": [
      "При каждом межсайтовом POST xhr без условий",
      "Только в fetch init",
      "При односайтовых переходах браузера по GET на верхнем уровне по HTTPS, скрытую от JS",
      "Никогда, потому что httpOnly блокирует отправку"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly скрывает cookie от JS, но не от отправки; Secure/Lax регулируют условия транспорта и сайта.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Дано: deleteCookie(c, 'sid') в обработчике выхода из системы. Ответ?",
    "options": [
      "Автоматически удаляет серверные данные сессии",
      "Set-Cookie с истечением 'sid' (пустая/просроченная) для совпадающего пути/опций",
      "Удаляет все cookie",
      "Всегда возвращает 204"
    ],
    "correctIndex": 1,
    "explanation": "deleteCookie отправляет просроченную cookie; инвалидация серверной сессии — отдельная логика.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Дано: streamText пишет 'one', затем ждёт второй записи после обрыва соединения клиентом. Что следует делать исполнителю?",
    "options": [
      "Остановиться/прервать работу по сигналу; записи в закрытый поток завершатся ошибкой и выполнится очистка",
      "Продолжать генерировать бесконечно",
      "Выбросить исключение и уронить сервер",
      "Неограниченно буферизовать в памяти"
    ],
    "correctIndex": 0,
    "explanation": "Учёт abort-сигналов предотвращает утечку таймеров и работы для ушедших клиентов.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Дано: SSE endpoint с поддержкой last-event-id. Переподключающийся клиент отправляет Last-Event-ID, и сервер должен?",
    "options": [
      "Всегда игнорировать переподключения",
      "Отправить полную HTML-страницу",
      "Закрыть соединение с кодом 500",
      "Возобновить передачу с пропущенных id / повторить события согласно логике приложения с использованием заголовка"
    ],
    "correctIndex": 3,
    "explanation": "Семантика возобновления SSE определяется приложением; helper предоставляют id, чтобы серверы могли повторять пропущенные события.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Дано: эквивалентная настройка Bun.serve({ fetch: app.fetch, port: 3000 }). Что вызывает Bun?",
    "options": [
      "Middleware Express",
      "@hono/node-server serve",
      "app.fetch для каждого запроса, как и другие fetch-рантаймы",
      "app.listen()"
    ],
    "correctIndex": 2,
    "explanation": "Сервер Bun напрямую принимает fetch-обработчики.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Дано: Deno.serve(app.fetch). Чем для Deno является эквивалент Node-адаптера serve()?",
    "options": [
      "Обязателен @hono/node-server",
      "Deno.serve встроен; Node-адаптер не нужен",
      "wrangler dev",
      "Express app.listen"
    ],
    "correctIndex": 1,
    "explanation": "Deno нативно обслуживает fetch-обработчики.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Дано: Node-адаптер getRequestListener(app) используется внутри переопределённого http.createServer. Кто записывает ответ?",
    "options": [
      "Адаптер, преобразующий fetch Response в Node res",
      "Hono, напрямую вызывающий res.end в обработчиках",
      "Клиент",
      "Chromium"
    ],
    "correctIndex": 0,
    "explanation": "В интеграциях с Node адаптер связывает объекты fetch Response с http ServerResponse.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Дано: Cloudflare worker: обработчик обращается к c.env.MY_SECRET. Как предоставляются секреты?",
    "options": [
      "Автоматически через process.env в Workers",
      "Параметрами запроса",
      "Cookie",
      "Bindings, настроенными в окружении Worker и типизированными/утверждёнными через generic Bindings"
    ],
    "correctIndex": 3,
    "explanation": "Workers внедряют конфигурацию как env bindings, отличные от Node process.env.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Дано: JSX-компонент возвращает <p>{name}</p>, отрисованный через c.html с name '<b>x</b>'. Вывод?",
    "options": [
      "Вложенный элемент <b> (как есть)",
      "JSON-строка",
      "Экранированный текст &lt;b&gt;x&lt;/b&gt; внутри абзаца",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Строковые дочерние элементы JSX экранируются по умолчанию, что предотвращает внедрение разметки через текст.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Дано: c.html(html`<a href=\"${url}\">x</a>`) с url, содержащим двойную кавычку. Что должен сделать html helper?",
    "options": [
      "Вставить кавычку как есть, сломав атрибут",
      "Экранировать интерполяцию атрибута так, чтобы нельзя было выйти за пределы атрибута",
      "Обязательно закодировать всё в %22 через URL-кодирование",
      "Выбросить исключение"
    ],
    "correctIndex": 1,
    "explanation": "Экранирование в tagged template html экранирует интерполяции сообразно контексту.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Дано: обработчик: return c.newResponse('made', 201, { 'X-Made': '1' }). Результат?",
    "options": [
      "201 с телом 'made' и заголовком/записью X-Made: '1'",
      "JSON {made}",
      "Стандартные 200 с игнорированием аргументов",
      "Редирект"
    ],
    "correctIndex": 0,
    "explanation": "newResponse создаёт Response с явно заданными телом, статусом и заголовками.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Дано: HEAD-запрос к маршруту только для GET (без явного обработчика head). Как обрабатывает Hono?",
    "options": [
      "404 Not Found",
      "Всегда 405",
      "Запускается обработчик POST",
      "Обрабатывается как GET с удалённым телом и сохранёнными заголовками/статусом"
    ],
    "correctIndex": 3,
    "explanation": "Диспетчеризация Hono объединяет HEAD с GET и удаляет тело.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Дано: app.all('/ping', (c) => c.text('pong')). Что возвращает POST /ping?",
    "options": [
      "405 Method Not Allowed",
      "404",
      "200 'pong' (совпадают все методы)",
      "Работает только GET"
    ],
    "correctIndex": 2,
    "explanation": "app.all совпадает с каждым методом для этого пути.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Дано: app.on(['PUT','PATCH'], '/doc', h). Что возвращает DELETE /doc?",
    "options": [
      "h выполняется для DELETE",
      "404 (нет совпадения для DELETE, если нет другого маршрута)",
      "Hono по умолчанию возвращает 405 при каждом несовпадении",
      "Редирект"
    ],
    "correctIndex": 1,
    "explanation": "Сопоставление по методу и пути: несовпадающие комбинации метод/путь уходят в обработку notFound.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Дано: два validator подряд zValidator('query',...) и затем zValidator('json',...) для POST. Оба пройдены — что дальше?",
    "options": [
      "Обработчик запускается и читает оба через c.req.valid('query') и valid('json')",
      "Второй заменяет хранение первого",
      "Для маршрута разрешена только одна цель",
      "Обработчик блокируется"
    ],
    "correctIndex": 0,
    "explanation": "Несколько validator могут защищать разные цели; результаты сосуществуют по ключу цели.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Дано: valid('param') после zValidator('param', z.object({ id: z.coerce.number() })) с /items/9. id в обработчике равен?",
    "options": [
      "Строке '9' во время выполнения",
      "undefined",
      "NaN, потому что параметры — строки",
      "Типизированному числу 9"
    ],
    "correctIndex": 3,
    "explanation": "Приведение в схемах параметров даёт типизированные числа в результатах valid.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Дано: form POST с zValidator('form', ...) в тесте через app.request с телом FormData. Каков автоматический Content-Type?",
    "options": [
      "Его нужно вручную задать как application/json",
      "app.request запрещает FormData",
      "multipart/form-data задаётся телом FormData в fetch init",
      "Обрабатывается как query"
    ],
    "correctIndex": 2,
    "explanation": "Тела FormData несут собственный multipart content type по семантике fetch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Дано: onError получает HTTPException(404), выброшенный в обработчике. Что обычно используют для пользовательского форматирования?",
    "options": [
      "err.c.json (у исключения нет Context)",
      "err.getResponse() или err.status/message для формирования тела",
      "process.exit(1)",
      "next()"
    ],
    "correctIndex": 1,
    "explanation": "HTTPException предоставляет status/message/getResponse для обработчиков ошибок.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Дано: middleware ловит собственную ошибку downstream: try { await next() } catch { return 502 }. Что получит клиент?",
    "options": [
      "502 от middleware; глобальный onError для этой ошибки не вызывается",
      "Всегда onError с 500",
      "Тело downstream плюс 502",
      "Падение"
    ],
    "correctIndex": 0,
    "explanation": "Локальный try/catch вокруг next() перехватывает распространение ошибки.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Дано: сам обработчик notFound выбрасывает исключение. Результат?",
    "options": [
      "Бесконечный цикл notFound",
      "Гарантированный текстовый 404",
      "Падение сервера",
      "Переход к обработке ошибок (onError/стандартные 500), а не зацикливание notFound"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки, выброшенные notFound, проходят через обработку ошибок, а не повторно диспетчеризуются в notFound.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Дано: функция origin для cors возвращает undefined для origin. Что будет с preflight/фактическим ответом?",
    "options": [
      "Автоматический запасной вариант '*'",
      "Origin всё равно отражается",
      "Этот origin не получит эха allow-origin; браузер заблокирует чтение между origin",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Колбэки origin управляют отражением; неразрешённые origin не получают разрешения CORS.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Дано: заголовок Authorization 'Bearer' без токена для bearerAuth. Результат?",
    "options": [
      "200 — анонимный проход",
      "401 (отсутствующий/некорректный формат учётных данных)",
      "Обработчик запускается с пустым пользователем",
      "Всегда 400"
    ],
    "correctIndex": 1,
    "explanation": "Некорректные или отсутствующие bearer-учётные данные не проходят аутентификацию.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Дано: sign({ sub: '42' }, secret, 'HS256') из hono/jwt, затем jwt middleware с тем же секретом. Чему равно c.get('jwtPayload').sub в обработчике?",
    "options": [
      "'42'",
      "undefined",
      "Секрету",
      "Promise, который никогда не разрешится"
    ],
    "correctIndex": 0,
    "explanation": "Круг sign/verify сохраняет claims для обработчиков.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Дано: decode(token) из hono/jwt для поддельного токена. Что даёт decode?",
    "options": [
      "Гарантированно проверенные claims",
      "Всегда ошибка, отделяющая подделку",
      "Секрет",
      "Пейлоад без доверия к проверке подписи — доверие только после verify()"
    ],
    "correctIndex": 3,
    "explanation": "decode разбирает без доверия; принимать токен можно только после verify.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Дано: использование фабрики createMiddleware<{ Variables: { user: User } }>(async (c, next) => {...}). Какова цель?",
    "options": [
      "Автоматически создавать маршруты",
      "Подписывать JWT",
      "Переиспользуемое middleware с типизированным c.var для приложений, объявивших такую форму Variables",
      "Отдавать статические файлы"
    ],
    "correctIndex": 2,
    "explanation": "Фабрики упаковывают типизированное middleware, которое компонуется с совпадающими generic приложения.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Дано: порядок app.use(logger(), etag()) поменян местами на etag(), logger(). Функциональная разница?",
    "options": [
      "Маршруты регистрируются иначе",
      "В основном нюансы логирования/композиции; оба оборачивают обработчики, порядок влияет на взаимодействие заголовков/логов, а не на маршрутизацию",
      "ETag перестанет работать, если будет вторым",
      "Logger становится обработчиком"
    ],
    "correctIndex": 1,
    "explanation": "Порядок middleware важен для семантики обёртки, но оба по-прежнему применяются вокруг обработчиков.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Дано: подприложение смонтировано по /v1 с собственным middleware через subApp.use(...). Что получат запросы к /v1/...?",
    "options": [
      "Middleware подприложения выполняется для его маршрутов (ограничено монтированием/приложением)",
      "Глобальное middleware приложения полностью пропускается",
      "Middleware теряется при монтировании",
      "Middleware есть только у корневых маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Подприложения сохраняют своё middleware и обработчики под префиксом монтирования наряду с глобальными.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Дано: composed app export type AppType = typeof app, где app = root.route('/a', aApp).route('/b', bApp) в цепочке. Что видит hc?",
    "options": [
      "Только собственные маршруты root",
      "Ни одного смонтированного маршрута",
      "Только последнее монтирование",
      "Объединение смонтированных маршрутов обоих chained-монтирований"
    ],
    "correctIndex": 3,
    "explanation": "Цепочка вызовов app.route() на экземпляре сохраняет типы смонтированных маршрутов в typeof.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Что предоставляет html helper из hono/html?",
    "options": [
      "Полный псевдоним JSX-рантайма",
      "Препроцессор CSS",
      "Helper с tagged template, который безопасно строит HTML-строки (экранируя интерполированные значения) для ответов c.html",
      "Шаблонизатор базы данных"
    ],
    "correctIndex": 2,
    "explanation": "html`...` компонует строки разметки с экранированием и полезен для небольших серверно отрисованных фрагментов.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Может ли Hono отрисовывать JSX на сервере?",
    "options": [
      "Нет, JSX в Hono только клиентский",
      "Да, с JSX-рантаймом (hono/jsx), создающим HTML-ответы без отдельного движка представлений",
      "Только через React DOM server",
      "Только с Next.js"
    ],
    "correctIndex": 1,
    "explanation": "Hono поставляется с собственной поддержкой JSX для серверной отрисовки независимо от React.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Для чего нужны привязки hono/jsx/dom там, где они используются?",
    "options": [
      "Клиентская отрисовка/обновления DOM для JSX в Hono в определённых конфигурациях",
      "Серверная маршрутизация",
      "Подпись JWT",
      "Доступ к базе данных"
    ],
    "correctIndex": 0,
    "explanation": "Hono предоставляет JSX-рантаймы как для серверного HTML-вывода, так и для DOM-ориентированного использования в поддерживаемых окружениях.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "ecosystem"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Что даёт c.newResponse(body, status|init)?",
    "options": [
      "Новый экземпляр приложения Hono",
      "Клон запроса",
      "Банку cookie",
      "Более низкоуровневый конструктор Response на Context, когда helper вроде c.json недостаточно"
    ],
    "correctIndex": 3,
    "explanation": "newResponse позволяет напрямую задавать тело/статус/заголовки, уважая заголовки и статус, предустановленные в Context.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Как предустановленные заголовки взаимодействуют с c.json()/c.text()?",
    "options": [
      "Helper всегда отбрасывают предустановленные заголовки",
      "Предустановки создают второй ответ",
      "Заголовки/статус, заданные через c.header()/c.status() перед helper, объединяются в созданный Response",
      "Только c.redirect учитывает предустановки"
    ],
    "correctIndex": 2,
    "explanation": "Context накапливает статус и заголовки, а response-helper применяют их, если они не переопределены аргументами.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Что делает c.status(code)?",
    "options": [
      "Немедленно выбрасывает HTTPException",
      "Задаёт статус по умолчанию для следующего вызова response-helper на этом Context",
      "Меняет метод запроса",
      "Устанавливает cookie"
    ],
    "correctIndex": 1,
    "explanation": "c.status предустанавливает статус, используемый последующими вызовами c.json/c.text.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Как middleware может эффективно устанавливать заголовок на каждый ответ?",
    "options": [
      "Вызывать c.header('X-Name', ...) до next() или добавлять в c.res.headers после await next()",
      "Зарегистрировать маршрут для заголовка",
      "Изменять объект Request",
      "Использовать только app.onError"
    ],
    "correctIndex": 0,
    "explanation": "И предустановки Context до next(), и правки c.res после next() — стандартные паттерны для заголовков на весь ответ.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Что регистрирует app.all(path, handler)?",
    "options": [
      "Все пути для одного метода",
      "Отдачу статических файлов",
      "Только WebSocket-маршруты",
      "Обработчик для каждого HTTP-метода на этом пути"
    ],
    "correctIndex": 3,
    "explanation": "app.all совпадает с любым методом и полезен для health check или catch-all, хотя более узкие методы обычно яснее.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Что предоставляет app.on(['GET','POST'], path, handler)?",
    "options": [
      "Chained WebSocket-сервер",
      "Управление порядком middleware",
      "Регистрацию одного обработчика для выбранного набора методов",
      "Статическую папку"
    ],
    "correctIndex": 2,
    "explanation": "app.on принимает массив методов, когда один обработчик должен обслуживать несколько глаголов.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Почему GET-маршрут может также отвечать на HEAD-запросы?",
    "options": [
      "HEAD является псевдонимом POST",
      "Hono преобразует обработку HEAD так, что заголовки/статус зеркалят GET без тела",
      "Браузеры отправляют HEAD вместо POST",
      "Иначе HEAD всегда возвращает 404"
    ],
    "correctIndex": 1,
    "explanation": "Согласно руководству Hono, HEAD обрабатывается через конвейер GET с удалённым телом, что соответствует ожиданиям HTTP.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Что в семействе preview/proxy helper экосистемы Hono обычно требует осторожности?",
    "options": [
      "Точная передача метода/заголовков/тела и недопущение утечки внутренних заголовков",
      "Алгоритмы JWT",
      "Типы параметров маршрутов",
      "Только разбор cookie"
    ],
    "correctIndex": 0,
    "explanation": "Proxy helper — это утилиты экосистемы; важнее всего корректная передача заголовков/тела и отображение ошибок.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Что такое Hono Stacks?",
    "options": [
      "Пресет деплоя Docker",
      "CSS-фреймворк",
      "Стек базы данных",
      "Рекомендуемая комбинация Hono + валидатор (например, Zod) + RPC-клиент для типобезопасных full-stack API"
    ],
    "correctIndex": 3,
    "explanation": "В документации Hono Stack описан как сервер Hono, middleware валидатора и клиент hc, совместно использующие AppType.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "rpc-client"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Почему серверный код часто держат отдельно от клиентских импортов типов в RPC-монорепозиториях?",
    "options": [
      "Типы создают серверы во время выполнения",
      "Клиентам нужен исходный код обработчиков во время выполнения",
      "Чтобы не поставлять серверный runtime-код в клиентские бандлы, импортируя только типы",
      "Импорт типов всегда тянет зависимости"
    ],
    "correctIndex": 2,
    "explanation": "import type { AppType } стирается при компиляции, поэтому клиенты получают вывод типов без серверного кода.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что происходит во время выполнения, если клиент вызывает RPC-маршрут, которого больше нет на сервере?",
    "options": [
      "Компилятор предотвращает запрос во время выполнения",
      "Он получит обычный HTTP Response с ошибкой (например, 404); типобезопасность — на этапе компиляции, а не runtime-гарантия",
      "hc выбрасывает ошибку типов",
      "Hono автоматически создаст маршрут"
    ],
    "correctIndex": 1,
    "explanation": "AppType лишь выравнивает сигнатуры на этапе компиляции; несовпадающие деплои всё равно завершаются обычными HTTP-ошибками.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Как интеграция валидаторов в Hono позволяет не привязываться к Zod?",
    "options": [
      "Она поддерживает валидаторы Standard Schema и встроенный запасной validator() для пользовательской логики",
      "Каждый валидатор должен быть Zod",
      "Валидация встроена только в маршрутизацию",
      "Разрешены только ручные проверки"
    ],
    "correctIndex": 0,
    "explanation": "Поддержка Standard Schema позволяет Zod/Valibot/ArkType и др. разделять middleware, а validator() — для особых правил.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Каков распространённый сценарий использования ручной валидации validator('param', ...)?",
    "options": [
      "Валидация JSON ответа",
      "Подпись cookie",
      "Сжатие тел",
      "Проверка/нормализация параметров пути (например, числовых ID) до того, как обработчик прочитает их через c.req.valid('param')"
    ],
    "correctIndex": 3,
    "explanation": "Ручные validator могут преобразовывать или отклонять любую цель, включая параметры, сверх стандартов schema-библиотек.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Каковы компромиссы серверной валидации даже при типизированном RPC-клиенте?",
    "options": [
      "Типизированные клиенты делают серверную валидацию избыточной",
      "Валидаторы только улучшают DX",
      "Серверная валидация по-прежнему необходима: клиент можно обойти, поэтому сервер не должен доверять входным данным",
      "Валидация одинаково замедляет каждый запрос"
    ],
    "correctIndex": 2,
    "explanation": "Типы помогают честным клиентам, но атакующие отправляют сырой HTTP; серверная валидация остаётся границей безопасности.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Как jwt middleware читает токены из cookie, когда это настроено?",
    "options": [
      "Всегда читает cookie 'token'",
      "С опцией cookie, называющей cookie, несущую JWT",
      "Cookie не могут нести JWT в Hono",
      "Вместо этого читает строку запроса"
    ],
    "correctIndex": 1,
    "explanation": "jwt({ secret, cookie: 'session' }) проверяет названную cookie в дополнение к стратегиям через заголовок согласно документации.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Что следует делать с типизацией jwtPayload в обработчиках, использующих jwt middleware?",
    "options": [
      "Объявить Variables с jwtPayload, чтобы c.get('jwtPayload') был типизирован (middleware предоставляет собственный generic helper)",
      "Пейлоады всегда any",
      "Обработчики должны вручную декодировать заголовок",
      "Для типизации нужно приводить Context к any"
    ],
    "correctIndex": 0,
    "explanation": "jwt middleware можно передать форму Variables, чтобы последующий код безопасно читал claims пейлоада.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "typescript"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Как jwt middleware обычно обрабатывает срок действия токена (exp) и издателя (iss)?",
    "options": [
      "Срок действия — только информационный",
      "Middleware автоматически обновляет токены",
      "Claims никогда не проверяются",
      "Проверка проверяет подпись и настроенные claims, такие как exp; просроченные токены отклоняются"
    ],
    "correctIndex": 3,
    "explanation": "verify/jwt middleware применяют exp (и другие настроенные проверки); просроченные/некорректные токены получают отказ в духе 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Что получает verify callback в bearerAuth и что возвращает?",
    "options": [
      "Только хэш пароля",
      "Полное тело Request",
      "Он получает извлечённый токен (и Context); true разрешает, false даёт 401",
      "Секрет JWT"
    ],
    "correctIndex": 2,
    "explanation": "Callback решает о валидности, что позволяет проверки базы данных/сессии сверх простого сравнения общего токена.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Какой статус обычно возвращает неудачная аутентификация basicAuth/bearerAuth?",
    "options": [
      "Всегда 403 Forbidden",
      "401 Unauthorized (с WWW-Authenticate, где применимо)",
      "500 Server Error",
      "302 Redirect"
    ],
    "correctIndex": 1,
    "explanation": "Auth middleware отклоняет неаутентифицированные запросы кодом 401; ошибки авторизации — отдельная тема (403).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Чем аутентификация отличается от авторизации в Hono API?",
    "options": [
      "Аутентификация подтверждает личность; авторизация (часто логика обработчика/middleware) решает, какие действия разрешены",
      "В Hono они идентичны",
      "Авторизацию выполняет CORS",
      "Аутентификация только устанавливает cookie"
    ],
    "correctIndex": 0,
    "explanation": "Сначала проверьте, кто вызывающий (auth), затем проверьте роли/права для каждого маршрута (authz) в собственной логике.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Что принимает опция origin у cors()?",
    "options": [
      "Разрешён только '*'",
      "Секрет JWT",
      "Путь к файлу",
      "Строку, массив origin или функцию, решающую разрешённый origin (origin) для каждого запроса"
    ],
    "correctIndex": 3,
    "explanation": "Гибкие опции origin позволяют приложениям эхом возвращать доверенные origin, особенно при включённых учётных данных.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Какие заголовки нужны в ответе на CORS preflight?",
    "options": [
      "Только Set-Cookie",
      "Server-Timing",
      "Access-Control-Allow-Origin/Methods/Headers (и credentials/max-age, когда настроены)",
      "ETag"
    ],
    "correctIndex": 2,
    "explanation": "Preflight-ответы сообщают браузеру, какие формы межсайтовых запросов разрешены.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Чем озабочена защита от CSRF в отношении cookie?",
    "options": [
      "Сжатием HTML-форм",
      "Обеспечением того, что меняющие состояние запросы с cookie-аутентификацией несут токен/проверку origin, которую атакующие не могут подделать",
      "Подписью JWT",
      "Автоматической установкой SameSite=None"
    ],
    "correctIndex": 1,
    "explanation": "Сессиям на cookie нужна защита от CSRF (токены и/или проверки SameSite/origin), потому что браузеры автоматически прикрепляют cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Что делает middleware prettyJSON?",
    "options": [
      "Красиво печатает JSON-ответы с отступами для читаемости человеком",
      "Агрессивно минифицирует JSON",
      "Валидирует схемы",
      "Устанавливает защитные заголовки"
    ],
    "correctIndex": 0,
    "explanation": "prettyJSON() включает для ответов JSON с отступами — удобно при разработке.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Чем озабочено language middleware/helper?",
    "options": [
      "Переводом путей маршрутов",
      "Обнаружением языков программирования в файлах",
      "Локалями JWT",
      "Обнаружением предпочитаемого языка из заголовков/cookie для локализации"
    ],
    "correctIndex": 3,
    "explanation": "Helper экосистемы Hono могут согласовать язык, чтобы обработчики и приложения локализовали ответы.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Как Deno идиоматично обслуживает приложение Hono?",
    "options": [
      "Через обязательный @hono/node-server",
      "Только через Express",
      "С Deno.serve(app.fetch) или экспортом приложения как fetch-обработчика для Deno.serve",
      "Deno не может запускать Hono"
    ],
    "correctIndex": 2,
    "explanation": "Deno реализует fetch API, поэтому его встроенный сервер напрямую принимает fetch-обработчик Hono.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Как Bun идиоматично обслуживает приложение Hono?",
    "options": [
      "Только через Node-адаптер",
      "Экспортом приложения/fetch-обработчика в Bun.serve (или интеграцию HTTP-сервера Bun)",
      "У Bun нет HTTP-сервера",
      "Нужно использовать Cloudflare wrangler"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve принимает fetch-функцию, что соответствует форме Web Standards обработчика Hono.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Какая адаптерная история покрывает деплои в стиле AWS Lambda / Vercel?",
    "options": [
      "Официальные/community-адаптеры преобразуют события платформы в fetch Request/Response для того же приложения",
      "Hono работает только в Workers",
      "Каждая платформа требует переписанных обработчиков",
      "Для Lambda нужен Express"
    ],
    "correctIndex": 0,
    "explanation": "Адаптеры (hono/aws-lambda, vercel helper и др.) связывают форматы событий, а обработчики остаются fetch-основанными.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Что помогает строить streamText по сравнению со stream?",
    "options": [
      "Только загрузки бинарных файлов",
      "WebSocket-кадры",
      "JSON-ответы",
      "Текстовые chunk-ответы с более простым writeText API поверх ReadableStream"
    ],
    "correctIndex": 3,
    "explanation": "streamText(c, executor) — удобная обёртка для текстовых потоковых ответов.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Зачем добавлять heartbeat в долгоживущие SSE-потоки?",
    "options": [
      "Чтобы подписывать события",
      "Чтобы сжимать события",
      "Чтобы прокси/клиенты не прерывали по тайм-ауту простаивающие соединения и чтобы обнаруживать мёртвых пиров",
      "Чтобы аутентифицировать клиентов"
    ],
    "correctIndex": 2,
    "explanation": "Периодические SSE-комментарии/события поддерживают соединения через посредников и выявляют отключения.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Как обработчики должны очищать подписчиков SSE/потоков при отключении?",
    "options": [
      "Потоки очищаются сами во всех рантаймах",
      "Слушать abort/onAbort (или stream onAbort), чтобы останавливать таймеры и отписывать воркеров",
      "Механизм очистки — выбрасывание исключений",
      "Перезапускать приложение для каждого клиента"
    ],
    "correctIndex": 1,
    "explanation": "Stream helper предоставляют abort-сигналы, чтобы генераторы отписывались и очищали интервалы, когда клиенты уходят.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Что обычно кеширует встроенное cache middleware?",
    "options": [
      "Ответы для кешируемых запросов согласно cacheName/директивам, часто с хранением через Cache API",
      "Только тела запросов",
      "Определения маршрутов",
      "Секреты JWT"
    ],
    "correctIndex": 0,
    "explanation": "Cache middleware использует runtime-хранилище кеша для повторяемых GET-ответов в поддерживаемых окружениях.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Каков риск сжатия уже сжатых или крошечных ответов?",
    "options": [
      "Сжатие всегда уменьшает размер",
      "Маленькие тела растут безгранично",
      "Сжатие ломает HTTP",
      "Затраты CPU и возможное расширение при малой выгоде; у middleware/рантаймов есть пороги/условия"
    ],
    "correctIndex": 3,
    "explanation": "Сжатие обменивает CPU на байты; энкодеры обычно пропускают очень маленькие/уже закодированные тела.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Как etag помогает экономить трафик при повторных GET?",
    "options": [
      "Он хэширует пароли",
      "Он устанавливает cookie",
      "Клиенты повторно отправляют If-None-Match; неизменённые ресурсы возвращают 304 без тела",
      "Он подписывает URL"
    ],
    "correctIndex": 2,
    "explanation": "ETag позволяют кешам/прокси дёшево ревалидировать вместо передачи полного представления.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Что делают helper в стиле serveStatic, предоставляемые адаптерами?",
    "options": [
      "Компилируют TypeScript-маршруты",
      "Отдают файлы из файловой системы платформы/blob-хранилища с корректными content type",
      "Валидируют JSON-схемы",
      "Управляют JWT-сессиями"
    ],
    "correctIndex": 1,
    "explanation": "Статические helper адаптеров сопоставляют URL с активами платформы, в отличие от конфигурации Workers assets в некоторых деплоях.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "В чём главное отличие между app.fetch и app.request?",
    "options": [
      "app.fetch — точка входа рантайма; app.request — удобство для тестов, которое строит Request за вас",
      "app.request открывает TCP-порт",
      "app.fetch работает только в браузерах",
      "Это несвязанные API"
    ],
    "correctIndex": 0,
    "explanation": "Оба диспетчеризуют внутри процесса; app.request принимает синтаксис path/init и необязательный env для тестов.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "handlers"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Как передать пользовательские заголовки в вызове app.request?",
    "options": [
      "Третьим позиционным аргументом-строкой",
      "Только через настоящие сокеты",
      "Через c.set перед диспетчеризацией",
      "Через аргумент init, например app.request('/x', { headers: { Authorization: 'Bearer t' } })"
    ],
    "correctIndex": 3,
    "explanation": "app.request повторяет init у fetch, поэтому headers/method/body передаются как в вызове fetch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Какова предпосылка для типизации testClient, которую повторяют для наглядности?",
    "options": [
      "Маршруты должны быть в отдельных файлах",
      "Требуется запущенный сервер",
      "Маршруты, определённые цепочкой на экземпляре Hono, чтобы typeof поступал в тестовый клиент",
      "Цепочка не нужна, если тесты на JS"
    ],
    "correctIndex": 2,
    "explanation": "testClient (как и hc) выводит типы из chained-определений; отдельно зарегистрированные маршруты теряют часть вывода.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Что позволяет настройка cause/message у HTTPException в onError?",
    "options": [
      "Автоматические повторы",
      "Логировать корневую причину, возвращая клиенту безопасное сообщение/статус",
      "Удаление cookie",
      "Перегенерацию маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Исключения могут нести cause для наблюдаемости; onError решает, что увидит клиент.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Как обработчик должен идиоматично сигнализировать «ресурс не найден», помимо возврата JSON с 404?",
    "options": [
      "Возвращать c.json(..., 404) для контроля формы RPC или выбрасывать HTTPException(404) с единообразной обработкой",
      "Возвращать c.text('') с 200",
      "Повторно вызывать next()",
      "Всегда делать редирект на /404"
    ],
    "correctIndex": 0,
    "explanation": "Работают оба стиля; явные c.json с 404 чисто интегрируются с сужением типов RPC-клиента.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Какая валидация цели form полезна для multipart/urlencoded отправок?",
    "options": [
      "Цель query для тел",
      "Цель param для файлов",
      "Цель header",
      "validator('form', ...) / zValidator('form', ...), читающие поля формы через c.req.valid('form')"
    ],
    "correctIndex": 3,
    "explanation": "Цели form разбирают отправленные поля отдельно от строк запроса и JSON-тел.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Как hc-клиент может отправлять auth-заголовки для каждого вызова?",
    "options": [
      "Auth можно задать только правкой серверного кода",
      "hc автоматически внедряет cookie",
      "Передавать fetch-опции/заголовки при создании hc или в опциях конкретного запроса, поддерживаемых клиентом",
      "Заголовки являются частью runtime AppType"
    ],
    "correctIndex": 2,
    "explanation": "hc основан на fetch; вызывающие передают заголовки через его опции так же, как в fetch.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Что настраивает форма Bindings у generic Env?",
    "options": [
      "Пути маршрутов",
      "Тип c.env (секреты, KV, DB, durable objects...), внедряемого рантаймом",
      "JSON ответа",
      "Порядок middleware"
    ],
    "correctIndex": 1,
    "explanation": "Типизация Bindings делает платформенные сервисы обнаруживаемыми и проверяемыми в обработчиках.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Может ли обработчик быть async и возвращать потоковый ответ?",
    "options": [
      "Да, многие потоковые helper являются async-исполнителями, немедленно создающими Response",
      "Нет, потоки должны быть синхронными",
      "Async-обработчики не могут возвращать Response",
      "Стриминг запрещает middleware"
    ],
    "correctIndex": 0,
    "explanation": "Async-исполнители выполняются, пока тело Response стримится клиенту.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "handlers",
      "streaming"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Что концептуально поддерживает строгий синтаксис маршрутных паттернов для regex-сегментов?",
    "options": [
      "Паттерны SQL LIKE",
      "Только glob",
      "Паттерны строки запроса",
      "Ограниченные параметры вроде /posts/:id{\\d+}, совпадающие только когда сегмент подходит под паттерн"
    ],
    "correctIndex": 3,
    "explanation": "Паттерны маршрутов Hono могут ограничивать параметры (поддержка зависит от роутера), а SmartRouter помогает с покрытием возможностей.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Как TypeScript выводит имена параметров пути для c.req.param?",
    "options": [
      "Параметры всегда индексируются строками",
      "Имена берутся из комментариев обработчика",
      "Буквальные имена параметров из зарегистрированного паттерна пути поступают в автодополнение/типы param()",
      "Для вывода нужен файл схемы"
    ],
    "correctIndex": 2,
    "explanation": "Generic Hono извлекают сегменты ':name', поэтому param('name') проверяется по паттерну маршрута.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Что обычно возвращает createFactory<App>() из hono/factory?",
    "options": [
      "Новый HTTP-сервер",
      "Предварительно привязанные helper createMiddleware/createHandlers, разделяющие generic приложения",
      "Реализацию роутера",
      "Подписчик JWT"
    ],
    "correctIndex": 1,
    "explanation": "Фабрики позволяют библиотекам/авторам экспортировать типизированные middleware/обработчики, согласованные с Env приложения.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Дано: app.get('/echo/:word', (c) => c.text(c.req.param('word'))); GET /echo/hono возвращает?",
    "options": [
      "Тело 'hono' со статусом 200",
      "Тело 'echo'",
      "JSON {\"word\":\"hono\"}",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "param('word') захватывает сегмент в текстовый ответ.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Дано: const { word } = c.req.param(); для маршрута /echo/:word/:n GET /echo/a/3. Объект равен?",
    "options": [
      "Только {\"word\":\"a\"}",
      "['a','3']",
      "undefined без ключей",
      "{\"word\":\"a\",\"n\":\"3\"}"
    ],
    "correctIndex": 3,
    "explanation": "param() без аргумента возвращает все захваченные параметры как объект.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Дано: middleware задаёт заголовок перед next(), а обработчик возвращает c.redirect('/x'). Предустановленный заголовок?",
    "options": [
      "Отбрасывается, потому что redirect строит свежий ответ без учёта контекста",
      "Вместо этого добавляется к запросу",
      "Всё равно применяется к ответу-редиректу, если не переопределён",
      "Вызывает дублирование Location"
    ],
    "correctIndex": 2,
    "explanation": "Предустановленные в Context заголовки объединяются в ответы helper, включая редиректы.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Дано: app.use(async (c,next)=>{ await next(); if (c.res.status===200) c.res.headers.append('X-Good','1') }). Обработчик возвращает 404 через c.json(...,404). X-Good?",
    "options": [
      "Присутствует, потому что next() завершился",
      "Отсутствует, потому что статус не 200",
      "Заменяет статус на 200",
      "Присутствует в запросе"
    ],
    "correctIndex": 1,
    "explanation": "Логика после next() может ветвиться по итоговому c.res.status.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Дано: обработчик возвращает next() после того, как более раннее upstream middleware уже ответило? На самом деле upstream middleware уже вернуло short-circuit ответ. Запустится ли обработчик?",
    "options": [
      "Нет, short-circuit предотвращает downstream-обработчики",
      "Да, next() в обработчике повторно входит в цепочку",
      "Только если обработчик — GET",
      "Дважды"
    ],
    "correctIndex": 0,
    "explanation": "Как только upstream возвращает Response без next(), downstream никогда не запускается.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Дано: маршрут '/items/:id{[0-9]+}' (ограниченный regex, на поддерживающем роутере) запрос /items/abc. Результат?",
    "options": [
      "Совпадает с id='abc'",
      "Совпадает с id undefined",
      "Ошибка паттерна с кодом 500",
      "Нет совпадения (уход в 404/другие маршруты), потому что 'abc' нарушает паттерн"
    ],
    "correctIndex": 3,
    "explanation": "Ограниченные паттерны должны удовлетворять ограничению сегмента, чтобы совпасть.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Дано: ситуация с fallback SmartRouter: возможность паттерна изначально не поддерживается RegExpRouter. Что делает SmartRouter?",
    "options": [
      "Отклоняет приложение при старте",
      "Молча снимает ограничение",
      "Выбирает роутер, поддерживающий паттерн (например, LinearRouter), чтобы маршруты работали",
      "Всегда падает"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter перебирает роутеры, чтобы все поддерживаемые паттерны оставались пригодными.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Дано: app.get('/dup', h1); app.get('/dup', h2); h1 вызывает await next() и больше ничего не возвращает. Обработчик, который обслужит запрос?",
    "options": [
      "Отправляется undefined-ответ h1",
      "h2 запускается после того, как h1 уступил через next(), и его ответ побеждает",
      "Тела обоих объединяются",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Вызов next() из обработчика продолжает к следующему подходящему обработчику.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Дано: async-обработчик ждёт вызова базы данных, затем c.json(data). Разделяют ли параллельные запросы переменные Context?",
    "options": [
      "Нет, у каждого запроса свой Context/переменные",
      "Да, c.var глобален",
      "Только если их задаёт middleware",
      "Async объединяет контексты"
    ],
    "correctIndex": 0,
    "explanation": "Контексты существуют на каждый запрос, поэтому параллельные await не могут перекрестно загрязнять переменные.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Дано: c.set('n', 1) в запросе A, обработчик запроса B читает c.get('n') без установки. Результат?",
    "options": [
      "1 утёк из A",
      "Исключение",
      "Строка 'n'",
      "undefined для B (хранилище ограничено запросом)"
    ],
    "correctIndex": 3,
    "explanation": "Переменные живут только в Context конкретного запроса.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Дано: регистр заголовка: клиент отправляет 'x-custom: v', обработчик вызывает c.req.header('X-Custom'). Результат?",
    "options": [
      "undefined, потому что регистр должен совпадать точно",
      "Ошибка",
      "'v' (имена заголовков нечувствительны к регистру)",
      "Объект заголовков"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers нормализуют имена без учёта регистра.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Дано: c.req.header('Missing') отсутствует. Результат?",
    "options": [
      "Гарантированная пустая строка ''",
      "undefined",
      "null",
      "Исключение"
    ],
    "correctIndex": 1,
    "explanation": "Отсутствующие заголовки через HonoRequest.header читаются как undefined.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Дано: POST с телом, уже потреблённым через await c.req.json() в middleware, обработчик также ждёт c.req.json(). Чего ожидать?",
    "options": [
      "Второе чтение, вероятно, завершится ошибкой/пустотой, потому что потоки потребляются один раз; вместо этого кешируйте/валидируйте",
      "Оба автоматически получат свежие разобранные копии",
      "Hono по умолчанию всегда клонирует тела",
      "Обработчик получит копию query"
    ],
    "correctIndex": 0,
    "explanation": "Тела запросов — потоки однократного потребления; validator/middleware должны сохранять разобранные результаты.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Дано: zValidator('json', schema) перед ручным await c.req.json() в обработчике. Рекомендуемое чтение в обработчике?",
    "options": [
      "Снова c.req.json() (всегда безопасно)",
      "Опять c.req.raw.text()",
      "c.env.body",
      "Типизированный результат c.req.valid('json'), а не повторный разбор"
    ],
    "correctIndex": 3,
    "explanation": "Валидаторы сохраняют разобранный ввод; valid() избегает повторного чтения потреблённых потоков.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Дано: validator('header', (v,c)=> v['x-token'] ? v : c.json({error:'no token'},401)). Отсутствующий заголовок даёт?",
    "options": [
      "200 с пустыми заголовками",
      "Обработчик запускается с undefined",
      "401 JSON от validator; обработчик пропускается",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Ручные validator по цели header блокируют обработчики так же, как другие цели.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Дано: validator по цели cookie проверяет наличие сессионной cookie. Что содержит c.req.valid('cookie')?",
    "options": [
      "Заголовки Set-Cookie ответа",
      "Разобранный объект cookie для обработчика после валидации",
      "Параметры запроса",
      "Автоматически пейлоад JWT"
    ],
    "correctIndex": 1,
    "explanation": "Cookie-валидаторы разбирают заголовок Cookie в значение цели.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Дано: схема z.object({ age: z.number().int() }) для query ?age=30 без coerce. Валидация?",
    "options": [
      "Не пройдёт (значения query — строки), если схема не приводит/не разбирает типов",
      "Пройдёт с числом автоматически",
      "Пройдёт со строкой, ошибочно типизированной как число (небезопасно)",
      "Пропускается для query"
    ],
    "correctIndex": 0,
    "explanation": "Строки запроса приходят как строки; используйте z.coerce.number(), когда нужны числа.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Дано: Standard Schema validator от Valibot используется через helper валидатора Hono. Паттерн чтения в обработчике?",
    "options": [
      "Новый API для каждой библиотеки",
      "Специфичный для valibot c.req.parse()",
      "Без типизации",
      "Тот же паттерн c.req.valid(target), что и у других validator"
    ],
    "correctIndex": 3,
    "explanation": "Единообразие Standard Schema означает единый паттерн интеграции, обращённый к Hono.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Дано: hc POST с { json: { name: 123 } }, где схема ожидает строковое name. Результат на этапе компиляции?",
    "options": [
      "Время выполнения молча преобразует в строку",
      "Клиент вместо этого отправляет query",
      "Ошибка типа в вызове клиента (а сервер вернёт 400 при обходе)",
      "Проверки нигде нет"
    ],
    "correctIndex": 2,
    "explanation": "RPC-выведение проверяет типы аргументов по схеме на этапе компиляции.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Дано: вызов hc GET с param: client.users[':id'].$get({ param: { id: '5' } }) концептуально обращается к?",
    "options": [
      "GET /users/:id буквально",
      "GET /users/5 (параметр пути подставлен)",
      "Query ?id=5",
      "JSON-телу {id:'5'}"
    ],
    "correctIndex": 1,
    "explanation": "RPC-клиенты кодируют аргументы param в сегменты пути URL.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Дано: обработчик сервера возвращает только c.json({ id: '1' }, 201). Типизированная успешная ветвь hc для 200?",
    "options": [
      "Нет формы успешного 200; вывод специализирует ответ 201",
      "Форма 200 существует по умолчанию",
      "201 трактуется как ошибка (вне семантики ok=false)",
      "Тип успеха — any"
    ],
    "correctIndex": 0,
    "explanation": "Возвраты c.json с конкретным статусом питают дискриминированную типизацию ответов hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Дано: в монорепозитории strict:false у клиента в tsconfig, а у сервера strict:true. Влияние на рекомендации RPC?",
    "options": [
      "Нет никакого эффекта",
      "Сервер отклоняет клиента во время выполнения",
      "Типы намеренно безопасно становятся any",
      "Выведение типов может ухудшиться/не совпасть; рекомендуется strict с обеих сторон"
    ],
    "correctIndex": 3,
    "explanation": "Различия в строгости ослабляют буквальное выведение между пакетами.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Дано: import type { AppType } from '../../server' в сборке клиентского бандла. Включается ли код серверных обработчиков?",
    "options": [
      "Да, весь сервер в бандле",
      "Только маршруты в бандле",
      "Нет, импорты только типов стираются на этапе компиляции",
      "Validator выполняются на клиенте из импорта"
    ],
    "correctIndex": 2,
    "explanation": "import type не несёт runtime-нагрузки в клиентские бандлы.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Дано: app.request('/protected', { headers: { Authorization: 'Bearer good' } }) с jwt middleware, ожидающим секрет HS256 через env в тесте. Что нужно для настройки?",
    "options": [
      "Настоящий production-секрет автоматически",
      "Передать секрет в мокированном env (3-й аргумент) или настроить middleware тестовым секретом, чтобы проверка пройшла",
      "Слушающий сервер",
      "Подпись токена в обработчике"
    ],
    "correctIndex": 1,
    "explanation": "В тестах следует внедрять детерминированные секреты через опции env/middleware.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "jwt"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Дано: тест утверждает (await app.request('/x')).status === 201 для маршрута создания. Отсутствующий Content-Type в JSON POST в этом тесте, вероятнее всего, вызовет?",
    "options": [
      "400/ошибку валидации вместо 201, что выявит ошибку настройки теста",
      "201 в любом случае, потому что разбор игнорирует content type",
      "Падение раннера с 500",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Разбор цели json нуждается в корректном заголовке в тестах так же, как в реальных вызовах fetch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Дано: вызов testClient возвращает res с ok false для 422. Типизированный способ прочитать ошибку?",
    "options": [
      "await res.json() всегда типизирован как успех",
      "Предполагать исключение",
      "Читать c.var",
      "Разветвить по res.ok/статусу, затем прочитать JSON ошибки, типизированный типами возврата сервера"
    ],
    "correctIndex": 3,
    "explanation": "RPC union-типы разделяют успешные и ошибочные ответы для безопасного сужения.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Дано: fake env, переданный в app.request, не содержит KV binding, ожидаемый обработчиком (c.env.KV.get). Обработчик?",
    "options": [
      "Hono автоматически создаёт KV",
      "Возвращает пустую строку",
      "Выбрасывает TypeError, перехватываемый onError/500, если тест не предоставит stub binding",
      "Пропускает обработчик"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики предполагают, что binding существуют; тесты должны подделывать используемую форму env.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Дано: обработчик ошибок: app.onError((err,c)=> c.json({ message: err.message }, 500)). Обработчик выбрасывает HTTPException(400,'bad input') — пользовательский обработчик безусловно?",
    "options": [
      "Статус HTTPException всегда сохраняется через пользовательский обработчик",
      "Навязывает форму 500, если обработчик не различает HTTPException (уважая err.status)",
      "Пользовательский обработчик обходится для HTTPException",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательский onError сам должен уважать HTTPException, например через getResponse()/status, иначе он маскирует семантику 4xx.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Дано: onError: (err,c)=> err.getResponse() для HTTPException(403,{message:'No'}). Что получит клиент?",
    "options": [
      "Ответ 403, определённый исключением",
      "Общий 500",
      "Эхо 200",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "getResponse отрисовывает собственные статус/тело/заголовки исключения.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Дано: выброшен обычный Error('db down') при стандартной обработке (без onError). Что увидит клиент?",
    "options": [
      "Сообщение об ошибке как 200",
      "404",
      "HTML со стеком вызовов",
      "Ответ 500 (детали по умолчанию безопасно не эхом отдаются)"
    ],
    "correctIndex": 3,
    "explanation": "Необработанные ошибки становятся общими 500 вне пользовательских обработчиков ошибок.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Дано: notFound возвращает c.json({error:'missing'},404), а RPC-клиент обращается к неизвестному маршруту. Что получит клиент?",
    "options": [
      "Ошибка компиляции во время выполнения",
      "Выброшенный TypeError",
      "404 JSON, читаемый из ответа (вне отсутствия маршрута на этапе компиляции)",
      "Редирект"
    ],
    "correctIndex": 2,
    "explanation": "Неизвестные URL — это runtime HTTP-результаты даже при типизированных клиентах.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Дано: CORS preflight OPTIONS с Access-Control-Request-Method: POST и зарегистрированным cors(), но без маршрута app.options. Кто обрабатывает?",
    "options": [
      "404, потому что нет маршрута OPTIONS",
      "CORS middleware перехватывает preflight до маршрутизации",
      "Запускается обработчик POST",
      "Запускается обработчик GET"
    ],
    "correctIndex": 1,
    "explanation": "CORS middleware само отвечает на preflight для настроенных origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Дано: cors({ origin: ['https://a.example','https://b.example'] }) запрос с b.example. Allow-Origin?",
    "options": [
      "https://b.example эхом, если разрешён",
      "Всегда '*'",
      "Первая запись массива независимо от origin запроса",
      "Отсутствует"
    ],
    "correctIndex": 0,
    "explanation": "Origin-массивы отражают совпадающий origin запроса.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Дано: secureHeaders({ contentSecurityPolicy: \"default-src 'self'\" }). Заголовок CSP в ответе равен?",
    "options": [
      "Нет CSP, потому что опция отключает всё",
      "Всегда отправляются два конфликтующих заголовка CSP",
      "Set-Cookie",
      "Настроенное значение CSP (переопределяющее/объединяющее стандартный набор)"
    ],
    "correctIndex": 3,
    "explanation": "Опции по заголовкам настраивают стандартный набор защитных заголовков.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Дано: запрос с Authorization Basic base64('user:wrong') к basicAuth, ожидающему правильный пароль. Результат?",
    "options": [
      "200",
      "403 с пейлоадом",
      "401 (verify callback вернул false)",
      "Постоянная блокировка"
    ],
    "correctIndex": 2,
    "explanation": "Basic auth отклоняет несовпадающие учётные данные без состояния для каждого запроса.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Дано: bearer-токен только в нестандартном пользовательском заголовке, а не в Authorization. Что по умолчанию читает bearerAuth?",
    "options": [
      "Любой заголовок, содержащий токен",
      "По умолчанию Authorization: Bearer, поэтому один пользовательский заголовок без другой настройки не пройдёт",
      "Автоматически cookie",
      "Query-токен"
    ],
    "correctIndex": 1,
    "explanation": "Соглашения Bearer сосредоточены на заголовке Authorization.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Дано: jwt({ secret, alg: 'HS256' }), но токен подписан RS256 приватным ключом. Проверка?",
    "options": [
      "Не проходит проверки алгоритма/подписи; не принимайте путаницу алгоритмов",
      "Проходит, потому что секрет проверяет любой alg",
      "Автоматически обновляется до RS256",
      "Обработчик в любом случае получает пейлоад"
    ],
    "correctIndex": 0,
    "explanation": "Фиксация alg предотвращает принятие через путаницу алгоритмов.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Дано: обработчик логина подписывает токен res, затем клиент сохраняет его в httpOnly cookie через setCookie. Что читает последующая настройка jwt cookie?",
    "options": [
      "Всегда строку запроса",
      "LocalStorage на сервере",
      "c.env cookie",
      "Названную cookie с токеном, проверенную jwt middleware при заданной опции cookie"
    ],
    "correctIndex": 3,
    "explanation": "Потоки JWT на cookie объединяют setCookie при логине с проверкой jwt cookie.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Дано: сессионная cookie задана без httpOnly. Риск?",
    "options": [
      "Браузеры никогда не отправят cookie",
      "Сервер не сможет её разобрать",
      "JavaScript/XSS может прочитать cookie, ослабляя стойкость к краже сессии",
      "Она молча становится JWT"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly предотвращает доступ скриптов к сессионным cookie как эшелонированную защиту.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Дано: сессионная cookie SameSite=Strict при межсайтовом top-level POST callback. Поведение браузера?",
    "options": [
      "Отправляется всегда",
      "Cookie не отправляется при межсайтовом POST, поэтому потоки, которым она нужна, должны проектироваться с учётом этого",
      "Блокируется сервером Hono",
      "Преобразуется в Bearer"
    ],
    "correctIndex": 1,
    "explanation": "SameSite управляет отправкой браузером — ключевой рычаг проектирования CSRF/сессий.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Дано: потоковый обработчик медленно пишет chunk, а logger middleware зарегистрировано первым. Длительность у logger?",
    "options": [
      "Отражает время завершённого потокового ответа (семантика обёртки)",
      "Логирует только перед первым chunk с гарантированным 200",
      "Пропускает потоковые маршруты",
      "По умолчанию логирует каждый chunk отдельно"
    ],
    "correctIndex": 0,
    "explanation": "Внешнее middleware измеряет до завершения downstream-ответа.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Дано: ReadableStream-ответ возвращается напрямую (new Response(stream)) из обработчика без helper. Правки заголовков middleware после next()?",
    "options": [
      "Невозможны после того, как тело стало потоком",
      "Требуют возврата вместо этого c.text",
      "Заголовки заморожены при возврате обработчика до возобновления middleware",
      "Всё ещё возможны через добавление в c.res.headers после next() в upstream middleware"
    ],
    "correctIndex": 3,
    "explanation": "Middleware возобновляется после того, как downstream вернул объект Response, несмотря на потоковое тело.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Дано: fetch-клиент отключается посреди SSE. Серверный исполнитель, ждущий долгого queue.pop(), должен?",
    "options": [
      "Продолжать pop бесконечно",
      "Вызвать process.exit",
      "Соревноваться с abort-сигналом, чтобы выйти и отписаться, а не висеть навсегда",
      "Выбросить HTTPException клиенту"
    ],
    "correctIndex": 2,
    "explanation": "Abort-aware продюсеры очищают подписки при отключении.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Дано: new Hono().get('/a', ...).get('/b', ...) присвоено const app БЕЗ export type. hc<typeof app> с базой '/api'. Пути вызовов?",
    "options": [
      "'/a' с игнорированием базы",
      "'/api/a' и '/api/b', разрешённые из базы плюс пути маршрутов",
      "Корень origin сервера отбрасывается",
      "Двойные слэши гарантированно делают недействительным"
    ],
    "correctIndex": 1,
    "explanation": "hc соединяет базовый URL с путями маршрутов во время выполнения.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Дано: маршрут '/orgs/:orgId/users/:userId' ключи объекта param в обработчике равны?",
    "options": [
      "{ orgId, userId } — буквальные имена из паттерна",
      "{ org, user }",
      "{ '0':..., '1':... }",
      "Именование в стиле query"
    ],
    "correctIndex": 0,
    "explanation": "Много-параметровые паттерны предоставляют каждое объявленное имя.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Дано: глобальная регистрация в стиле app.use('*', middleware) (где паттерн поддерживается). Область охвата?",
    "options": [
      "Только буквально путь '*'",
      "Только статические файлы",
      "Нет маршрутов",
      "Все маршруты (catch-all паттерн)"
    ],
    "correctIndex": 3,
    "explanation": "Catch-all паттерн middleware применяется ко всему приложению.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Дано: createFactory используется для экспорта обработчика: const { createHandlers } = createFactory<Env>(); createHandlers(...). Выгода?",
    "options": [
      "Runtime-магия регистрации маршрутов",
      "Автоматическая валидация",
      "Обработчики типизированы по Env без перестройки generic приложения в каждом файле",
      "Запуск сервера"
    ],
    "correctIndex": 2,
    "explanation": "Фабрики централизуют типизацию Env для модулей обработчиков/middleware.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Дано: PrettyJSON плюс c.json в разработке. Тело по сети — JSON с отступами; рекомендация для production?",
    "options": [
      "Всегда включать pretty для API",
      "Опускать pretty-printing ради компактных пейлоадов/трафика",
      "Он валидирует вывод",
      "Он сжимает"
    ],
    "correctIndex": 1,
    "explanation": "Pretty JSON — помощь для читаемости, а не необходимость по умолчанию в production.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Дано: helper согласования языка читает Accept-Language. Из чего обработчик локализует?",
    "options": [
      "Согласованное значение языка/разобранный список, предоставленный helper/middleware",
      "Неявного параметра пути",
      "Всегда claim JWT",
      "Всегда c.env"
    ],
    "correctIndex": 0,
    "explanation": "Language helper разбирают предпочтения браузера для выбора локализации.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Дано: путаница с настройкой активов/статики Workers: только export default app, нет статического обработчика, GET /favicon.ico. Результат?",
    "options": [
      "Hono автоматически отдаёт ./public в Workers",
      "Node fs читает файлы",
      "Маршрут /* автоматически отдаёт файлы",
      "404/notFound, если не настроена интеграция Workers assets/статики"
    ],
    "correctIndex": 3,
    "explanation": "Отдача статики зависит от платформы/адаптера, а не является магией ядра Hono в Workers.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  }
];
