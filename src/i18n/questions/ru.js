// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Когда запрос /users/new могут обработать и /users/new, и /users/:id, какой обработчик запустится?",
    "options": [
      "Обработчик :id, потому что параметры проверяются первыми",
      "Ни один; Hono выдаёт ошибку конфликта маршрутов",
      "Статический обработчик /users/new, потому что буквальный сегмент специфичнее параметра",
      "Тот обработчик, который был зарегистрирован вторым, независимо от шаблона"
    ],
    "correctIndex": 2,
    "explanation": "Маршрутизаторы предпочитают более специфичный статический сегмент именованному параметру, поэтому для этого точного пути выигрывает /users/new. Обработчик :id по-прежнему обслуживает значения вроде /users/42.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Что происходит со значениями, сохранёнными через c.set('key', value), когда обработчик завершает работу?",
    "options": [
      "Они остаются в глобальной карте на всё время жизни процесса приложения",
      "Они отбрасываются вместе с контекстом запроса и не передаются следующему запросу",
      "Они автоматически записываются в cookie",
      "По умолчанию они сохраняются в адаптере сессии"
    ],
    "correctIndex": 1,
    "explanation": "Переменные контекста живут только один цикл запрос/ответ. Следующий запрос получает новый Context, поэтому c.set не может переносить данные между параллельными или последовательными запросами.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Почему middleware, которому не нужно тело, должно избегать чтения его через await c.req.json() или c.req.text()?",
    "options": [
      "Чтение тела заставляет Hono переключиться на HTTP/2",
      "Валидаторы отказываются работать после любого middleware",
      "Это автоматически сжимает ответ",
      "Тело запроса — поток, который обычно можно прочитать только один раз, поэтому последующие обработчики или валидаторы могут получить пустое или нарушенное тело"
    ],
    "correctIndex": 3,
    "explanation": "Исходное тело Fetch — это одноразовый поток. Если middleware прочитает его без кэширования, это может лишить последующие валидаторы и обработчики, которым тоже нужно разобрать тело.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Должен ли обработчик Hono быть асинхронной функцией?",
    "options": [
      "Да, обработчики всегда должны возвращать Promise",
      "Нет, синхронный обработчик, возвращающий Response (например, через c.text()), допустим; async нужен, только когда обработчик что-то ждёт",
      "Синхронные обработчики отклоняются RegExpRouter",
      "Синхронными могут быть только middleware"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики Hono получают Context и возвращают Response. Обычная синхронная функция, возвращающая c.json(...) или c.text(...), корректна; async/await нужен обработчикам, выполняющим асинхронную работу.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Как обработчик может прочитать полный URL запроса и отдельно путь (pathname)?",
    "options": [
      "c.req.url даёт полный URL, а c.req.path — путь",
      "c.req.rawPath() даёт URL, а c.req.url — только строку запроса",
      "Полный URL может показать только c.req.query()",
      "Полный URL доступен только через c.env"
    ],
    "correctIndex": 0,
    "explanation": "HonoRequest предоставляет url для полного URL (включая строку запроса) и path для части пути, что удобно для логирования и проверок пути без ручного разбора.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "В хуке zValidator что сообщает свойство success аргумента result?",
    "options": [
      "Бросила ли сама функция хука исключение",
      "Успела ли запись в базу данных",
      "Успешен ли разбор по схеме, поэтому можно ветвиться по result.data и result.error и вернуть свой ответ",
      "Авторизован ли клиент"
    ],
    "correctIndex": 2,
    "explanation": "Хук получает результат Standard Schema: при успехе вы получаете разобранные данные, при неудаче — ошибки, которые можно превратить в свой статус и тело вместо стандартного неуспешного ответа.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Для чего RPC-клиенту метод hc $url?",
    "options": [
      "Он строит URL запроса для маршрута, не отправляя запрос, что полезно для ссылок, перенаправлений или отладки",
      "Он загружает файл на сервер",
      "Он удаляет маршрут с сервера",
      "Он возвращает документ OpenAPI сервера"
    ],
    "correctIndex": 0,
    "explanation": "$url компонует типизированный путь (включая параметры) в строку URL чисто на клиенте. Fetch не выполняется, поэтому метод подходит для генерации ссылок или общего канонического адреса.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Почему `import type { AppType }` из серверного модуля не подтягивает код серверных обработчиков в клиентский бандл?",
    "options": [
      "Импорты только типов стираются при компиляции, поэтому используется только информация о типах и код сервера не попадает в вывод",
      "Импорты appType лениво загружаются из CDN во время выполнения",
      "Банды всегда встраивают импорты типов как JavaScript",
      "Hono переписывает импорты типов в вызовы fetch"
    ],
    "correctIndex": 3,
    "explanation": "Импорты только типов существуют исключительно для компилятора и стираются из сгенерированного JavaScript. Клиент hc во время выполнения только выполняет вызовы fetch, поэтому реализации серверных обработчиков никогда не попадают в клиентский код.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Какой заголовок должен сопровождать ответ 401, чтобы запросить Bearer-учётные данные?",
    "options": [
      "WWW-Authenticate: Bearer realm=\"api\" (или подобный), сообщающий клиенту, какая схема аутентификации не прошла",
      "Set-Cookie, принудительно создающий новую сессию",
      "Allow: GET, POST only",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 0,
    "explanation": "Схемы 401 в стиле RFC включают WWW-Authenticate, чтобы клиенты и браузеры знали ожидаемую схему. Это дополняет код статуса; само по себе оно никого не аутентифицирует.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Почему проверка JWT должна использовать алгоритм и секрет, настроенные на сервере, а не доверять alg из заголовка токена?",
    "options": [
      "Потому что заголовок — это JSON в кодировке base64url и потому «зашифрован»",
      "Потому что токены никогда не содержат поля alg",
      "Путаница алгоритмов (например, замена подписанного токена на alg none или несоответствие асимметричного/симметричного алгоритма) не должна позволять атакующему выбирать метод проверки",
      "Потому что Hono игнорирует подписи, когда alg отсутствует"
    ],
    "correctIndex": 2,
    "explanation": "Сервер сам решает, какие алгоритмы он принимает, и проверяет подпись своим секретом/ключом. Доверие заголовку alg, контролируемому атакующим, — это классическая уязвимость путаницы алгоритмов JWT.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Что регулирует опция CORS exposeHeaders?",
    "options": [
      "Какие заголовки запроса сервер принимает",
      "Какие заголовки ответа браузеры могут показать JavaScript при кросс-ориджинном ответе, через Access-Control-Expose-Headers",
      "Каким ориджинам разрешено отправлять cookie",
      "Максимальное время кэширования preflight"
    ],
    "correctIndex": 1,
    "explanation": "По умолчанию кросс-ориджинный JavaScript может читать только небольшой набор простых заголовков ответа. exposeHeaders перечисляет дополнительные имена заголовков (например, свой заголовок общего числа для пагинации), которые браузер может показать скрипту.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Что возвращает getCookie(c, 'name'), когда клиент не отправлял такую cookie?",
    "options": [
      "Пустую строку, безопасную для использования как идентификатор сессии",
      "Бросает TypeError, который должен обработать onError",
      "undefined, поэтому обработчики должны считать отсутствующую cookie отсутствующей, а не присутствующим пустым значением",
      "Буквальную строку 'undefined'"
    ],
    "correctIndex": 2,
    "explanation": "Помощники cookie возвращают undefined для отсутствующей cookie. Код сессии должен проверять этот случай, прежде чем доверять значению или сравнивать его.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "При записи SSE через streamSSE что writeSSE({ event, id, data }) помещает в поток?",
    "options": [
      "Тело JSON с этими полями в виде HTTP-заголовков",
      "Ничего до возврата обработчика, затем один JSON-ответ",
      "Заголовки, завершающие поток после каждого события",
      "Именованные поля SSE (event:, id:, data:), отформатированные как фрагмент text/event-stream для этого события"
    ],
    "correctIndex": 3,
    "explanation": "writeSSE сериализует поля в текстовый формат server-sent-events, позволяя клиентам EventSource диспетчеризировать по имени события и отслеживать id последнего события для переподключения.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Что нужно помощнику serveStatic адаптера Node, чтобы отдавать файлы?",
    "options": [
      "Настройка root/файловой системы, указывающая, где лежат файлы, потому что у ядра Hono нет собственного доступа к файловой системе",
      "Секрет JWT в c.env",
      "Экземпляр RegExpRouter",
      "Разрешение вызывать app.request из браузера"
    ],
    "correctIndex": 0,
    "explanation": "Отдача статических файлов — обязанность адаптера: помощник Node отображает URL на файлы под настроенным корнем. Ядро Hono только маршрутизирует; само по себе оно не читает диск.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "В чём смысл небольших компонуемых встроенных пакетов middleware Hono (logger, cors, etag и подобных)?",
    "options": [
      "Они заменяют необходимость в любом коде приложения",
      "Они все запускаются, даже если не зарегистрированы",
      "Они позволяют подключать только нужное поведение (сохраняя бандлы маленькими), а не импортировать одно монолитное ядро фреймворка",
      "Они предоставляются RPC-клиентом, а не сервером"
    ],
    "correctIndex": 2,
    "explanation": "Каждый помощник — это крошечное middleware, которое вы регистрируете явно. Так ядро остаётся облегчённым, и вы не платите за бандл/время выполнения для функций, которые приложению не нужны.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Как app.route('/api', subApp) соединяет пути, когда подприложение определяет '/' или '/items'?",
    "options": [
      "Пути подприложения добавляются под префиксом, а '/' в подприложении обслуживает саму точку монтирования (/api)",
      "Префикс игнорируется, если подприложение не вызывает basePath",
      "Пути соединяются с двойным слэшем буквально",
      "После слияния выживает только корневой маршрут подприложения"
    ],
    "correctIndex": 0,
    "explanation": "app.route монтирует подприложение под данным префиксом: его '/' становится путём префикса, а '/items' — '/api/items'. Так модули компонуются без дублирования префиксов.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Как ETag помогает повторному GET-запросу экономить трафик?",
    "options": [
      "Он сжимает тело gzip",
      "Он сохраняет тело ответа в IndexedDB",
      "Клиент отправляет If-None-Match с сохранённым тегом, и сервер может ответить 304 Not Modified без тела, если тег всё ещё совпадает",
      "Он всегда автоматически ставит далёкий Cache-Control"
    ],
    "correctIndex": 2,
    "explanation": "Middleware etag проставляет в ответ тег, выведенный из тела. При совпадающем If-None-Match сервер отвечает 304 и не отправляет полезную нагрузку повторно.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "В JSX Hono чем различаются строчные теги и имена с заглавной буквы?",
    "options": [
      "Имена с заглавной буквы считаются HTML-элементами, а строчные — компонентами",
      "Оба одинаковы; регистр в JSX никогда не важен",
      "Строчные имена становятся встроенными HTML-элементами, а идентификаторы с заглавной буквы считаются компонентами (функциями/подобными классам рендерерами), вызываемыми с props",
      "Имена с заглавной буквы — только CSS-классы"
    ],
    "correctIndex": 2,
    "explanation": "Как и в JSX в целом, <div> — это встроенный элемент, а <Widget> — ссылка на компонент. Рантайм JSX Hono превращает оба в HTML на сервере при рендере через c.html.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "В app.request('/path', init) что такое второй аргумент и каков его метод по умолчанию?",
    "options": [
      "Полное приложение Hono для слияния; метод по умолчанию POST",
      "Объект RequestInit; при отсутствии method по умолчанию GET",
      "Значение cookie; метод по умолчанию DELETE",
      "Объект окружения; метод по умолчанию PUT"
    ],
    "correctIndex": 1,
    "explanation": "app.request(path, init) зеркалит RequestInit из fetch: вы задаёте method, headers и body по необходимости. Полное отсутствие init выполняет GET, что подходит для простых тестов маршрутов.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Как HTTPException может нести полностью свой ответ (тело), сохраняя свой статус?",
    "options": [
      "Передать { res: new Response(...) } (или Response) при создании исключения, чтобы getResponse()/обработка по умолчанию использовали этот ответ",
      "Выставить c.status(500) после выбрасывания; исключение проглатывается",
      "Вернуть исключение из хука валидатора",
      "Прикрепить тело к c.env"
    ],
    "correctIndex": 0,
    "explanation": "HTTPException принимает опцию res; при её наличии именно этот Response отправляется (по-прежнему в рамках обработки статуса исключения), что позволяет отдавать HTML или тела в форме problem для ошибок.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что new Hono().basePath('/api') меняет для маршрутов, зарегистрированных в этом приложении?",
    "options": [
      "Это отменяет необходимость в монтировании через app.route",
      "Это добавляет префикс /api к маршрутам, определяемым далее в этом приложении, чтобы обработчики можно было писать без повторения префикса",
      "Это меняет порт сервера на 8080",
      "Это автоматически добавляет middleware CORS"
    ],
    "correctIndex": 1,
    "explanation": "basePath задаёт префикс для экземпляра приложения: app.get('/items') затем обслуживает /api/items. Большие многокомпонентные приложения часто предпочитают монтирование через app.route, но basePath — это внутриприложенческий ярлык.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "В чём разница между c.req (HonoRequest) и c.req.raw?",
    "options": [
      "c.req.raw — это разобранное тело JSON; c.req — путь",
      "c.req — Response; c.req.raw — Request",
      "c.req.path возвращает исходный поток, а c.req.raw — заголовки",
      "c.req — это обёртка Hono (помощники param/query/header, valid()); c.req.raw — подлежащий стандартный объект Request"
    ],
    "correctIndex": 3,
    "explanation": "HonoRequest накладывает удобные аксессоры поверх Fetch Request. Переход к .raw даёт родной Request (его поток тела, clone(), signal и т. д.), когда помощника не хватает.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Что такое «луковичная» форма исполнения middleware в Hono?",
    "options": [
      "Middleware выполняется только в обратном порядке регистрации",
      "Всё middleware выполняется до маршрутизации, и ничего — после",
      "Каждое middleware может выполнять работу до await next(), затем выполняются последующие middleware/обработчики, затем middleware возобновляет работу после await next()",
      "Middleware выполняется клиентом, никогда — сервером"
    ],
    "correctIndex": 2,
    "explanation": "await next() — это шарнир: код до него выполняется на входе, далее идёт downstream, а код после него — на выходе, поэтому более позднее middleware всё ещё может оформить ответ.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Может ли обработчик быть асинхронной стрелковой функцией, которая ждёт вызов базы данных и затем возвращает c.json(rows)?",
    "options": [
      "Нет, ожидание внутри обработчика требует вместо этого колбэка",
      "Да; Hono ждёт промисы обработчиков перед завершением Response, что является обычным паттерном для обработчиков, ограниченных вводом-выводом",
      "Асинхронные обработчики работают только на Node.js, никогда — на Workers",
      "Асинхронные обработчики всё равно должны вручную вызывать c.res.send()"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики могут быть синхронными или асинхронными; Hono разрешает возвращённый промис в Response. Работа с базой данных и fetch внутри асинхронных обработчиков — стандартное использование на каждом поддерживаемом рантайме.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Когда обработчику следует читать тело через c.req.text() вместо c.req.json()?",
    "options": [
      "Никогда; text() только для SSE",
      "Только для GET-запросов без тела",
      "text() кодирует тело в base64 для JWT",
      "Когда полезная нагрузка — обычный текст или данные формы, а не JSON, поэтому вы получаете исходную строку без ошибок разбора JSON"
    ],
    "correctIndex": 3,
    "explanation": "json() разбирает и бросает исключение на не-JSON. text() возвращает декодированную строку для полезной нагрузки вебхуков, текстовых сообщений или тел, которые вы намерены разобрать/захешировать сами.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Что возвращает c.get('key'), когда ни одно middleware не установило этот ключ для этого запроса?",
    "options": [
      "undefined, показывая, что значение никогда не сохранялось для этого запроса",
      "Строку 'undefined'",
      "Пустое приложение Hono",
      "Бросает исключение, если Variables не объявляет ключ"
    ],
    "correctIndex": 0,
    "explanation": "Неустановленные переменные читаются как undefined во время выполнения, даже если тип Variables обещает форму. Обработчики всё равно должны защищать значения, зависящие от того, что ранее выполнилось middleware.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Чем app.use('/api/*', mw) отличается от app.use(mw) в Hono?",
    "options": [
      "Форма с путём регистрирует middleware только для совпадающих путей, а голая форма применяется к каждому маршруту",
      "Оба идентичны; пути для middleware игнорируются",
      "Форма с путём применяется только после выполнения обработчика",
      "Голая форма регистрирует middleware вместо этого как обработчик маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Middleware с областью пути участвует только тогда, когда путь запроса совпадает с его шаблоном. Глобальный app.use(mw) применяется ко всему приложению, поэтому область — это способ держать аутентификацию или логирование подальше от публичных маршрутов.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Какие аргументы получает завершающий обработчик маршрута по сравнению с middleware?",
    "options": [
      "Обработчики получают (c, next) и должны вызвать next() для завершения",
      "Обработчики получают только Context; колбэк next — это концепция middleware для делегирования downstream",
      "Обработчики получают исходную пару Node req/res",
      "Обработчики не получают аргументов и читают глобальный контекст"
    ],
    "correctIndex": 1,
    "explanation": "Задача обработчика — создать Response, поэтому его сигнатура по сути (c). Middleware дополнительно получает next, чтобы вызвать остаток цепочки до или после своей работы.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Что возвращает c.req.query() при вызове без аргумента?",
    "options": [
      "Полную строку URL",
      "Всегда undefined",
      "Объект со всеми параметрами строки запроса (первое значение на ключ)",
      "Response с эхом строки запроса"
    ],
    "correctIndex": 2,
    "explanation": "Без ключа query() возвращает весь разобранный объект строки запроса, что удобно для логирования или пересылки. Используйте queries(key), когда важны повторяющиеся ключи, и query(key) — для одного значения.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Если схема Zod использует z.coerce.number() для значения строки запроса, что обработчик видит через c.req.valid('query')?",
    "options": [
      "Исходную строку, потому что валидаторы никогда не меняют значения",
      "Число, потому что приведение преобразует строку запроса при разборе, прежде чем обработчик её прочитает",
      "Всё равно строку, но TypeScript врёт о типе",
      "Значение отбрасывается, если клиент не отправляет JSON"
    ],
    "correctIndex": 1,
    "explanation": "Значения строки запроса и параметров приходят строками; coerce преобразует их в схеме. Затем обработчик читает приведённое типизированное значение через valid(), а не исходную строку на проводе.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Как клиент hc отображает имя RPC-метода вроде client.posts.$post в HTTP-вызов?",
    "options": [
      "$post выполняет POST к маршруту /posts, выведенному из типа приложения сервера",
      "$post всегда отправляет GET, потому что $-методы только для чтения",
      "$post открывает WebSocket к маршруту",
      "Суффикс $ игнорируется, а метод берётся из тела JSON"
    ],
    "correctIndex": 0,
    "explanation": "Глаголы с префиксом $ зеркалят HTTP-методы: $get, $post, $put, $delete и так далее отправляют запросы к соответствующим типизированным маршрутам и возвращают результат в форме Response.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Что createMiddleware<E>() из hono/factory добавляет сверх обычной функции (c, next) => {}?",
    "options": [
      "Это автоматически преобразует middleware в обработчик маршрута",
      "Ничего во время выполнения; это типизирует Env middleware (Variables/Bindings), поэтому c.get/c.set/c.env проверяются",
      "Это глобально регистрирует middleware в каждом приложении",
      "Это отключает строгую проверку TypeScript внутри middleware"
    ],
    "correctIndex": 1,
    "explanation": "createMiddleware — помощник типизации: вы задаёте Env один раз при создании middleware, и внутри него Context правильно типизирован без приведений в каждом месте использования.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что колбэк verify basicAuth получает в Hono?",
    "options": [
      "Исходный заголовок Authorization и Response",
      "Только захешированный пароль, хранящийся в базе данных",
      "Имя пользователя и пароль, декодированные из учётных данных Basic, плюс Context, и возвращает, принимаются ли они",
      "JWT и настроенный секрет"
    ],
    "correctIndex": 2,
    "explanation": "basicAuth декодирует 'Basic base64(user:pass)' и делегирует решение принять/отклонить вашему колбэку verify (username, password, c). Возврат false создаёт задачу 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Какие данные обычно живут в полезной нагрузке JWT, обрабатываемой jwt middleware Hono?",
    "options": [
      "Стандартные утверждения вроде sub, exp и iss, плюс пользовательские утверждения, которые вы подписали, читаемые после проверки через c.get('jwtPayload')",
      "Приватный ключ подписи сервера",
      "Зашифрованные тела запросов",
      "Только HMAC пароля"
    ],
    "correctIndex": 0,
    "explanation": "Полезная нагрузка — это подписанный (не зашифрованный) JSON с утверждениями. После того как jwt middleware проверит подпись и срок действия, обработчики читают утверждения вроде sub из jwtPayload.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Что регулирует опция CORS maxAge?",
    "options": [
      "Как долго браузеры могут кэшировать результат preflight (Access-Control-Max-Age), прежде чем спрашивать снова",
      "Максимальный размер тела ответа",
      "Как долго JWT остаётся действительным",
      "Время жизни значения etag"
    ],
    "correctIndex": 0,
    "explanation": "maxAge говорит браузерам, как долго переиспользовать успешный preflight, сокращая раунды OPTIONS. Слишком большое значение может дольше нужного сохранять устаревшие разрешения.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "При истечении cookie через deleteCookie почему путь должен совпадать с путём, использованным при её установке?",
    "options": [
      "Браузеры индексируют cookie по имени+пути (и домену), поэтому истёкшая cookie с другим путём может не удалить исходную",
      "deleteCookie полностью игнорирует атрибуты",
      "Путь важен только для защищённых cookie",
      "Несовпадающий путь превращает cookie в сессионную"
    ],
    "correctIndex": 0,
    "explanation": "Удаление работает отправкой той же cookie с именем/путём/доменом и истёкшей датой. Если путь при выходе отличается от пути при входе, браузер сохранит вторую, всё ещё действительную cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Для чего нужен колбэк onAbort в стриминговых помощниках Hono?",
    "options": [
      "Чтобы автоматически перезапустить поток после ошибки",
      "Чтобы узнать об отключении клиента, чтобы производитель мог прекратить генерацию событий и выполнить очистку",
      "Чтобы сжимать каждый фрагмент перед отправкой",
      "Чтобы задать интервал heartbeat для SSE"
    ],
    "correctIndex": 1,
    "explanation": "Потоки живут дольше исходного ответа, поэтому важно обнаруживать отключение: onAbort позволяет отменить таймеры, отписаться от очередей и прекратить работу, которую никто не получит.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что должен предоставить адаптер, чтобы рантайм без веб-стандартов, такой как Node.js, мог запустить приложение Hono?",
    "options": [
      "Мост, который создаёт стандартные объекты Request из родных запросов рантайма, вызывает app.fetch и записывает возвращённый Response обратно родным способом",
      "Переписывание каждого обработчика в middleware Express",
      "Реализацию браузерного DOM",
      "Собственный рантайм JSX вместо hono/jsx"
    ],
    "correctIndex": 0,
    "explanation": "Приложения Hono говорят на Fetch Request/Response. @hono/node-server (и подобные адаптеры) переводят между Node http req/res и этими стандартными объектами, вызывая app.fetch между ними.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Почему построение на веб-стандартах делает одно и то же приложение Hono переносимым между Workers, Bun, Deno и адаптерами Node?",
    "options": [
      "Потому что все эти рантаймы реализуют совместимую обработку fetch Request/Response, которую потребляет app.fetch",
      "Потому что Hono сам себя транспилирует под каждый рантайм при запуске",
      "Потому что обработчики везде используют глобальные переменные конкретного рантайма",
      "Потому что RPC-клиент встраивает сервер в каждый рантайм"
    ],
    "correctIndex": 0,
    "explanation": "Переносимость происходит из общего интерфейса: если рантайм может передать app.fetch Request и принять Response, те же маршруты работают там. Адаптеры лишь заполняют пробелы, где рантайму не хватает родного сервера.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Когда подприложение, смонтированное через app.route, имеет собственное middleware app.use, на какие запросы оно влияет?",
    "options": [
      "На каждый маршрут всего составленного приложения",
      "Только на запросы, обрабатываемые маршрутами этого подприложения (под его префиксом монтирования)",
      "Только на запросы к точному пути монтирования без завершающего сегмента",
      "Ни на какие; middleware подприложения отбрасывается при слиянии"
    ],
    "correctIndex": 1,
    "explanation": "Монтирование сохраняет подприложение как единицу: его middleware выполняется для его собственных маршрутов под префиксом, что и позволяет модулям вроде /admin держать свою аутентификацию локально.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Почему повсеместное кэширование ответов опасно для аутентифицированных персональных GET-эндпоинтов?",
    "options": [
      "Общие для пользователей ключи кэша могут отдать приватный ответ одного пользователя другому, если ответы с учётными данными не исключены или не ключированы правильно",
      "Кэширование отключает вывод типов TypeScript для маршрута",
      "ETag перестают работать после первого попадания в кэш",
      "Middleware кэша автоматически выходит пользователей"
    ],
    "correctIndex": 0,
    "explanation": "Кэш, ключированный только по URL, не знает, чьи данные он сохранил. Персонализированные ответы нуждаются в обработке с учётом Vary/авторизации или вообще без кэширования.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Что делает JSX-фрагмент (<>...</>) при серверном рендере в Hono?",
    "options": [
      "Он создаёт в выводе HTML-элемент <fragment>",
      "Он группирует дочерние элементы без выдачи собственного элемента-обёртки",
      "Он лениво загружает дочерние элементы на клиенте",
      "Он допустим только в hono/jsx/dom, никогда — на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Фрагменты позволяют компоненту возвращать несколько соседних элементов без изобретения обёрточного div, сохраняя выходной HTML чистым при компоновке разметок из частей.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Какое преимущество у testClient(app) перед рукописными вызовами app.request для многих маршрутов?",
    "options": [
      "Он запускает настоящий HTTP-сервер на случайном порту",
      "Он по замыслу пропускает middleware валидации",
      "Он предоставляет тот же типизированный RPC-клиент в стиле продакшена, поэтому тестовые вызовы получают вывод маршрута/входа/выхода",
      "Он работает только для GET-маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "testClient строит внутрипроцессный клиент с типами приложения, поэтому опечатка в пути или неверная форма полезной нагрузки падает при компиляции в тестах так же, как у пользователей hc.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Почему пользовательский onError обычно должен отдельно обрабатывать HTTPException, прежде чем форматировать всё как 500?",
    "options": [
      "HTTPException — это подкласс ошибки базы данных",
      "onError никогда не получает экземпляры HTTPException",
      "Намеренные HTTPException несут задуманные статусы (400, 403, 404...), которые сплошное форматирование в 500 замаскировало бы",
      "Пользовательским обработчикам onError запрещено читать err.status"
    ],
    "correctIndex": 2,
    "explanation": "Выбрасывание HTTPException — это сигнал управления потоком с выбранным статусом. Хороший onError возвращает err.getResponse() для них и синтезирует 500 только для неожиданных ошибок.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Можно ли один и тот же шаблон пути зарегистрировать отдельно для GET и для POST?",
    "options": [
      "Да; обработчики ключируются по методу плюс пути, поэтому /items может иметь отдельные обработчики GET и POST",
      "Нет; Hono разрешает один обработчик на путь для всех методов",
      "Только через app.all, никогда — через app.get/app.post",
      "Регистрация обоих заставляет вторую регистрацию заменить первую для всех методов"
    ],
    "correctIndex": 0,
    "explanation": "Таблицы маршрутизации учитывают метод: ресурс обычно предоставляет GET /items (список) и POST /items (создание) как отдельные обработчики на одном пути.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Что происходит, если middleware присваивает c.res = someResponse после await next()?",
    "options": [
      "Присвоение игнорируется; всегда выигрывает первый ответ",
      "Это заменяет downstream-ответ, поэтому внешнее middleware может переписать статус, заголовки или тело до того, как ответ дойдёт до клиента",
      "Это бросает исключение, если приложение не использует contextStorage",
      "Это отправляет второй ответ параллельно"
    ],
    "correctIndex": 1,
    "explanation": "c.res можно устанавливать: middleware на выходе может заменить или дополнить созданный Response. Добавление заголовков мутирует его; присваивание нового Response заменяет его целиком.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Если внутреннее middleware возвращает Response, не вызывая next(), что всё равно выполняется?",
    "options": [
      "Совпавший обработчик всё равно выполняется после него",
      "Downstream-middleware и обработчик не выполняются, но внешнее middleware, уже вызвавшее await next(), после этого возобновляет работу и может оформить этот ответ",
      "Обработчик выполняется, но его ответ иногда молча отбрасывается",
      "Всё оставшееся middleware пропускается, и ответ отправляется немедленно полностью в обход внешнего middleware"
    ],
    "correctIndex": 1,
    "explanation": "Замыкание означает, что downstream (ближе к обработчику) не выполняется, но внешнее middleware, уже ждущее next(), после этого возобновляет работу и всё ещё может добавить заголовки или логи к ответу-замыканию.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Может ли обработчик вернуть Response, созданный вызовом другой функции-обработчика?",
    "options": [
      "Нет, возвращаемые Response должны исходить из помощников c.json/c.text",
      "Да, обработчик — это просто функция, возвращающая Response, поэтому компоновка результатов обработчиков — обычная композиция функций",
      "Только если оба обработчика зарегистрированы через app.all",
      "Возврат чужого Response форсирует статус 204"
    ],
    "correctIndex": 1,
    "explanation": "Поскольку обработчики — это функции (c) => Response, делегирование — это просто вызвать один и вернуть его результат. Помощники вроде c.json — это удобства, а не единственные законные источники Response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что делает c.req.parseBody() для отправки формы multipart или urlencoded?",
    "options": [
      "Разбирает поля формы (и файлы) в объект по имени поля — для обработчиков, не использующих валидатор 'form'",
      "Сериализует тело обратно в JSON для клиента",
      "Работает только на GET-запросах",
      "Подписывает загруженные файлы как JWT"
    ],
    "correctIndex": 0,
    "explanation": "parseBody декодирует отправки форм в обычный объект, чтобы обработчики могли читать поля без ручного разбора multipart; валидаторы с целью 'form' — типизированная альтернатива.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "При валидации заголовков валидатором 'header' как обработчик потом должен прочитать пользовательский токен?",
    "options": [
      "Из c.req.valid('header')['x-token'] (имена заголовков нормализуются для поиска)",
      "Только из c.env, потому что после валидации заголовки вычищаются",
      "Валидаторы удаляют заголовки, поэтому обработчик должен перечитывать c.req.header() сырым и не может использовать valid()",
      "Значения заголовков вместо этого сливаются в тело JSON"
    ],
    "correctIndex": 0,
    "explanation": "Цель header собирает заголовки запроса в объект; после валидации разобранные/проверенные значения доступны через valid('header'), при этом подлежащий Headers обрабатывает имена заголовков без учёта регистра.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Дано: app.get('/a/:x/b/:y', (c) => c.json({ x: c.req.param('x'), y: c.req.param('y') })); GET /a/1/b/2 возвращает какой JSON?",
    "options": [
      "{\"x\":\"1\",\"y\":\"2\"}",
      "{\"x\":1,\"y\":2} как числа",
      "Только {\"y\":\"2\"}, потому что поздние параметры затирают ранние",
      "{\"x\":\"a\",\"y\":\"b\"} из буквальных сегментов"
    ],
    "correctIndex": 0,
    "explanation": "Параметры пути захватываются как строки из совпадающих сегментов. Оба именованных захвата присутствуют по объявленным именам.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Дано: middleware делает c.set('count', 41), а обработчик возвращает c.json({ n: (c.get('count') ?? 0) + 1 }); что получит клиент?",
    "options": [
      "{\"n\":42}",
      "{\"n\":\"411\"} конкатенацией строк",
      "{\"n\":null}, потому что обработчики не видят значения middleware",
      "{\"n\":0}, потому что каждый слой получает новый Context"
    ],
    "correctIndex": 0,
    "explanation": "Middleware и обработчик разделяют один Context на запрос, поэтому сохранённое число видно downstream. Обработчик вычисляет 42 и сериализует его как JSON-число.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Дано: middleware: await next(); c.res.headers.set('X-Mode', 'new'), а обработчик задал X-Mode: old через c.header. Клиент видит X-Mode как?",
    "options": [
      "old, потому что значение обработчика всегда выигрывает",
      "old, new (два значения соединены)",
      "new, потому что headers.set заменяет любое существующее значение на выходе",
      "Запрос падает с ошибкой дублирующегося заголовка"
    ],
    "correctIndex": 2,
    "explanation": "Headers.set подставляет одно значение вместо добавления. Поэтому внешнее middleware, работающее после next(), перезаписывает ранний заголовок обработчика.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Дано: app.delete('/items/:id', (c) => c.json({ deleted: c.req.param('id') })); DELETE /items/9 возвращает что?",
    "options": [
      "404, потому что у Hono нет помощника delete",
      "{\"deleted\":\"9\"}",
      "{\"deleted\":9} как число",
      "405 Method Not Allowed со списком GET"
    ],
    "correctIndex": 1,
    "explanation": "app.delete регистрирует маршрут DELETE так же, как app.get/app.post. Захваченный id — строка '9'.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Дано POST-обработчик: const body = await c.req.text(); return c.text(body.toUpperCase()); клиент отправляет обычный текст hello, тело ответа —?",
    "options": [
      "HELLO",
      "{\"body\":\"hello\"}",
      "Пустое тело, потому что text() нужен Content-Type JSON",
      "415 Unsupported Media Type от ядра Hono"
    ],
    "correctIndex": 0,
    "explanation": "text() читает исходное декодированное тело независимо от типа содержимого JSON. Преобразование 'hello' в верхний регистр даёт 'HELLO' как текстовый ответ.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Дано zValidator('query', z.object({ page: z.number() })) и GET /list?page=2 (без coerce), результат валидации?",
    "options": [
      "Проходит с page === 2, потому что строки запроса автоматически преобразуются",
      "Проходит с page === '2', типизированным как number",
      "Падает (по умолчанию 400), потому что значение строки запроса — строка '2', и z.number() отклоняет строки без приведения",
      "Проходит, потому что обработчик никогда не читает page"
    ],
    "correctIndex": 2,
    "explanation": "Значения строки запроса на проводе всегда строки. Без z.coerce.number() (или эквивалента) схема числа видит строку, и валидация падает со стандартным ответом 400.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Дано const client = hc<AppType>('http://localhost:8787/api'); await client.posts[':id'].$get({ param: { id: '7' } }). Какой URL запрашивается?",
    "options": [
      "POST http://localhost:8787/api/posts с id в теле",
      "GET http://localhost:8787/api/posts/7 с подстановкой параметра в путь",
      "GET http://localhost:8787/api/posts?id=7 только как строка запроса",
      "Запрос не отправляется; $get только строит URL"
    ],
    "correctIndex": 1,
    "explanation": "Входы param заполняют заполнители ':' в типизированном пути маршрута, а $get отправляет GET. Итоговый URL — /api/posts/7 под базовым URL клиента.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Дано new Hono<{ Variables: { userId: string } }>() и middleware c.set('userId', 42), что происходит при компиляции?",
    "options": [
      "Компилируется; Variables влияет только на c.get, а не на c.set",
      "Это ошибка типа: 42 — число, но userId объявлен string",
      "Компилируется и преобразует 42 в '42' во время выполнения",
      "TypeScript игнорирует дженерики на экземплярах Hono"
    ],
    "correctIndex": 1,
    "explanation": "Дженерик Variables ограничивает и чтения, и записи. Сохранение числа там, где объявлена строка, отклоняется ещё до запуска кода.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Дано basicAuth({ verify: (u, p) => u === 'ada' && p === 's3cret' }) и запрос с Authorization: Basic base64('ada:s3cret'), обработчик выполняется, и статус?",
    "options": [
      "401, потому что Basic-аутентификация Hono никогда не принимается",
      "200 от защищённого обработчика, потому что verify вернул true",
      "403, потому что Basic-аутентификация всегда запрещает",
      "Запрос висит в ожидании Bearer-токена"
    ],
    "correctIndex": 1,
    "explanation": "Действительные учётные данные Basic проходят middleware после одобрения verify. Затем совпавший обработчик создаёт свой обычный ответ.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Дано защищённый jwt маршрут и запрос вообще без заголовка Authorization, ответ?",
    "options": [
      "200 с пустым jwtPayload",
      "Обработчик выполняется с jwtPayload undefined",
      "500, потому что jwt middleware бросает не-HTTP ошибку",
      "401 от jwt middleware, и обработчик не выполняется"
    ],
    "correctIndex": 3,
    "explanation": "Без токена для проверки jwt middleware отклоняет запрос до downstream-обработчиков. Клиенты должны отправить действительный Bearer-токен (или настроенную cookie), чтобы продолжить.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Дано cors({ origin: 'https://good.example' }) и preflight с https://evil.example, что использует браузер?",
    "options": [
      "Access-Control-Allow-Origin: https://evil.example отражён обратно",
      "Нет совпадающего Access-Control-Allow-Origin для evil-ориджина, поэтому браузер блокирует последующий запрос",
      "Access-Control-Allow-Origin: * автоматически",
      "Preflight успешен, потому что CORS проверяет только простые запросы"
    ],
    "correctIndex": 1,
    "explanation": "CORS разрешает только настроенные ориджины. Запрещённый ориджин не получает совпадающий заголовок allow-origin, и браузер отказывается показать ответ скрипту.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Дано обработчик делает setCookie(c, 'theme', 'dark') без других опций, что содержит ответ?",
    "options": [
      "Заголовок Set-Cookie: theme=dark (с обработкой пути по умолчанию в Hono)",
      "Поле theme в теле JSON автоматически",
      "Ничего; cookie нужно писать только через c.header",
      "Статус 204, форсируемый setCookie"
    ],
    "correctIndex": 0,
    "explanation": "setCookie добавляет заголовок Set-Cookie к будущему ответу. Затем браузеры отправляют theme=dark обратно в последующих запросах к совпадающему пути.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Дано исполнитель stream пишет 'a', ждёт 10мс, затем пишет 'b' и возвращает стриминг в стиле c.newResponse(stream), клиент читает тело как?",
    "options": [
      "Только 'b', потому что ранние фрагменты буферизуются прочь",
      "Ошибка 500 после возврата обработчика",
      "ab, доставленное двумя фрагментами по порядку",
      "ba, потому что асинхронные записи переупорядочиваются"
    ],
    "correctIndex": 2,
    "explanation": "Стриминговые помощники форвардят записи в тело ответа по мере их появления, сохраняя порядок. Клиент конкатенирует фрагменты в 'ab'.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Дано вход Node: serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) }) при неустановленном PORT сервер слушает?",
    "options": [
      "Порт 3000",
      "Порт 8787 (по умолчанию Workers)",
      "Случайный эфемерный порт, сообщаемый только в логах",
      "Не запускается без явного порта"
    ],
    "correctIndex": 0,
    "explanation": "Запасной вариант ?? 3000 даёт 3000 при отсутствии PORT, и адаптер Node привязывет этот порт и форвардит запросы в app.fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Дано app.use('*', logger()) в стиле глобального логирования плюс cors(), зарегистрированный после него, обычный GET / ответ включает?",
    "options": [
      "Только строку логгера, потому что cors всё замыкает",
      "Ни одно middleware не выполняется для несовпавших маршрутов",
      "Эффекты обоих middleware, где применимо: строку лога и CORS-заголовки в будущем ответе",
      "404, форсируемый регистрацией двух глобальных middleware"
    ],
    "correctIndex": 2,
    "explanation": "Глобальные middleware компонуются в порядке регистрации вокруг маршрутизации. Запрос логируется, проходит обработку CORS, достигает обработчика и раскручивается обратно через оба.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Дано const sub = new Hono().get('/', (c) => c.text('root')); app.route('/api', sub); GET /api возвращает?",
    "options": [
      "'root', потому что '/' подприложения обслуживает точку монтирования",
      "404, потому что маршруты '/' отбрасываются при монтировании",
      "'root' только на /api/ с обязательным завершающим слэшем",
      "Перенаправление на /, который затем даёт 404"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование отображает корень подприложения на сам префикс. Поэтому GET /api достигает обработчика '/' и возвращает 'root'.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Дано middleware etag() и клиент отправляет If-None-Match: \"stale-tag\", не совпадающий с текущим телом на GET /data, ответ?",
    "options": [
      "304 без тела, потому что любой If-None-Match даёт 304",
      "200 с полным текущим телом и свежим ETag",
      "Всегда 412 Precondition Failed",
      "Пустой 200 со старым телом"
    ],
    "correctIndex": 1,
    "explanation": "304 корректен только тогда, когда поставленный тег совпадает с текущим представлением. Устаревший тег означает, что клиент устарел, поэтому сервер отправляет 200 с полным телом.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Дано JSX-список: <ul>{['a', 'b'].map((x) => <li>{x}</li>)}</ul>, отрендеренный через c.html, вывод содержит?",
    "options": [
      "<ul><li>a</li><li>b</li></ul>",
      "<ul>[object Object][object Object]</ul>",
      "Буквальный текст ['a','b'], потому что массивы не рендерятся",
      "Только <li>b</li>, потому что map сохраняет последний элемент"
    ],
    "correctIndex": 0,
    "explanation": "Рантайм JSX Hono рендерит массивы элементов их конкатенацией. Каждый отображённый <li> появляется внутри <ul> по порядку.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Дано const res = await app.request('/echo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ n: 3 }) }) и обработчик, эхоящий await c.req.json(), тело res?",
    "options": [
      "{\"n\":3}",
      "Пустой объект {}, потому что тесты не могут отправлять тела",
      "{\"n\":\"3\"} как строка",
      "404, потому что POST нужен настоящий сервер"
    ],
    "correctIndex": 0,
    "explanation": "app.request форвардит method, headers и body в app.fetch внутри процесса. Тело JSON разбирается в { n: 3 } в обработчике и возвращается эхом.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Дано обработчик бросает new HTTPException(429, { message: 'slow down' }) без пользовательского onError, клиент получает?",
    "options": [
      "500 со стек-трейсом",
      "429 с телом сообщения исключения от обработки по умолчанию",
      "200 с пустым телом",
      "404, потому что брошенные ошибки становятся not-found"
    ],
    "correctIndex": 1,
    "explanation": "Обработка ошибок по умолчанию уважает HTTPException: используются его статус (429) и сообщение. Только не-HTTP ошибки схлопываются в общий 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Дано const app = new Hono().basePath('/api'); app.get('/items', h); запрос GET /items (без префикса) приводит к?",
    "options": [
      "200 от h, потому что basePath — только подсказка в документации",
      "Автоматическому перенаправлению на /api/items",
      "404/notFound, потому что маршрут зарегистрирован как /api/items",
      "405 Method Not Allowed"
    ],
    "correctIndex": 2,
    "explanation": "basePath добавляет префикс при регистрации, поэтому эффективный маршрут — /api/items. Путь без префикса ничему не совпадает и уходит в обработку notFound.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Дано два последовательных вызова app.request, где middleware задаёт c.set('who', 'first'), а затем (в другом приложении) 'second', каждый обработчик, читающий c.get('who'), видит?",
    "options": [
      "'second' в обоих, потому что хранилище Context глобально",
      "'first', затем 'second'; каждый запрос получает новый Context",
      "undefined в обоих в тестах",
      "Значения, соединённые как 'firstsecond'"
    ],
    "correctIndex": 1,
    "explanation": "Переменные контекста ограничены одним циклом запрос/ответ. Последовательные или параллельные запросы никогда не видят чужие значения c.set.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "testing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Дано внешнее middleware, которое ждёт next(), затем добавляет X-Outer: 1, и внутреннее middleware, возвращающее c.text('stop', 401) без next(), клиент получает?",
    "options": [
      "401 'stop' с X-Outer, добавленным внешним middleware на выходе",
      "200 от обработчика маршрута без X-Outer",
      "401 'stop', но код внешнего middleware после next() полностью пропускается",
      "500, потому что замыкание — это ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Внутреннее middleware замыкает обработчик, но код внешнего middleware после next() всё равно возобновляется и может оформить этот ответ 401.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Дано app.on(['PUT', 'PATCH'], '/doc', (c) => c.text('saved')) и запрос PATCH /doc, ответ?",
    "options": [
      "404, потому что on() регистрирует только PUT",
      "405 Method Not Allowed",
      "'saved' со статусом 200",
      "'saved' только после GET preflight"
    ],
    "correctIndex": 2,
    "explanation": "app.on регистрирует обработчик для каждого перечисленного метода. PATCH перечислен, поэтому обработчик выполняется и возвращает свой текстовый ответ.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Дано обработчик делает await c.req.json(), но клиент отправил Content-Type: application/json с телом 'not json', и пользовательского onError нет, результат?",
    "options": [
      "Обработчик молча получает {}",
      "Автоматические 400, сгенерированные разбором ядра Hono",
      "Разбор JSON бросает исключение, всплывая через обработку ошибок как 500, если его не обработают onError/валидатор",
      "200 с эхом тела 'not json'"
    ],
    "correctIndex": 2,
    "explanation": "Ручной разбор json() бросает SyntaxError на невалидном JSON; ядро Hono не превращает это в аккуратные 400 за вас. Валидаторы или пользовательский onError — место для оформления ошибок разбора.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Дано const res = await client.items.$post({ json: { name: 'x' } }) для маршрута, возвращающего 201 { id } при успехе или 422 { error } при неудаче, как хорошо типизированный клиентский код ветвиться?",
    "options": [
      "Он проверяет res.ok и затем читает res.json() через типы объединения успеха/ошибки для совпавшего статуса",
      "Он типизирован только как 201, поэтому тело 422 было бы ложью типа при чтении как { id }",
      "Ветвиться невозможно; hc бросает исключение на не-2xx",
      "Нужно приводить через any, потому что hc возвращает только Response"
    ],
    "correctIndex": 0,
    "explanation": "Типизированный результат hc кодирует объявленное объединение статусов маршрута. Проверка res.ok (или res.status) сужает выбор между типами полезной нагрузки успеха и ошибки во время компиляции.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Дано: const route = new Hono().get('/a', h); export type Route = typeof route; const client = hc<Route>('http://x'). Вызов client.a.$get() нацеливается на?",
    "options": [
      "Ни на что, пока маршрут не экспортирован также через export const app",
      "GET /a под базовым URL, потому что typeof цепочки экземпляра несёт тип маршрута",
      "POST /a, потому что $get на get-маршруте переворачивает метод",
      "Это ошибка компиляции без вызова .basePath('/a')"
    ],
    "correctIndex": 1,
    "explanation": "Цепочки сохраняют информацию о маршруте в типе экземпляра, поэтому typeof route — именно то, что нужно hc. Затем $get выполняет GET на /a.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Дано bearerAuth({ verifyToken: async (token) => token === 'good' }) и заголовок Authorization: Bearer good, downstream-обработчик видит?",
    "options": [
      "401, потому что результаты verifyToken игнорируются",
      "200 от обработчика, потому что токен прошёл проверку",
      "403 Forbidden конкретно",
      "Перенаправление на /login"
    ],
    "correctIndex": 1,
    "explanation": "bearerAuth извлекает Bearer-токен и спрашивает verifyToken; истинный результат позволяет запросу продолжить к обработчику, который возвращает свой обычный ответ.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Дано decode(token) из hono/jwt успешно выполняется на токене, чья подпись подделана другим секретом, что на самом деле гарантировал decode?",
    "options": [
      "Что подпись действительна для секрета сервера",
      "Ничего об аутентичности; decode только декодирует полезную нагрузку из base64url без проверки подписи",
      "Что срок exp ещё не прошёл",
      "Что издатель доверенный"
    ],
    "correctIndex": 1,
    "explanation": "decode — это помощник осмотра, а не граница безопасности. Аутентичность требует verify()/jwt middleware с правильными секретом и алгоритмом.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Дано cors({ allowMethods: ['GET', 'POST'] }) и кросс-ориджинный preflight для DELETE, браузер сделает что?",
    "options": [
      "Разрешит DELETE, потому что методы носят рекомендательный характер",
      "Не получит Access-Control-Allow-Methods, покрывающий DELETE, и заблокирует последующий запрос",
      "Автоматически понизит DELETE до GET",
      "Всё равно отправит DELETE и позволит серверу ответить 405"
    ],
    "correctIndex": 1,
    "explanation": "Preflight должен объявлять метод, который будет использовать настоящий запрос. Если DELETE не разрешён, браузер останавливается, не отправляя учётный кросс-ориджинный вызов.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Дано запрос отправляет Cookie: theme=dark; session=abc, а обработчик читает getCookie(c, 'session'), результат?",
    "options": [
      "'abc'",
      "'dark'",
      "undefined, потому что сохраняется только первая cookie",
      "Вся строка заголовка Cookie"
    ],
    "correctIndex": 0,
    "explanation": "Помощники cookie разбирают заголовок в пары имя/значение. Поиск 'session' возвращает его значение 'abc' независимо от других присутствующих cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Дано SSE-обработчик периодически пишет комментарии ': heartbeat\\n\\n' в ожидании событий, отвечающий спецификации клиент EventSource обработает их как?",
    "options": [
      "Диспетчеризуемые события 'heartbeat' приложению",
      "Ошибки, закрывающие соединение",
      "Комментарии, сохраняющие соединение живым без срабатывания событий message",
      "Конец потока"
    ],
    "correctIndex": 2,
    "explanation": "Строки, начинающиеся с ':', — это комментарии SSE. Они обновляют тайм-ауты простоя/прокси без доставки событий приложения, именно поэтому используются heartbeat-комментарии.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Дано Bun.serve({ fetch: app.fetch, port: 3000 }), входящие HTTP-запросы доставляются приложению Hono как?",
    "options": [
      "Bun преобразует каждый запрос в стандартный Request и вызывает app.fetch(request)",
      "Hono открывает собственный TCP-слушатель внутри обработчика",
      "Адаптер Node http, бандлируемый автоматически",
      "Ручные вызовы fetch из браузера"
    ],
    "correctIndex": 0,
    "explanation": "Bun родным образом говорит на обработчиках в стиле Fetch, поэтому передача app.fetch как колбэка serve — это вся интеграция; слой трансляции адаптера не нужен.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Дано зарегистрировано middleware timing() и ответ обработчика, отладочные клиенты могут осмотреть производительность из?",
    "options": [
      "Записей заголовка ответа Server-Timing, добавленных middleware",
      "Скрытого поля JSON, добавленного к телу",
      "Полезной нагрузки JWT ответа",
      "c.env.TIMING всегда"
    ],
    "correctIndex": 0,
    "explanation": "Middleware timing записывает длительности и показывает их в стандартном заголовке Server-Timing, поэтому инструменты разработчика браузера и curl могут отнести время к фазам приложения.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Дано root.route('/a', aApp).route('/b', bApp), где bApp имеет get('/x'), GET на /b/x обслуживает?",
    "options": [
      "Обработчики aApp, потому что все подприложения сливаются в первое монтирование",
      "Обработчик /x из bApp под префиксом /b",
      "404, потому что сохраняется только одно монтирование route()",
      "Всегда обработчик notFound корневого приложения"
    ],
    "correctIndex": 1,
    "explanation": "Цепочки монтирований route() компонуются: каждое подприложение сохраняет свой префикс. Поэтому /b/x совпадает с маршрутом /x из bApp.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Дано middleware compress() и клиент, отправляющий Accept-Encoding: identity (без принятых gzip/br) для текстового ответа, тело на проводе?",
    "options": [
      "Сжато gzip в любом случае, потому что compress() игнорирует предпочтения",
      "Пустое, потому что кодирование не согласовано",
      "Обычное, несжатое тело",
      "Текст в кодировке Base64"
    ],
    "correctIndex": 2,
    "explanation": "Сжатие согласуется: без приемлемого content-encoding middleware пропускает тело неизменно, а не форсирует gzip на клиента, который его не предложил.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Дано JSX <p>{name}</p> рендерится на сервере при name = '<script>alert(1)</script>', выходной HTML содержит?",
    "options": [
      "Скрипт, выполняемый как живой элемент",
      "Экранированный текст &lt;script&gt;..., поэтому браузер показывает его как текст",
      "Ничего; JSX отбрасывает выражения, содержащие '<'",
      "name рендерится только при использовании hono/jsx/dom"
    ],
    "correctIndex": 1,
    "explanation": "Текстовая интерполяция JSX экранирует метасимволы HTML. Поэтому пользовательские данные отображаются буквально, а не становятся разметкой, предотвращая инъекцию через это выражение.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Дано await app.request('/env', {}, {}) НЕ используется, но тест делает app.request('/env', {}, { MODE: 'test' }), а обработчик возвращает c.env.MODE, тело?",
    "options": [
      "undefined, потому что env нельзя передать в app.request",
      "'test' из мок-окружения третьего аргумента",
      "401, потому что env требует аутентификации",
      "Продакшен-окружение Workers независимо от аргумента"
    ],
    "correctIndex": 1,
    "explanation": "Третий аргумент app.request — это объект мок-окружения/привязок. Обработчики, читающие c.env.MODE, видят 'test' в тесте без всякого запуска платформы.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Дано зарегистрирован только app.get('/thing', h) (без app.all, без пользовательского notFound), а приходит POST /thing, статус?",
    "options": [
      "405 с заголовком Allow: GET, синтезированным ядром Hono",
      "200 от h, потому что любой метод совпадает с get-маршрутом на этом пути",
      "404 от обработки notFound по умолчанию, потому что ни один маршрут POST не совпадает",
      "500 от исключения маршрутизации"
    ],
    "correctIndex": 2,
    "explanation": "Маршрутизация Hono — это метод+путь: POST на путь только с GET не совпадает ни с одним маршрутом, поэтому обработка notFound отвечает 404. Автоматического слоя 405 в ядровой маршрутизации нет.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Дано app.get('/files/*', (c) => c.text(c.req.param('*'))) и GET /files/a/b.txt, param('*') равен?",
    "options": [
      "'a'",
      "'a/b.txt', остаток пути после /files/",
      "'*'",
      "undefined, потому что захваты подстановки безымянны"
    ],
    "correctIndex": 1,
    "explanation": "Подстановка захватывает всё после статического префикса, включая слэши. Вложенные пути к ассетам приходят целыми как 'a/b.txt'.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Дано обработчик: c.status(404); return c.text('missing') — ответ?",
    "options": [
      "404 с телом 'missing'",
      "200 с телом 'missing'",
      "404 с пустым телом, потому что text() не сбрасывает статус",
      "Бросает исключение, потому что статус нужно передавать в text()"
    ],
    "correctIndex": 0,
    "explanation": "c.status заранее задаёт статус, потребляемый следующим помощником ответа. Поэтому text() создаёт ответ 404 с телом 'missing'.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Дано app.use('/api/*', spyMiddleware), увеличивающее счётчик, затем запросы GET /api/users и GET /web/page, счётчик заканчивается на?",
    "options": [
      "2, потому что middleware с областью пути выполняется везде",
      "0, потому что шаблоны use() никогда не выполняются для маршрутов",
      "1, потому что только /api/users совпадает с шаблоном /api/*",
      "Бросает исключение при регистрации, потому что /* невалиден для use()"
    ],
    "correctIndex": 2,
    "explanation": "Middleware с областью участвует только для совпадающих путей. /api/users совпадает с /api/*, а /web/page — нет, поэтому счётчик увеличивается один раз.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Дано асинхронный обработчик: await sleep(10); return c.json({ ok: true }); GET-запрос получает?",
    "options": [
      "Немедленный пустой 200 до разрешения await",
      "500, потому что обработчики не могут ждать",
      "{ \"ok\": true } после задержки, когда промис обработчика разрешается",
      "Результат sleep (undefined) как тело"
    ],
    "correctIndex": 2,
    "explanation": "Hono ждёт промис обработчика перед завершением ответа. После паузы в 10мс он отправляет результат JSON обычным образом.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Дано маршрут /org/:orgId/member/:memberId и обработчик const p = c.req.param(); GET /org/acme/member/7 делает p равным?",
    "options": [
      "{ orgId: 'acme', memberId: '7' }",
      "{ org: 'acme', member: '7' }",
      "['acme', '7'] как массив",
      "undefined, потому что param() нужен аргумент"
    ],
    "correctIndex": 0,
    "explanation": "Вызов param() без аргумента возвращает объект всех именованных захватов по объявленным именам со строковыми значениями.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Дано validator('header', (v, c) => v['x-request-id'] ? v : c.json({ error: 'missing id' }, 400)) перед обработчиком, и заголовок x-request-id не отправлен, клиент получает?",
    "options": [
      "400 { error: 'missing id' } от валидатора, и обработчик не выполняется",
      "200 от обработчика с пустым объектом заголовков",
      "500, потому что ручные валидаторы не могут отклонять",
      "401, потому что валидация заголовков подразумевает аутентификацию"
    ],
    "correctIndex": 0,
    "explanation": "Возврат Response из ручной функции валидатора замыкает цепочку этим ответом. Обработчик выполняется только тогда, когда валидатор возвращает данные.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Дано const client = hc<AppType>('http://localhost:8787'); const url = client.posts[':id'].$url({ param: { id: '3' } }); что такое url и было ли что-то запрошено?",
    "options": [
      "'http://localhost:8787/posts/3', построено локально без отправки запроса",
      "'/posts/3', немедленно запрошено через GET",
      "Промис<Response> для сообщения",
      "undefined, потому что $url сначала требует fetch"
    ],
    "correctIndex": 0,
    "explanation": "$url компонует URL из типизированного маршрута и заданных параметров чисто на клиенте. Он возвращает строку/значение URL для ссылок и ничего не отправляет по сети.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Дано new Hono<{ Bindings: { TOKEN: string } }>() и код обработчика c.env.TOKEN.toUpperCase(), где TOKEN во время выполнения undefined, что улучшает безопасность на этапе компиляции?",
    "options": [
      "Ничего; toUpperCase на undefined бросает исключение во время выполнения независимо от дженериков",
      "Дженерик Bindings типизирует c.env.TOKEN как string, поэтому ошибки отсутствующего окружения ловятся строгими проверками на null, только если ваша конфигурация их требует, — дженерик предотвращает опечатки и неверные типы",
      "Дженерики внедряют значения env по умолчанию при запуске",
      "c.env в тестах всегда содержит TOKEN"
    ],
    "correctIndex": 1,
    "explanation": "Дженерики Bindings дают c.env точную форму: неверные имена/типы — ошибки компиляции. Отсутствие во время выполнения всё ещё возможно в свободных настройках, поэтому контракт типов важен.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Дано bearerAuth отклоняет запрос с плохим токеном, ответ обычно включает?",
    "options": [
      "Статус 401 и заголовок задачи WWW-Authenticate: Bearer",
      "302 перенаправление на страницу входа",
      "200 с пустым телом",
      "500 с эхом токена в теле"
    ],
    "correctIndex": 0,
    "explanation": "Неудавшаяся Bearer-аутентификация отвечает 401 и ставит клиенту задачу со схемой Bearer, сигнализируя, что нужны (новые) учётные данные, а не что что-то навсегда запрещено.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Дано jwt middleware настроено с секретом 'server-secret', а токен подписан секретом 'attacker-secret', запрос к защищённому маршруту получает?",
    "options": [
      "200, потому что любой структурно валидный JWT проходит",
      "401, потому что проверка подписи падает против настроенного секрета",
      "500, потому что несовпадающие секреты — это ошибка конфигурации сервера",
      "200 с доверенным утверждением sub атакующего"
    ],
    "correctIndex": 1,
    "explanation": "Проверка пересчитывает подпись с секретом сервера; токен, подписанный в другом месте, падает и отклоняется с 401 до того, как обработчик сможет доверять его утверждениям.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Дано cors({ origin: 'https://app.example', exposeHeaders: ['X-Total'] }) и успешный кросс-ориджинный GET, скрипт в браузере может прочитать?",
    "options": [
      "Только статус и простые заголовки; X-Total скрыт",
      "Заголовок ответа X-Total, потому что exposeHeaders разрешает его для доступа скрипта",
      "Заголовки запроса, отражённые сервером обратно",
      "Значение Set-Cookie (всегда читаемо кросс-ориджинно)"
    ],
    "correctIndex": 1,
    "explanation": "Кросс-ориджинные ответы скрывают не-простые заголовки от JavaScript, если они не перечислены в Access-Control-Expose-Headers. exposeHeaders делает X-Total читаемым вызывающему скрипту.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Как RegExpRouter (на рантаймах, которые его поддерживают) эффективно сопоставляет запросы?",
    "options": [
      "Он компилирует зарегистрированные шаблоны в объединённые регулярные выражения и сопоставляет с ними путь за один проход",
      "Он синхронно вызывает каждый обработчик и отбрасывает результаты с неверным методом",
      "Он сопоставляет только маршруты, зарегистрированные за последнюю секунду",
      "Он делегирует сопоставление адресной строке браузера"
    ],
    "correctIndex": 0,
    "explanation": "RegExpRouter сливает множество шаблонов путей в небольшое число регулярных выражений, поэтому диспетчеризация быстра даже с тысячами маршрутов. SmartRouter выбирает подходящий маршрутизатор для используемых шаблонов.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Почему передача объекта Request вместо строки URL в app.request может быть полезна в тестах?",
    "options": [
      "Это автоматически запускает адаптер Node",
      "Это по замыслу обходит всё middleware",
      "Вы можете один раз точно сконструировать заголовки, тело, метод и URL (включая абсолютные URL) и переиспользовать/осмотреть тот же Request, который обработчик получает как c.req.raw",
      "Объекты Request — единственный вход, который принимает app.request"
    ],
    "correctIndex": 2,
    "explanation": "app.request принимает строку URL плюс init или готовый Request. Передача Request позволяет тестам точно использовать стандартный конструктор Fetch — включая заранее построенные тела и сигналы — без слушающего сервера.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Что происходит, когда middleware бросает исключение после того, как await next() уже создал ответ?",
    "options": [
      "Ошибка молча игнорируется, потому что ответ существует",
      "Она распространяется в обработку ошибок Hono (onError/по умолчанию 500), и уже созданный downstream-ответ заменяется ответом об ошибке",
      "Downstream-ответ пересылается без изменений",
      "Следующее middleware со стороны клиента вызывается снова"
    ],
    "correctIndex": 1,
    "explanation": "Ошибки в любом месте составленной цепочки раскручиваются к обработчику ошибок приложения. Если onError возвращает ответ, он становится финальным, даже если обработчик ранее создал один.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Кроме возврата Response, что ещё может сделать обработчик, чтобы создать финальный ответ?",
    "options": [
      "Он должен вернуть Response; присваивание c.res запрещено",
      "Он может присвоить c.res (или положиться на помощники, сохранённые в Context) и ничего не возвращать, и Hono использует ответ Context",
      "Он может вызвать process.exit, чтобы сбросить ответ",
      "Он может писать напрямую в сокетный дескриптор"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики обычно возвращают c.json(...)/c.text(...), но Context держит текущий ответ. Присваивание c.res в middleware/обработчиках — поддерживаемый способ заменить то, что будет отправлено.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Как middleware может осмотреть тело и при этом позволить валидатору разобрать его после?",
    "options": [
      "Клонированием Request (c.req.raw.clone()) перед потреблением одной копии, оставив исходное тело читаемым downstream",
      "Чтением его дважды из одного потока; потоки автоматически воспроизводятся",
      "Повторной установкой Content-Type в application/json дважды",
      "Вызовом c.req.json() в обоих местах; Hono глобально кэширует разобранный JSON"
    ],
    "correctIndex": 0,
    "explanation": "Тела Fetch — одноразовые потоки, но Request можно клонировать до потребления любой копии. Логирующее middleware клонирует свою копию и оставляет тело c.req.raw целым для валидаторов.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что может сделать хук zValidator при неудаче валидации, когда нужен 422 с ошибками полей?",
    "options": [
      "Ничего; схема всегда диктует статус 400",
      "Вернуть c.json({ errors: result.error }, 422) из хука, заменив стандартный ответ о неудаче",
      "Бросить TypeError, чтобы onError придумал ошибки полей",
      "Выставить c.status(422) после выполнения обработчика"
    ],
    "correctIndex": 1,
    "explanation": "Хук получает результат неудачи и может вернуть любой Response. Возврат там тела JSON с 422 — это документированная точка настройки для полезных нагрузок ошибок на уровне полей.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Как клиент hc может настроить каждый запрос (например, глобальный заголовок Authorization) при создании?",
    "options": [
      "Только редактированием серверного middleware",
      "Передачей опций вроде headers/fetch в hc(), которые применяются к запросам, которые делает клиент",
      "Клиенты hc не могут отправлять заголовки",
      "Вызовом app.use на объекте клиента"
    ],
    "correctIndex": 1,
    "explanation": "hc<AppType>(baseUrl, { headers, fetch }) позволяет задать заголовки по умолчанию или пользовательскую реализацию fetch на клиент, наследуемую всеми вызовами $-методов, если не переопределены по вызову.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Каков Env по умолчанию, когда вы пишете new Hono() без аргумента-дженерика?",
    "options": [
      "Env с пустыми формами Bindings и Variables, при необходимости ослабленными",
      "Bindings, типизированные только как окружение Workers",
      "Variables, форсирующие userId: string",
      "Отказывается компилироваться без явного Env"
    ],
    "correctIndex": 0,
    "explanation": "Непараметризованное приложение использует разрешительный Env по умолчанию. Объявление new Hono<E>() — это то, что ужесточает c.env и c.var до ваших объявленных Bindings и Variables.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Почему httpOnly сессионные cookie предпочтительнее хранения сессионного токена, читаемого JavaScript страницы?",
    "options": [
      "httpOnly cookie отправляются быстрее",
      "JavaScript не может читать httpOnly cookie, поэтому XSS-ошибка не может просто украсть сессионный токен и воспроизвести его откуда-то ещё",
      "httpOnly автоматически отключает CSRF",
      "Браузеры шифруют httpOnly cookie сквозным образом"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly держит учётные данные вне досягаемости document.cookie. В сочетании с атрибутами Secure и SameSite ошибке инъекции скрипта гораздо труднее эксфильтрировать сессию.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Что структурно подписывается в JWT?",
    "options": [
      "Только полезная нагрузка, без кодирования",
      "base64url(header) + '.' + base64url(payload) подписываются (например, HMAC) и добавляются третьим сегментом",
      "Только значение утверждения exp",
      "Хеш пароля сервера"
    ],
    "correctIndex": 1,
    "explanation": "Подпись покрывает закодированные сегменты заголовка и полезной нагрузки. Изменение любого сегмента инвалидирует проверку, поэтому подделанные токены отклоняются jwt middleware.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Когда CORS middleware динамически отражает произвольные значения Origin, почему оно также должно управлять заголовком Vary?",
    "options": [
      "Vary: Origin говорит общим кэшам, что ответ отличался по Origin, предотвращая воспроизведение кэшированного ответа с заголовком разрешения другого ориджина",
      "Vary ускоряет preflight, превращая его в 204",
      "Без Vary браузеры полностью игнорируют CORS",
      "Vary нужен только для cookie"
    ],
    "correctIndex": 0,
    "explanation": "Динамические ответы CORS зависят от ориджина. Объявление Vary: Origin не даёт кэшам отдавать Access-Control-Allow-Origin одного ориджина другому ориджину.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "caching-and-compression"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Что SameSite=Lax разрешает по сравнению с SameSite=Strict для сессионной cookie?",
    "options": [
      "Lax разрешает cookie при верхних кросс-сайтовых GET-навигациях, но удерживает её при кросс-сайтовых POST; Strict удерживает её при кросс-сайтовых запросах в целом",
      "Lax отключает Secure",
      "Strict всё равно отправляет cookie при кросс-сайтовых POST-колбэках",
      "SameSite влияет только на стороннюю аналитику"
    ],
    "correctIndex": 0,
    "explanation": "Lax — это прагматичный вариант по умолчанию: обычная навигация обратно по ссылке из письма/OAuth сохраняет сессию, а кросс-сайтовые POST-атаки формы не получают cookie. Strict сильнее, но может разлогинить пользователей по входящим ссылкам.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Почему стриминговые производители должны ждать stream.write() вместо стрельбы записями в тесном цикле?",
    "options": [
      "Ожидание применяет обратное давление: write разрешается, когда фрагмент принят/downstream готов, сохраняя память ограниченной для медленных клиентов",
      "write() только синхронен, и ожидание бросает исключение",
      "Ожидание сжимает каждый фрагмент",
      "Записи без ожидания автоматически повторяются при отключении"
    ],
    "correctIndex": 0,
    "explanation": "Промис стримингового писателя отражает готовность downstream. Ожидание его замедляет производство до потребления вместо буферизации неограниченных данных для медленного или исчезнувшего клиента.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Каковы две распространённые формы экспорта приложения Hono для Cloudflare Workers?",
    "options": [
      "export default app или export default { fetch: app.fetch }",
      "module.exports = app, и больше ничего не работает",
      "Только именованный экспорт fetch = app.fetch",
      "Workers игнорируют экспорты и обнаруживают приложение глобально"
    ],
    "correctIndex": 0,
    "explanation": "Workers вызывают обработчик fetch экспорта модуля по умолчанию. Экспорт самого приложения работает, потому что экземпляры Hono предоставляют fetch, как и обёртка в явный объектный литерал.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Какова типичная цель экосистемных помощников, генерирующих OpenAPI, построенных на Hono (например, инструментарий в стиле zod-openapi)?",
    "options": [
      "Заменить fetch на WebSockets",
      "Вывести документ OpenAPI из тех же определений маршрутов/схем, которые валидируют запросы во время выполнения",
      "Минифицировать серверный бандл",
      "Хранить маршруты в базе данных"
    ],
    "correctIndex": 1,
    "explanation": "Эти помощники переиспользуют ваши определения маршрутов и схем для выдачи спецификации OpenAPI, сохраняя документацию и валидацию во время выполнения синхронными вместо ведения рукописной копии YAML.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "validators"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Если корневое middleware вызывает c.set('requestId', id), а обработчик смонтированного подприложения читает c.get('requestId'), что происходит?",
    "options": [
      "Это undefined, потому что подприложения получают отдельные Context",
      "Читается значение, потому что смонтированные маршруты разделяют единственный Context запроса составленного приложения",
      "Обработчики подприложений должны использовать c.env для общих значений",
      "Значения сбрасываются на каждой границе app.route"
    ],
    "correctIndex": 1,
    "explanation": "app.route компонует маршруты в одно приложение, обслуживающее один Context на запрос. Поэтому значения корневого middleware видны внутри обработчиков подприложений для этого запроса.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "context"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Чем отличаются по назначению Cache-Control: no-store и ETag?",
    "options": [
      "Это синонимы; любого одного достаточно, чтобы навсегда предотвратить всё кэширование",
      "no-store запрещает хранить ответ вообще, а ETag разрешает хранение, но позволяет дешёвую ревалидацию условными запросами",
      "ETag запрещают хранение; no-store позволяет ревалидацию",
      "no-store применяется только к POST-ответам"
    ],
    "correctIndex": 1,
    "explanation": "no-store — директива приватности/без сохранения. ETag вместо этого делают сохранённые копии валидируемыми: совпадающий If-None-Match зарабатывает безтелесный 304 вместо полной повторной загрузки.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "В JSX Hono что содержит props.children для <Layout title=\"x\">body</Layout>?",
    "options": [
      "Строку 'x'",
      "Ничего; children только для рендера в DOM",
      "Вложенное содержимое ('body'), переданное между тегами, доступное функции компонента",
      "Полезную нагрузку JWT"
    ],
    "correctIndex": 2,
    "explanation": "JSX компилирует вложенное содержимое в props.children. Компоненты Layout оборачивают {children} для компоновки страниц без дублирования внешней разметки в каждом обработчике.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Почему чтение res.json(), а затем res.text() на том же результате app.request не работает?",
    "options": [
      "Тела Response — одноразовые потоки; после потребления через json() второе чтение отклоняется, потому что тело уже использовано/нарушено",
      "Результаты app.request — неизменяемые снимки",
      "text() недоступен в тестах",
      "json() автоматически клонирует тело для последующих чтений"
    ],
    "correctIndex": 0,
    "explanation": "Тела Fetch Response можно потреблять один раз. Тесты должны делать clone() перед двойным чтением или один раз читать text() и самим делать JSON.parse.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Чем помогает опция cause у HTTPException?",
    "options": [
      "Она задаёт HTTP-статус",
      "Она прикрепляет подлежащую ошибку, чтобы onError/логирование могли осмотреть исходный сбой, отвечая при этом статусом/сообщением HTTP-исключения",
      "Она автоматически повторяет обработчик",
      "Это имя cookie для ошибки"
    ],
    "correctIndex": 1,
    "explanation": "Обёртка низкоуровневой ошибки как cause сохраняет диагностику (стек, код ошибки базы данных) для серверных логов, в то время как клиенты получают чистый HTTP-статус и сообщение, которые вы выбрали.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Почему имена параметров пути в шаблонах Hono должны быть валидными идентификаторами вроде :userId?",
    "options": [
      "Потому что они становятся ключами объектов в c.req.param() и типами TypeScript для c.req.param('userId')",
      "Потому что маршрутизатор хранит их как глобальные переменные",
      "Идентификаторы требуются только для маршрутов с подстановкой",
      "Любая строка после ':' начала бы новый маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Имена параметров всплывают как ключи объекта параметров и как буквальные ключи в типизированных вызовах param(). Имена в стиле идентификаторов сохраняют разумными и объект времени выполнения, и выведенные типы.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "В чём практическая разница между c.var.userId и c.get('userId')?",
    "options": [
      "c.var — это тело запроса; c.get читает заголовки",
      "c.var бросает исключение, если не установлен, c.get возвращает undefined",
      "c.var — это типизированный удобный аксессор к тому же хранилищу Variables, которое используют c.get/c.set",
      "c.var работает только в middleware, никогда — в обработчиках"
    ],
    "correctIndex": 2,
    "explanation": "c.var зеркалит объявленные Variables как свойства для удобства и типизации. Под ним — то же хранилище на запрос, заполняемое через c.set в middleware.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Что const { createMiddleware, createHandlers } = createFactory<E>() вам даёт?",
    "options": [
      "Новый сервер и новый маршрутизатор",
      "Фабрики, привязанные к Env, чтобы экспортируемые вами middleware и обработчики были типизированы против E без повторения дженериков",
      "Автоматическую регистрацию маршрутов при импорте",
      "Способ отключить строгий режим в обработчиках"
    ],
    "correctIndex": 1,
    "explanation": "createFactory один раз привязывает Env и возвращает типизированные конструкторы. Модули, экспортирующие обработчики/middleware через createHandlers, получают правильную типизацию c.env/c.var в каждом месте определения.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Если для одного метод+путь зарегистрировано два обработчика и первый вызывает await next(), что обслуживает запрос?",
    "options": [
      "Возвращаемое значение первого обработчика всегда финально",
      "Порядок регистрации не важен; Hono выбирает случайно",
      "Второй обработчик выполняется downstream, и его ответ становится финальным, если первый после этого не заменит c.res",
      "Оба выполняются параллельно, и ответы сливаются"
    ],
    "correctIndex": 2,
    "explanation": "Несколько обработчиков на одном маршруте образуют мини-цепочку. Вызов next() делегирует последующему обработчику; без next() ответ первого обработчика завершает цепочку.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Когда c.req.parseBody() предпочтительнее прямого чтения c.req.raw.formData()?",
    "options": [
      "parseBody возвращает обычный объект полей для тел urlencoded/multipart, что проще, чем работа с API FormData, когда вам не нужны метаданные файлов",
      "parseBody работает только на телах JSON",
      "raw.formData() вообще нельзя использовать в Hono",
      "parseBody автоматически валидирует типы загружаемых файлов"
    ],
    "correctIndex": 0,
    "explanation": "parseBody сворачивает отправки форм в объект по ключу поля (та же форма, которую проверяет валидатор 'form'). Переходите к raw.formData(), когда вам явно нужны объекты File и их детали.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Что может пойти не так, когда два маршрута отличаются только именем параметра, например /users/:id и /users/:userId?",
    "options": [
      "Ничего; имена параметров не важны, потому что обработчики не получают имён",
      "Маршрутизатор автоматически добавляет обоим путям префикс /users",
      "Вторая регистрация молча переименовывает параметр первого обработчика в его замыкании",
      "Оба шаблона совпадают с одной и той же формой пути, поэтому диспетчеризация зависит от правил маршрутизатора, и обработчики могут затенять друг друга вместо обслуживания разных ресурсов"
    ],
    "correctIndex": 3,
    "explanation": "Два шаблона описывают одну и ту же форму пути. Рассматривайте их как один маршрут с двумя именами: выберите одно каноническое имя параметра или различайте их методом или статическими сегментами.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Почему c.executionCtx.waitUntil(...) полезен на Cloudflare Workers после готовности ответа?",
    "options": [
      "Он держит HTTP-ответ открытым, пока фоновая работа не закончится",
      "Он обязателен перед вызовом c.json()",
      "Он преобразует обработчик в WebSocket",
      "Он регистрирует работу, которую рантайм может продолжать делать после ответа (например, логирование или прогрев кэша) без задержки клиента"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil продлевает время жизни вызова для фоновых задач, пока ответ возвращается немедленно. Он подходит для fire-and-forget аналитики или записей после ответа, которые не должны замедлять клиента.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что означает регистрация нескольких middleware одним вызовом, например app.use(a, b, c), для порядка выполнения?",
    "options": [
      "Они сливаются в одно middleware и выполняются параллельно",
      "Регистрируется только последнее middleware в списке",
      "Порядок регистрации обращается в момент использования",
      "Они выполняются цепочкой в перечисленном порядке: раннее middleware оборачивает позднее вокруг await next()"
    ],
    "correctIndex": 3,
    "explanation": "Вариадический use() компонует перечисленные функции по порядку. Первое перечисленное — самое внешнее, поэтому его код до next выполняется первым, а после next — последним.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Если middleware присваивает c.res, а поздний обработчик ничего не возвращает, что отправляется клиенту?",
    "options": [
      "500, потому что обработчики всегда должны возвращать Response",
      "Пустой 204, форсируемый возвратом undefined",
      "Ответ предыдущего запроса, переиспользуемый рантаймом",
      "Ответ, удерживаемый в Context, не исчезает просто потому, что обработчик ничего не вернул, поэтому приписанный middleware c.res может служить финальным ответом"
    ],
    "correctIndex": 3,
    "explanation": "Context несёт текущий ответ. Обработчик, который только читает данные (или полагается на upstream-код, уже задавший c.res), может оставить этот ответ на месте вместо возврата нового.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Как c.req.header('Authorization') ведёт себя относительно регистра имени заголовка?",
    "options": [
      "Имена заголовков должны точно совпадать с регистром клиента, иначе результат undefined",
      "Он возвращает заголовок только для запросов, отправленных клиентами hc",
      "Он приводит значение к нижнему регистру перед возвратом",
      "Поиск заголовка через подлежащий объект Headers нечувствителен к регистру, поэтому 'authorization' и 'Authorization' находят одно и то же значение"
    ],
    "correctIndex": 3,
    "explanation": "Имена HTTP-заголовков нечувствительны к регистру, и Fetch Headers нормализует поиск. Клиент, отправляющий X-Custom, и обработчик, спрашивающий x-custom, всё равно встречаются.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Какой безопасный способ осмотреть тело запроса в логирующем middleware, не ломая downstream JSON-валидатор?",
    "options": [
      "Прочитать и разобрать тело в логгере, затем позволить валидатору перечитать тот же нарушенный поток",
      "Сохранить разобранный объект в c.env для валидатора",
      "Попросить клиента отправить тело дважды",
      "Клонировать исходный Request перед чтением своей копии и оставить исходное тело для downstream"
    ],
    "correctIndex": 3,
    "explanation": "Клонирование перед потреблением даёт каждой стороне свою читаемую копию. Downstream-валидатор затем разбирает нетронутый исходный поток как обычно.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "middleware"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Как клиента hc можно направить на внутрипроцессный тестовый двойник вместо настоящего HTTP-сервера?",
    "options": [
      "Нельзя; hc всегда открывает сокеты",
      "Вызовом $url с тестовым телом",
      "Регистрацией клиента через app.use()",
      "Задачей hc пользовательской реализации fetch в его опциях, которая перехватывает запросы, которые делает клиент"
    ],
    "correctIndex": 3,
    "explanation": "hc принимает опцию fetch. Задача fetch, опирающегося на app.request или заглушку, позволяет тестам упражнять типизированный клиент без слушающего порта.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Почему проверки ролей должны жить в middleware или обработчиках после того, как аутентификационное middleware заполнило пользователя?",
    "options": [
      "Роли читаются из заголовка JWT до проверок подписи",
      "Middleware ролей должно выполняться до проверки токена",
      "Middleware не может читать jwtPayload, поэтому проверки должны быть в клиенте",
      "Аутентификация отвечает, кто это, авторизация отвечает, может ли этот кто делать это; смешение их делает ответы 401 и 403 неверными"
    ],
    "correctIndex": 3,
    "explanation": "Аутентификация устанавливает личность; авторизация затем решает разрешение и выбирает 403 для аутентифицированного, но запрещённого пользователя. Разделение шагов сохраняет смысл этих статусов.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "В чём практическая разница между jwt middleware и ручной проверкой токена в каждом обработчике?",
    "options": [
      "Ручная проверка быстрее, потому что заголовки пропускаются",
      "Middleware вообще не читает токен",
      "Ручной код создаёт другой формат полезной нагрузки",
      "Middleware централизует настройку секрета/alg/cookie и отклонение, поэтому обработчики только читают проверенную полезную нагрузку"
    ],
    "correctIndex": 3,
    "explanation": "Централизация проверки избегает повторения обработки секрета, проверок срока действия и оформления 401 в каждом обработчике. Обработчики могут доверять, что достижение их означает проверенность токена.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "middleware"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Что опция CORS allowHeaders контролирует в preflight-ответе?",
    "options": [
      "Какие заголовки ответа скрипты могут читать",
      "Сколько ориджинов может вызывать API",
      "Максимальный размер тела запроса",
      "Какие запрошенные заголовки (Access-Control-Allow-Headers) сервер разрешает последующему кросс-ориджинному запросу отправить"
    ],
    "correctIndex": 3,
    "explanation": "Preflight согласует и метод, и заголовки. allowHeaders перечисляет не-простые заголовки запроса, такие как Authorization или X-Api-Key, которые браузеры могут отправлять после успешного preflight.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Почему cookie лучше разбирать через getCookie, а не разбивать сырой заголовок Cookie вручную в обработчиках?",
    "options": [
      "Ручное разбиение обязательно, getCookie устарел",
      "Сырое разбиение возвращает типизированные значения вместо строк",
      "getCookie автоматически проверяет подписи cookie",
      "getCookie разбирает пары имя/значение (включая значения, содержащие '='), поэтому обработчики не перереализовывают грамматику заголовка"
    ],
    "correctIndex": 3,
    "explanation": "Заголовок Cookie — это список пар со своими правилами разделителей. Помощник централизует этот разбор, включая крайние случаи, такие как '=' внутри значения.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "При проксировании тела upstream fetch через обработчик Hono что даёт возврат нового Response, питаемого этим потоком тела?",
    "options": [
      "Это форсирует тело upstream сначала через разбор JSON",
      "Это буферизует всё тело в памяти перед отправкой чего-либо",
      "Это превращает ответ в поток SSE",
      "Клиент получает фрагменты по мере того, как upstream-производитель их выдаёт, без материализации обработчиком полного тела"
    ],
    "correctIndex": 3,
    "explanation": "Тела Fetch — потоки. Передача ReadableStream в Response позволяет рантайму форвардить фрагменты инкрементно, сохраняя низкими задержку и память для больших или медленных upstream.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Почему команда выбрала бы адаптер, предоставляющий getRequestListener, вместо serve() на Node.js?",
    "options": [
      "Это отключает маршрутизацию Hono внутри слушателя",
      "serve() нельзя использовать с app.fetch",
      "getRequestListener запускает RPC-клиент",
      "У команды уже есть http.Server (свои тайм-ауты, сокеты или другой фреймворк), и она хочет, чтобы Hono обрабатывал запросы, которые он получает"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener возвращает колбэк (req, res), который существующий сервер Node вызывает на запрос. serve() — это ярлык, когда Hono должен сам владеть сервером.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Что означает, что экосистемный инструментарий, такой как ORM, очереди или библиотеки аутентификации, интегрируется с Hono без изменения его ядра?",
    "options": [
      "Они заменяют app.fetch собственным диспетчером",
      "Они требуют форка маршрутизатора",
      "Они работают только в браузере",
      "Они работают через обычный код обработчиков/middleware и стандартные значения Fetch Request/Response, поэтому Hono остаётся слоем маршрутизации"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку обработчики — это обычные функции над стандартными объектами, вызов ORM, постановка в очередь или проверка аутентификации вписываются в обработчик или middleware. Интеграции не нужны внутренние хуки фреймворка.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Какое предупреждение применимо, когда подприложение уже использует basePath('/v1'), а затем монтируется через app.route('/api', subApp)?",
    "options": [
      "Монтирования взаимно отменяются, и маршруты обслуживаются на '/'",
      "basePath игнорируется после монтирования подприложения где-либо",
      "TypeScript запрещает сочетать basePath с route()",
      "Префиксы складываются, поэтому эффективный маршрут становится /api/v1/..., если один из двух префиксов не отбросить"
    ],
    "correctIndex": 3,
    "explanation": "Монтирование добавляет впереди /api, а маршруты подприложения уже несут /v1 под его basePath. Выберите одно место для владения каждым сегментом префикса, чтобы избежать удвоённых путей.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Чем Cache-Control maxAge встроенного middleware кэша отличается от ETag?",
    "options": [
      "maxAge — это валидатор; ETag говорит кэшам, как долго переиспользовать ответ",
      "Это один и тот же заголовок с двумя написаниями",
      "maxAge утверждает срок свежести для сохранённых ответов, а ETag идентифицирует версию для ревалидации",
      "Ни то, ни другое не применяется к GET-ответам"
    ],
    "correctIndex": 2,
    "explanation": "Свежесть (max-age) говорит переиспользовать без вопроса; ETag говорит дёшево спросить, всё ещё ли сохранённая копия актуальна. Middleware кэша опирается на директивы Cache-Control для своих сохранённых записей.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "В JSX Hono что происходит, когда компонент распространяет props на встроенный элемент, например <a {...props}>?",
    "options": [
      "Распространённые атрибуты становятся текстовым содержимым элемента",
      "Распространение допустимо только на компонентах, никогда — на элементах",
      "Элемент теряет все атрибуты при использовании спреда",
      "Распространённые props передаются как атрибуты этому элементу, поэтому вызывающие могут форвардить href, class и обработчики через один объект"
    ],
    "correctIndex": 3,
    "explanation": "JSX компилирует спред на цель. На встроенном элементе ключи становятся HTML-атрибутами, именно так маленькие обёрточные компоненты форвардят props без перечисления каждого.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Почему тест прервал бы app.request через сигнал Request, а не просто проигнорировал его результат?",
    "options": [
      "app.request отклоняет все запросы с сигналами",
      "Прерывание меняет только текст статуса ответа",
      "Сигналы игнорируются реализациями Fetch",
      "Прерванный сигнал зеркалит отключение клиента, доходящее до обработчика, упражняя пути тайм-аута и отмены внутри приложения"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики могут наблюдать c.req.raw.signal. Передача в тестах уже прерванного или прерывающегося сигнала проверяет, что приложение останавливает работу так же, как для исчезнувшего клиента.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Каков запасной вариант, если пользовательский обработчик onError сам бросает исключение при форматировании ошибки?",
    "options": [
      "Клиент получает исходный ответ обработчика без изменений",
      "Hono один раз повторяет исходный обработчик",
      "Ошибка распространяется в ответ в стиле 500 последней инстанции, а не зацикливается через onError бесконечно",
      "Процесс завершается с брошенной ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "Обработка ошибок должна завершаться. Если и onError при форматировании падает, фреймворк откатывается к общему ответу об ошибке вместо рекурсии через тот же обработчик.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Что TrieRouter (используемый некоторыми настройками) выделяет по сравнению с чисто списком шаблонов маршрутизатором?",
    "options": [
      "Он хранит обработчики в cookie",
      "Он требует, чтобы каждый маршрут был WebSocket",
      "Он отключает приоритет статических сегментов",
      "Он организует сегменты пути в дерево, чтобы общие префиксы проходились один раз при сопоставлении"
    ],
    "correctIndex": 3,
    "explanation": "Дерево сегментов разделяет общие префиксы между маршрутами при поиске. Это подходит API со множеством маршрутов, разделяющих префиксы вроде поддеревьев /orgs/:id/... .",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Почему значения c.set нужно держать в области запроса, а не писать персональные данные в переменную уровня модуля в middleware?",
    "options": [
      "Переменные модуля медленнее читать",
      "Хранилище контекста разделяется между процессами",
      "Hono полностью запрещает переменные уровня модуля",
      "Параллельные запросы чередуются в точках await, поэтому общая переменная протекала бы значением одного пользователя в ответ другого"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронные обработчики уступают на await, позволяя другим запросам выполняться между ними. Хранилище Context на запрос — это граница изоляции, предотвращающая кросс-пользовательские утечки.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Какое взаимодействие следует учесть, когда зарегистрированы и compress(), и etag()?",
    "options": [
      "Они отменяют друг друга и оба становятся no-op",
      "compress() полностью отключает условные запросы",
      "etag() должен быть зарегистрирован до существования маршрутизатора",
      "Сжатие меняет тело, поэтому семантика ревалидации должна ссылаться на представление, фактически отправляемое для согласованного кодирования"
    ],
    "correctIndex": 3,
    "explanation": "ETag идентифицирует представление. Если сжатие меняет байты в зависимости от Accept-Encoding, кэшам нужны валидаторы, согласованные с отдаваемым закодированным вариантом.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Как меняется история с типами для hc, когда серверный маршрут возвращает c.json со статусом, но без явной схемы объекта?",
    "options": [
      "Вывод падает, и тип клиента автоматически становится any",
      "Статусы игнорируются системой типов во всех случаях",
      "Клиент всё равно выводит буквальную форму полезной нагрузки из аргумента c.json и статус как буквальный тип",
      "hc требует схему Zod, прежде чем сможет типизировать любой маршрут"
    ],
    "correctIndex": 2,
    "explanation": "c.json(obj, 201) вносит в тип маршрута и форму объекта, и литерал 201. hc показывает это объединение без отдельного определения схемы.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Какова цель помощника Hono для чтения провалидированной цели cookie в обработчике?",
    "options": [
      "Он с нуля переразбирает заголовок Cookie нетипизированным способом",
      "Он удаляет cookie после валидации",
      "Он преобразует cookie в поля тела JSON",
      "Он возвращает проверенные значения cookie под объявленной схемой, поэтому обработчики читают типизированные значения сессии/темы вместо сырых фрагментов заголовка"
    ],
    "correctIndex": 3,
    "explanation": "Валидатор с целью 'cookie' собирает пары cookie в объект, проверяемый по схеме. Затем valid('cookie') даёт обработчикам типизированные значения вместо ручного разбиения заголовка.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Когда app.on с пользовательской строкой метода, такой как 'PURGE', предпочтительнее app.all?",
    "options": [
      "app.all не может зарегистрировать никакой обработчик",
      "Пользовательские методы вместо этого обрабатываются RPC-клиентом",
      "app.on нацеливается ровно на перечисленные метод(ы), тогда как app.all также отвечал бы на GET/POST по тому же пути",
      "Методы должны регистрироваться в нижнем регистре, чтобы app.all работал"
    ],
    "correctIndex": 2,
    "explanation": "app.on принимает явный список методов, поэтому обработчик только для PURGE не проглатывает обычные глаголы на этом пути. app.all — для действительно универсальных по методу эндпоинтов.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Дано app.get('/shops/:shopId/items/:itemId', (c) => c.json(c.req.param())) и GET /shops/s9/items/i4, тело JSON?",
    "options": [
      "Только {\"shopId\":\"s9\"}, потому что вложенные параметры останавливаются на первом захвате",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"}, но с числовыми значениями id",
      "{\"s9\":\"i4\"} по значению вместо имени",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"} с обоими захватами как строками"
    ],
    "correctIndex": 3,
    "explanation": "param() без аргумента возвращает каждый именованный захват по объявленному имени. И shopId, и itemId появляются как строки.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Дано middleware: c.set('visits', 1); await next(); c.set('visits', 2) и обработчик, возвращающий c.text(String(c.get('visits'))), какое тело получит клиент?",
    "options": [
      "'2', потому что установки после next выполняются до обработчика",
      "Пустое тело, потому что установки после next() отбрасываются",
      "'12', потому что оба значения добавляются",
      "'1', потому что обработчик выполняется downstream между двумя установками и отвечает до выполнения второй установки"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик выполняется во время await next(), между двумя вызовами c.set. Поэтому он читает 1; поздняя установка 2 происходит после создания ответа.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Дано app.patch('/notes/:id', (c) => c.json({ id: c.req.param('id'), ok: true })) и запрос PATCH /notes/n77, ответ?",
    "options": [
      "404, потому что у Hono нет помощника patch",
      "405, потому что PATCH нужен app.on",
      "{\"id\":77,\"ok\":true} с id, разобранным как число",
      "{\"id\":\"n77\",\"ok\":true} эхом из именованного захвата"
    ],
    "correctIndex": 3,
    "explanation": "app.patch регистрирует маршрут PATCH как другие глаголы-помощники. Захваченный id остаётся строкой 'n77' из сегмента пути.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Дано обработчик: const raw = c.req.raw.clone(); const copy = await raw.text(); const parsed = await c.req.json(); return c.json({ copy, echoed: parsed.n }), и клиент публикует JSON {\"n\":5}, ответ?",
    "options": [
      "500, потому что clone() нельзя вызывать на raw",
      "{\"copy\":\"\",\"echoed\":5}, потому что клон осушает оригинал",
      "{\"copy\":\"{\\\"n\\\":5}\",\"echoed\":5} с успешностью обоих чтений, потому что клон был взят до потребления любого тела",
      "{\"copy\":\"\",\"echoed\":null}, потому что raw.text() потребляет оригинал"
    ],
    "correctIndex": 2,
    "explanation": "Клонирование до любого чтения разделяет поток на две потребляемые копии. Клон даёт сырой текст, а оригинал downstream всё ещё разбирается как JSON.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Дано zValidator('json', z.object({ qty: z.coerce.number().int() })) на POST /cart и тело {\"qty\":\"3\"}, обработчик читает valid('json').qty как?",
    "options": [
      "Строку '3', потому что приведение только на выходе",
      "Отклонённый запрос, потому что числа JSON должны приходить числами",
      "null, потому что qty отбрасывается при разных типах",
      "3 (число), потому что z.coerce.number() преобразует строку при валидации"
    ],
    "correctIndex": 3,
    "explanation": "Схемы с приведением преобразуют значения на проводе во время разбора. Строка '3' в JSON всё равно может приводиться к числу 3 для обработчика.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Дано const client = hc<AppType>('http://api.test', { headers: { 'X-App': 'shop' } }) и вызов client.items.$get(), какой URL и заголовок использует запрос?",
    "options": [
      "GET http://api.test/items без пользовательского заголовка, потому что headers применяются только к $post",
      "POST http://api.test/items с заголовком в теле JSON",
      "GET http://api.test/X-App с shop как значением строки запроса",
      "GET http://api.test/items с X-App: shop, заданным опциями клиента на каждый вызов"
    ],
    "correctIndex": 3,
    "explanation": "Заголовки уровня клиента из опций hc применяются к запросам, которые выдаёт клиент. $get на /items несёт X-App: shop рядом с типизированным маршрутом.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Дано new Hono<{ Variables: { traceId: string } }>() и обработчик, читающий c.var.traceId без какой-либо middleware, установившей его, что обработчик наблюдает во время выполнения?",
    "options": [
      "Гарантию на этапе компиляции, что значение — непустая строка",
      "Строку 'undefined' из c.var",
      "undefined во время выполнения несмотря на объявленный тип, потому что типы не заполняют хранилище на запрос",
      "Пустой экземпляр приложения Hono, поставленный фабрикой"
    ],
    "correctIndex": 2,
    "explanation": "Дженерики описывают задуманную форму; они не запускают middleware. Если ничего не вызывает c.set('traceId', ...), значение во время выполнения отсутствует независимо от объявленного типа.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Дано app.use('/deals/*', basicAuth({ verify: (u, p) => u === 'promo' && p === 'deal1' })) и GET /deals/today с Basic promo:deal1, плюс GET /catalog без аутентификации, исходы?",
    "options": [
      "Оба запроса возвращают 401, потому что аутентификация с областью применяется глобально",
      "GET /deals/today возвращает 401, а /catalog возвращает 200",
      "GET /deals/today проходит аутентификацию к своему обработчику, а /catalog никогда не запускает middleware с областью и возвращается нормально",
      "Оба обработчика выполняются без аутентификации, потому что basicAuth только логирует учётные данные"
    ],
    "correctIndex": 2,
    "explanation": "basicAuth с областью пути охраняет только /deals/*. Верные учётные данные достигают обработчика deals; /catalog вне шаблона и не затронут.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Дано jwt({ secret: 's3cr3t', cookie: 'auth' }) и запрос с Cookie: auth=<valid-token>, защищённый обработчик читает полезную нагрузку как?",
    "options": [
      "401, потому что jwt middleware игнорирует cookie при заданном секрете",
      "undefined, потому что cookie-токены нуждаются в decode() в обработчике",
      "Проверенную полезную нагрузку из c.get('jwtPayload'), потому что cookie-токен был проверен как Bearer-токен",
      "500, потому что имена cookie не могут содержать 'auth'"
    ],
    "correctIndex": 2,
    "explanation": "При настроенной cookie jwt middleware извлекает токен из этой cookie и проверяет его так же. Downstream-код читает проверенную полезную нагрузку как обычно.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Дано cors({ origin: 'https://shop.example', allowHeaders: ['X-Cart-Id'] }) и preflight, запрашивающий X-Cart-Id, preflight-ответ включает?",
    "options": [
      "401, запрашивающий значение X-Cart-Id",
      "Без allow-headers, потому что allowHeaders влияет только на настоящие запросы",
      "Access-Control-Allow-Origin: * вместо настроенного ориджина",
      "Access-Control-Allow-Headers со списком X-Cart-Id (плюс значения по умолчанию), поэтому браузер может отправить этот заголовок в настоящем запросе"
    ],
    "correctIndex": 3,
    "explanation": "Preflight согласует пользовательские заголовки запроса. Перечисление X-Cart-Id в allowHeaders рекламирует его в Access-Control-Allow-Headers, чтобы последующий запрос мог его нести.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Дано обработчик: setCookie(c, 'lang', 'fr=CA', { path: '/' }); затем более поздний запрос отправляет Cookie: lang=fr=CA, getCookie(c, 'lang') возвращает?",
    "options": [
      "'fr'",
      "Целиком пару 'lang=fr=CA' включая имя",
      "undefined, потому что значения с '=' отбрасываются",
      "'fr=CA', потому что значение может законно содержать '=' и разбор разделяет только по первому '='"
    ],
    "correctIndex": 3,
    "explanation": "Разбор cookie разделяет каждую пару по её первому '='. Оставшееся 'fr=CA' — значение, поэтому getCookie возвращает его целым.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Дано SSE-обработчик на streamSSE пишет событие 'tick' с data '1', затем '2', переподключающийся EventSource, отправивший Last-Event-ID: 1, должен получить?",
    "options": [
      "Два события, слитые в одно поле data",
      "Автоматически пропущенное событие '2', переотправленное ядром Hono",
      "404, потому что потоки SSE нельзя переподключать",
      "Только свежую подписку без гарантии повтора из самого протокола; повтор зависит от серверного обработчика, использующего последний id для возобновления источника событий"
    ],
    "correctIndex": 3,
    "explanation": "Переподключение SSE — поведение браузера; возобновление — логика приложения. Сервер сам читает Last-Event-ID и решает, что повторить из собственного журнала событий.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Дано getRequestListener(app) передан в существующий http.createServer, входящий запрос Node обрабатывается как?",
    "options": [
      "RPC-клиентом, перехвачивающим сокетный трафик",
      "Hono, открывающим второй сервер на случайном порту на запрос",
      "Middleware Express, синтезированным из маршрутов",
      "Слушателем, преобразующим его в Fetch Request, вызывающим app.fetch и записывающим Response обратно в объект ответа Node"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener — это мост Node: он адаптирует req/res к объектам Fetch, ожидаемым app.fetch, и стримит возвращённый Response обратно.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Дано const billing = new Hono().post('/charge', h); app.route('/pay', billing); запрос POST /pay/charge обслуживает?",
    "options": [
      "404, потому что route() монтирует только обработчики GET",
      "Обработчик notFound корневого приложения, потому что POST подприложения отбрасываются",
      "Обработчик /charge из billing под префиксом /pay, возвращающий свой обычный ответ",
      "Обработчик GET /charge, потому что POST переписывается при монтировании"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование сохраняет и методы, и пути. POST /pay/charge совпадает с маршрутом POST /charge подприложения, скомпонованным под /pay.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Дано cache middleware с maxAge 60 на GET /feed, возвращающем 'v1', второй идентичный GET в пределах 60 секунд получает?",
    "options": [
      "Свежий 500, потому что кэшированные ответы истекают немедленно",
      "Перенаправление на /feed?cached=1",
      "v1 только если клиент повторно отправит ETag",
      "Сохранённый ответ 'v1' со свежестью Cache-Control вместо повторного запуска обработчика в пределах maxAge"
    ],
    "correctIndex": 3,
    "explanation": "Middleware кэша сохраняет ответ под его ключом в окне maxAge. Повторные запросы внутри этого окна обслуживаются из кэша без повторного запуска обработчика.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Дано JSX const Row = (p) => <li {...p}>{p.label}</li> используется как <Row class=\"hot\" label=\"Sale\" />, отрендеренный <li> содержит?",
    "options": [
      "Ничего, потому что компоненты не могут распространяться на элементы",
      "Только label=\"Sale\", потому что class потребляется компонентом",
      "Буквальный текст '{...p}', потому что спреды не компилируются",
      "class=\"hot\" label=\"Sale\" как атрибуты и 'Sale' как текст, потому что спред форвардит props, а дочерние элементы рендерят метку"
    ],
    "correctIndex": 3,
    "explanation": "Распространение p на <li> форвардит его записи как атрибуты, а {p.label} рендерится как текст элемента. Обёрточные компоненты вроде Row полагаются именно на этот форвардинг.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Дано app.onError((err, c) => { throw new Error('formatter down') }) и обработчик, бросающий new Error('db'), GET-запрос получает?",
    "options": [
      "Исходное тело ошибки 'db', потому что onError повторяется",
      "200 с пустым телом от неудавшегося форматтера",
      "Зависание, потому что обработка ошибок ждёт возврата onError",
      "Общий запасной ответ 500, потому что сам пользовательский форматтер ошибок упал"
    ],
    "correctIndex": 3,
    "explanation": "Бросающий onError не может быть собственным запасным вариантом. Hono отвечает ответом об ошибке последней инстанции вместо рекурсии или зависания.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Дано обработчик Workers: c.executionCtx.waitUntil(logLater()); return c.text('ok'), клиент получает?",
    "options": [
      "'ok' только после завершения logLater(), потому что waitUntil блокирует ответ",
      "Поток, остающийся открытым до окончания логирования",
      "Ничего до следующего запроса, запускающего лог",
      "'ok' немедленно, пока logLater() продолжается под waitUntil после отправки ответа"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil — для работы после ответа на Workers. Клиенту отвечают сразу, а рантайм держит вызов живым для промиса логирования.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Дано app.use(first, second), где каждый логирует 'in' до await next() и 'out' после, а обработчик логирует 'H', последовательность лога?",
    "options": [
      "second-in, first-in, H, first-out, second-out",
      "H, first-in, second-in, first-out, second-out",
      "first-in, H, second-in, second-out, first-out",
      "first-in, second-in, H, second-out, first-out"
    ],
    "correctIndex": 3,
    "explanation": "Вариадический use() компонуется в перечисленном порядке. first — самое внешнее: входит первым и выходит последним, с вложенными внутри second и обработчиком.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Дано middleware: c.res = c.text('preset', 202); await next() никогда не вызывается обработчиком, который просто возвращает; GET получает?",
    "options": [
      "500, потому что обработчик вернул undefined",
      "204 с пустым телом, форсируowanym возвратом undefined",
      "Собственный неявный текстовый ответ обработчика",
      "202 с телом 'preset', потому что заданный upstream ответ Context стоит, когда обработчик ничего не создаёт"
    ],
    "correctIndex": 3,
    "explanation": "Upstream middleware замыкает цепочку с заранее заданным c.res, поэтому downstream-обработчик не выполняется. Этот заранее заданный ответ — финальный ответ.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Дано клиент отправляет заголовок 'AUTHORIZATION: Bearer tok', а обработчик читает c.req.header('authorization'), значение?",
    "options": [
      "undefined, потому что регистр должен точно совпадать",
      "Пустая строка, потому что имена заголовков в Fetch чувствительны к регистру",
      "'Bearer tok', потому что поиск в Headers нечувствителен к регистру",
      "'authorization', потому что поиск эхом повторяет запрошенное имя"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers нормализует поиск имени без учёта регистра. Обработчик, спрашивающий 'authorization', находит запись клиента 'AUTHORIZATION'.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Дано hc<AppType>('http://unused.test', { fetch: async () => new Response(JSON.stringify({ stub: true }), { status: 200 }) }) и await client.ping.$get(), вызов возвращает?",
    "options": [
      "Сетевую ошибку, потому что unused.test не разрешается",
      "Настоящий ответ /ping, запрошенный по HTTP",
      "404 от сервера на unused.test",
      "Заглушечный ответ 200 { stub: true }, потому что отвечает пользовательский fetch вместо сети"
    ],
    "correctIndex": 3,
    "explanation": "Опция fetch заменяет транспорт. hc передаёт запрос поставленному fetch, поэтому тесты могут детерминированно заглушать ответы без всякого сервера.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Дано jwt middleware плюс последующее middleware ролей, и запрос с действительным токеном, чьё утверждение роли 'viewer', попадает в обработчик только для администратора, ответ?",
    "options": [
      "401, потому что сбои ролей — это сбои аутентификации",
      "200, потому что действительный токен даёт каждую роль",
      "Перенаправление на /login с сохранённой сессией viewer",
      "403 Forbidden, потому что пользователь аутентифицирован, но не авторизован как администратор"
    ],
    "correctIndex": 3,
    "explanation": "401 означает неидентифицированность; 403 означает идентифицирован, но не разрешён. Проверка роли после успешной аутентификации корректно создаёт 403 для viewer.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Дано cors({ origin: 'https://admin.example', allowHeaders: ['Authorization', 'X-Trace'] }) и preflight с этого ориджина, запрашивающий заголовок X-Trace, браузер продолжает, потому что?",
    "options": [
      "Preflight всегда успешен для запросов по тому же пути",
      "allowHeaders игнорируется для учётных запросов",
      "Ответ эхом повторяет Access-Control-Allow-Origin для admin.example и перечисляет X-Trace среди разрешённых заголовков",
      "Сервер отвечает на preflight самим значением X-Trace"
    ],
    "correctIndex": 2,
    "explanation": "Совпадающий ориджин плюс X-Trace в Access-Control-Allow-Headers удовлетворяют согласованию preflight. Затем браузер отправляет настоящий запрос с этим заголовком.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Дано обработчик стримит upstream-тело: const up = await fetch('https://files.example/big'); return new Response(up.body), клиент, скачивающий его, получает?",
    "options": [
      "Всё тело, перекодированное ядром Hono как JSON",
      "500, потому что обработчики могут возвращать только результаты c.text/c.json",
      "Пустое тело, потому что upstream-потоки нельзя возвращать",
      "Фрагменты, форварднутые по мере их выдачи upstream, без буферизации полного файла в обработчике"
    ],
    "correctIndex": 3,
    "explanation": "Возврат Response поверх upstream ReadableStream проксирует байты инкрементно. Память остаётся ограниченной вместо загрузки всего файла сначала.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Дано const listener = getRequestListener(app); const server = http.createServer(listener); server.listen(3100), запросы на порт 3100 обрабатываются как?",
    "options": [
      "Маршрутизацией в стиле Express, синтезированной адаптером",
      "Только отдачей статических файлов, с игнорированием маршрутов",
      "RPC-клиентом, работающим внутри процесса Node",
      "app.fetch из Hono, достигнутым через слушатель, преобразующий каждый запрос Node"
    ],
    "correctIndex": 3,
    "explanation": "Ваш собственный сервер Node получает сокеты; слушатель адаптирует каждый запрос в форму Fetch, вызывает app.fetch и записывает Response обратно.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Дано const sub = new Hono().basePath('/v2').get('/status', h); app.route('/api', sub); GET /api/status возвращает?",
    "options": [
      "200 от h, потому что basePath отбрасывается при монтировании",
      "404, потому что basePath и route() не могут сосуществовать",
      "200 от h только на /api/v2/status, потому что оба префикса складываются",
      "Перенаправление с /api/status на /api/v2/status"
    ],
    "correctIndex": 2,
    "explanation": "Монтирование добавляет впереди /api, а собственный basePath подприложения уже добавляет префикс /v2. Эффективный путь — /api/v2/status, поэтому /api/status ничему не совпадает.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Дано cache middleware с maxAge 30 перед GET /feed и запрос, приходящий через 31 секунду, обработчик запускается снова, потому что?",
    "options": [
      "Записи кэша ключируются только по агенту пользователя",
      "maxAge — только подсказка, которую браузеры могут игнорировать на сервере",
      "Сохранённая запись пережила свой срок свежести, поэтому middleware повторяет выполнение downstream и сохраняет новый ответ",
      "Клиент получает 304, потому что истечение maxAge синтезирует условные запросы"
    ],
    "correctIndex": 2,
    "explanation": "После maxAge кэшированная копия устарела. Middleware промахивается (или ревалидирует), и обработчик создаёт свежий ответ для сохранения на следующее окно.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Дано JSX <span {...{ id: 'x1', title: 'Tip' }}>hi</span> рендерится через c.html, выходной span несёт?",
    "options": [
      "Без атрибутов, потому что объектные спреды на элементах игнорируются",
      "Атрибуты id=\"x1\" и title=\"Tip\" с текстом 'hi'",
      "Буквальное имя атрибута '{...}'",
      "Только title, потому что id зарезервирован рантаймом"
    ],
    "correctIndex": 1,
    "explanation": "Распространение объекта на встроенный элемент присваивает каждый ключ как атрибут. Span рендерится с обоими id и title вокруг своего текста.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Дано const ctrl = new AbortController(); ctrl.abort(); const res = await app.request(new Request('http://t/slow', { signal: ctrl.signal })) и обработчик, ждущий долгую операцию, которая проверяет c.req.raw.signal.aborted, обработчик наблюдает?",
    "options": [
      "signal.aborted === false, потому что app.request вычищает сигналы",
      "Нормальный завершённый ответ, потому что прерванные запросы повторяются",
      "signal.aborted === true, поэтому обработчик может бросить работу для уже исчезнувшего клиента",
      "signal.aborted === true, но только после возврата обработчика, потому что сигналы буферизуются"
    ],
    "correctIndex": 2,
    "explanation": "Request, переданный в app.request, несёт свой сигнал в обработчик как c.req.raw.signal. Уже прерванный сигнал позволяет коду с учётом отмены остановиться немедленно.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Дано префиксы в стиле TrieRouter /orgs/:org/settings и /orgs/:org/members, запрос к /orgs/o1/settings сопоставляется обходом?",
    "options": [
      "Общего сегмента /orgs/:org один раз, затем ветвлением к ветви settings",
      "Каждого зарегистрированного шаблона с нуля в порядке регистрации",
      "Поиска cookie перед любым сопоставлением пути",
      "Таблицы маршрутов RPC-клиента вместо серверного маршрутизатора"
    ],
    "correctIndex": 0,
    "explanation": "Дерево сегментов разделяет общий префикс при поиске. Сопоставление проходит /orgs, захват :org, затем выбирает ветвь settings под ним.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Дано два параллельных запроса, чьи обработчики оба ждут sleep после того, как middleware задало c.set('userId', <пользователь этого запроса>), каждый обработчик, читающий c.get('userId'), видит?",
    "options": [
      "Тот userId, который был установлен последним любым из запросов",
      "undefined в обоих, потому что установки теряются через await",
      "Один и тот же первый userId в обоих ответах",
      "Собственный userId своего запроса, потому что хранилище Context на запрос даже при чередовании обработчиков"
    ],
    "correctIndex": 3,
    "explanation": "Каждый запрос владеет своим Context независимо от чередования на await. Параллельные обработчики никогда не видят чужие значения c.set.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Дано app.on('PURGE', '/cache', (c) => c.text('purged')) и GET /cache, ответ?",
    "options": [
      "'purged', потому что app.on совпадает с каждым методом для пути",
      "405 Method Not Allowed, синтезированный ядровой маршрутизацией",
      "404 от notFound, потому что для /cache зарегистрирован только обработчик PURGE",
      "200 с пустым телом подтверждения purge"
    ],
    "correctIndex": 2,
    "explanation": "app.on регистрирует ровно перечисленный метод. GET не совпадает ни с одним обработчиком на этом пути, поэтому отвечает обработка notFound по умолчанию вместо запуска обработчика PURGE.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Дано zValidator('cookie', z.object({ theme: z.enum(['light', 'dark']) })) и Cookie: theme=neon, результат?",
    "options": [
      "Проходит с theme 'neon', потому что перечисления принимают любую строку",
      "Проходит с отброшенным theme, потому что неизвестные значения перечисления вычищаются",
      "Падает валидация (по умолчанию 400), потому что 'neon' нет в перечислении",
      "500, потому что цели cookie нельзя валидировать"
    ],
    "correctIndex": 2,
    "explanation": "Цель cookie собирает cookie в объект, который проверяет схема. 'neon' нарушает перечисление, поэтому валидация падает со стандартным ответом о неудаче.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Дано const route = new Hono().get('/health', (c) => c.json({ ok: true }, 200)); export type Route = typeof route; hc<Route>('http://h').health.$get() типизация для 200 включает?",
    "options": [
      "Тип ошибки, потому что ответы 200 нельзя типизировать",
      "{ ok: boolean } на ветви успеха, совпавшей по статусу 200",
      "Только строку URL, потому что $get не возвращает тип тела",
      "Свойства каждого маршрута в файле, слитые"
    ],
    "correctIndex": 1,
    "explanation": "c.json(obj, 200) вносит { ok: boolean } как тип полезной нагрузки для 200. hc сужает результат по этому литералу статуса.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Дано new Hono<{ Bindings: { DB: string } }>() с обработчиком c.env.DB.concat('!') и app.request('/x', {}, { DB: 'main' }), обработчик возвращает на основе DB 'main' как?",
    "options": [
      "Ошибку типа в месте вызова app.request, потому что env нельзя мокать",
      "Бросание исключения undefined.concat, потому что моки обходят типизацию Bindings",
      "'main!' типизированную как string, потому что мок-окружение удовлетворяет объявленной форме Bindings",
      "Пустую строку, потому что значения мок-окружения отбрасываются"
    ],
    "correctIndex": 2,
    "explanation": "Третий аргумент app.request — объект мок-привязок. Задача DB: 'main' удовлетворяет объявленной форме, поэтому обработчик вычисляет на этом значении.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Дано bearerAuth({ verifyToken: async (t) => t.startsWith('live_') }) на /v2/* и запрос к /v2/me с Authorization: Bearer live_abc, обработчик видит?",
    "options": [
      "401, потому что bearerAuth принимает только токены из cookie",
      "403, потому что префиксы токенов считаются ролями",
      "500, потому что verifyToken должен быть синхронным",
      "Ответ обработчика /v2/me, потому что токен прошёл проверку префикса в verifyToken"
    ],
    "correctIndex": 3,
    "explanation": "bearerAuth делегирует решение verifyToken. 'live_abc' удовлетворяет предикату префикса, поэтому запрос продолжается downstream.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Дано jwt({ secret: 'k', alg: 'HS256' }) и токен, чьё утверждение exp в прошлом, отправленный на защищённый маршрут, ответ?",
    "options": [
      "200 с доверенной истёкшей полезной нагрузкой для одного льготного запроса",
      "500, потому что истёкшие токены — это серверные ошибки",
      "401 от jwt middleware, потому что срок действия — часть проверки",
      "302 перенаправление на эндпоинт обновления, придуманный middleware"
    ],
    "correctIndex": 2,
    "explanation": "Проверка включает exp. Истёкший токен отклоняется с 401 до того, как обработчики смогут доверять его утверждениям.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Дано cors({ origin: ['https://one.example', 'https://two.example'] }) и простой кросс-ориджинный GET с https://two.example, ответ несёт?",
    "options": [
      "Access-Control-Allow-Origin: https://two.example, эхом повторяя совпавший настроенный ориджин",
      "Access-Control-Allow-Origin: * потому что списки схлопываются в подстановку",
      "Без заголовков CORS, потому что простые запросы пропускают middleware CORS",
      "Access-Control-Allow-Origin: https://one.example, всегда первая запись списка"
    ],
    "correctIndex": 0,
    "explanation": "Со списком ориджинов middleware сопоставляет Origin запроса со списком и эхом повторяет совпавшую запись, здесь two.example.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Дано обработчик: const pref = getCookie(c, 'theme') ?? 'light'; return c.text(pref) и запрос без cookie theme, тело?",
    "options": [
      "'undefined' буквальным текстом",
      "500, потому что getCookie бросает исключение при отсутствии",
      "'light', потому что запасной вариант с nullish даёт значение по умолчанию при отсутствии cookie",
      "Пустое тело, потому что text() отбрасывает undefined предпочтения"
    ],
    "correctIndex": 2,
    "explanation": "getCookie возвращает undefined для отсутствующей cookie. Оператор ?? подставляет 'light', давая обработчику предпочтение по умолчанию.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Дано streamSSE пишет по медленному таймеру и клиент отключается, onAbort обработчика срабатывает, чтобы он мог?",
    "options": [
      "Автоматически перезапустить поток для того же клиента",
      "Отменить таймеры и отписаться от своего производителя вместо записи в мёртвый сокет",
      "Сжать оставшиеся фрагменты для переподключения",
      "Переотправить последний id события как cookie"
    ],
    "correctIndex": 1,
    "explanation": "onAbort уведомляет производителя, что потребитель исчез. Обработчик должен остановить таймеры и подписки, а не продолжать генерировать события, которые никто не получит.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Дано Deno.serve({ port: 8000, handler: app.fetch }) и запрос на порт 8000, Deno доставляет его как?",
    "options": [
      "Вызовом app.fetch со стандартным Request и использованием возвращённого Response",
      "Запуском серверного адаптера Node в фоне",
      "Автоматическим преобразованием обработчиков в маршруты Deno.serveHttp",
      "Вызовом RPC-клиента для каждого входящего сокета"
    ],
    "correctIndex": 0,
    "explanation": "Deno родным образом говорит на Fetch, поэтому app.fetch — это обработчик serve. Между Deno и приложением слой трансляции адаптера не нужен.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Дано обработчик вызывает запрос ORM (обычная асинхронная функция), затем возвращает c.json(rows), какая нужна Hono-специфичная интеграция?",
    "options": [
      "Регистрация ORM как маршрутизатора",
      "Замена app.fetch клиентом ORM",
      "Ничего специфичного для фреймвора: ожидаемые строки — это просто данные для c.json в асинхронном обработчике",
      "Подприложение, смонтированное на модель"
    ],
    "correctIndex": 2,
    "explanation": "Экосистемные библиотеки — обычный асинхронный код внутри обработчиков. Hono маршрутизирует запрос; вызов ORM — просто ожидаемая работа перед ответом.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Дано const api = new Hono().get('/items', h); const app = new Hono().route('/v1', api); GET /v1/items достигает h, а GET /items достигает?",
    "options": [
      "h также, потому что монтирования также регистрируют голый подпуть",
      "Обработчика notFound подприложения api",
      "Перенаправления на /v1/items, выдаваемого route()",
      "404 от корневого приложения, потому что подмаршрут существует только под своим монтированием /v1"
    ],
    "correctIndex": 3,
    "explanation": "Монтирование компонует пути только под префиксом. Голый путь /items никогда не был зарегистрирован в корневом приложении, поэтому уходит в notFound.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Дано middleware etag() и compress() оба зарегистрированы, повторный GET, чьё сжатое представление неизменно, должен вернуть?",
    "options": [
      "200 с полным сжатым телом, потому что etag применяются только к кодированию identity",
      "304 без тела, когда If-None-Match совпадает с тегом текущего представления",
      "Сжатый 304, всё равно несущий полное тело",
      "412, потому что два кэширующих middleware конфликтуют"
    ],
    "correctIndex": 1,
    "explanation": "Совпадающий валидатор зарабатывает безтелесный 304 для отдаваемого представления. Сжатие меняет байты в зависимости от согласования, но совпавший тег всё равно замыкает тело.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Дано JSX-компонент const Item = ({ label }) => <li>{label}</li> и <ul><Item label=\"Pen\" /></ul> через c.html, вывод содержит?",
    "options": [
      "<ul><li>Pen</li></ul>",
      "<ul>Pen</ul> без li, который возвращает компонент",
      "<ul><Item label=\"Pen\" /></ul> как буквальный текст",
      "Ничего, потому что компонентам сначала нужна гидратация на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "Серверный JSX вызывает функцию компонента и выдаёт возвращаемый ею <li> внутри <ul>. Свойство label становится текстом элемента.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Дано const res = await app.request('/boom'); где обработчик бросает new HTTPException(418, { message: 'teapot' }) и onError не задан, res.status равен?",
    "options": [
      "500, потому что HTTPException по умолчанию серверная ошибка",
      "418 с сообщением исключения, обработанным обработкой ошибок по умолчанию",
      "200 с 'teapot' как телом успеха",
      "404, потому что брошенные ошибки становятся not-found"
    ],
    "correctIndex": 1,
    "explanation": "Обработка по умолчанию уважает выбранные HTTPException статус и сообщение. Только неожиданные не-HTTP ошибки схлопываются в общий 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Дано app.get('/dup/:a', h1) и app.get('/dup/:b', h2), где h1 вызывает await next() и ничего не возвращает, GET /dup/x обслуживает?",
    "options": [
      "h1, потому что первая регистрация всегда выигрывает даже после next()",
      "Ни один, потому что дублирующиеся формы — ошибка запуска",
      "h2 downstream, потому что next() делегирует второму совпавшему обработчику",
      "Оба обработчика параллельно со слитыми телами"
    ],
    "correctIndex": 2,
    "explanation": "Маршруты одной формы образуют цепочку как middleware. next() из h1 запускает h2, чей ответ становится финальным, когда h1 после этого ничего не добавляет.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Дано middleware: await next(); c.res.headers.append('X-Seen', 'yes') и обработчик, возвращающий c.json({ ok: true }), GET-ответ включает?",
    "options": [
      "Без заголовка X-Seen, потому что код после next() не может трогать ответы",
      "X-Seen только на ответах об ошибках",
      "Дублирующееся поле тела JSON с именем X-Seen вместо заголовка",
      "X-Seen: yes, добавленный к ответу обработчика на выходе"
    ],
    "correctIndex": 3,
    "explanation": "После await next() c.res — это downstream-ответ и остаётся изменяемым для заголовков. Добавление туда оформляет финальный ответ для клиента.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Дано app.post('/echo', async (c) => c.json(await c.req.json())) и провалидированный вариант, где zValidator('json', schema) предшествует тому же обработчику, читающему c.req.valid('json'), провалидированный обработчик получает?",
    "options": [
      "Снова сырое неразобранное тело, потому что валидаторы не сохраняют результаты",
      "Пустой объект, потому что valid() работает только в middleware",
      "Разобранное по схеме (и, возможно, приведённое) значение JSON, готовое к эху",
      "Объект FormData, потому что json-валидаторы нормализуют к данным формы"
    ],
    "correctIndex": 2,
    "explanation": "Валидатор сохраняет свой разобранный вывод там, откуда читает valid('json'). Обработчики используют это типизированное значение вместо повторного разбора одноразового потока тела.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  }
];

