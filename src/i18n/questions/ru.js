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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Что позволяет выбрать передача пользовательского роутера в `new Hono({ router })`?",
    "options": [
      "Какая реализация роутера сопоставляет шаблоны для этого приложения, вместо того чтобы всегда использовать выбор роутера по умолчанию",
      "Статическая папка для приложения",
      "Кодировка тела JSON",
      "Имя cookie сессии"
    ],
    "correctIndex": 0,
    "explanation": "new Hono({router}) выбирает механизм сопоставления для приложения, вместо того чтобы полагаться на выбор роутера по умолчанию.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "В чём различие между идеями RegExpRouter и TrieRouter в семействе роутеров Hono?",
    "options": [
      "TrieRouter компилирует каждый маршрут в одно регулярное выражение, а RegExpRouter хранит маршруты в trie",
      "RegExpRouter компилирует маршруты в регулярные выражения для быстрого сопоставления, а TrieRouter обходит дерево сегментов",
      "RegExpRouter обрабатывает только строки запроса",
      "TrieRouter требует поиска в базе данных для каждого запроса"
    ],
    "correctIndex": 1,
    "explanation": "RegExpRouter предварительно компилирует шаблоны в регулярные выражения для скорости; TrieRouter обходит сегменты, что помогает с шаблонами, которые регулярные выражения обрабатывают плохо.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Как SmartRouter выбирает, как обслуживать запросы?",
    "options": [
      "Он случайно выбирает роутер для каждого запроса",
      "Он объединяет маршруты в один статический файл",
      "Он сначала пробует RegExpRouter и возвращается к другому роутеру, когда RegExpRouter не поддерживает шаблон",
      "Он делегирует сопоставление браузеру"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter пробует RegExpRouter и другие бэкенды по порядку и возвращается к следующему, когда первый не может обработать шаблон.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Чувствительны ли пути маршрутов Hono к регистру для литеральных сегментов?",
    "options": [
      "Нет, все литеральные сегменты перед сопоставлением приводятся к нижнему регистру",
      "Сопоставляются только сегменты в верхнем регистре",
      "Регистр имеет значение только для значений запроса",
      "Да, литеральные сегменты, такие как /Users и /users, — это разные пути"
    ],
    "correctIndex": 3,
    "explanation": "Пути сопоставляются буквально, поэтому литеральные сегменты с разным регистром — это разные маршруты.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Участвует ли строка запроса в сопоставлении маршрута?",
    "options": [
      "Нет, маршруты сопоставляются с pathname, а строка запроса читается отдельно через c.req.query()",
      "Да, для /items?x=1 в шаблоне нужен суффикс ?x=1",
      "Строка запроса становится параметром '*'",
      "Значения запроса должны точно совпадать с литеральными сегментами"
    ],
    "correctIndex": 0,
    "explanation": "Сопоставление использует только pathname; значения запроса доступны отдельно через c.req.query().",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Какая форма шаблона ограничивает параметр регулярным выражением?",
    "options": [
      "Квадратные скобки, добавленные к литеральному пути",
      "Шаблон в фигурных скобках, такой как /posts/:slug{[a-z-]+}, на роутере, поддерживающем параметры с регулярными выражениями",
      "Флаг запроса с именем regex",
      "Отдельная запись в routes.json для каждого шаблона"
    ],
    "correctIndex": 1,
    "explanation": "Параметры, ограниченные регулярным выражением, используют синтаксис :name{pattern} на роутерах, поддерживающих параметры с регулярными выражениями.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Когда запросу /static/logo.png могли бы подойти и /static/logo.png, и /static/*, какой шаблон более конкретный?",
    "options": [
      "Подстановочный, потому что * проверяется первым",
      "Зарегистрированный вторым, независимо от шаблона",
      "Литеральный шаблон /static/logo.png, потому что конкретный сегмент лучше подстановочного",
      "Ни один, Hono сообщает о конфликте маршрутизации"
    ],
    "correctIndex": 2,
    "explanation": "Литеральный сегмент конкретнее подстановочного, поэтому он выигрывает независимо от порядка регистрации.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Можно ли повторно использовать одну функцию обработчика для нескольких маршрутов, зарегистрировав её по нескольким путям?",
    "options": [
      "Нет, каждый обработчик можно зарегистрировать в приложении только один раз",
      "Повторное использование разрешает только app.all",
      "Для повторного использования нужно копировать исходный код функции",
      "Да, один и тот же обработчик можно передать в несколько регистраций app.get/app.post"
    ],
    "correctIndex": 3,
    "explanation": "Одну и ту же функцию обработчика можно зарегистрировать для многих пар метод+путь.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Чего даёт регистрация универсального шаблона, такого как app.all('*', handler)?",
    "options": [
      "Обработчик, сопоставляющий любой путь, часто используемый как SPA или запасной вариант в конце",
      "Обработчик только для корневого пути",
      "Маршрут, сопоставляющий только числовые идентификаторы",
      "Шаблон, отключающий все остальные маршруты"
    ],
    "correctIndex": 0,
    "explanation": "app.all('*', handler) сопоставляет каждый путь, обеспечивая отдачу SPA или запасной вариант на крайний случай.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Как обрабатывается закодированная косая черта (%2F) внутри сегмента пути?",
    "options": [
      "Она всегда разделяет путь на два сегмента",
      "Из-за неё маршрут не может совпасть",
      "Она добавляется к строке запроса",
      "Она остаётся внутри одного сегмента при сопоставлении и декодируется в / в захваченном параметре"
    ],
    "correctIndex": 3,
    "explanation": "%2F не разделяет сегменты при сопоставлении; захваченное значение после этого декодируется по процентам (percent-decoded).",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Значение какого вида возвращает `c.json(data, status)`?",
    "options": [
      "Response по веб-стандартам с телом JSON, типом содержимого JSON и заданным статусом",
      "Обычный объект JavaScript, который рантайм сериализует позже",
      "Значение cookie",
      "Promise, который middleware должен разрешить вручную"
    ],
    "correctIndex": 0,
    "explanation": "c.json собирает Response с JSON, типом содержимого application/json и запрошенным статусом.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Что `c.text(body, status)` устанавливает в собираемом им ответе?",
    "options": [
      "Тип содержимого application/json",
      "Текст тела с типом содержимого text/plain и выбранным статусом",
      "Заголовок перенаправления Location",
      "Вообще никакого типа содержимого"
    ],
    "correctIndex": 1,
    "explanation": "c.text собирает Response с text/plain и запрошенным статусом.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Как middleware может добавить заголовок, который должен появиться, даже когда обработчик позже вернёт собственный ответ?",
    "options": [
      "Записав его в тело запроса",
      "Вернув строку из middleware",
      "Установить его через c.header() до next(), чтобы заданные заранее заголовки объединились с ответом обработчика",
      "Заголовки могут устанавливать только обработчики"
    ],
    "correctIndex": 2,
    "explanation": "Заголовки, заданные через c.header() до next(), объединяются с ответом нижестоящего обработчика.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Для чего предназначен `c.res` в Context?",
    "options": [
      "Он хранит значения запроса из строки запроса",
      "Это подключение к базе данных",
      "Он перечисляет зарегистрированные маршруты",
      "Он открывает текущий ответ, чтобы middleware могло проверить или заменить его после next()"
    ],
    "correctIndex": 3,
    "explanation": "c.res открывает проходящий ответ, чтобы middleware могло проверить статус/заголовки или заменить его.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Что делает присвоение `c.res = newResponse` до next() для нижестоящего обработчика, который возвращает собственный ответ?",
    "options": [
      "Возвращённый обработчиком ответ заменяет заранее заданный, если middleware после этого не переназначит c.res",
      "Заранее заданный ответ всегда выигрывает, и обработчик пропускается",
      "Он добавляет заранее заданное тело к телу обработчика",
      "Он выбрасывает исключение, потому что c.res доступен только для чтения"
    ],
    "correctIndex": 0,
    "explanation": "Ответ, возвращённый обработчиком, вытесняет ранее заданный c.res, если middleware не переназначит его после next().",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Как `c.status(code)` взаимодействует со следующим вызовом `c.json(...)` без указания статуса?",
    "options": [
      "c.json() всегда сбрасывает статус в 200",
      "Ранее установленный статус используется для ответа, собираемого c.json()",
      "c.status() работает только в middleware",
      "Статус сохраняется как cookie"
    ],
    "correctIndex": 1,
    "explanation": "c.status() записывает статус, который будет использовать следующий помощник ответа, вызванный без статуса.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "handlers"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Что делает или выбрасывает `c.executionCtx` при обращении вне рантайма Cloudflare Workers?",
    "options": [
      "Он возвращает process.env",
      "Он создаёт поддельный таймер",
      "Он выбрасывает исключение, потому что в этом рантайме нет контекста выполнения",
      "Он возвращает тело запроса"
    ],
    "correctIndex": 2,
    "explanation": "executionCtx работает только в Workers; обращение к нему в другом месте выбрасывает исключение, потому что контекста выполнения нет.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Как обычно объявляются типизированные переменные в Context для c.set и c.get?",
    "options": [
      "Добавлением полей в topics.json",
      "Аннотированием типа возвращаемого значения обработчика",
      "Переменные всегда имеют тип `any`, и возможности типизации нет",
      "Через generic Variables у приложения или фабрики, например new Hono<{ Variables: { userId: string } }>()"
    ],
    "correctIndex": 3,
    "explanation": "Типизация Variables<E> заставляет ключи и типы значений c.set/c.get проверяться во время компиляции.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Что даёт `c.newResponse(body, init)` обработчику такого, чего сам по себе c.json() выразить не может?",
    "options": [
      "Полностью пользовательский Response, собранный из тела и объекта init со статусом и заголовками",
      "Транзакцию базы данных",
      "Автоматическое согласование содержимого",
      "Апгрейд до websocket"
    ],
    "correctIndex": 0,
    "explanation": "c.newResponse позволяет вызывающему коду задавать произвольные тело/статус/заголовки вместо форм, фиксированных помощниками.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Как middleware может добавить второе значение в заголовок ответа, а не заменить его?",
    "options": [
      "Вызвав c.header дважды с одинаковым значением, что всегда добавляет значение",
      "Установив заголовок на c.req",
      "Режим добавления доступен только обработчикам",
      "Передав { append: true } в качестве аргумента опций в c.header(name, value, { append: true })"
    ],
    "correctIndex": 3,
    "explanation": "Опция append у c.header добавляет значение, а не перезаписывает существующий заголовок.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Что возвращает фабрика middleware, такая как logger()?",
    "options": [
      "Функцию middleware, настроенную этими опциями и готовую к регистрации через app.use()",
      "Экземпляр HTTP-сервера",
      "Обработчик маршрута, завершающий каждый запрос",
      "Схему JSON"
    ],
    "correctIndex": 0,
    "explanation": "Фабрики, такие как logger(), возвращают настроенную функцию middleware, готовую для app.use().",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "ecosystem"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "В луковичной (onion) модели в каком порядке выполняется код после next() относительно обработчика?",
    "options": [
      "Всегда до обработчика",
      "Код после next() выполняется после обработчика, от самого внутреннего middleware наружу",
      "Только когда обработчик выбрасывает исключение",
      "Только в порядке регистрации на пути внутрь"
    ],
    "correctIndex": 1,
    "explanation": "Код после next() выполняется на пути обратно наружу, начиная с самого внутреннего, после завершения нижестоящего кода.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Что должно делать middleware с ответом, который оно хочет использовать для короткого замыкания?",
    "options": [
      "Вызывать next() дважды",
      "Выбрасывать обычную ошибку Error",
      "Вернуть Response (например, c.text('blocked', 401)), не вызывая next()",
      "Установить cookie и вернуть undefined"
    ],
    "correctIndex": 2,
    "explanation": "Возврат Response без next() замыкает цепочку: нижестоящие обработчики никогда не запускаются.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Чем типичное использование createMiddleware из hono/factory отличается от обычной встроенной функции?",
    "options": [
      "Оно компилирует middleware в WebAssembly",
      "Оно автоматически регистрирует middleware глобально",
      "Оно полностью заменяет необходимость в next()",
      "Оно создаёт повторно используемое middleware, чей Context и окружение типизируются заданным вами generic"
    ],
    "correctIndex": 3,
    "explanation": "createMiddleware<E>() собирает повторно используемое middleware, чей Context и окружение (env) типизируются через E.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Почему auth-middleware обычно должно выполняться раньше обработчиков, читающих аутентифицированного пользователя из c.get()?",
    "options": [
      "Потому что middleware, устанавливающее значение пользователя в Context, должно выполниться до того, как обработчик его прочитает",
      "Обработчики вообще не могут читать переменные Context",
      "Чтобы работать, auth-middleware должно быть последним",
      "Порядок в Hono никогда не имеет значения"
    ],
    "correctIndex": 0,
    "explanation": "Middleware выполняется в порядке регистрации, поэтому задающее значение middleware должно выполниться раньше читающего обработчика.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Что происходит, если middleware вызывает `await next()`, а затем возвращает совершенно новый Response вместо изменения c.res?",
    "options": [
      "Оба ответа отправляются объединёнными",
      "Возвращённый ответ заменяет для клиента нижестоящий ответ",
      "Нижестоящий ответ всегда выигрывает",
      "Hono автоматически объединяет их тела"
    ],
    "correctIndex": 1,
    "explanation": "Response, возвращённый после await next(), полностью заменяет нижестоящий ответ.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Чем регистрация middleware, ограниченная путём, через app.use('/api/*', mw), отличается от app.use(mw)?",
    "options": [
      "Ограниченное middleware выполняется только после обработчиков",
      "Неограниченное middleware выполняется только для POST",
      "Ограниченная форма выполняется только для запросов под /api/, а неограниченная форма — для каждого запроса",
      "Ограничение изменяет путь URL"
    ],
    "correctIndex": 2,
    "explanation": "app.use('/api/*', mw) ограничивает mw этим префиксом; app.use(mw) выполняется для всех запросов.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Когда код, изменяющий ответ, помещают после `await next()`, а не перед ним?",
    "options": [
      "Только для журналирования имён пользователей",
      "Когда обработчик ещё не зарегистрирован",
      "Никогда, код после next() игнорируется",
      "Когда ему нужно проверить или изменить финальный статус, заголовки или тело, созданные нижестоящим кодом"
    ],
    "correctIndex": 3,
    "explanation": "После next() в c.res лежит финальный ответ, поэтому там можно подправить статус и заголовки.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Каков эффект регистрации middleware через app.use(a, b, c) в одном вызове?",
    "options": [
      "Middleware выполняются в перечисленном порядке как одна составленная цепочка",
      "Они выполняются параллельно и гоняются друг с другом",
      "Регистрируется только первое из них",
      "Они сортируются по алфавиту"
    ],
    "correctIndex": 0,
    "explanation": "app.use(a, b, c) компонует их в этом порядке в одну цепочку middleware.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Может ли middleware быть синхронной функцией, если оно ничего не ожидает (await)?",
    "options": [
      "Нет, middleware всегда должно быть async-функцией",
      "Синхронное middleware не может устанавливать переменные Context",
      "Синхронное middleware работает только в тестах",
      "Да, обычное синхронное middleware, которое вызывает next() или возвращает Response, допустимо"
    ],
    "correctIndex": 3,
    "explanation": "Middleware может быть синхронным; async нужен только когда оно что-то ожидает.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Что обязан сделать завершающий обработчик такого, чего не требуется делать мидлвару?",
    "options": [
      "Вернуть Response, который завершает запрос; мидлвар вместо этого может вызвать next() и ничего не возвращать",
      "Всегда вызывать next(), чтобы дойти до обработчиков",
      "Вернуть обычный объект, который Hono превратит в JSON",
      "Завершающие обработчики не могут быть async"
    ],
    "correctIndex": 0,
    "explanation": "Завершающий обработчик формирует итоговый Response; мидлвар может передать управление через next() и завершиться без результата.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Какой метод регистрации назначает обработчик на путь для любого HTTP-метода?",
    "options": [
      "app.any(path, handler)",
      "app.all(path, handler)",
      "app.use(path, handler) — для завершающей обработки",
      "app.on('*', path, handler)"
    ],
    "correctIndex": 1,
    "explanation": "app.all назначает обработчик на путь для любого HTTP-метода.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Зачем назначать один обработчик сразу на PUT и PATCH через app.on?",
    "options": [
      "У PUT и PATCH всегда должны быть отдельные обработчики",
      "app.on объединяет тела двух запросов",
      "Оба метода обычно заменяют или обновляют один и тот же ресурс, поэтому общую логику обновления можно реализовать в одном обработчике",
      "Один метод затенял бы другой"
    ],
    "correctIndex": 2,
    "explanation": "У PUT и PATCH часто совпадает смысл обновления, поэтому один обработчик в app.on избавляет от дублирования.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Можно ли в одной регистрации маршрута задать несколько обработчиков, цепочкой вызывающих next()?",
    "options": [
      "Нет, лишние обработчики вызывают ошибку при регистрации",
      "Цепочкой можно связывать только мидлвары",
      "Связанные обработчики автоматически используют общее тело ответа",
      "Да, переданные вместе обработчики выполняются по порядку, и каждый может вызвать next()"
    ],
    "correctIndex": 3,
    "explanation": "Несколько обработчиков одного маршрута выполняются по порядку; каждый из них может дождаться next(), чтобы продолжить цепочку.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Что означает возвращённое обработчиком значение undefined, если мидлвар не задал c.res заранее?",
    "options": [
      "Этот обработчик не даёт завершающего ответа — в отличие от ситуации, когда он возвращает Response",
      "Hono синтезирует тело JSON {ok:true}",
      "Это автоматически трактуется как статус 204",
      "Hono всегда переходит к следующему маршруту"
    ],
    "correctIndex": 0,
    "explanation": "Возврат undefined означает, что этот обработчик не даёт завершающего ответа (в отличие от возврата Response).",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Почему маршруты GET в Hono обычно отвечают и на запросы HEAD?",
    "options": [
      "Маршрутизатор переписывает HEAD в POST",
      "По HTTP предполагается, что HEAD ведёт себя как GET, но без тела, и Hono по умолчанию обслуживает запросы HEAD обработчиком GET",
      "Браузеры никогда не отправляют HEAD в API",
      "app.get явно регистрирует HEAD в коде"
    ],
    "correctIndex": 1,
    "explanation": "HEAD ведёт себя как GET без тела; по умолчанию Hono обслуживает HEAD теми же маршрутами GET.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Может ли обработчик вернуть обычный веб-ответ Response вместо результата c.json() или c.text()?",
    "options": [
      "Нет, обработчики обязаны использовать вспомогательные методы ответа контекста",
      "Обычные Response разрешены только в мидлварах",
      "Да, вернуть напрямую new Response(body, init) — допустимый результат обработчика",
      "Возврат Response вызовет ошибку, если обработчик не async"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик может вернуть любой Response, в том числе созданный напрямую через new Response().",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Что принимает и что возвращает fetch-обработчик app.fetch?",
    "options": [
      "Только объект Node IncomingMessage",
      "Номер порта и обратный вызов",
      "Ничего — он сам начинает слушать порт",
      "Стандартный Request на входе и Promise со стандартным Response на выходе"
    ],
    "correctIndex": 3,
    "explanation": "app.fetch — это стандартный fetch-обработчик: на входе Request, на выходе Promise<Response>.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Когда app.on с пользовательской строкой метода полезнее, чем app.all?",
    "options": [
      "Когда обработчик должен получать запросы только с одним конкретным, возможно нестандартным методом",
      "Когда подходить должны все методы",
      "Когда нужно зарегистрировать глобальный мидлвар",
      "Когда путь — только универсальный шаблон перехвата всего"
    ],
    "correctIndex": 0,
    "explanation": "app.on('<METHOD>', ...) нацелен на один (возможно, пользовательский) метод — в отличие от app.all.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Может ли обработчик делегировать работу, вернув Response, полученный от вызова другой функции-обработчика?",
    "options": [
      "Нет, обработчики могут возвращать только результаты c.json()",
      "Делегирование возможно только через app.route",
      "Возвращённый ответ никуда не используется",
      "Да, возврат Response этого обработчика делает его ответом для текущего маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Возврат Response другого обработчика передаёт ему формирование ответа для текущего маршрута.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Что предоставляет c.req помимо сырого Request?",
    "options": [
      "Вспомогательные методы HonoRequest — param(), query(), header() и valid(), — дополняющие стандартный API",
      "Только методы потоков Node.js",
      "Построитель запросов SQL",
      "Таблицу маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "HonoRequest добавляет к стандартному API Request методы param, query, header и valid.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Что вернёт c.req.header(name), если клиент отправит этот заголовок дважды?",
    "options": [
      "Только последнее значение",
      "Объединённое значение заголовка одной строкой — по семантике Fetch Headers",
      "Массив значений",
      "undefined — повтор заголовка недопустим"
    ],
    "correctIndex": 1,
    "explanation": "Метод Headers.get() из Fetch объединяет повторяющиеся заголовки в одну строку через запятую.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Как обработчик может при необходимости разобрать значения строки запроса напрямую из полного URL?",
    "options": [
      "Доступен только c.req.raw.query()",
      "Строка запроса вырезается из c.req.url",
      "Через new URL(c.req.url).searchParams — наряду с вспомогательными методами c.req.query()",
      "Для разбора URL нужен маршрутизатор"
    ],
    "correctIndex": 2,
    "explanation": "c.req.url — полный URL запроса, поэтому URLSearchParams может прочитать его строку запроса напрямую.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Как задать тип телу JSON, которое читается без проверки валидатором?",
    "options": [
      "Типизировать тела можно только валидаторами",
      "Обязательно приведение через unknown",
      "json() принимает аргумент-схему",
      "Вызвать c.req.json<YourType>(), и разобранное значение получит этот тип"
    ],
    "correctIndex": 3,
    "explanation": "c.req.json<T>() — это общий запасной вариант для типизированных тел без валидатора.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators",
      "typescript"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Что произойдёт, если обработчик дождётся c.req.json() при пустом теле?",
    "options": [
      "Разбор JSON выбросит ошибку, которая попадёт в onError (как правило, статус 400/500), если обработчик сам её не перехватит",
      "Автоматически вернётся {}",
      "Вернётся null",
      "Маршрутизатор вернёт 411 ещё до обработчика"
    ],
    "correctIndex": 0,
    "explanation": "Пустое тело не является допустимым JSON, поэтому c.req.json() выбрасывает ошибку в обработчик ошибок.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "error-handling"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Что обрабатывает c.req.parseBody(), чего не умеет c.req.json()?",
    "options": [
      "Массивы JSON с числовыми идентификаторами",
      "Тела форм multipart и urlencoded, разбирая их на поля формы",
      "Заголовки ответа",
      "Параметры пути"
    ],
    "correctIndex": 1,
    "explanation": "parseBody разбирает поля форм multipart и urlencoded, с которыми json() не справляется.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Почему тело можно прочитать через стандартный поток Request только один раз?",
    "options": [
      "Hono удаляет тела после маршрутизации",
      "Валидаторы кэшируют каждое тело навсегда",
      "Тело Fetch — это поток однократного чтения, если его не клонировать до потребления",
      "Тела истекают после первого обработчика по замыслу маршрутизатора"
    ],
    "correctIndex": 2,
    "explanation": "Поток тела Fetch потребляется один раз; прежде чем читать дважды, сделайте клон.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Может ли обработчик вызвать c.req.text(), а затем c.req.json() для одного и того же неклонированного запроса?",
    "options": [
      "Да, Hono автоматически кэширует разобранные тела",
      "Только если между ними работает валидатор",
      "Чтение текста по замыслу можно повторять",
      "Нет, поток тела однократного чтения уже потреблён, поэтому второе чтение завершится ошибкой, если запрос заранее не клонировали"
    ],
    "correctIndex": 3,
    "explanation": "Тела — это потоки однократного чтения; для второго чтения нужен клон, сделанный до потребления.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Как ведёт себя c.req.header(name) для заголовка, который клиент не отправлял?",
    "options": [
      "Возвращает undefined",
      "Всегда возвращает пустую строку",
      "Выбрасывает TypeError",
      "Возвращает само имя заголовка"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствующие заголовки читаются как undefined, поэтому вызывающему коду нужно явно учитывать их отсутствие.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Что возвращает c.req.path по сравнению с c.req.url?",
    "options": [
      "Полный URL со строкой запроса",
      "Только строку запроса",
      "Метод запроса",
      "Только часть pathname, тогда как url — полный URL запроса"
    ],
    "correctIndex": 3,
    "explanation": "c.req.path — это только pathname; c.req.url включает схему, хост и строку запроса.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Помимо тела JSON, какие части запроса могут проверять валидаторы Hono?",
    "options": [
      "Строку запроса, параметры пути, заголовки, cookies, данные формы и JSON",
      "Только JSON и строку запроса",
      "Только заголовок Authorization",
      "Только файлы multipart"
    ],
    "correctIndex": 0,
    "explanation": "Валидаторы охватывают не только JSON, но и цели json, query, param, header, cookie и form.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Что содержит аргумент `valid()`, передаваемый в функцию проверки валидатора для цели json?",
    "options": [
      "Итоговый Response",
      "Разобранное значение тела JSON до проверки схемой или вручную",
      "Объект параметров маршрута",
      "Сырые заголовки запроса"
    ],
    "correctIndex": 1,
    "explanation": "Функция проверки валидатора для json получает разобранное значение тела, чтобы проверить его или преобразовать.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Почему читать проверенное значение через c.req.valid('json') лучше, чем заново разбирать тело через await c.req.json() в обработчике?",
    "options": [
      "valid() читает поток второй раз",
      "json() нельзя вызывать в обработчиках",
      "Валидатор уже считал и преобразовал поток тела, а valid() возвращает этот сохранённый типизированный результат",
      "Валидаторы кэшируют тело в глобальной переменной"
    ],
    "correctIndex": 2,
    "explanation": "valid() возвращает сохранённый результат валидатора; повторное чтение потока нарушило бы его или завершилось ошибкой.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Как представлены имена заголовков в проверенном объекте цели 'header'?",
    "options": [
      "Имена заголовков сохраняют регистр, в котором их прислал клиент",
      "Заголовки проверяются из тела JSON",
      "Для проверки заголовков нужен доступ к c.req.raw",
      "Ключи заголовков приводятся к нижнему регистру, поэтому поле схемы x-token читает заголовок запроса X-Token"
    ],
    "correctIndex": 3,
    "explanation": "Проверка заголовков читает нормализованные ключи в нижнем регистре — в соответствии с нечувствительностью имён заголовков к регистру в Fetch.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Как разбор объектов в Zod по умолчанию обращается с неизвестными ключами JSON, отсутствующими в схеме?",
    "options": [
      "Они вырезаются из разобранного результата, возвращаемого valid()",
      "Они автоматически вызывают ответ 400",
      "Они копируются без изменений",
      "Они становятся параметрами пути"
    ],
    "correctIndex": 0,
    "explanation": "Объекты Zod по умолчанию отбрасывают неизвестные ключи, поэтому в вывод valid() они не попадают.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Что меняет z.coerce.number() для значения строки запроса вида ?page=2?",
    "options": [
      "Отклоняет числовые строки",
      "Строка '2' из запроса приводится к числу 2 ещё до завершения проверки",
      "Оставляет значение строкой",
      "Работает только с телами JSON"
    ],
    "correctIndex": 1,
    "explanation": "z.coerce.number() преобразует строку запроса '2' в число 2 во время проверки.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "rpc-client"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Какой дополнительный ответ при неудаче может вернуть хук zValidator по сравнению с поведением по умолчанию?",
    "options": [
      "Апгрейд до websocket",
      "Перенаправление на страницу входа",
      "Пользовательский Response, например тело JSON со статусом 422 и списком ошибок полей",
      "Ничего — поведение по умолчанию изменить нельзя"
    ],
    "correctIndex": 2,
    "explanation": "Хук может вернуть любой Response (например, 422 с ошибками полей) вместо ответа по умолчанию.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Почему одну и ту же схему валидатора можно использовать и для серверной проверки, и для типов RPC-клиента?",
    "options": [
      "Схемы преобразуются в routes.json",
      "Клиент повторно выполняет серверный код проверки",
      "TypeScript полностью стирает типы схем во время компиляции",
      "Выведенные типы входа и выхода из одного определения схемы попадают в типы обработчиков Hono и клиента hc"
    ],
    "correctIndex": 3,
    "explanation": "Одна схема задаёт и проверку во время выполнения, и выведенные типы, используемые обработчиками и hc.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Что, помимо схем Zod, позволяет адаптер Standard Schema принимать валидатору?",
    "options": [
      "Схемы библиотек, таких как Valibot или ArkType, реализующих спецификацию Standard Schema",
      "Только написанные вручную функции",
      "Определения таблиц SQL",
      "Документы OpenAPI"
    ],
    "correctIndex": 0,
    "explanation": "Адаптеры Standard Schema позволяют подключать схемы Valibot и ArkType к валидаторам Hono наравне с Zod.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Что возвращает c.req.valid('form') после работы валидатора формы?",
    "options": [
      "Стандартный экземпляр FormData",
      "Сырой поток байтов multipart",
      "Только поля файлов",
      "Разобранные поля формы в виде объекта (файлы — как были переданы), а не сырой FormData"
    ],
    "correctIndex": 3,
    "explanation": "valid('form') возвращает разобранные поля формы в виде объекта, при этом файлы сохраняются как есть.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Как через клиент hc вызывается корневой маршрут сервера `GET /`?",
    "options": [
      "Через client.$get() прямо на клиенте, поскольку у корня нет свойства-сегмента пути",
      "Через client.root.$get()",
      "Корневые маршруты нельзя вызывать через hc",
      "Через client.index.$post()"
    ],
    "correctIndex": 0,
    "explanation": "У корневого маршрута нет свойства-сегмента, поэтому hc предоставляет его как сам client.$get().",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Как вызов client.posts[':id'].$get({ param: { id: '7' } }) превращается в HTTP-запрос?",
    "options": [
      "Он отправляет POST /posts, поместив id в тело",
      "Он собирает GET /posts/7 на базовом URL клиента и отправляет запрос",
      "При $get он только строит URL, но не выполняет fetch",
      "Он подставляет :id в строку запроса"
    ],
    "correctIndex": 1,
    "explanation": "hc строит путь по дереву маршрутов и подставляет значения сегментов-параметров в квадратных скобках.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Как путь в базовом URL hc влияет на вызовы?",
    "options": [
      "Базовый путь игнорируется и используется только хост",
      "Базовый путь заменяет сегменты пути маршрута",
      "Базовый путь ставится перед каждым путём маршрута, поэтому hc<...>('http://h/api').items.$get() запрашивает /api/items",
      "Базовые пути работают только для вызовов $url()"
    ],
    "correctIndex": 2,
    "explanation": "hc подставляет путь базового URL перед путём каждого маршрута при формировании URL запросов.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Почему маршруты нужно связывать в цепочку (или экспортировать тип приложения), чтобы вывод типов hc<AppType> видел их все?",
    "options": [
      "hc обходит файловую систему сервера",
      "Цепочка меняет только маршрутизацию во время выполнения",
      "TypeScript вместо этого читает routes.json",
      "hc выводит типы из типа приложения; регистрации на голом new Hono() без цепочки не входят в экспортируемый тип маршрутов, если тип цепочки не сохранён"
    ],
    "correctIndex": 3,
    "explanation": "Маршруты попадают в AppType через цепочку; экспортированный typeof захватывает всё дерево маршрутов.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Какой суффикс метода hc отправляет HTTP DELETE с параметром пути?",
    "options": [
      "client.items[':id'].$delete({ param: { id: '9' } }) отправляет DELETE /items/9",
      "client.items.$remove({ param: { id: '9' } })",
      "client.items[':id'].$get({ param: { id: '9' } })",
      "client.items[':id'].$post({ param: { id: '9' } })"
    ],
    "correctIndex": 0,
    "explanation": "Суффиксы DELETE и PATCH отправляют соответствующие глаголы; цепочка свойств повторяет сегменты пути.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing",
      "handlers"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Как hc отправляет массивное значение строки запроса, например { tag: ['a', 'b'] }?",
    "options": [
      "Отправляет tag=a,b одним значением через запятую",
      "Повторяет ключ несколько раз, получая в запросе ?tag=a&tag=b",
      "Массивы в строке запроса отклоняются",
      "Преобразует массив в JSON и отправляет одним значением"
    ],
    "correctIndex": 1,
    "explanation": "Массивные значения строки запроса сериализуются повторяющимися ключами — по соглашениям URLSearchParams.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Может ли один вызов hc объединить входные данные param, query и json?",
    "options": [
      "Нет, каждый вызов принимает ровно один вид входных данных",
      "Объединять их может только fetch()",
      "Да, один объект аргумента может нести ключи param, query и json для маршрутов, принимающих все три",
      "Для объединения входных данных нужен сырой fetch"
    ],
    "correctIndex": 2,
    "explanation": "Один аргумент hc может одновременно нести ключи param, query и json.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Какую форму входных данных использует вызов POST в hc для тела JSON?",
    "options": [
      "{ body: 'raw string' } — всегда",
      "{ query: {...} } для тел JSON",
      "Объект входных данных не принимается",
      "{ json: {...} } — в соответствии с проверенным JSON-входом на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Вызовы POST в hc передают тело JSON под ключом json — в соответствии с проверенным входом на сервере.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Что код клиента должен сделать сам после успешной отработки вызова hc?",
    "options": [
      "Проверить res.ok и статус и разобрать тело (например, await res.json()), поскольку hc возвращает Response",
      "Ничего — hc сам разбирает и проверяет тело",
      "hc выбрасывает ошибку при любом статусе не 2xx",
      "hc напрямую возвращает обычный объект обработчика"
    ],
    "correctIndex": 0,
    "explanation": "hc разрешается в Response; разбор тела и ветвление по ошибкам остаются на вызывающем коде.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Что происходит, если лежащий в основе вызова hc fetch отклоняет промис (например, сервер недоступен)?",
    "options": [
      "Вызов разрешается в синтезированный Response со статусом 404",
      "Вызов разрешается в Response со статусом 500 от Hono",
      "hc молча повторяет запрос бесконечно",
      "Промис вызова hc отклоняется с этой сетевой ошибкой, а не разрешается в Response"
    ],
    "correctIndex": 3,
    "explanation": "Отклонённый fetch (сетевая ошибка) отклоняет промис hc, а не даёт Response.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Какие две составляющие обычно объявляет дженерик Env в new Hono<E>()?",
    "options": [
      "Bindings для значений окружения и Variables для значений контекста по отдельному запросу",
      "Только маршруты и мидлвары",
      "Заголовки и строки запроса",
      "Схемы и вложенные приложения"
    ],
    "correctIndex": 0,
    "explanation": "Env<E> делится на Bindings (окружение) и Variables (значения контекста по отдельному запросу).",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Как следует объявлять в Env необязательную привязку, например пространство ключей KV?",
    "options": [
      "Привязки всегда обязательны на этапе компиляции",
      "Как необязательное свойство Bindings, например Bindings: { KV?: KVNamespace }, чтобы обработчики перед использованием проверяли его наличие",
      "Необязательные привязки объявить нельзя",
      "Свойства Env неявно являются необязательными числами"
    ],
    "correctIndex": 1,
    "explanation": "Необязательные свойства Bindings моделируют привязки, которых может не быть, и заставляют перед использованием проверить их наличие.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Откуда берутся типы разрешённых имён для c.req.param('id')?",
    "options": [
      "Только из вручную объявленного интерфейса",
      "Из схемы JSON",
      "Из литерала шаблона маршрута, поэтому имена параметров выводятся для каждого маршрута отдельно",
      "Имена параметров всегда являются ключами `string` без вывода типов"
    ],
    "correctIndex": 2,
    "explanation": "Литералы шаблонов маршрутов задают типы имён параметров, доступных через c.req.param().",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Что представляет дженерик-параметр шаблона пути у контекста маршрута?",
    "options": [
      "Тип порта сервера",
      "Тип схемы JSON",
      "Индекс порядка мидлваров",
      "Литерал пути маршрута (например, '/users/:id'), который ограничивает имена для param() в этом обработчике"
    ],
    "correctIndex": 3,
    "explanation": "Дженерик шаблона в Context связывает типизацию param() с конкретным литералом пути маршрута.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "routing",
      "context"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Как отдельная функция-обработчик может получить типизированный Context без экземпляра приложения?",
    "options": [
      "Аннотировав её параметр типом Context для дженерика Env этого приложения",
      "Отдельные обработчики всегда имеют тип any",
      "Context нужно импортировать из маршрутизатора",
      "Так можно типизировать только мидлвары"
    ],
    "correctIndex": 0,
    "explanation": "Аннотация параметра Context<E> у отдельного обработчика даёт полностью типизированные c.env и c.var.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Как можно типизировать Input обработчика для данных строки запроса из валидатора?",
    "options": [
      "Приведя результат c.req.query() к any",
      "Через типы валидатора и схемы, передаваемые в c.req.valid('query')",
      "Типы входа существуют только во время выполнения",
      "Типизировать можно только тела JSON"
    ],
    "correctIndex": 1,
    "explanation": "valid() типизируется из схемы, поэтому обработчики получают тип разобранного результата напрямую.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "validators"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Почему не стоит объявлять Bindings как Record<string, any> в дженерике Env?",
    "options": [
      "Record<string, any> обязателен для привязок Workers",
      "Конкретные типы Env не могут включать секреты",
      "Это теряет проверку имён и типов свойств c.env и позволяет обработчикам молча читать привязки с опечатками или небезопасные привязки",
      "Любые привязки работают быстрее во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Конкретные типы Bindings сохраняют проверку обращений к c.env вместо молчаливого any.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Что захватывает экспорт `type AppType = typeof route` от приложения, собранного цепочкой вызовов?",
    "options": [
      "Только последний зарегистрированный маршрут",
      "Конфигурацию порта сервера",
      "Функции обработчиков во время выполнения",
      "Полное выведенное дерево маршрутов, используемое hc<AppType> для полностью типизированных вызовов"
    ],
    "correctIndex": 3,
    "explanation": "typeof собранного цепочкой маршрута захватывает каждую регистрацию цепочки в экспортированном клиентском типе.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Как Bindings в дженерике Env влияют на доступ к c.env в обработчиках?",
    "options": [
      "Объявленные имена и типы привязок становятся свойствами c.env с проверкой",
      "Привязки автоматически читаются из process.env",
      "c.env игнорирует объявленные типы на этапе компиляции",
      "Привязки применяются только к тестам"
    ],
    "correctIndex": 0,
    "explanation": "Объявленные Bindings становятся типизированными свойствами c.env с проверкой на этапе компиляции.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Что даёт вызову клиента hc выведенный тип входа схемы валидатора?",
    "options": [
      "hc принимает любой объект JSON независимо от схемы",
      "Типы входа доступны только на сервере",
      "Клиент должен вручную дублировать типы",
      "Форма аргументов $post и $get проверяется на этапе компиляции по входному типу схемы"
    ],
    "correctIndex": 3,
    "explanation": "Выведенный вход схемы попадает в аргументы вызовов hc, поэтому данные не того типа не скомпилируются.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Почему мидлвар аутентификации лучше ограничивать защищёнными префиксами, а не регистрировать глобально?",
    "options": [
      "Ограничение защищает только маршруты, которым нужна личность пользователя, а публичные маршруты остаются доступны без учётных данных",
      "Глобальная аутентификация обязательна, чтобы работали bearer-токены",
      "Ограниченный мидлвар никогда не работает для вложенных путей",
      "Публичные маршруты не могут соседствовать с мидлваром аутентификации"
    ],
    "correctIndex": 0,
    "explanation": "Аутентификация, ограниченная префиксом, охраняет защищённые маршруты и оставляет публичные маршруты без требования учётных данных.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Какую схему ожидает bearerAuth в заголовке Authorization?",
    "options": [
      "Учётные данные Basic в base64",
      "Bearer-токен, отправляемый как `Authorization: Bearer <token>`",
      "API-ключ в пользовательском заголовке по умолчанию",
      "Только сессионный cookie"
    ],
    "correctIndex": 1,
    "explanation": "bearerAuth ожидает схему Bearer: Authorization: Bearer <token>.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Когда для защищённого маршрута Hono правилен статус 401, а когда 403?",
    "options": [
      "401 — при отказах в правах, а 403 — при плохих токенах",
      "Оба статуса означают одно и то же",
      "401 — когда личность отсутствует или недействительна, 403 — когда аутентифицированной личности не хватает прав",
      "403 предназначен для отсутствующих заголовков Authorization"
    ],
    "correctIndex": 2,
    "explanation": "Неаутентифицированные запросы получают 401; аутентифицированные, но запрещённые запросы получают 403.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Какого рода работу может выполнять verifyToken из bearerAuth перед вынесением решения?",
    "options": [
      "По правилам он только синхронно сравнивает строку токена",
      "Он обязан декодировать полезную нагрузку JWT",
      "Он может напрямую задавать тело ответа",
      "Он может асинхронно искать токен (база данных, хранилище сессий или удалённая проверка) и вернуть решение о принятии"
    ],
    "correctIndex": 3,
    "explanation": "verifyToken может асинхронно искать токен (в базе данных или хранилище сессий), прежде чем вернуть решение о принятии.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "С чем колбэк проверки basicAuth должен сравнивать предоставленный пароль?",
    "options": [
      "С сохранённым хешем или дайджестом пароля этого пользователя, а не с открытым паролем в коде",
      "С самой строкой имени пользователя",
      "Дословно с заголовком Authorization",
      "С подписью JWT"
    ],
    "correctIndex": 0,
    "explanation": "Проверки учётных данных должны сравнивать с сохранёнными хешами, а не с открытыми паролями в коде.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Что будет, если verifyToken выбросит ошибку вместо возврата false для плохого токена?",
    "options": [
      "Это будет расценено точно так же, как возврат false (401)",
      "Ошибка распространится в обработчик ошибок (как правило, 500), вместо аккуратного отклонения с 401",
      "Hono автоматически превратит её в 403",
      "Обработчик всё равно запустится"
    ],
    "correctIndex": 1,
    "explanation": "Ошибка, выброшенная в колбэках проверки, приводит к 500 и обходит задуманное отклонение с 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Зачем хранить в cookie только случайный идентификатор сессии, а не сами данные сессии?",
    "options": [
      "Данные сессии в cookie по умолчанию шифруются",
      "Содержимое cookie не может прочитать клиент",
      "Состояние сессии на сервере можно аннулировать, и его нельзя подделать правкой содержимого cookie",
      "Идентификаторы сессии автоматически истекают"
    ],
    "correctIndex": 2,
    "explanation": "Непрозрачные идентификаторы сессий на сервере допускают отзыв и устойчивы к клиентской подделке данных сессии.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Как проверенный идентификатор пользователя обычно попадает из мидлвара аутентификации в обработчик?",
    "options": [
      "Через глобальную переменную currentUser",
      "Повторным чтением сырого заголовка Authorization в каждом обработчике",
      "Через параметры шаблона маршрута",
      "Через типизированные переменные контекста, установленные мидлваром и прочитанные в обработчике через c.get и c.var"
    ],
    "correctIndex": 3,
    "explanation": "Типизированные переменные контекста передают проверенную личность от мидлвара к обработчикам в рамках отдельного запроса.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "context",
      "middleware"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Как разделяются учётные данные Basic, когда сам пароль содержит двоеточия?",
    "options": [
      "Только по первому двоеточию, поэтому пароль может содержать двоеточия, а имя пользователя — нет",
      "По последнему двоеточию, поэтому имена пользователей могут содержать двоеточия",
      "Учётные данные Basic разделяются по точкам",
      "Двоеточия в пароле делают Basic недействительным"
    ],
    "correctIndex": 0,
    "explanation": "Basic разделяет учётные данные по первому двоеточию, поэтому пароль сам может содержать двоеточия.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Почему bearer-токену без состояния нужна история срока действия или отзыва?",
    "options": [
      "Bearer-токены автоматически истекают за один запрос",
      "Отзыв обрабатывает маршрутизатор",
      "Токены по умолчанию привязаны к одному IP",
      "Скопированный токен остаётся действительным, пока не истечёт или не будет отозван, поэтому срок его жизни нужно ограничивать"
    ],
    "correctIndex": 3,
    "explanation": "Токенам без состояния нужны ограниченные сроки жизни, потому что скопированный токен работает до истечения или отзыва.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Что поля alg, typ и kid в заголовке JWT сообщают проверяющему?",
    "options": [
      "alg называет алгоритм подписи, typ — тип токена, а kid может указать, каким ключом нужно проверять",
      "kid несёт подпись полезной нагрузки",
      "typ шифрует полезную нагрузку",
      "alg выбирает сервер после проверки"
    ],
    "correctIndex": 0,
    "explanation": "Поля заголовка объявляют алгоритм и тип токена и могут идентифицировать ключ проверки.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Какие утверждения обычно встречаются в полезной нагрузке JWT в Hono?",
    "options": [
      "Только имя пользователя",
      "Стандартные утверждения, такие как sub, exp, iat и iss, вместе с прикладными утверждениями",
      "Сырое тело запроса",
      "Шаблоны маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Полезные нагрузки обычно несут стандартные утверждения (sub, exp, iat, iss) и прикладные утверждения.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "В чём практическая разница между схемами подписи HS256 и RS256?",
    "options": [
      "HS256 асимметричен, а RS256 симметричен",
      "Оба используют только общий секрет",
      "HS256 подписывает и проверяет одним общим секретом, а RS256 подписывает приватным ключом и проверяет публичным",
      "Алгоритм никогда не меняет работу с ключами"
    ],
    "correctIndex": 2,
    "explanation": "HS256 использует один секрет для подписи и проверки; RS256 подписывает приватным ключом, а проверяет публичным.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Какой гарантии безопасности decode() для JWT НЕ даёт?",
    "options": [
      "Полной проверки алгоритма",
      "Проверки секрета",
      "Отклонения истёкших токенов",
      "Он не проверяет ни подпись, ни срок действия — только разбирает токен"
    ],
    "correctIndex": 3,
    "explanation": "decode() только разбирает утверждения; он не выполняет проверку ни подписи, ни срока действия.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Почему при проверке нужно фиксировать ожидаемый алгоритм, а не доверять полю alg в заголовке токена?",
    "options": [
      "Злоумышленник может выбрать alg в неподписанном или подделанном заголовке, поэтому сервер должен требовать заданные у него алгоритм и секрет",
      "Полю alg в заголовке всегда можно доверять",
      "Алгоритмы не влияют на безопасность",
      "Hono читает секрет из токена"
    ],
    "correctIndex": 0,
    "explanation": "Фиксация alg и секрета на сервере предотвращает путаницу алгоритмов и атаки с подделанным заголовком.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Как указать jwt-мидлвару читать токен из cookie, а не из заголовка?",
    "options": [
      "Задав любой cookie",
      "Настроив его опцию cookie с именем этого cookie",
      "Через флаг credentials в CORS",
      "Cookies читаются автоматически в первую очередь"
    ],
    "correctIndex": 1,
    "explanation": "Опция cookie у jwt называет cookie, из которого нужно читать токен вместо заголовка.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Почему секреты никогда нельзя помещать в полезную нагрузку JWT?",
    "options": [
      "Полезные нагрузки шифруются секретом подписи",
      "Секреты из полезных нагрузок вырезает мидлвар",
      "Полезная нагрузка кодируется в base64url, а не шифруется, поэтому любой владелец токена может прочитать его утверждения",
      "Разобрать полезные нагрузки может только сервер"
    ],
    "correctIndex": 2,
    "explanation": "Полезные нагрузки JWT кодируются в base64url и не шифруются, поэтому помещать в них секреты нельзя.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Что происходит с токеном, у которого утверждение exp уже в прошлом, на защищённом маршруте?",
    "options": [
      "Hono автоматически обновляет токен",
      "Полезной нагрузке по-прежнему доверяют",
      "Дальше по цепочке только записывается предупреждение",
      "Проверка завершается неудачей, и запрос отклоняется — как правило, со статусом 401"
    ],
    "correctIndex": 3,
    "explanation": "Истёкший exp приводит к неудачной проверке, поэтому защищённые маршруты отклоняют запрос (как правило, 401).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Что подписывается в JWT: только полезная нагрузка или что-то большее?",
    "options": [
      "Закодированные заголовок и полезная нагрузка, поэтому подделка любого из них ломает подпись",
      "Только секретный ключ",
      "Только утверждение exp в полезной нагрузке",
      "Весь HTTP-запрос"
    ],
    "correctIndex": 0,
    "explanation": "Подпись покрывает закодированные заголовок и полезную нагрузку, поэтому подделка любого из них будет обнаружена.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Зачем централизовать проверку JWT в мидлваре, а не проверять в каждом обработчике?",
    "options": [
      "Обработчики вообще не могут вызывать verify",
      "Мидлвар продлевает срок действия токенов",
      "Проверки в каждом обработчике пропускают срок действия",
      "Одна настроенная проверка единообразно защищает все маршруты с подключённым мидлваром и один раз заполняет jwtPayload"
    ],
    "correctIndex": 3,
    "explanation": "Централизованный мидлвар проверяет один раз и единообразно заполняет jwtPayload для всех подключённых маршрутов.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Какой межсайтовый запрос заставляет браузер выполнить предварительный запрос CORS?",
    "options": [
      "Непростой запрос, например с пользовательским заголовком, непростым методом или типом содержимого JSON",
      "Каждый межсайтовый запрос GET",
      "Любой запрос без cookies",
      "Запросы от curl или серверного fetch"
    ],
    "correctIndex": 0,
    "explanation": "Предварительные запросы запускают непростые запросы: пользовательские заголовки, непростые методы или типы содержимого.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Кто обеспечивает соблюдение CORS: браузер или сервер, принимающий запрос?",
    "options": [
      "Маршрутизатор Hono отклоняет запрещённые источники ещё до обработчиков",
      "Браузер обеспечивает это при показе ответа JavaScript страницы; серверы отправляют только заголовки политики",
      "Клиенты вне браузера блокирует мидлвар CORS",
      "CORS заменяет аутентификацию на сервере"
    ],
    "correctIndex": 1,
    "explanation": "CORS обеспечивается браузерами, читающими заголовки политики; серверы лишь отправляют эти заголовки.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Применяется ли CORS к запросу того же источника со своей страницы приложения?",
    "options": [
      "Да, каждый запрос нуждается в записи в списке разрешённых Origin",
      "Запросы POST того же источника всегда проходят предварительную проверку",
      "Для запросов того же источника не нужны ни предварительный запрос, ни проверка CORS, хотя мидлвар всё равно может добавить заголовки",
      "Мидлвар CORS блокирует вызовы того же источника"
    ],
    "correctIndex": 2,
    "explanation": "Запросы того же источника не являются межсайтовыми, поэтому браузеры отправляют их без предварительной проверки.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "routing"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "На какой факт о заголовке Origin может положиться колбэк origin у cors?",
    "options": [
      "Клиенты могут посылать любой заголовок Origin через параметры fetch",
      "Origin устанавливает только мидлвар Hono",
      "curl всегда отправляет браузерный Origin",
      "Браузеры ставят Origin на запросах CORS (и на многих POST), а скрипт страницы не может подменить другое значение Origin"
    ],
    "correctIndex": 3,
    "explanation": "Браузеры сами ставят Origin, и скрипт страницы не может подделать другое значение Origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Что требует от конфигурации cors() наличие в ответе заголовка Access-Control-Allow-Credentials: true?",
    "options": [
      "Он отправляется, когда настроено credentials: true, и тогда разрешённый источник должен быть конкретным, а не *",
      "Он отправляется всякий раз, когда присутствует заголовок Origin",
      "Режим с учётными данными работает с подстановочным источником в браузерах",
      "Его устанавливает secureHeaders()"
    ],
    "correctIndex": 0,
    "explanation": "credentials:true отправляет Allow-Credentials, и тогда браузеры требуют конкретный источник (не *).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "cookies"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Почему браузерный скрипт в одном приложении может прочитать пользовательский заголовок ответа, а в другом — нет?",
    "options": [
      "Маршрутизатор вырезает пользовательские заголовки",
      "Межсайтовый скрипт может читать только заголовки, безопасные для CORS, если exposeHeaders не откроет пользовательский заголовок",
      "Все заголовки ответа всегда можно читать межсайтово",
      "Читаемые заголовки определяются параметрами fetch у клиента"
    ],
    "correctIndex": 1,
    "explanation": "Межсайтовый скрипт читает только безопасные заголовки, если exposeHeaders не откроет пользовательский заголовок.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Что возвращает в ответ конфигурация cors с подстановочным источником?",
    "options": [
      "Точный Origin запроса, отражённый всегда",
      "Вообще никаких заголовков CORS",
      "Access-Control-Allow-Origin: *, когда опция origin разрешает любой источник при выключенных учётных данных",
      "Ответ со статусом 401"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурация с подстановочным источником отвечает Access-Control-Allow-Origin: *, когда учётные данные выключены.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Как мидлвар cors обращается с успешным предварительным запросом OPTIONS?",
    "options": [
      "Передаёт предварительный запрос подходящему обработчику app.get",
      "Для работы требует явного маршрута app.options",
      "Возвращает 204 без заголовков CORS",
      "Сам отвечает на предварительный запрос настроенными заголовками и методами, не вызывая стоящие дальше обработчики"
    ],
    "correctIndex": 3,
    "explanation": "Мидлвар cors сам отвечает на предварительные запросы OPTIONS заголовками настроенной политики.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "handlers"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Какова роль Access-Control-Max-Age при повторяющихся предварительных запросах?",
    "options": [
      "Сообщает браузеру, как долго тот может кэшировать результат предварительной проверки, прежде чем спрашивать снова",
      "Задаёт срок действия JWT для запросов CORS",
      "Это опция maxAge, превращённая в cookie",
      "Ограничивает размер тела запроса"
    ],
    "correctIndex": 0,
    "explanation": "Max-Age ограничивает срок, в течение которого браузер может повторно использовать кэшированный результат предварительной проверки.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "cookies"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Почему CORS не заменяет аутентификацию и авторизацию?",
    "options": [
      "CORS проверяет токены на сервере",
      "Запрещённые источники вообще не доходят до обработчиков",
      "CORS шифрует тело запроса",
      "CORS только управляет показом ответов браузеру; клиенты вне браузера его игнорируют, а учётным данным по-прежнему нужны проверки аутентификации"
    ],
    "correctIndex": 3,
    "explanation": "CORS управляет только показом ответов браузеру; на сервере по-прежнему нужны аутентификация и авторизация.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Что возвращает getCookies(c) из hono/cookie?",
    "options": [
      "Объект, где каждое имя cookie, отправленного клиентом, отображается на его значение",
      "Только сессионный cookie",
      "Одну сырую строку заголовка Cookie",
      "Заголовок ответа Set-Cookie"
    ],
    "correctIndex": 0,
    "explanation": "getCookies возвращает объект всех пар «имя — значение» cookie из запроса.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Что значит сессионный cookie, когда setCookie вызван без maxAge и expires?",
    "options": [
      "Он истекает через 24 часа по умолчанию",
      "У него нет постоянного срока действия, и браузер отбрасывает его по окончании сессии просмотра",
      "Он навсегда хранится на сервере",
      "Он автоматически становится cookie с httpOnly"
    ],
    "correctIndex": 1,
    "explanation": "Без maxAge и expires cookie является сессионным и отбрасывается в конце сессии браузера.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Как атрибут Path у setCookie влияет на последующие запросы?",
    "options": [
      "Path — только декоративные метаданные ответа",
      "Path должен совпадать с маршрутом, установившим cookie, иначе cookie не сохранится",
      "Браузер отправляет этот cookie только на пути запросов под настроенным путём",
      "Cookies игнорируют путь в запросах POST"
    ],
    "correctIndex": 2,
    "explanation": "Браузеры отправляют cookie только на пути под его атрибутом Path.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Что отправляет deleteCookie(c, name, options)?",
    "options": [
      "Запрос браузеру удалить его хранилище cookies",
      "Идентичный cookie с далёким сроком действия",
      "Тело JSON, говорящее клиенту выйти из системы",
      "Set-Cookie, очищающий значение и сразу истекающий cookie, с областью действия из заданных опций, например path"
    ],
    "correctIndex": 3,
    "explanation": "deleteCookie отправляет истёкший очищенный Set-Cookie с областью действия из заданных опций.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Когда для cookie допустимо значение SameSite=None?",
    "options": [
      "Только вместе с Secure, чтобы cookie путешествовал исключительно по HTTPS",
      "Для любого cookie по HTTP без прочих атрибутов",
      "SameSite=None отключает хранение cookies",
      "None — значение по умолчанию, когда ничего не указано"
    ],
    "correctIndex": 0,
    "explanation": "Cookie с SameSite=None должны также иметь Secure, чтобы путешествовать только по HTTPS.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Как браузер объединяет несколько cookies, установленных одним ответом Hono?",
    "options": [
      "Все cookies сливаются в один заголовок Cookie ответа",
      "Каждый вызов setCookie добавляет свой заголовок Set-Cookie, а не сливает их в одну строку заголовка",
      "Выживает только последний вызов setCookie",
      "Cookies соединяются запятыми в один заголовок"
    ],
    "correctIndex": 1,
    "explanation": "Каждый вызов setCookie добавляет свой заголовок Set-Cookie, а не сливает заголовки в один.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Что атрибут Secure у cookie, отправленного через setCookie, требует для доставки?",
    "options": [
      "Cookie с Secure Hono шифрует сквозным шифрованием",
      "Secure влияет только на cookies с SameSite=Lax",
      "Браузер отправляет его только по защищённым (HTTPS) соединениям, а localhost браузеры считают защищённым",
      "Без Secure cookies не могут быть httpOnly"
    ],
    "correctIndex": 2,
    "explanation": "Cookie с Secure отправляются только по HTTPS (localhost браузеры считают защищённым).",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Почему getCookie возвращает undefined для отсутствующего cookie, а не выбрасывает ошибку?",
    "options": [
      "Отсутствующие cookies всегда означают ошибку клиента",
      "getCookie выбрасывает ошибку только в строгом режиме",
      "undefined особым образом сигнализирует о битом заголовке Cookie",
      "Отсутствие cookies — обычный случай, поэтому обработчики могут через ?? подставить значение по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Отсутствующие cookies возвращают undefined, чтобы обработчики могли подставить значение через ??, а не ловить ошибку.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "В чём разница между чтением cookies и ручным чтением заголовка Cookie в обработчике?",
    "options": [
      "getCookie разбирает значения (в том числе обрабатывая соседние cookies) вместо ошибочного ручного разбиения",
      "Ручное разбиение обязательно для помощников Hono",
      "getCookie читает заголовки ответа Set-Cookie",
      "Заголовок Cookie существует только в ответах"
    ],
    "correctIndex": 0,
    "explanation": "getCookie надёжно разбирает заголовок Cookie вместо хрупкого ручного разбиения.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Что обработчик выхода из системы обычно должен сделать помимо deleteCookie?",
    "options": [
      "Больше никогда ничего не нужно",
      "Только перенаправить на /login",
      "Установить тот же cookie со случайным значением",
      "Заодно аннулировать серверное состояние сессии или токена, поскольку удаление cookie в браузере само по себе не отзывает скопированный токен"
    ],
    "correctIndex": 3,
    "explanation": "Выход из системы должен заодно аннулировать серверное состояние сессии или токена, а не только удалять cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Какие ресурсы получает исполнитель потокового помощника Hono?",
    "options": [
      "Объект потока с методами в стиле write и writeln для отправки частей клиенту",
      "Сокет ответа Node",
      "Курсор базы данных",
      "Пару веб-сокетов"
    ],
    "correctIndex": 0,
    "explanation": "Исполнитель потоковой обработки получает писатель потока для отправки закодированных частей клиенту.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Какой тип содержимого несёт ответ SSE от streamSSE?",
    "options": [
      "application/json",
      "text/event-stream, сигнализирующий клиенту поток EventSource",
      "text/plain только с charset",
      "application/octet-stream"
    ],
    "correctIndex": 1,
    "explanation": "Ответы SSE используют text/event-stream, чтобы EventSource трактовал их как поток событий.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Почему браузерный EventSource не может отправить пользовательский заголовок Authorization?",
    "options": [
      "EventSource автоматически добавляет Bearer-токены",
      "Hono вырезает пользовательские заголовки из запросов SSE",
      "EventSource следует браузерному API EventSource: только GET, без пользовательских заголовков запроса, поэтому аутентификация опирается на cookies или обработку строки запроса",
      "EventSource поддерживает только POST с заголовками"
    ],
    "correctIndex": 2,
    "explanation": "Браузерный EventSource работает только с GET и без пользовательских заголовков, что ограничивает аутентификацию в SSE.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "authentication"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Что теряется, когда обработчик возвращает `new Response(upstream.body)`, проксируя результат fetch?",
    "options": [
      "Ничего — Response автоматически копирует метаданные верхнего уровня",
      "Соединение с верхним уровнем остаётся открытым к клиенту",
      "Проксирование превращает тело в JSON",
      "Статус и заголовки верхнего уровня не копируются; новый Response получает свои значения по умолчанию, если их не передать явно"
    ],
    "correctIndex": 3,
    "explanation": "new Response(upstream.body) не копирует статус и заголовки верхнего уровня, если их не передать явно.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Как длительно работающий производитель потока может заметить отключившегося клиента?",
    "options": [
      "Проверяя состояние прерывания и обрабатывая колбэк onAbort помощника, а затем остановив работу",
      "Клиент отправляет прощальную часть",
      "Hono бесконечно пишет без сигнала",
      "Заметить это может только балансировщик нагрузки"
    ],
    "correctIndex": 0,
    "explanation": "Проверки onAbort и прерывания позволяют производителям остановить работу при отключении клиента.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Зачем дожидаться stream.write(), а не запускать много записей без ожидания?",
    "options": [
      "Записи синхронны, и их нельзя ожидать",
      "Ожидание применяет обратное давление, поэтому быстрый производитель не будет безгранично буферизовать части для медленного клиента",
      "Неожиданные записи всегда отбрасываются",
      "Обратное давление важно только для файлов"
    ],
    "correctIndex": 1,
    "explanation": "Ожидание write() применяет обратное давление вместо безграничной буферизации для медленных клиентов.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Что streamText добавляет поверх низкоуровневого потокового помощника?",
    "options": [
      "Преобразует JSON",
      "Задаёт поля событий SSE",
      "Кодирует каждую записанную строку в текстовые части для обычного текстового потокового ответа",
      "Буферизует до возврата обработчика"
    ],
    "correctIndex": 2,
    "explanation": "streamText кодирует записанные строки в текстовые части для обычной текстовой потоковой передачи.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Как ведут себя в потоке EventSource строки комментариев SSE, начинающиеся с ':'?",
    "options": [
      "Они доставляются как события без данных",
      "Они закрывают поток",
      "Они задают идентификатор события",
      "Клиент их игнорирует, и их обычно используют как keep-alive heartbeat"
    ],
    "correctIndex": 3,
    "explanation": "Комментарии SSE с префиксом в виде двоеточия EventSource игнорирует; они служат heartbeat.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Когда потоковый обработчик должен убирать подписки и таймеры?",
    "options": [
      "Когда исполнитель завершается или клиент прерывает соединение, желательно через onAbort, чтобы работа останавливалась вместе с соединением",
      "Только при завершении процесса",
      "После прихода следующего запроса",
      "Никогда — потоки убирают себя сами"
    ],
    "correctIndex": 0,
    "explanation": "Уборка при завершении или прерывании (через onAbort) останавливает таймеры и подписки вместе с соединением.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Что происходит с мидлваром, который добавляет заголовки после next() для потокового ответа?",
    "options": [
      "Мидлвар не может работать для потоковых ответов",
      "Заголовки после next() добавляются к последней части",
      "Потоковая передача обходит весь мидлвар",
      "Правки заголовков, внесённые до начала потоковой передачи, по-прежнему применяются, поскольку заголовки ответа отправляются раньше частей тела"
    ],
    "correctIndex": 3,
    "explanation": "Заголовки отправляются раньше частей тела, поэтому правки заголовков мидлвара до потоковой передачи по-прежнему применяются.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Чем отличается доступ к окружению между Node.js и Cloudflare Workers в приложении Hono?",
    "options": [
      "Привязки в стиле Workers берутся из c.env, а код на Node обычно читает process.env вне контекста",
      "Оба всегда используют process.env внутри обработчиков",
      "c.env предназначен только для тестов",
      "Workers заполняет process.env привязками"
    ],
    "correctIndex": 0,
    "explanation": "Привязки Workers видны через c.env; код на Node читает process.env вне контекста.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "context",
      "testing"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Почему граничные рантаймы ограничивают, какие API Node.js может использовать приложение Hono?",
    "options": [
      "Hono одинаково запрещает все API рантайма",
      "Рантаймы в стиле Workers реализуют API веб-стандартов и опускают многие встроенные модули Node, такие как fs и сетевые серверы",
      "Граничные рантаймы запускают немодифицированные серверы Node",
      "Ограничен только маршрутизатор"
    ],
    "correctIndex": 1,
    "explanation": "Граничные рантаймы предоставляют API веб-стандартов и опускают многие встроенные модули Node, такие как fs и net.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Что адаптер в стиле Lambda делает с событием API Gateway?",
    "options": [
      "Стартует долгоживущий HTTP-сервер на каждое событие",
      "Записывает маршруты в файл routes.json",
      "Преобразует событие в стандартный Request, вызывает app.fetch и преобразует Response обратно",
      "Требует, чтобы обработчик читал S3 напрямую"
    ],
    "correctIndex": 2,
    "explanation": "Адаптеры Lambda преобразуют события API Gateway в Request, а Response — обратно в события.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Что всегда должно быть верно о значении, которое адаптер передаёт обработке запроса в Hono?",
    "options": [
      "Само должно открывать TCP-слушатель",
      "Должно регистрировать маршруты в приложении",
      "Сначала должно разбирать тело в объекты",
      "В итоге должно вызвать стандартный fetch-обработчик (app.fetch) с Request и дождаться Response"
    ],
    "correctIndex": 3,
    "explanation": "Адаптеры в итоге должны вызвать app.fetch(Request) и дождаться его Response.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Чем serveStatic от адаптера отличается от рантайма к рантайму?",
    "options": [
      "Каждый адаптер рантайма предоставляет собственную раздачу статических файлов на основе хранилища файлов или ассетов этого рантайма",
      "Одна общая реализация везде читает локальный диск",
      "Статические файлы раздаёт автоматически маршрутизатор",
      "serveStatic работает без импорта из адаптера"
    ],
    "correctIndex": 0,
    "explanation": "Раздачу статики предоставляет адаптер конкретного рантайма на основе хранилища этого рантайма.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Почему в точке входа Hono для Cloudflare Workers нет вызова `app.listen()`?",
    "options": [
      "Приложения Workers должны вызывать listen в мидлваре",
      "Платформа вызывает экспортированный fetch-обработчик на каждый запрос, а не держит управляемый пользователем слушающий сервер",
      "Hono начинает слушать при регистрации маршрутов",
      "listen на Workers — только помощник для типов"
    ],
    "correctIndex": 1,
    "explanation": "Платформы Workers вызывают экспортированный fetch на каждый запрос; слушающего сервера под управлением пользователя нет.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Что serve() из @hono/node-server добавляет вокруг app.fetch в Node.js?",
    "options": [
      "Компилирует маршруты TypeScript при старте",
      "Заменяет потребность в app.fetch",
      "Создаёт HTTP-сервер Node и слушает в нём, преобразуя запросы и ответы туда и обратно в fetch-форму",
      "Запускает приложение в браузере"
    ],
    "correctIndex": 2,
    "explanation": "serve() из @hono/node-server соединяет HTTP-сервер Node со стандартным fetch-обработчиком.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Какую ещё форму экспорта может использовать точка входа Workers помимо `export default app`?",
    "options": [
      "Только именованную функцию listen",
      "Экспорт массива маршрутов",
      "module.exports в ESM всегда",
      "Объект со свойством fetch, например export default { fetch: app.fetch }"
    ],
    "correctIndex": 3,
    "explanation": "Точки входа Workers могут экспортировать объект с fetch, а не только приложение по умолчанию.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Почему один и тот же код обработчика может работать на Bun и Deno без адаптера Node?",
    "options": [
      "Оба изначально обслуживают стандартные fetch-обработчики, поэтому app.fetch можно напрямую передать их API обслуживания",
      "Bun и Deno внутри эмулируют HTTP-серверы Node для Hono",
      "Hono транспилирует обработчики под каждый рантайм",
      "Обработчики нужно переписывать под каждый рантайм"
    ],
    "correctIndex": 0,
    "explanation": "Bun и Deno изначально обслуживают стандартные fetch-обработчики, поэтому app.fetch подключается напрямую.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Для чего нужен getRequestListener(app) из @hono/node-server?",
    "options": [
      "Сразу стартовать сервер на порте 8000",
      "Преобразовывать ответы в веб-сокеты",
      "Регистрировать маршруты без обработчиков",
      "Адаптировать app.fetch в слушатель HTTP-запросов Node для сервера, который вы создаёте и настраиваете сами"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener адаптирует app.fetch к слушателю Node для самостоятельно управляемого HTTP-сервера.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Что мидлвар CSRF из экосистемы проверяет на небезопасных запросах?",
    "options": [
      "Сравнивает Origin (или запасной Referer) с Host для методов, меняющих состояние",
      "Проверяет подпись JWT",
      "Хеширует пароли перед хранением",
      "Задаёт заголовки разрешения CORS"
    ],
    "correctIndex": 0,
    "explanation": "Мидлвар CSRF сравнивает Origin и Referer с Host на небезопасных методах, меняющих состояние.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "cors"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Почему встроенные мидлвары импортируются из отдельных точек входа hono/*?",
    "options": [
      "Отдельные точки входа — только примеры в документации",
      "Чтобы приложения подтягивали только используемые ими мидлвары (logger, cors, etag и подобные), а не монолитный бандл фреймворка целиком",
      "Каждая точка входа запускает собственный сервер",
      "Импорты из hono/* во время выполнения заменяются плагинами"
    ],
    "correctIndex": 1,
    "explanation": "Отдельные точки входа hono/* позволяют приложениям импортировать только те мидлвары, которые они действительно используют.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Что мидлвар timing показывает отладочным клиентам?",
    "options": [
      "Тело JSON со стеками вызовов",
      "Cookie timing в Set-Cookie",
      "Записи Server-Timing с описанием длительности частей запроса",
      "Параметр запроса с именем timing"
    ],
    "correctIndex": 2,
    "explanation": "timing() добавляет записи Server-Timing с длительностями этапов обработки запроса.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "testing"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Как prettyJSON меняет ответ c.json при разработке?",
    "options": [
      "Проверяет JSON по схеме",
      "Сжимает тело через gzip",
      "Добавляет заголовок timing",
      "Выводит тело JSON с отступами вместо компактного JSON"
    ],
    "correctIndex": 3,
    "explanation": "prettyJSON добавляет отступы телам JSON, чтобы ответы при разработке было удобно читать.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Какие источники языка может учитывать помощник определения языка?",
    "options": [
      "Сигналы, такие как заголовок Accept-Language, а также выбранные приложением cookie или значения строки запроса, если они настроены",
      "Только локаль ОС сервера",
      "Утверждение iss из JWT",
      "Только языковой сегмент шаблона маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Помощники языка учитывают Accept-Language и настроенные приложением сигналы из cookie и строки запроса.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "request-and-response"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Какая осторожность требуется помощнику проксирования при пересылке запросов?",
    "options": [
      "Прокси-помощники автоматически аутентифицируются на верхнем уровне",
      "Нужно сознательно пересылать метод, заголовки и тело, поскольку проксирование меняет цель и границу доверия",
      "Для пересылки решений по заголовкам не нужно",
      "Проксирование тождественно подключению через app.route"
    ],
    "correctIndex": 1,
    "explanation": "Проксирование пересылает метод, заголовки и тело на другой источник, пересекая границу доверия.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Почему помощникам генерации OpenAPI нужны схемы во время выполнения, а не только типы TypeScript?",
    "options": [
      "Типы TypeScript отдаются клиентам во время выполнения",
      "Спецификации OpenAPI строятся из файлов routes.json",
      "Документ OpenAPI создаётся во время выполнения, поэтому схемы должны существовать как значения, которые сервер может проверить при генерации спецификации",
      "Схемы во время выполнения меняют сопоставление маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Схемы во время выполнения нужны потому, что документы OpenAPI генерируются во время выполнения.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "validators",
      "typescript"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Что значит, что ORM или очередь интегрируются с Hono без изменений ядра?",
    "options": [
      "Библиотека патчит внутренности маршрутизатора",
      "Hono поставляет в ядре мидлвар под конкретную ORM",
      "Интеграция требует форка Hono",
      "Обработчики вызывают её обычные async-функции и возвращают ответы, поскольку Hono нужны лишь полученные данные"
    ],
    "correctIndex": 3,
    "explanation": "Внешние библиотеки интегрируются обычными async-вызовами из обработчиков, без изменений ядра Hono.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Как обработчик Hono на Node может прочитать удалённый адрес клиента?",
    "options": [
      "Через getConnInfo(c) из @hono/node-server/conninfo, возвращающий сведения о соединении",
      "Через c.req.header('X-Remote-Addr'), установленный Hono",
      "Адаптер заполняет c.env.REMOTE_ADDR",
      "На Node удалённые адреса недоступны"
    ],
    "correctIndex": 0,
    "explanation": "Адаптеры предоставляют платформенные детали соединения через помощники вроде getConnInfo, а не через c.env.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes",
      "request-and-response"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Почему переносимость на веб-стандарты важна для мидлваров экосистемы?",
    "options": [
      "Мидлвары нужно переписывать под каждый рантайм",
      "Стандартные API предназначены только для браузеров",
      "Адаптеры преобразуют каждый вызов мидлвара",
      "Мидлвар, написанный на Request, Response и fetch, работает в разных рантаймах и адаптерах без переписывания под каждый рантайм"
    ],
    "correctIndex": 3,
    "explanation": "Мидлвар на веб-стандартах работает без изменений в разных рантаймах и их адаптерах.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes",
      "middleware"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Как один модуль вложенного приложения можно подключать под разными префиксами в тестах и в продакшене?",
    "options": [
      "Корень задаёт префикс в момент подключения, поэтому один модуль обслуживает /test-api в тестах и /api в продакшене",
      "Префиксы жёстко зашиты в маршруты каждого вложенного приложения",
      "Для каждого префикса модуль нужно копировать",
      "Префикс может быть только один"
    ],
    "correctIndex": 0,
    "explanation": "Префиксы подключения задаёт корень, поэтому один модуль может обслуживать разные префиксы.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "testing",
      "routing"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Можно ли проверить вложенное приложение само по себе до его подключения?",
    "options": [
      "Нет, перед работой любого маршрута нужно подключение",
      "Да, вложенное приложение — обычное приложение Hono с маршрутами, которые app.request может вызвать напрямую",
      "Вложенные приложения работают только внутри родителя",
      "app.request поддерживают только корневые приложения"
    ],
    "correctIndex": 1,
    "explanation": "Вложенное приложение — полноценное приложение Hono, поэтому app.request может проверить его до подключения.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "testing"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Что будет, если один экземпляр вложенного приложения подключить под двумя префиксами?",
    "options": [
      "Второе подключение будет отклонено",
      "Маршруты скопируются и затем заморозятся",
      "Оба префикса будут обслуживать его маршруты, поскольку подключение регистрирует его обработчики под каждым префиксом",
      "Доступен останется только первый префикс"
    ],
    "correctIndex": 2,
    "explanation": "Подключение регистрирует обработчики вложенного приложения под каждым префиксом, делая их доступными под обоими.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Как взаимодействуют мидлвары корневого приложения и маршруты подключённого вложенного приложения?",
    "options": [
      "Подключённые маршруты обходят весь корневой мидлвар",
      "Корневой мидлвар применяется только к маршрутам, определённым в корне",
      "Маршруты вложенного приложения идут по отдельному конвейеру запросов",
      "Мидлвары, зарегистрированные в корне, применяются и к подключённым маршрутам — в порядке регистрации в корне"
    ],
    "correctIndex": 3,
    "explanation": "Мидлвар, зарегистрированный в корне, оборачивает подключённые маршруты, поскольку они становятся частью корневого приложения.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Почему стоит экспортировать из модуля вложенного приложения его собственный тип маршрутов?",
    "options": [
      "Чтобы клиенты и тесты могли типизироваться по маршрутам этого модуля и собирать их в корневой AppType",
      "Чтобы отдельно запустить сервер вложенного приложения",
      "Чтобы дважды зарегистрировать его маршруты",
      "Типы нужны для подключения во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Экспорт типа вложенного приложения позволяет клиентам и тестам собрать его в корневой AppType.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Как вложенные подключения составляют пути?",
    "options": [
      "Применяется только самый внутренний префикс",
      "Префиксы сцепляются снаружи внутрь, поэтому root.route('/api', sub), где sub подключает inner на '/v1', обслуживает маршруты inner под /api/v1/...",
      "Префиксы подключения заменяют друг друга",
      "Вложенные подключения должны иметь один префикс"
    ],
    "correctIndex": 1,
    "explanation": "Префиксы подключения компонуются снаружи внутрь через вложенные вызовы route().",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Как две версии API могут повторно использовать похожие модули через app.route?",
    "options": [
      "Только клонируя корневое приложение под каждую версию",
      "Версии требуют отдельных развёртываний",
      "Подключить вложенные приложения под конкретные версии (или их экземпляры) под префиксы /v1 и /v2 в одно корневое приложение",
      "Префикс нужно добавлять внутри каждого обработчика"
    ],
    "correctIndex": 2,
    "explanation": "Подключённые под /v1 и /v2 вложенные приложения версий обслуживают параллельные версии API.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Что стоит проверить команде, когда два подключённых вложенных приложения определяют пересекающиеся пути?",
    "options": [
      "Ничего — пересечения всегда сливают тела",
      "Hono случайно выбирает одно подключение",
      "Пересечения требуют дублирующей регистрации корня",
      "Какой из шаблонов подключений более конкретен и выполняется ли для пересечения мидлвар из обеих областей"
    ],
    "correctIndex": 3,
    "explanation": "Пересекающиеся подключённые пути разрешаются по конкретности шаблона, с мидлварами области каждого подключения.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Копирует ли app.route код обработчиков в корневое приложение?",
    "options": [
      "Нет, он регистрирует обработчики вложенного приложения в корневом приложении под префиксом",
      "Да, исходный код дублируется при каждом подключении",
      "Он сериализует обработчики в routes.json",
      "Подключение только пересылает запросы в отдельный процесс"
    ],
    "correctIndex": 0,
    "explanation": "app.route регистрирует обработчики под префиксом, а не дублирует исходный код обработчиков.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "handlers"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Как корневой basePath сочетается с префиксами app.route?",
    "options": [
      "basePath заменяет префикс подключения",
      "Префиксы подключения игнорируют basePath",
      "Это взаимоисключающие опции",
      "Оба сегмента компонуются по порядку: корневой basePath, затем префикс подключения, затем пути вложенного приложения"
    ],
    "correctIndex": 3,
    "explanation": "Корневой basePath и префиксы подключения компонуются по порядку перед путями вложенного приложения.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Что означает слабый ETag (W/\"...\") в отличие от строгого ETag?",
    "options": [
      "Представление семантически эквивалентно, но может не совпадать байт в байт — в отличие от строгого валидатора",
      "Слабые теги кэши игнорируют",
      "Слабые теги используются только для тел POST",
      "Строгие теги требуют предварительного сжатия"
    ],
    "correctIndex": 0,
    "explanation": "Слабые валидаторы сигнализируют о семантической эквивалентности, не требуя побайтового совпадения представлений.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Почему сжатому варианту ответа нужен заголовок Vary: Accept-Encoding?",
    "options": [
      "Vary нужен только для cookies",
      "Общие кэши должны ключировать сохранённые ответы по кодировке, принятой клиентом",
      "Сжатие отменяет потребность в Vary",
      "Vary определяет значение ETag"
    ],
    "correctIndex": 1,
    "explanation": "Vary: Accept-Encoding говорит общим кэшам ключировать варианты по принятой кодировке.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Какие ответы плохо подходят для мидлвара compress()?",
    "options": [
      "Сжимать можно только ответы JSON",
      "Сжатие одинаково хорошо применяется к любому статусу",
      "Уже сжатые тела, а также крошечные или бинарные данные, где затраты CPU и выигрыш в размере — плохой обмен",
      "Текстовые ответы никогда не стоит сжимать"
    ],
    "correctIndex": 2,
    "explanation": "Сжатие уже сжатых или крошечных и бинарных тел тратит CPU при малом или отрицательном выигрыше.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "ecosystem"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Какое хранилище встроенный мидлвар кэша использует в рантаймах в стиле Workers?",
    "options": [
      "JavaScript Map уровня модуля, общий для всех запросов",
      "Redis автоматически",
      "Хранилище cookies клиента",
      "Cache API рантайма (хранилище caches) с ключом по запросу, а не глобальную по процессу карту"
    ],
    "correctIndex": 3,
    "explanation": "Встроенный мидлвар кэша использует Cache API рантайма с ключом по запросу.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Что директивы Cache-Control у кэшированного GET сообщают нижестоящим кэшам и браузерам?",
    "options": [
      "Как долго они могут хранить и повторно использовать ответ (например, max-age), прежде чем выполнить ревалидацию",
      "Они истекают JWT в ответе",
      "Они задают уровень сжатия",
      "Они влияют только на ответы с ошибками"
    ],
    "correctIndex": 0,
    "explanation": "max-age в Cache-Control указывает браузерам и общим кэшам, как долго ответ можно повторно использовать.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Чем ETag отличается от max-age в Cache-Control при ревалидации?",
    "options": [
      "max-age автоматически отправляет If-None-Match",
      "ETag позволяет клиенту недорого выполнить ревалидацию через If-None-Match, а max-age разрешает повторное использование без обращения к серверу",
      "ETag навсегда заменяют потребность обращаться к исходному серверу",
      "Это один и тот же заголовок"
    ],
    "correctIndex": 1,
    "explanation": "Ревалидация по ETag (If-None-Match) экономит трафик, а max-age позволяет не обращаться к исходному серверу.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Почему персональные аутентифицированные GET не стоит класть в огульно общий кэш?",
    "options": [
      "Аутентифицированные ответы клиентам никогда не кэшируются",
      "Мидлвар кэша Hono всегда варьирует по пользователю",
      "Общий кэш мог бы отдать авторизованный ответ одного пользователя другому пользователю",
      "ETag шифруют персональные тела"
    ],
    "correctIndex": 2,
    "explanation": "Общий кэш персональных ответов рискует отдать данные одного пользователя другому.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "authentication"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Для чего нужна опция cacheControl у мидлвара кэша?",
    "options": [
      "Чтобы выбрать алгоритм сжатия",
      "Чтобы задать хеш-функцию ETag",
      "Чтобы включить учётные данные CORS",
      "Чтобы управлять значением заголовка Cache-Control, записываемым на кэшируемые ответы, например его max-age"
    ],
    "correctIndex": 3,
    "explanation": "cacheControl задаёт заголовок Cache-Control, записываемый на кэшируемые ответы.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Как compress() решает, кодировать ли ответ?",
    "options": [
      "Согласуется с заголовком Accept-Encoding запроса и кодирует только тогда, когда клиент принимает доступную кодировку",
      "Всегда gzip-ит каждое тело ответа",
      "Кодировка выбирается по шаблону маршрута",
      "Клиенты не могут отказаться от сжатия"
    ],
    "correctIndex": 0,
    "explanation": "compress() кодирует ответ только тогда, когда Accept-Encoding клиента принимает доступную кодировку.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Что предписывает кэшам Cache-Control: no-store?",
    "options": [
      "Хранить, но всегда выполнять ревалидацию",
      "Сжимать тело перед хранением",
      "Отклонять запросы с этим заголовком",
      "Вообще не хранить ответ — в отличие от max-age=0 или ETag, которые по-прежнему допускают правила хранения"
    ],
    "correctIndex": 3,
    "explanation": "no-store полностью запрещает хранить ответ, в отличие от директив на основе ревалидации.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Что делает raw() из hono/html внутри шаблона html или дочерних элементов JSX?",
    "options": [
      "Вставляет доверенную разметку без экранирования — для фрагментов, которые автор намеренно хочет как HTML",
      "Экранирует разметку строже",
      "Загружает URL и встраивает его содержимое",
      "Автоматически очищает недоверенный ввод"
    ],
    "correctIndex": 0,
    "explanation": "raw() помечает доверенную разметку для вставки без экранирования, обходя обычное экранирование дочерних элементов.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Как обычно выбирается JSX-рантайм Hono в проекте TypeScript?",
    "options": [
      "Импортом React в каждый компонент",
      "Настройкой jsxImportSource на 'hono/jsx' (при настройке рантайма react-jsx), чтобы JSX компилировался в функцию jsx из Hono",
      "Добавлением записи JSX в routes.json",
      "JSX всегда нужен плагин Vite для React"
    ],
    "correctIndex": 1,
    "explanation": "Настройка jsxImportSource на hono/jsx заставляет TypeScript компилировать JSX в функцию jsx из Hono.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "typescript"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Что означает прописная буква в идентификаторе JSX в отличие от строчного тега?",
    "options": [
      "Теги с прописной буквы нужно переименовать в строчные",
      "Компоненты вызывают строчные идентификаторы",
      "Имя с прописной буквы — функция или переменная компонента, а имя со строчной — встроенный элемент HTML",
      "Регистр букв в JSX у Hono значения не имеет"
    ],
    "correctIndex": 2,
    "explanation": "Имена JSX с прописной буквы — это компоненты; имена со строчной — встроенные элементы HTML.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "ecosystem"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Как Hono JSX выводит числовые дочерние элементы на сервере?",
    "options": [
      "Числа становятся комментариями",
      "Числа выбрасывают ошибку без обёртки",
      "Дочерними элементами могут быть только строки",
      "Они преобразуются в строки в выводе наряду с прочими текстовыми дочерними элементами"
    ],
    "correctIndex": 3,
    "explanation": "Числовые дочерние элементы преобразуются в строки в выводимом результате.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Что происходит со строковыми дочерними элементами вида '<b>x</b>' при обычном выводе JSX?",
    "options": [
      "Они экранируются как текст, поэтому разметка показывается буквально, а не разбирается как элементы",
      "Они всегда вставляются как сырой HTML",
      "Они молча вырезаются",
      "Они становятся атрибутами"
    ],
    "correctIndex": 0,
    "explanation": "Строковые дочерние элементы экранируются как текст, поэтому встроенная разметка отображается буквально.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Как props.children попадает в компонент макета в Hono JSX?",
    "options": [
      "Через глобальный реестр по имени компонента",
      "Как свойство children со вложенными JSX или содержимым, переданным между его тегами",
      "Только через c.get('children')",
      "Дочерние элементы выводятся до существования props"
    ],
    "correctIndex": 1,
    "explanation": "Вложенный JSX приходит в компонент макета как его свойство children.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Что, помимо элемента JSX, принимает c.html()?",
    "options": [
      "Только элементы JSX, никогда строки",
      "Объект Response для распаковки",
      "Значение HtmlEscaped или строку от помощников hono/html, которое он отправляет с типом содержимого HTML",
      "Путь к файлу шаблона"
    ],
    "correctIndex": 2,
    "explanation": "c.html отправляет строки и значения HtmlEscaped с типом содержимого HTML.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Как ведут себя булевы атрибуты вида disabled во встроенных элементах Hono JSX?",
    "options": [
      "Булевы атрибуты всегда выводятся как disabled=\"true\"",
      "Булевы значения отбрасываются из встроенных элементов",
      "Булевы значения принимает только class",
      "Истинное булево значение выводит атрибут присутствующим, а ложное его опускает — по семантике булевых атрибутов HTML"
    ],
    "correctIndex": 3,
    "explanation": "Истинные булевы значения выводят булев атрибут присутствующим; ложные значения его опускают.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Как выводятся дочерние элементы-массивы в Hono JSX?",
    "options": [
      "Каждый элемент массива выводится по порядку — так списки через map производят повторяющиеся элементы",
      "Массивы выбрасывают ошибку без ключей",
      "Выводится только первый элемент",
      "Массивы становятся текстом, соединённым запятыми"
    ],
    "correctIndex": 0,
    "explanation": "Дочерние элементы-массивы выводят каждый элемент по порядку — так получаются списки через map.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Какой аргумент получает функция компонента Hono JSX?",
    "options": [
      "Context первым аргументом всегда",
      "Никаких аргументов; props — глобальные",
      "Response для изменения",
      "Объект props с его атрибутами и дочерними элементами"
    ],
    "correctIndex": 3,
    "explanation": "Функция компонента получает объект props с атрибутами и дочерними элементами.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Кто предоставляет проверки (assertions) в тесте на основе app.request?",
    "options": [
      "Тестовый фреймворк (например, expect из Vitest или Jest), проверяющий статус, заголовки и тело возвращённого Response",
      "Проверки Hono, встроенные в app.request",
      "Маршрутизатор через помощники expect()",
      "testClient проверяет автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Проверки даёт тестовый фреймворк (expect), применённый к возвращённому Response.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "ecosystem"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Что даёт передача поддельного объекта привязок третьим аргументом app.request?",
    "options": [
      "Задаёт заголовки запроса",
      "Обработчики читают его через c.env, поэтому тесты могут подменять привязки KV и секретов без настоящей инфраструктуры",
      "Он становится телом запроса",
      "Он регистрирует дополнительные маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Третий аргумент app.request становится c.env и подменяет привязки для обработчиков.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Зачем создавать свежее приложение (или свежее состояние) на каждый тестовый файл или тест, где состояние изменяемо?",
    "options": [
      "Приложения Hono нельзя переиспользовать между запросами",
      "app.request изменяет таблицы маршрутов",
      "Общее состояние модуля может протекать между тестами и приводить к отказам, зависящим от порядка",
      "Свежие приложения нужны только в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Свежее приложение или состояние на каждый тест не даёт изменяемому состоянию модуля протекать между тестами.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "ecosystem"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Как тесту подменить привязку KV для обработчика, вызывающего c.env.KV.get(key)?",
    "options": [
      "Замокать шаблон маршрутизатора",
      "Задать заголовок Cookie с именем KV",
      "testClient создаёт KV автоматически",
      "Передать поддельный объект окружения, у которого KV.get возвращает заготовленное значение, третьим аргументом app.request"
    ],
    "correctIndex": 3,
    "explanation": "Метод KV.get поддельного объекта окружения поставляет заготовленные значения обработчикам под тестом.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Как тест проверяет cookie, установленный обработчиком через app.request?",
    "options": [
      "Читает заголовок ответа Set-Cookie у возвращённого Response",
      "Вызывает getCookie на тестовом Context",
      "Cookies проверяются через настоящее хранилище браузера",
      "app.request автоматически сохраняет cookies"
    ],
    "correctIndex": 0,
    "explanation": "Тесты проверяют cookies, читая заголовок Set-Cookie у возвращённого Response.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "cookies"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Чем testClient(app) отличается от вручную написанных вызовов app.request для типизированных маршрутов?",
    "options": [
      "Стартует настоящий HTTP-сервер на порту",
      "Предоставляет типизированные клиентские методы, выведенные из типа приложения, собранного цепочкой",
      "В тестах пропускает валидаторы",
      "Работает только для маршрутов GET"
    ],
    "correctIndex": 1,
    "explanation": "testClient повторно использует типизированные вызовы в стиле RPC к приложению без сетевого сервера.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Почему в тестах потоковых обработчиков на app.request стоит избегать долгих задержек на настоящих таймерах?",
    "options": [
      "Потоковые обработчики не могут работать под app.request",
      "Hono ставит таймеры в тестах на паузу",
      "Производители, управляемые задержками, делают тесты медленными и нестабильными; короткие детерминированные записи или контроль поддельных таймеров сохраняют надёжность",
      "Длительность задержки меняет тело ответа"
    ],
    "correctIndex": 2,
    "explanation": "Задержки на настоящих таймерах замедляют потоковые тесты и делают их нестабильными по сравнению с детерминированными короткими записями.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Почему тестам на app.request не нужен свободный TCP-порт?",
    "options": [
      "В тестах порты выделяются только выше 10000",
      "app.request сам привязывает эфемерный порт",
      "Ни в одном тесте сетевой стек не участвует",
      "app.request вызывает fetch-обработчик внутри процесса с построенным Request, поэтому слушатель не создаётся"
    ],
    "correctIndex": 3,
    "explanation": "app.request строит Request внутри процесса из пути, init и окружения, затем вызывает fetch-обработчик.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Как тест может передать пользовательские заголовки через app.request?",
    "options": [
      "Через заголовки аргумента init — как в обычном fetch RequestInit",
      "Через третий аргумент окружения",
      "Установив их на экземпляре приложения",
      "Заголовки поддерживает только testClient"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательские заголовки идут в заголовках init у app.request — точно так же, как в fetch RequestInit.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Что во время выполнения даёт вызов testClient к удалённому маршруту?",
    "options": [
      "Отказ только на этапе компиляции без ответа во время выполнения",
      "Выброшенный TypeError от прокси",
      "Автоматический повтор на другом маршруте",
      "Response со статусом 404 от приложения, поскольку testClient во время выполнения по-прежнему идёт через fetch-обработчик"
    ],
    "correctIndex": 3,
    "explanation": "testClient по-прежнему выполняется через fetch-обработчик, поэтому отсутствующие маршруты возвращают Response со статусом 404.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Почему в onError стоит сначала записать ошибку в журнал, а уже потом оформлять ответ с ошибкой?",
    "options": [
      "Сначала журнал сохраняет диагностику, даже если сам код оформления выбросит ошибку",
      "Журналы записываются только после успешного ответа",
      "onError не может писать в журнал",
      "Оформление перезаписывает исходный объект ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Сначала журнал гарантирует, что исходная ошибка записана, даже если оформление ответа завершится ошибкой.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Как мидлвар может превратить HTTPException из нижестоящего кода в другой статус?",
    "options": [
      "Вернуть c.status() до next()",
      "Обернуть await next() в try/catch, изучить HTTPException и вернуть новый ответ с замещающим статусом",
      "HTTPException в мидлваре поймать нельзя",
      "Менять статусы может только onError"
    ],
    "correctIndex": 1,
    "explanation": "Мидлвар может перехватить HTTPException из нижестоящего кода вокруг next() и подставить свой ответ.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Какое тело видит клиент у выброшенного HTTPException по умолчанию?",
    "options": [
      "Всегда JSON-обёртку {error}",
      "Исходный стек вызовов",
      "Его сообщение (или стандартный текст статуса) как тело ответа со статусом исключения",
      "Пустое тело, если не задан res"
    ],
    "correctIndex": 2,
    "explanation": "Тело выброшенного HTTPException по умолчанию использует его сообщение при его статусе.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Проходит ли выброшенный внутри совпавшего обработчика HTTPException(404) через notFound?",
    "options": [
      "Да, notFound оформляет все ответы 404",
      "Оба выполняются, и побеждает notFound",
      "Он полностью обходит обработку ошибок",
      "Нет, выброшенные ошибки идут в onError (или в обработку по умолчанию); notFound — только для несовпавших маршрутов"
    ],
    "correctIndex": 3,
    "explanation": "Выброшенные 404 идут через onError или обработку по умолчанию; notFound предназначен только для несовпавших маршрутов.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Что полезного стоит прежде всего учесть в пользовательском onError?",
    "options": [
      "Если err — это HTTPException, вернуть его getResponse(), чтобы задуманные статусы и тела не превращались в обычные 500",
      "Оформлять каждую ошибку как 500 с err.message",
      "Снова выбрасывать HTTPException маршрутизатору",
      "Записать в журнал и вернуть c.text('ok')"
    ],
    "correctIndex": 0,
    "explanation": "Особый случай для HTTPException сохраняет задуманные статусы и тела вместо сплющивания в 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Когда выбрасывать HTTPException предпочтительнее, чем напрямую возвращать ответ с ошибкой?",
    "options": [
      "Всегда — обработчикам никогда нельзя возвращать ответы с ошибками",
      "Когда ошибка должна пройти через централизованное оформление и журналирование в onError, а не через особые тела в каждом обработчике",
      "Только для ошибок 500",
      "HTTPException обязателен для ответов 404"
    ],
    "correctIndex": 1,
    "explanation": "Выброс позволяет одному onError единообразно оформлять и записывать в журнал все такие ошибки.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Как включить в ответ с ошибкой текущий идентификатор запроса?",
    "options": [
      "Выбросить идентификатор только как сообщение ошибки",
      "Для идентификаторов запросов нужны cookies",
      "Заранее сохранить идентификатор в контексте, а затем прочитать его в onError в ответ с ошибкой",
      "onError не может обращаться к переменным контекста"
    ],
    "correctIndex": 2,
    "explanation": "Идентификатор запроса, сохранённый в контексте, позволяет onError привязать ответы с ошибками к журналам запросов.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Что будет, если пользовательский обработчик onError сам выбросит ошибку?",
    "options": [
      "Исходная ошибка всегда будет выброшена снова",
      "Клиент получит пустой 200",
      "Процесс завершится аварийно",
      "Hono вместо распространения неудачи оформителя вернётся к ответу по умолчанию со статусом 500"
    ],
    "correctIndex": 3,
    "explanation": "Если onError сам выбросит ошибку, Hono вернётся к ответу по умолчанию со статусом 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Что пользовательский обработчик notFound должен сделать со статусом?",
    "options": [
      "Явно задать 404 (например, c.json({...}, 404)), поскольку помощники контекста по умолчанию дают 200",
      "Hono насильно задаёт ответам notFound статус 404",
      "Любой помощник статуса по умолчанию даёт там 404",
      "notFound не может менять статус"
    ],
    "correctIndex": 0,
    "explanation": "Помощники контекста по умолчанию дают 200, поэтому пользовательский notFound должен явно задать 404.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "В чём практическая разница между возвратом c.json({...}, 404) и выбросом HTTPException(404) в обработчике?",
    "options": [
      "В любой конфигурации приложения они тождественны",
      "Выброс полностью обходит onError",
      "Возврат ответа всё равно запускает onError",
      "Возврат отвечает напрямую из этого обработчика, а выброс направляет ошибку через централизованное оформление и журналирование в onError"
    ],
    "correctIndex": 3,
    "explanation": "Прямые возвраты локальны, а выброшенные HTTPException централизуют оформление и журналирование в onError.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```\napp.get('/blog/:slug{[a-z-]+}', (c) => c.text(c.req.param('slug')))\n```\nЗапрос GET /blog/hello-world вернёт какое тело?",
    "options": [
      "hello",
      "hello-world",
      "404, поскольку дефисы в параметрах не допускаются",
      "{\"slug\":\"hello-world\"}"
    ],
    "correctIndex": 1,
    "explanation": "Строчные буквы и дефисы удовлетворяют [a-z-]+, поэтому параметр slug захватывает hello-world.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```\napp.get('/n/:id{[0-9]+}', (c) => c.json({ id: c.req.param('id') }))\n```\nЗапрос GET /n/0042 вернёт какой JSON?",
    "options": [
      "{\"id\":42}",
      "{\"id\":\"42\"}",
      "{\"id\":\"0042\"} (ведущие нули сохранены как строка)",
      "404, ведущие нули отклоняет регулярное выражение"
    ],
    "correctIndex": 2,
    "explanation": "Параметры с регулярным выражением захватывают совпавший сегмент как строку, сохраняя ведущие нули.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```\napp.get('/posts/:id?', (c) => c.text(String(c.req.param('id'))))\n```\nЗапрос GET /posts/9 вернёт какое тело?",
    "options": [
      "undefined",
      "404",
      "posts/9 newline",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "Здесь необязательный параметр :id? присутствует и захватывает 9 как строку.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```\napp.get('/files/*', (c) => c.text(c.req.param('*')))\n```\nЗапрос GET /files/a/b/c.txt вернёт какое тело?",
    "options": [
      "a/b/c.txt",
      "Только c.txt",
      "files/a/b/c.txt",
      "\"a/b/c.txt\" с кавычками"
    ],
    "correctIndex": 0,
    "explanation": "Завершающий подстановочный символ захватывает весь оставшийся суффикс, включая слэши.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```\napp.get('/users/:id', byId)\napp.get('/users/new', fresh)\n```\nЗапрос GET /users/new обслуживает какой обработчик?",
    "options": [
      "byId, поскольку он зарегистрирован первым",
      "fresh, литеральный сегмент конкретнее",
      "byId, поскольку параметры побеждают литералы",
      "Ни один; маршрутизатор конфликтует"
    ],
    "correctIndex": 1,
    "explanation": "Литеральный сегмент побеждает сегмент-параметр независимо от порядка регистрации.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```\nconst app = new Hono().basePath('/api')\napp.get('/items', (c) => c.text('listed'))\n```\nЗапрос GET /api/items вернёт какое тело?",
    "options": [
      "404, items находится в корне",
      "items",
      "listed",
      "listed только под /api/items/"
    ],
    "correctIndex": 2,
    "explanation": "basePath ставится перед каждым маршрутом, поэтому зарегистрированный путь — /api/items.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```\napp.get('/files/:name', (c) => c.text(c.req.param('name')))\n```\nЗапрос GET /files/a%2Fb вернёт какое тело?",
    "options": [
      "a%2Fb дословно",
      "a, а затем второй сегмент b",
      "404, закодированные слэши никогда не совпадают",
      "a/b"
    ],
    "correctIndex": 3,
    "explanation": "%2F остаётся внутри одного сегмента при сопоставлении и декодируется в / в параметре.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```\napp.get('/n/:id{[0-9]+}', (c) => c.text('ok'))\n```\nЗапрос GET /n/12a вернёт какой статус?",
    "options": [
      "404, регулярное выражение должно совпасть с целым сегментом",
      "200 с id '12a'",
      "200 с id '12', суффикс игнорируется",
      "400 от маршрутизатора"
    ],
    "correctIndex": 0,
    "explanation": "Регулярное выражение должно совпасть с целым сегментом, поэтому 12a не проходит и ни один маршрут не совпадает.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```\napp.get('/posts/:id?', (c) => c.json({ id: c.req.param('id') }))\n```\nЗапрос GET /posts вернёт какое тело JSON?",
    "options": [
      "{\"id\":null}",
      "{} (свойство undefined отбрасывается при сериализации JSON)",
      "{\"id\":\"undefined\"}",
      "{\"id\":\"\"}"
    ],
    "correctIndex": 1,
    "explanation": "Без сегмента id необязательный параметр равен undefined, который JSON опускает.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```\nconst app = new Hono({ router: new SmartRouter({ routers: [new RegExpRouter(), new TrieRouter()] }) })\napp.get('/only-regex/:id{[0-9]+}', (c) => c.text(c.req.param('id')))\n```\nЗапрос GET /only-regex/77 на SmartRouter вернёт какое тело?",
    "options": [
      "404, SmartRouter не умеет параметры с регулярными выражениями",
      "only-regex",
      "77",
      "Ошибку при старте"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter обслуживает параметры с регулярными выражениями, поддерживаемые его бэкендом RegExpRouter.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.body('created', 201, { 'X-Made': 'yes' }))\n```\nЗапрос GET / вернёт какой статус и заголовок?",
    "options": [
      "200 с X-Made: yes",
      "201 с X-Made: yes",
      "201 без пользовательского заголовка",
      "200, а тело 'created' — как заголовок"
    ],
    "correctIndex": 1,
    "explanation": "c.body(body, status, headers) строит ответ ровно с этими значениями.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```\napp.get('/old', (c) => c.redirect('/new', 301))\n```\nЗапрос GET /old вернёт какой статус и Location?",
    "options": [
      "302 с Location: /new",
      "200 с телом /new",
      "301 с Location: /new",
      "301 без заголовка Location"
    ],
    "correctIndex": 2,
    "explanation": "c.redirect(url, 301) даёт постоянное перенаправление на заданный Location.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Tag', 'one'); c.header('X-Tag', 'two', { append: true }); await next() })\napp.get('/', (c) => c.text('ok'))\n```\nЗаголовок X-Tag в ответе будет содержать что?",
    "options": [
      "Только two, первый был заменён",
      "Только one, append игнорируется",
      "Ошибку, дублирующиеся заголовки выбрасывают",
      "one, two (оба добавленных значения)"
    ],
    "correctIndex": 3,
    "explanation": "append:true добавляет второе значение заголовка вместо замены первого.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { c.status(202); return c.body('accepted') })\n```\nЗапрос GET / вернёт какой статус и тело?",
    "options": [
      "202 с телом accepted",
      "200 с телом accepted",
      "202 с пустым телом",
      "204 с телом accepted"
    ],
    "correctIndex": 0,
    "explanation": "c.status() заранее задаёт статус, используемый следующим вызовом c.body().",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "handlers"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json({ v: c.get('missing') }))\n```\nЗапрос GET / вернёт какое тело JSON?",
    "options": [
      "{\"v\":undefined}",
      "{} (значения undefined опускаются)",
      "{\"v\":null}",
      "{\"v\":\"missing\"}"
    ],
    "correctIndex": 1,
    "explanation": "Сериализация JSON опускает свойства, чьё значение равно undefined.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json(null))\n```\nЗапрос GET / вернёт какое тело и тип содержимого?",
    "options": [
      "Пустое тело",
      "400, null не является допустимыми данными JSON",
      "Тело JSON null с типом содержимого application/json",
      "text/plain и null"
    ],
    "correctIndex": 2,
    "explanation": "null — допустимые данные JSON и сериализуется в тело null.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Request-Id', 'r-1'); await next() })\napp.get('/', (c) => c.json({ ok: true }, 201))\n```\nОтвет на GET / будет включать какие заголовки?",
    "options": [
      "Только Content-Type, заранее заданные заголовки отбрасываются",
      "Только X-Request-Id, c.json заменяет все заголовки",
      "Статус 200, заранее заданные заголовки его сбрасывают",
      "X-Request-Id: r-1 и тип содержимого JSON со статусом 201"
    ],
    "correctIndex": 3,
    "explanation": "Заранее заданные заголовки сливаются с ответами обработчика наряду с собственными типом содержимого и статусом c.json.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text('hi', 200, { 'X-A': '1' }))\n```\nЗапрос GET / вернёт какой заголовок помимо тела hi?",
    "options": [
      "X-A: 1",
      "Никакого пользовательского заголовка; text() игнорирует третий аргумент",
      "Content-Type: application/json",
      "Location: hi"
    ],
    "correctIndex": 0,
    "explanation": "Третий аргумент c.text — объект заголовков, сливаемый с ответом.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { await next(); c.res = c.text('wrapped', 201) })\napp.get('/', (c) => c.text('inner'))\n```\nЗапрос GET / в итоге вернёт какое тело и статус?",
    "options": [
      "inner со статусом 201",
      "wrapped со статусом 201",
      "Соединённое wrappedinner",
      "inner со статусом 200, переназначение игнорируется"
    ],
    "correctIndex": 1,
    "explanation": "Переназначение c.res после next() полностью заменяет нижестоящий ответ.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.newResponse(null, 204))\n```\nЗапрос GET / вернёт какой статус и тело?",
    "options": [
      "200 с телом null",
      "204 с телом 'null'",
      "204 с пустым телом",
      "500, для newResponse нужно тело"
    ],
    "correctIndex": 2,
    "explanation": "newResponse(null, 204) даёт пустой ответ 204.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```\napp.use('/api/*', counter)\napp.get('/api/x', h)\napp.get('/apix', h)\n```\nУвеличит ли счётчик запрос GET /apix?",
    "options": [
      "Да, любой путь, начинающийся с символов /api, совпадает",
      "Нет, /api/* ограничен путями под /api/, а не /apix",
      "Да, подстановочное сопоставление основано на подстроках",
      "Увеличит его только POST /apix"
    ],
    "correctIndex": 1,
    "explanation": "Ограниченный мидлвар /api/* работает только под /api/, а не для пути /apix.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```\nconst limit = bodyLimit({ maxSize: 1024 })\napp.post('/up', limit, (c) => c.text('stored'))\n```\nЧто получит POST с телом ровно в 1024 байта?",
    "options": [
      "413, предел исключителен",
      "401 от bodyLimit",
      "Обработчик запустится и вернёт stored",
      "Тело будет урезано по размеру"
    ],
    "correctIndex": 2,
    "explanation": "Тело ровно в maxSize укладывается в предел, поэтому обработчик запускается.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { await next(); c.res.headers.append('X-Order', c.res.status === 404 ? 'missing' : 'found') })\napp.get('/here', (c) => c.text('ok'))\n```\nЗапрос GET /here получит X-Order с каким значением?",
    "options": [
      "missing",
      "Без заголовка X-Order",
      "404",
      "found"
    ],
    "correctIndex": 3,
    "explanation": "Код после next() видит нижестоящий статус 200 и помечает его как found.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```\napp.use(a, b)\n// a appends 'a' to X-Chain after next(); b appends 'b' after next()\napp.get('/', h)\n```\nКаков итоговый порядок добавления в X-Chain при GET /?",
    "options": [
      "Сначала b, затем a на пути наружу (внутренний код после next() выполняется первым)",
      "На пути наружу сначала a, затем b",
      "Только в порядке регистрации: a, затем b",
      "Добавляется только b"
    ],
    "correctIndex": 0,
    "explanation": "На пути наружу внутренний код мидлваров после next() выполняется раньше внешнего.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { try { await next() } catch { return c.json({ error: 'upstream broke' }, 502) } })\napp.get('/', () => { throw new Error('db') })\n```\nЗапрос GET / вернёт какой ответ?",
    "options": [
      "500 от onError по умолчанию",
      "502 с телом JSON upstream broke",
      "200 с пустым телом",
      "Объект Error, сериализованный в JSON"
    ],
    "correctIndex": 1,
    "explanation": "Перехват выброса из нижестоящего кода позволяет мидлвару ответить своим ответом 502.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```\napp.use((c, next) => next())\napp.get('/', (c) => c.text('plain'))\n```\nЗапрос GET / вернёт какое тело?",
    "options": [
      "500, мидлвар должен быть async",
      "401, next() без await блокирует",
      "plain (синхронный проходной мидлвар допустим)",
      "Пустое тело"
    ],
    "correctIndex": 2,
    "explanation": "Обычный синхронный мидлвар, вызывающий next(), допустим и пропускает запрос дальше.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```\nconst tag = createMiddleware<{ Variables: { role: string } }>(async (c, next) => { c.set('role', 'editor'); await next() })\napp.use(tag)\napp.get('/', (c) => c.text(c.var.role))\n```\nЗапрос GET / вернёт какое тело (и откуда взялась типизация)?",
    "options": [
      "undefined, фабрики не типизируют Variables",
      "500 на этапе компиляции",
      "role как значение заголовка",
      "editor, типизированный через дженерик Variables у createMiddleware"
    ],
    "correctIndex": 3,
    "explanation": "Дженерик Variables у createMiddleware типизирует c.set и c.var между мидлваром и обработчиком.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript",
      "context"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { const res = await next(); return c.text('replaced', 200) })\napp.get('/', (c) => c.text('original'))\n```\nКакое тело получит клиент GET /?",
    "options": [
      "replaced",
      "original",
      "replacedoriginal",
      "Пустое тело, возвращённые ответы игнорируются"
    ],
    "correctIndex": 0,
    "explanation": "Response, возвращённый после next(), заменяет тело нижестоящего ответа.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```\napp.use('/admin/*', guard)\napp.get('/admin/panel', (c) => c.text('panel'))\napp.get('/admin', (c) => c.text('admin home'))\n```\nЕсли guard считает запросы, запустит ли его GET /admin (без завершающего сегмента)?",
    "options": [
      "Да, /admin/* также совпадает с голым /admin",
      "Нет, '/admin/*' ограничивает мидлвар путями под /admin/, а не самим /admin",
      "Только если guard сам вызовет next()",
      "Область мидлвара не влияет на голые пути"
    ],
    "correctIndex": 1,
    "explanation": "/admin/* требует слэш и дальнейший путь, поэтому голый /admin вне области.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Outer', 'set'); await next() })\napp.use(async (c, next) => c.text('halt', 403))\napp.get('/', (c) => c.text('never'))\n```\nЗапрос GET / вернёт какой статус и тело, а также X-Outer?",
    "options": [
      "200 never",
      "403 halt без X-Outer",
      "403 halt, с X-Outer: set, заранее заданным до next()",
      "500, внутренний мидлвар должен вызвать next()"
    ],
    "correctIndex": 2,
    "explanation": "Заголовки, заданные до next(), сохраняются при ответе с коротким замыканием внутреннего мидлвара.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```\napp.options('/res', (c) => c.text('options-ok'))\n```\nЗапрос OPTIONS /res вернёт какое тело?",
    "options": [
      "404, маршруты OPTIONS зарегистрировать нельзя",
      "options-ok",
      "pong от обработчика по умолчанию",
      "405 без тела"
    ],
    "correctIndex": 1,
    "explanation": "app.options регистрирует обработчик специально для запросов OPTIONS.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```\napp.get('/multi', first, second)\n// first: c.set('who', 'first'); await next()\n// second: return c.text(c.get('who'))\n```\nЗапрос GET /multi вернёт какое тело?",
    "options": [
      "second",
      "firstsecond",
      "first",
      "500, обработчики нельзя связывать цепочкой"
    ],
    "correctIndex": 2,
    "explanation": "Связанные в цепочку обработчики маршрута выполняются по порядку, обмениваясь переменными контекста через next().",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware",
      "context"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```\napp.all('/ping2', (c) => c.text(c.req.method))\n```\nЗапрос DELETE /ping2 вернёт какое тело?",
    "options": [
      "ping2",
      "404",
      "Ошибку «метод не разрешён»",
      "DELETE"
    ],
    "correctIndex": 3,
    "explanation": "app.all совпадает с любым методом, поэтому DELETE доходит до обработчика и возвращает DELETE.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```\napp.on('PURGE', '/cache', (c) => c.text('purged'))\n```\nЧто вернёт запрос PURGE /cache?",
    "options": [
      "purged",
      "404, пользовательские методы не могут совпадать",
      "purged только для GET",
      "405, метод не разрешён"
    ],
    "correctIndex": 0,
    "explanation": "app.on принимает пользовательские строки методов, такие как PURGE.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```\napp.post('/make', (c) => new Response('made', { status: 202, headers: { 'X-M': '1' } }))\n```\nЗапрос POST /make вернёт какой статус и заголовок?",
    "options": [
      "200 без пользовательского заголовка",
      "202 с X-M: 1",
      "202 без X-M, поскольку обычные Response отбрасывают заголовки",
      "500, обработчики должны возвращать помощники c.*"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик может вернуть напрямую созданный Response с выбранными статусом и заголовками.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```\nconst inner = (c) => c.json({ via: 'inner' }, 201)\napp.get('/outer', (c) => inner(c))\n```\nЗапрос GET /outer вернёт какое тело и статус?",
    "options": [
      "200 с пустым телом",
      "500, делегирование не разрешено",
      "{\"via\":\"inner\"} со статусом 201",
      "{\"via\":\"outer\"}"
    ],
    "correctIndex": 2,
    "explanation": "Делегирование другой функции-обработчику возвращает Response этого обработчика как результат.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```\napp.get('/calc', async (c) => { const v = await Promise.resolve(20 + 1); return c.json({ v }) })\n```\nЗапрос GET /calc вернёт какой JSON?",
    "options": [
      "{\"v\":20}",
      "{\"v\":\"21\"} строкой",
      "[object Promise]",
      "{\"v\":21}"
    ],
    "correctIndex": 3,
    "explanation": "Async-обработчик дожидается значения 21, прежде чем строить свой ответ JSON.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```\napp.head('/thing', (c) => c.text('should-not-show'))\napp.get('/thing', (c) => c.text('get-body'))\n```\nКакая регистрация обрабатывает HEAD /thing?",
    "options": [
      "Явный обработчик HEAD (его тело вырезается по HTTP-семантике)",
      "Обработчик GET, регистрации HEAD игнорируются",
      "404, HEAD зарегистрировать нельзя",
      "Оба обработчика выполняются, и тела соединяются"
    ],
    "correctIndex": 0,
    "explanation": "Явная регистрация HEAD имеет приоритет для запросов HEAD над маршрутом GET.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```\napp.patch('/items/:id', (c) => c.json({ id: c.req.param('id'), patched: true }))\n```\nЗапрос PATCH /items/p9 вернёт какой JSON?",
    "options": [
      "{\"id\":9,\"patched\":true}",
      "{\"id\":\"p9\",\"patched\":true}",
      "Только {\"patched\":true}",
      "404, для PATCH нужен app.on"
    ],
    "correctIndex": 1,
    "explanation": "app.patch регистрирует обработчик PATCH, и параметр приходит строкой p9.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```\napp.put('/doc2', (c) => c.text('put-saved'))\n```\nЗапрос PUT /doc2 вернёт какое тело?",
    "options": [
      "404, для PUT нужен app.on",
      "405, метод не разрешён",
      "put-saved",
      "put-saved только для PATCH"
    ],
    "correctIndex": 2,
    "explanation": "app.put регистрирует обработчик PUT напрямую, без потребности в app.on.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```\napp.post('/join', async (c) => { const b = await c.req.parseBody({ all: true }); return c.json({ tags: b.tags }) })\n// Content-Type: application/x-www-form-urlencoded, body: tags=a&tags=b\n```\nОбработчик вернёт какой JSON?",
    "options": [
      "{\"tags\":\"a\"}",
      "{\"tags\":[\"a\",\"b\"]}",
      "{\"tags\":\"a,b\"}",
      "{\"tags\":[\"tags=a\",\"tags=b\"]}"
    ],
    "correctIndex": 1,
    "explanation": "parseBody({all:true}) собирает повторяющиеся поля в массивы под их именами.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```\napp.get('/q2', (c) => c.json({ q: c.req.query('q') }))\n```\nЗапрос GET /q2 (без строки запроса) вернёт какой JSON?",
    "options": [
      "{\"q\":null}",
      "{\"q\":\"\"}",
      "{} (undefined опускается)",
      "{\"q\":\"undefined\"}"
    ],
    "correctIndex": 2,
    "explanation": "Отсутствующее значение строки запроса — это undefined, который сериализация JSON опускает.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```\napp.get('/t', (c) => c.text(c.req.query('tag')))\n```\nЗапрос GET /t?tag=a&tag=b вернёт какое тело?",
    "options": [
      "a,b",
      "b",
      "Массив, напечатанный как a,b со скобками",
      "a (query() возвращает первое значение; queries() возвращает все)"
    ],
    "correctIndex": 3,
    "explanation": "query(name) возвращает первое повторяющееся значение; queries(name) возвращает все значения.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```\napp.post('/rev', async (c) => { const t = await c.req.text(); return c.text([...t].reverse().join('')) })\n// body: hono\n```\nТело ответа — какое?",
    "options": [
      "onoh",
      "hono",
      "Error: body already used",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "Чтение тела как текста даёт сырую строку, которую обработчик разворачивает.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```\napp.post('/arr', async (c) => { const b = await c.req.json(); return c.json({ len: b.length }) })\n// Content-Type: application/json, body: [1,2,3]\n```\nJSON ответа — какой?",
    "options": [
      "{\"len\":1}",
      "{\"len\":3}",
      "500, массивы не являются допустимыми телами JSON",
      "Отражённый [1,2,3]"
    ],
    "correctIndex": 1,
    "explanation": "Тела JSON-массивов разбираются через c.req.json() так же, как объекты.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```\napp.get('/where', (c) => c.json({ path: c.req.path, method: c.req.method }))\n```\nЗапрос GET /where?x=1 вернёт какой JSON?",
    "options": [
      "{\"path\":\"/where?x=1\",\"method\":\"GET\"}",
      "{\"path\":\"where\",\"method\":\"get\"}",
      "{\"path\":\"/where\",\"method\":\"GET\"}",
      "{\"url\":\"/where\",\"method\":\"GET\"}"
    ],
    "correctIndex": 2,
    "explanation": "path исключает строку запроса, а method — метод запроса в верхнем регистре.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```\napp.get('/r/:region/c/:city', (c) => c.json(c.req.param()))\n```\nЗапрос GET /r/eu/c/oslo вернёт какой JSON?",
    "options": [
      "Только {\"region\":\"eu\"}",
      "[\"eu\",\"oslo\"]",
      "{\"0\":\"eu\",\"1\":\"oslo\"}",
      "{\"region\":\"eu\",\"city\":\"oslo\"}"
    ],
    "correctIndex": 3,
    "explanation": "param() без аргумента возвращает все захваченные параметры по именам.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```\napp.post('/clone2', async (c) => { const raw = c.req.raw.clone(); const text = await raw.text(); const parsed = await c.req.json(); return c.json({ same: text === JSON.stringify(parsed), n: parsed.n }) })\n// body: {\"n\":8} as application/json\n```\nJSON ответа — какой?",
    "options": [
      "{\"same\":true,\"n\":8}",
      "{\"same\":false,\"n\":8}",
      "Ошибка: тело уже использовано",
      "{\"same\":true} без n"
    ],
    "correctIndex": 0,
    "explanation": "Клонирование позволяет прочитать из одного тела и сырой текст, и разобранный JSON.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```\napp.get('/auth-echo', (c) => c.text(c.req.header('authorization')))\n```\nЗапрос с заголовком `Authorization: Bearer tok` вернёт какое тело?",
    "options": [
      "undefined, имена заголовков чувствительны к регистру",
      "Bearer tok",
      "Authorization",
      "Только tok, схема вырезана"
    ],
    "correctIndex": 1,
    "explanation": "Поиск заголовка нечувствителен к регистру, поэтому authorization читает значение Authorization.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "authentication"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```\napp.post('/form2', async (c) => { const b = await c.req.parseBody(); return c.json({ name: b.name }) })\n// multipart form with field name=kiwi\n```\nJSON ответа — какой?",
    "options": [
      "{\"name\":\"multipart/form-data\"}",
      "500, для parseBody нужен валидатор",
      "{\"name\":\"kiwi\"}",
      "{\"name\":null}"
    ],
    "correctIndex": 2,
    "explanation": "parseBody разбирает поля multipart в объект, доступный обработчику.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```\napp.post('/u', zValidator('json', z.object({ name: z.string() })), (c) => c.json(c.req.valid('json')))\n// body: {\"name\":\"ada\",\"admin\":true}\n```\nОбработчик вернёт какой JSON?",
    "options": [
      "{\"name\":\"ada\",\"admin\":true}",
      "{\"name\":\"ada\"} (неизвестные ключи вырезаются)",
      "400, неизвестные ключи отклоняются",
      "{\"admin\":true}"
    ],
    "correctIndex": 1,
    "explanation": "Zod по умолчанию вырезает неизвестные ключи, поэтому до valid('json') доходят только поля схемы.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```\napp.get('/s', zValidator('query', z.object({ q: z.string().trim().toLowerCase() })), (c) => c.json(c.req.valid('query')))\n```\nЗапрос GET /s?q=%20Hi%20 вернёт какой JSON?",
    "options": [
      "{\"q\":\" Hi \"}",
      "{\"q\":\"Hi\"}",
      "{\"q\":\"hi\"}",
      "400, trim — синтаксис запроса, а не обрезка"
    ],
    "correctIndex": 2,
    "explanation": "trim().toLowerCase() преобразуют строку запроса во время проверки и дают hi.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```\nconst hook = (result, c) => !result.success ? c.json({ errors: result.error.issues.map(i => i.path.join('.')) }, 422) : undefined\napp.post('/pw', zValidator('json', z.object({ a: z.string(), b: z.string() }).refine(v => v.a === v.b), hook), (c) => c.text('ok'))\n// body: {\"a\":\"x\",\"b\":\"y\"}\n```\nЗапрос POST /pw вернёт какой статус и тело?",
    "options": [
      "400 с телом Zod по умолчанию",
      "200 ok, refine выполняется только в обработчиках",
      "500 от хука",
      "422 с массивом errors, называющим неудавшееся поле"
    ],
    "correctIndex": 3,
    "explanation": "Хук refine отображает межполевую неудачу на пользовательский ответ 422 с errors.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```\napp.get('/hdr', validator('header', (v, c) => v['x-token'] ? v : c.json({ error: 'no token' }, 401)), (c) => c.text('in'))\n```\nЗапрос GET /hdr с заголовком `X-Token: abc` вернёт что?",
    "options": [
      "in (ключи заголовков читаются без учёта регистра)",
      "401 no token",
      "400 missing id",
      "500, X-Token не является допустимым ключом заголовка"
    ],
    "correctIndex": 0,
    "explanation": "Цели заголовков читаются без учёта регистра, поэтому X-Token удовлетворяет полю схемы x-token.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```\napp.post('/opt', zValidator('json', z.object({ nick: z.string().optional() })), (c) => c.json(c.req.valid('json')))\n// body: {}\n```\nОбработчик вернёт какой JSON?",
    "options": [
      "{\"nick\":null}",
      "{}",
      "400, nick обязателен",
      "{\"nick\":\"undefined\"}"
    ],
    "correctIndex": 1,
    "explanation": "Необязательное поле может отсутствовать; разобранный объект его просто опускает.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```\napp.get('/col', zValidator('cookie', z.object({ theme: z.enum(['light','dark']).catch('light') })), (c) => c.text(c.req.valid('cookie').theme))\n```\nЗапрос с Cookie: theme=neon вернёт какое тело?",
    "options": [
      "neon",
      "400 с ошибкой проверки",
      "light (запасное значение catch заменяет недопустимое значение перечисления)",
      "dark"
    ],
    "correctIndex": 2,
    "explanation": "catch() заменяет недопустимое значение cookie-перечисления запасным light.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```\napp.get('/item/:id', zValidator('param', z.object({ id: z.string().uuid() })), (c) => c.text(c.req.valid('param').id))\n```\nЗапрос GET /item/not-a-uuid вернёт какой статус?",
    "options": [
      "200 с not-a-uuid",
      "404 от маршрутизатора",
      "500",
      "400 (неудача валидатора по умолчанию)"
    ],
    "correctIndex": 3,
    "explanation": "Схема параметра uuid отклоняет not-a-uuid с обычной неудачей 400.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```\napp.post('/up2', zValidator('form', z.object({ title: z.string(), file: z.instanceof(File) })), (c) => c.text(c.req.valid('form').title))\n// multipart with title=t and a file part\n```\nОбработчик вернёт какое тело?",
    "options": [
      "t",
      "multipart",
      "400, валидаторы форм не принимают файлы",
      "Объект File, преобразованный в строку"
    ],
    "correctIndex": 0,
    "explanation": "Схема формы проверяет части title и File, а затем valid('form') открывает title.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```\napp.get('/tags', zValidator('query', z.object({ tag: z.array(z.string()) })), (c) => c.json(c.req.valid('query')))\n```\nЗапрос GET /tags?tag=a&tag=b вернёт какой JSON?",
    "options": [
      "{\"tag\":\"a\"}",
      "{\"tag\":[\"a\",\"b\"]}",
      "400, повторяющиеся ключи недопустимы",
      "{\"tag\":\"a,b\"}"
    ],
    "correctIndex": 1,
    "explanation": "Повторяющиеся ключи строки запроса проверяются по схеме массива как [a, b].",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```\napp.post('/num', zValidator('json', z.object({ code: z.string().transform(s => s.length) })), (c) => c.json(c.req.valid('json')))\n// body: {\"code\":\"abcd\"}\n```\nОбработчик вернёт какой JSON?",
    "options": [
      "{\"code\":\"abcd\"}",
      "{\"code\":\"4\"}",
      "{\"code\":4}",
      "400, преобразования в схемах не разрешены"
    ],
    "correctIndex": 2,
    "explanation": "transform() преобразует строку в выход схемы, поэтому code приходит как длина 4.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://api.test')\nawait client.items[':id'].$patch({ param: { id: '8' }, json: { name: 'new' } })\n```\nКакой запрос будет отправлен?",
    "options": [
      "POST /items/8 со строкой запроса name=new",
      "PATCH /items/8 с телом JSON {name:'new'}",
      "PATCH /items с id в теле",
      "GET /items/8"
    ],
    "correctIndex": 1,
    "explanation": "$patch отправляет PATCH с подстановкой параметра пути и телом json на /items/8.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```\nconst url = client.search.$url({ query: { q: 'a b', page: 2 } })\n```\nЧто такое url и был ли выполнен fetch?",
    "options": [
      "Загруженный Response для /search",
      "Только базовый URL, строку запроса $url() игнорирует",
      "URL для /search с q и page в строке запроса, и fetch не выполнялся",
      "Путь без кодирования строки запроса"
    ],
    "correctIndex": 2,
    "explanation": "$url только строит URL (с кодированием строки запроса) и не выполняет fetch.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing",
      "testing"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```\nconst fetch = async () => { throw new TypeError('down') }\nconst client = hc<AppType>('http://h', { fetch })\nawait client.ping.$get()\n```\nЧто сделает дожидающийся вызов?",
    "options": [
      "Разрешится в Response со статусом 503",
      "Разрешится в {ok:false}",
      "Повторит запрос глобальным fetch",
      "Отклонится с TypeError: down"
    ],
    "correctIndex": 3,
    "explanation": "Пользовательский fetch, выбрасывающий ошибку, заставляет нижестоящий запрос отклониться и роняет промис hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://h/api')\nawait client.$get()\n```\nДля корневого маршрута сервера GET / какой URL будет запрошен?",
    "options": [
      "http://h/api/ (сам базовый URL, корень подключённого клиента)",
      "http://h/api/$get",
      "http://h/ без пути",
      "Выбросит ошибку: корневым маршрутам нужен сегмент"
    ],
    "correctIndex": 0,
    "explanation": "Корневые маршруты вызывают как client.$get() на базовом URL клиента.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```\nconst res = await client.audit[':id'].events.$get({ param: { id: '42' } })\n```\nКакой URL будет запрошен?",
    "options": [
      "/audit/events/42",
      "/audit/42/events на базовом URL клиента",
      "/42/audit/events",
      "Буквальный /audit/:id/events"
    ],
    "correctIndex": 1,
    "explanation": "Вложенные свойства клиента повторяют сегменты пути: /audit/42/events.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```\nawait client.list.$get({ query: { tag: ['a', 'b'] } })\n```\nКакой будет отправленная строка запроса?",
    "options": [
      "?tag=a,b",
      "?tag=%5B%22a%22%2C%22b%22%5D",
      "?tag=a&tag=b",
      "?tag=a&tag=b&tag="
    ],
    "correctIndex": 2,
    "explanation": "Массивные значения строки запроса сериализуются повторяющимися ключами ?tag=a&tag=b.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```\nconst res = await client.me.$get()\n// server responds 401 { error: 'expired' }\nif (!res.ok) { const e = await res.json(); return e.error }\n```\nКакое значение вернёт ветка?",
    "options": [
      "me",
      "401",
      "Ничего: hc выбрасывает ошибку при не-2xx",
      "expired"
    ],
    "correctIndex": 3,
    "explanation": "Входные данные param, query и json объединяются в одном аргументе вызова hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://h', { headers: { 'X-App': 'billing' } })\nawait client.invoices.$get()\n```\nЗапрос уйдёт на /invoices с каким заголовком?",
    "options": [
      "X-App: billing",
      "Authorization: billing",
      "X-App: invoices",
      "Без заголовков, опции hc существуют только для типов"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки при создании клиента отправляются с каждым запросом этого клиента.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```\nexport const route = new Hono().post('/profile', zValidator('json', schema), h).get('/profile', h2)\nexport type Route = typeof route\nconst res = await hc<Route>('http://h').profile.$post({ json: { name: 'x' } })\n```\nЧто такое res?",
    "options": [
      "Объект, возвращённый обработчиком напрямую",
      "Стандартный Response на POST, где res.ok отражает его статус",
      "Строковый URL",
      "undefined, пока сервер не типизирует res.json()"
    ],
    "correctIndex": 1,
    "explanation": "hc возвращает стандартный Response, чьи ok и статус отражают результат POST.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://h', { fetch: async (input, init) => app.request(input, init) })\nconst res = await client.ping.$get()\n```\nКуда попадёт запрос ping?",
    "options": [
      "В настоящее TCP-соединение с h",
      "Нигде: пользовательский fetch отключает маршрутизацию",
      "В обработку fetch внутрипроцессного приложения, без настоящей сети",
      "В 404 от глобального fetch"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательский fetch, делегирующий в app.request, удерживает вызовы внутри процесса без сети.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```\nconst app = new Hono<{ Variables: { userId: string } }>()\napp.get('/', (c) => c.text(c.var.userName))\n```\nЧто произойдёт при проверке типов этого файла?",
    "options": [
      "Он скомпилируется и во время выполнения вернёт 'undefined'",
      "Ошибка компиляции: userName не является объявленной переменной Variables",
      "Variables разрешает доступ к любому свойству",
      "c.var переходит к типизации c.get('userName')"
    ],
    "correctIndex": 1,
    "explanation": "Обращение к необъявленному свойству Variables — ошибка компиляции в типизированных обработчиках.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```\nconst app = new Hono<{ Bindings: { KV?: KVNamespace } }>()\napp.get('/', async (c) => { const v = await c.env.KV?.get('k'); return c.text(v ?? 'none') })\n```\nЗапрос GET / без переданной привязки KV вернёт какое тело?",
    "options": [
      "k",
      "500, к необязательным привязкам обращаться нельзя",
      "none",
      "undefined как текст тела"
    ],
    "correctIndex": 2,
    "explanation": "Необязательные Bindings требуют сужения; при отсутствии KV запасное значение ?? даёт none.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```\nimport type { Context } from 'hono'\ntype E = { Variables: { traceId: string } }\nconst handler = (c: Context<E>) => c.text(c.var.traceId)\napp.get('/t', handler)\n```\nЧто даёт аннотация Context<E>?",
    "options": [
      "Экземпляр Context во время выполнения",
      "Регистрацию маршрута",
      "Автоматический порядок мидлваров",
      "Типизированный c.var.traceId для обработчика, определённого вне экземпляра приложения"
    ],
    "correctIndex": 3,
    "explanation": "Context<E> аннотирует отдельные обработчики, чтобы c.var типизировался из E.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context",
      "handlers"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```\napp.get('/list', zValidator('query', z.object({ page: z.coerce.number() })), (c) => c.json({ page: c.req.valid('query').page, type: typeof c.req.valid('query').page }))\n```\nЗапрос GET /list?page=3 вернёт какой JSON?",
    "options": [
      "{\"page\":3,\"type\":\"number\"}",
      "{\"page\":\"3\",\"type\":\"string\"}",
      "{\"page\":3,\"type\":\"string\"}",
      "400, числам строки запроса нужен ручной разбор"
    ],
    "correctIndex": 0,
    "explanation": "z.coerce.number() делает valid('query').page числом и во время выполнения, и в типах.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "validators"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```\napp.get('/shops/:shopId', (c) => c.text(c.req.param('shopName')))\n```\nЧто произойдёт на этапе проверки типов?",
    "options": [
      "Скомпилируется; неизвестные параметры возвращают undefined типа string",
      "Ошибка компиляции: shopName не является параметром этого шаблона маршрута",
      "Во время выполнения вернёт значение shopId",
      "Во время выполнения 500 вместо ошибки типов"
    ],
    "correctIndex": 1,
    "explanation": "Имена параметров выводятся из литерала шаблона маршрута, поэтому shopName даёт ошибку.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```\nconst mw = createMiddleware<{ Variables: { n: number } }>(async (c, next) => { c.set('n', 41); await next() })\napp.use(mw)\napp.get('/', (c) => c.json({ n: c.var.n + 1 }))\n```\nЗапрос GET / вернёт какой JSON (и почему это проходит проверку типов)?",
    "options": [
      "{\"n\":42}, но только с приведением к any",
      "Ошибка компиляции на c.var.n",
      "{\"n\":42}, поскольку дженерик Variables у фабрики типизирует и set, и доступ через var",
      "{\"n\":NaN}, n нетипизирован"
    ],
    "correctIndex": 2,
    "explanation": "createMiddleware<E> типизирует c.set в мидлваре и c.var в нижестоящих обработчиках.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "middleware",
      "context"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```\nconst app = new Hono<{ Bindings: { SECRET: string } }>()\napp.get('/', (c) => c.text(String(c.env.SECRET.length)))\nconst res = await app.request('/', {}, { SECRET: 'abcd' })\n```\nТело ответа — какое?",
    "options": [
      "abcd",
      "undefined",
      "Ошибка компиляции: app.request не может передать Bindings",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Третий аргумент app.request поставляет Bindings — здесь SECRET длиной 4.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "testing",
      "context"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```\nconst route = new Hono().get('/healthz', (c) => c.json({ ok: true }, 200))\nexport type Route = typeof route\nconst call = hc<Route>('http://h').healthz.$get()\n```\nВызов $get типизируется по чему?",
    "options": [
      "GET /healthz, возвращающий выход 200 {ok:true} в клиентском типе",
      "Любой маршрут любого приложения",
      "Только маршруты, добавленные после экспорта",
      "Тип 404: healthz не собран цепочкой вызовов"
    ],
    "correctIndex": 0,
    "explanation": "typeof собранного цепочкой route типизирует вызовы hc, включая выход GET /healthz со статусом 200.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```\nconst { createHandlers } = createFactory<{ Variables: { user: string } }>()\nconst handlers = createHandlers((c) => c.text(c.var.user))\napp.get('/who', ...handlers)\n```\nКак типизируется c.var.user у обработчика?",
    "options": [
      "Как any",
      "Как string — из дженерика Env у фабрики",
      "Как обязательная ошибка компиляции",
      "Только во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики от createFactory<E> получают Context, типизированные из E, включая Variables.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```\napp.post('/x', zValidator('json', z.object({ n: z.number() })), (c) => c.json({ n: c.req.valid('json').n }))\n```\nКак обнаруживается вызов клиента hc с { json: { n: 's' } }?",
    "options": [
      "Только на сервере во время выполнения как 400",
      "Никак, hc отправляет любой JSON",
      "На этапе компиляции у клиента, поскольку AppType несёт проверенный тип JSON-входа",
      "Маршрутизатор отклоняет тело"
    ],
    "correctIndex": 2,
    "explanation": "AppType переносит проверенный тип JSON-входа в аргументы вызовов hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```\napp.use('/vault/*', basicAuth({ verify: (u, p) => u === 'root' && p === 'p:a:ss' }))\napp.get('/vault/item', (c) => c.text('opened'))\n```\nЗапрос GET /vault/item с Basic base64('root:p:a:ss') вернёт что?",
    "options": [
      "401, пароли не могут содержать двоеточий",
      "opened (пароль сохраняет свои двоеточия; разбиение идёт по первому двоеточию)",
      "401, имя пользователя было бы root:p",
      "400, битые учётные данные"
    ],
    "correctIndex": 1,
    "explanation": "Basic разбивает по первому двоеточию, оставляя p:a:ss целиком как пароль.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: async (t) => { await sleep(1); return t === 'tok-1' } }))\napp.get('/', (c) => c.text('secret'))\n```\nЗапрос GET / с Authorization: Bearer tok-1 вернёт что?",
    "options": [
      "401, verifyToken должен быть синхронным",
      "500, промисы не принимаются",
      "secret (результаты async verifyToken дожидаются)",
      "secret только после второго запроса"
    ],
    "correctIndex": 2,
    "explanation": "verifyToken может быть async; bearerAuth дожидается его булева результата.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```\napp.use('/admin/*', bearerAuth({ verifyToken: (t) => t === 'adm' }))\napp.get('/admin/home', (c) => c.text('admin'))\napp.get('/home', (c) => c.text('public'))\n```\nЗапрос GET /home без заголовка Authorization вернёт что?",
    "options": [
      "401, bearerAuth глобален после регистрации",
      "403 forbidden",
      "public только с токеном",
      "public (мидлвар аутентификации ограничен областью /admin/*)"
    ],
    "correctIndex": 3,
    "explanation": "Ограниченный bearerAuth охраняет только /admin/*, оставляя /home публичным.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "middleware",
      "routing"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: (t) => t === 'good' }))\napp.get('/', (c) => c.text('secret'))\n```\nЗапрос GET / без заголовка Authorization вернёт какой статус и какой challenge?",
    "options": [
      "401 с challenge WWW-Authenticate: Bearer",
      "403 без заголовка challenge",
      "200 secret",
      "302 на /login"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствие Authorization приводит к неудаче bearerAuth со статусом 401 и Bearer challenge.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt",
      "error-handling"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```\napp.use(basicAuth({ verify: (u, p) => u === 'ada' && p === 'pw' }))\napp.get('/', (c) => c.text('in'))\n```\nЗапрос GET / с заголовком Authorization: Basic !!!not-base64!!! вернёт что?",
    "options": [
      "in, неразбираемые учётные данные игнорируются",
      "401 (битые учётные данные Basic не проходят проверку)",
      "500 от декодирования base64",
      "400 от маршрутизатора"
    ],
    "correctIndex": 1,
    "explanation": "Неразбираемые учётные данные Basic не могут пройти проверку, поэтому запрос отклоняется со статусом 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: (t) => t === 'u1' }))\napp.use('/edit/*', (c, next) => c.get('userRole') === 'editor' ? next() : c.text('forbidden', 403))\n```\nВ этом наброске мидлвар роли читает userRole, которую никто не задал. Запрос с действительным токеном на /edit/x получит от проверки роли что?",
    "options": [
      "200, bearerAuth автоматически задаёт userRole",
      "401, проверка токена не прошла",
      "403 forbidden, поскольку userRole никогда не заполнялась и не равна 'editor'",
      "500, c.get выбрасывает ошибку для незаданных ключей"
    ],
    "correctIndex": 2,
    "explanation": "Незаданная переменная роли читается как undefined, что приводит к неудаче проверки editor со статусом 403.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "middleware",
      "context"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```\napp.use('/me', bearerAuth({ verifyToken: (t) => t.startsWith('live_') }))\napp.get('/me', (c) => c.text('me'))\n```\nЗапрос GET /me?token=live_abc (токен только в строке запроса) вернёт что?",
    "options": [
      "200 me, принимается любое расположение токена",
      "200 me, токены из строки запроса предпочтительны",
      "400, плохой параметр token",
      "401, bearerAuth по умолчанию читает заголовок Authorization, а не строку запроса"
    ],
    "correctIndex": 3,
    "explanation": "bearerAuth по умолчанию читает Authorization, поэтому токен только из строки запроса игнорируется (401).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "request-and-response"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: async (t) => t === 'fresh' }))\napp.get('/', (c) => c.text('ok'))\n```\nЗапрос GET / с Authorization: Bearer stale вернёт что?",
    "options": [
      "401, и обработчик не запускается",
      "200 ok с флагом ошибки",
      "403 от bearerAuth",
      "500, ошибки async verify не обрабатываются"
    ],
    "correctIndex": 0,
    "explanation": "Ложный результат async verifyToken отклоняет запрос со статусом 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```\napp.use('/staff/*', basicAuth({ verify: async (u, p) => u === 'sam' && p === 'pw1' }))\napp.get('/staff/desk', (c) => c.text('desk'))\n```\nЗапрос GET /staff/desk с Basic sam:pw1 вернёт что?",
    "options": [
      "401, проверка пароля должна быть синхронной",
      "desk (async verify у basicAuth дожидаются)",
      "desk только при повторе",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Async-колбэки verify у basicAuth дожидаются перед вынесением решения.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```\nconst requireEditor = async (c, next) => { if (c.get('role') !== 'editor') return c.text('no', 403); await next() }\napp.use(setRoleFromToken) // sets role='editor' for token 'tok-e'\napp.use('/docs/*', requireEditor)\napp.get('/docs/a', (c) => c.text('doc'))\n```\nЗапрос GET /docs/a с токеном tok-e вернёт что?",
    "options": [
      "403 no, проверки роли идут раньше аутентификации",
      "401 invalid token",
      "doc (роль заполнил более ранний мидлвар, затем проверка проходит)",
      "500, c.get('role') нетипизирован во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Более ранний мидлвар заполнил role='editor', поэтому последующая проверка роли проходит.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "middleware",
      "context"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n// token sub='user-9', exp in the future, signed HS256 with s1\n```\nЗапрос GET / с этим токеном вернёт какое тело?",
    "options": [
      "401, sub не является стандартным утверждением",
      "user-9",
      "{\"sub\":\"user-9\"}",
      "true"
    ],
    "correctIndex": 1,
    "explanation": "Правильно подписанный неистёкший токен проходит и открывает sub из jwtPayload.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\napp.get('/', (c) => c.text('ok'))\n```\nЗапрос GET / с Authorization: Bearer abc.def (только два сегмента) вернёт что?",
    "options": [
      "200 ok, сегменты считаются нестрого",
      "500 от декодера",
      "401, битые JWT не проходят проверку",
      "400 от маршрутизатора"
    ],
    "correctIndex": 2,
    "explanation": "У токенов должно быть три сегмента; входы из двух сегментов не проходят проверку (401).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```\n// header {\"alg\":\"none\"}, payload {\"sub\":\"root\"}, empty signature segment\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\n```\nЧто получит запрос с этим токеном?",
    "options": [
      "200 с sub root",
      "403 forbidden",
      "Действителен, если полезная нагрузка разбирается",
      "401, неподписанные токены alg=none никогда не удовлетворяют проверке HS256"
    ],
    "correctIndex": 3,
    "explanation": "Токены alg=none не могут удовлетворить проверку HS256 с серверным секретом.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```\nconst token = await sign({ sub: '7', roles: ['a', 'b'] }, 'k', 'HS384')\napp.use(jwt({ secret: 'k', alg: 'HS384' }))\napp.get('/', (c) => c.json({ roles: c.get('jwtPayload').roles }))\n```\nЗапрос GET / с этим токеном вернёт какой JSON?",
    "options": [
      "{\"roles\":[\"a\",\"b\"]}",
      "{\"roles\":\"a,b\"}",
      "401, для HS384 нужен ключ RS256",
      "{\"roles\":\"ab\"}"
    ],
    "correctIndex": 0,
    "explanation": "Подпись и проверка HS384 успешны при совпадающих секрете и alg, с сохранением массивных утверждений.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', cookie: 'session_token' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n```\nЗапрос с Cookie: session_token=<действительный токен HS256, sub=42> вернёт что?",
    "options": [
      "401, токенам из cookie тоже нужен bearerAuth",
      "42",
      "{\"sub\":42}",
      "session_token"
    ],
    "correctIndex": 1,
    "explanation": "Опция cookie читает токен из этого cookie и открывает sub=42.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```\nimport { decode } from 'hono/jwt'\nconst payload = decode(validToken)\n```\nЧто здесь гарантировал decode?",
    "options": [
      "Подпись токена действительна",
      "Токен не истёк",
      "Только то, что токен разбирается на утверждения заголовка и полезной нагрузки; подпись и срок действия не проверялись",
      "Секрет совпадает с серверным"
    ],
    "correctIndex": 2,
    "explanation": "decode() разбирает утверждения без проверки ни подписи, ни срока действия.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'real-secret', alg: 'HS256' }))\napp.get('/p', (c) => c.text('p'))\n```\nЧто получит токен, подписанный HS256 секретом 'wrong-secret'?",
    "options": [
      "200 p, любой корректно сформированный токен проходит",
      "403 forbidden",
      "p с предупреждающим заголовком",
      "401"
    ],
    "correctIndex": 3,
    "explanation": "Токен, подписанный чужим секретом, не проходит проверку подписи (401).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', alg: 'HS256' }))\n// token: sub=5, nbf five minutes in the future, correctly signed\n```\nЧто получит запрос с этим токеном?",
    "options": [
      "401, токен ещё недействителен (nbf не проходит проверку)",
      "200 с sub 5",
      "403 forbidden",
      "Действителен автоматически после первого повтора"
    ],
    "correctIndex": 0,
    "explanation": "Будущий nbf означает, что токен ещё недействителен, поэтому проверка завершается неудачей.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', alg: 'HS256' }))\napp.get('/', (c) => c.text('ok'))\n```\nЧто получит запрос с правильно подписанным токеном вообще без утверждения sub?",
    "options": [
      "401, sub обязателен",
      "200 ok, проверка смотрит подпись и срок действия, а не обязательные пользовательские утверждения",
      "500, обращение обработчика к полезной нагрузке выбрасывает ошибку",
      "400 missing sub"
    ],
    "correctIndex": 1,
    "explanation": "Проверка смотрит подпись и срок действия, а не наличие какого-либо конкретного утверждения.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```\nconst t = await sign({ sub: 'u2', exp: Math.floor(Date.now()/1000) + 3600 }, 'server-key', 'HS256')\napp.use(jwt({ secret: 'server-key', alg: 'HS256' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n```\nЗапрос GET / с Bearer t вернёт какое тело?",
    "options": [
      "401, exp должен быть объектом Date",
      "{\"sub\":\"u2\"}",
      "u2",
      "Сам t"
    ],
    "correctIndex": 2,
    "explanation": "Подписанный токен с будущим exp проходит проверку и открывает sub u2.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: (o) => o?.endsWith('.example.com') ? o : undefined }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nМежсайтовый GET с https://shop.example.com получит Access-Control-Allow-Origin каким?",
    "options": [
      "undefined, функции источников никогда не отражают",
      "https://shop.example.com (отражён колбэком origin)",
      "*",
      "Голый домен https://example.com"
    ],
    "correctIndex": 1,
    "explanation": "Колбэк origin, возвращающий источник запроса, отражает его в Allow-Origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: '*', credentials: false }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nМежсайтовый GET с любого источника получит Access-Control-Allow-Origin каким?",
    "options": [
      "Точный Origin запроса, отражённый",
      "Без заголовка allow-origin",
      "*",
      "401"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурация с подстановочным источником (учётные данные выключены) отвечает Access-Control-Allow-Origin: *.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```\napp.use(cors({ maxAge: 600 }))\n```\nУспешный предварительный ответ будет включать Access-Control-Max-Age каким?",
    "options": [
      "60",
      "0, maxAge — только опция TS",
      "86400 после преобразования",
      "600"
    ],
    "correctIndex": 3,
    "explanation": "Опция maxAge отправляется дословно как Access-Control-Max-Age на предварительном запросе.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: 'https://app.example', credentials: true }))\napp.get('/me', (c) => c.json({ name: 'ada' }))\n```\nМежсайтовый GET с учётными данными с https://app.example получит какие два заголовка?",
    "options": [
      "Allow-Origin: https://app.example и Allow-Credentials: true",
      "Allow-Origin: * и Allow-Credentials: true",
      "Allow-Origin: https://app.example и без заголовка учётных данных",
      "Только Vary"
    ],
    "correctIndex": 0,
    "explanation": "credentials:true добавляет Allow-Credentials: true наряду с конкретным разрешённым источником.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```\napp.use(cors({ allowMethods: ['GET', 'PUT'] }))\n```\nПредварительный запрос на PUT с разрешённого источника получит Access-Control-Allow-Methods, содержащий что?",
    "options": [
      "Только GET, для предварительного запроса PUT нужен маршрут app.put",
      "PUT",
      "DELETE",
      "Пустое значение allow-methods"
    ],
    "correctIndex": 1,
    "explanation": "allowMethods перечисляет разрешённые методы, поэтому предварительный запрос PUT будет отвечен с разрешением PUT.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "handlers"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```\napp.use(cors({ exposeHeaders: ['X-Page-Count'] }))\napp.get('/list', (c) => { c.header('X-Page-Count', '3'); return c.json([]) })\n```\nКакой заголовок может прочитать межсайтовый скрипт в браузере?",
    "options": [
      "Только Content-Type",
      "Пользовательские заголовки не читаются никогда",
      "X-Page-Count",
      "X-Page-Count только без учётных данных"
    ],
    "correctIndex": 2,
    "explanation": "exposeHeaders делает X-Page-Count читаемым для межсайтового браузерного скрипта.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: ['https://one.example', 'https://two.example'] }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nПростой межсайтовый GET с https://one.example получит Allow-Origin каким?",
    "options": [
      "https://two.example",
      "*",
      "Соединённые https://one.example, https://two.example",
      "https://one.example"
    ],
    "correctIndex": 3,
    "explanation": "Перечисленные источники отражаются по отдельности, когда Origin запроса совпадает с одним из них.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```\napp.use(cors())\napp.get('/d', (c) => c.json({ ok: true }))\n```\nЧто получит серверный curl-запрос (без заголовка Origin) на /d?",
    "options": [
      "Ответ обработчика; CORS не блокирует клиенты вне браузера",
      "401 от мидлвара cors",
      "403, запрещённый источник",
      "Перенаправление на предварительный запрос"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки CORS не блокируют клиенты вне браузера; curl игнорирует политику.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: 'https://good.example' }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nПолучит ли предварительный запрос с https://evil.example Allow-Origin, совпадающий с evil.example?",
    "options": [
      "Да, cors отражает любой источник предварительного запроса",
      "Нет; ответ не разрешает этот источник, поэтому браузер блокирует последующий запрос",
      "Да, но только для GET",
      "Предварительный запрос всегда успешен"
    ],
    "correctIndex": 1,
    "explanation": "Запрещённый источник предварительного запроса не получает совпадающий Allow-Origin, поэтому браузеры его блокируют.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```\napp.use(secureHeaders())\napp.get('/', (c) => c.text('ok'))\n```\nОтвет на GET / будет включать какой защитный набор заголовков?",
    "options": [
      "Только разрешающие заголовки CORS",
      "Заголовок сессии Set-Cookie",
      "Заголовки вроде X-Content-Type-Options: nosniff (и связанные значения по умолчанию)",
      "Никаких лишних заголовков, secureHeaders задаёт cookies"
    ],
    "correctIndex": 2,
    "explanation": "secureHeaders добавляет защитные значения по умолчанию, такие как X-Content-Type-Options: nosniff.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json(getCookies(c)))\n```\nЗапрос с Cookie: a=1; b=2 вернёт какой JSON?",
    "options": [
      "Только {\"a\":\"1\"}",
      "{\"a\":\"1\",\"b\":\"2\"}",
      "Строку a=1; b=2",
      "500, для getCookies нужен валидатор"
    ],
    "correctIndex": 1,
    "explanation": "getCookies(c) возвращает каждый разобранный cookie объектом «имя — значение».",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'a', '1', { path: '/' }); setCookie(c, 'b', '2', { path: '/' }); return c.text('set') })\n```\nСколько заголовков Set-Cookie несёт ответ?",
    "options": [
      "Один слитый заголовок Set-Cookie",
      "Только второй cookie",
      "Два — по одному на каждый вызов setCookie",
      "Ноль, text() отбрасывает cookies"
    ],
    "correctIndex": 2,
    "explanation": "Каждый вызов setCookie добавляет свой заголовок Set-Cookie к ответу.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'tok', 'v9', { secure: true, httpOnly: true, path: '/' }); return c.text('ok') })\n```\nHTTPS-ответ этого обработчика будет включать Set-Cookie с какими атрибутами?",
    "options": [
      "tok=v9 с насильно заданным SameSite=Strict",
      "Сессионный cookie без атрибутов",
      "tok=v9, зашифрованный секретом приложения",
      "tok=v9 с атрибутами Secure и HttpOnly"
    ],
    "correctIndex": 3,
    "explanation": "Опции secure и httpOnly отправляются как атрибуты Secure и HttpOnly в Set-Cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'ext', '1', { sameSite: 'None', secure: true }); return c.text('ok') })\n```\nЗаголовок Set-Cookie будет включать какую пару?",
    "options": [
      "SameSite=None вместе с Secure",
      "SameSite=None в одиночку отправляется без изменений",
      "SameSite=Lax заменяется автоматически",
      "HttpOnly, навязанный SameSite=None"
    ],
    "correctIndex": 0,
    "explanation": "SameSite=None отправляется вместе с Secure, как браузеры требуют для None.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```\n// cookie set with { path: '/admin' }\n// browser then requests GET /public/data\n```\nОтправит ли браузер этот cookie на /public/data?",
    "options": [
      "Да, Path влияет только на установку, а не на отправку",
      "Нет, он ограничен путями под /admin",
      "Только на POST",
      "Только если разрешит SameSite"
    ],
    "correctIndex": 1,
    "explanation": "Браузеры отправляют cookie только на пути под его атрибутом Path.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "routing"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```\napp.get('/out', (c) => { deleteCookie(c, 'sid', { path: '/app' }); return c.text('bye') })\n// the sid cookie was originally set with path: '/app'\n```\nЧто сделает Set-Cookie для sid в ответе?",
    "options": [
      "Установит sid в 'bye'",
      "Удалит каждый cookie в браузере",
      "Истечёт sid на пути /app, совпадая с исходной областью",
      "Истечёт sid на пути /, принятом по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "deleteCookie с исходным путём истекает этот cookie в той же области.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'flash', 'hi', { maxAge: 0 }); return c.text('ok') })\n```\nКаков срок жизни отправленного cookie?",
    "options": [
      "Один день по умолчанию",
      "Длительность сессии вопреки maxAge",
      "Браузер полностью отклоняет",
      "Сразу истёкший (Max-Age=0)"
    ],
    "correctIndex": 3,
    "explanation": "maxAge:0 отправляет cookie, сразу же истекающий.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'data') ?? 'none'))\n```\nЗапрос с Cookie: data=abc== вернёт какое тело?",
    "options": [
      "abc== (значения могут содержать дополнение =)",
      "abc",
      "none, значения с '=' усекаются",
      "abc%3D%3D"
    ],
    "correctIndex": 0,
    "explanation": "Значения cookies могут содержать символы '=' (например, дополнение base64), и getCookie их сохраняет.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'session') ?? 'anon'))\n```\nЗапрос с Cookie: theme=dark; session=s-77; cart=2 вернёт что?",
    "options": [
      "theme=dark",
      "s-77",
      "anon",
      "cart"
    ],
    "correctIndex": 1,
    "explanation": "getCookie выбирает именованный cookie среди нескольких, отправленных клиентом.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'theme') ?? 'light'))\n```\nЗапрос с Cookie: theme=dark вернёт какое тело?",
    "options": [
      "light",
      "none",
      "dark",
      "theme=dark"
    ],
    "correctIndex": 2,
    "explanation": "getCookie возвращает значение cookie theme — dark, когда оно присутствует.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```\napp.get('/t', (c) => streamText(c, async (s) => { await s.write('one-'); await s.write('two') }))\n```\nЗапрос GET /t прочитает какое тело?",
    "options": [
      "Только one-, побеждает первая запись",
      "one-two",
      "\"one-two\" в кавычках",
      "500: для streamText нужен SSE"
    ],
    "correctIndex": 1,
    "explanation": "streamText записывает строковые части последовательно в одно текстовое тело.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```\napp.get('/sse', (c) => streamSSE(c, async (s) => { await s.writeSSE({ id: '7', event: 'tick', data: 'boom' }) }))\n```\nКлиент получит событие, чьи строки включают что?",
    "options": [
      "Только data: boom без id и event",
      "Объект JSON {id:7,...}",
      "Поля id: 7, event: tick и data: boom",
      "Стиль строки запроса id=7&event=tick"
    ],
    "correctIndex": 2,
    "explanation": "writeSSE отправляет строки id, event и data в проводном формате SSE.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```\napp.get('/lines', (c) => stream(c, async (s) => { await s.writeln('a'); await s.writeln('b') }))\n```\nТело GET /lines — какое?",
    "options": [
      "ab без переводов строки",
      "a,b, соединённые запятой",
      "400, у stream нет метода writeln",
      "a\\nb\\n (каждый writeln добавляет перевод строки)"
    ],
    "correctIndex": 3,
    "explanation": "writeln добавляет перевод строки после каждой записанной части.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```\nlet cleaned = false\napp.get('/sse2', (c) => streamSSE(c, async (s) => { s.onAbort(() => { cleaned = true }); await sleep(10000) }))\n```\nКлиент отключается посреди потока. Что происходит с cleaned?",
    "options": [
      "Становится true через onAbort, чтобы обработчик мог остановить работу",
      "Остаётся false до завершения процесса",
      "Обработчик выбрасывает ошибку в onError",
      "cleaned отправляется клиенту"
    ],
    "correctIndex": 0,
    "explanation": "onAbort срабатывает при отключении клиента и сигнализирует обработчику выполнить уборку.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```\napp.get('/multi', (c) => streamSSE(c, async (s) => { await s.writeSSE({ data: 'line1\\nline2' }) }))\n```\nКак данные отправляются по проводу?",
    "options": [
      "Одна строка data: с буквальной последовательностью перевода строки",
      "Две строки data: — по одной на каждую строку полезной нагрузки",
      "Строка JSON с экранированным \\\\n",
      "Ошибка: многострочные данные недопустимы в SSE"
    ],
    "correctIndex": 1,
    "explanation": "Многострочные данные SSE отправляются по одной строке data: на каждую строку полезной нагрузки.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```\nconst up = await fetch('https://files.example/report')\nreturn c.newResponse(up.body, { status: 201 })\n```\nНижестоящий клиент получит какой статус и тело?",
    "options": [
      "Статус верхнего уровня копируется автоматически",
      "201 с пустым телом",
      "Статус 201 с телом верхнего уровня, проходящим потоком",
      "Тело верхнего уровня, буферизованное как JSON"
    ],
    "correctIndex": 2,
    "explanation": "newResponse(up.body, {status}) пропускает тело потоком под выбранным статусом.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes",
      "request-and-response"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```\napp.get('/up', async (c) => { const up = await fetch('https://x.example/big'); return new Response(up.body) })\n```\nКакие метаданные верхнего уровня клиент НЕ получит автоматически?",
    "options": [
      "Content-Type верхнего уровня всегда",
      "Статус верхнего уровня всегда",
      "При проксировании не теряется никогда ничего",
      "Статус и заголовки верхнего уровня, если обработчик их не скопирует"
    ],
    "correctIndex": 3,
    "explanation": "Проксирование одного только тела fetch не копирует статус и заголовки верхнего уровня клиенту.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```\napp.get('/seq', (c) => stream(c, async (s) => { for (const part of ['a', 'b', 'c']) await s.write(part) }))\n```\nВ каком порядке прочитается тело у клиента?",
    "options": [
      "abc",
      "cba",
      "Только a, дожидающиеся записи перезаписывают",
      "Перемежающаяся ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Дожидающиеся записи сохраняют порядок частей a, b, c в потоковом теле.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```\n// SSE producer replays events with ids 1..5; reconnect sends Last-Event-ID: 3\n```\nСервер, уважающий Last-Event-ID, должен продолжить отправкой каких событий?",
    "options": [
      "Всегда все события 1..5 заново",
      "События после id 3 (id 4 и 5), избегая уже виденных дубликатов",
      "Только id 3 заново",
      "Ничего, пока не произойдёт новое событие"
    ],
    "correctIndex": 1,
    "explanation": "Last-Event-ID продолжает поток после последнего виденного идентификатора, отправляя только более новые события.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```\nconst sub = subscribe(topic)\napp.get('/feed', (c) => streamSSE(c, async (s) => { s.onAbort(() => sub.unsubscribe()); for await (const m of sub) await s.writeSSE({ data: m }) }))\n```\nЧто здесь делает onAbort при отключении клиента?",
    "options": [
      "Отправляет прощальное событие SSE",
      "Перезапускает поток",
      "Отписывает подписку на тему, чтобы источник цикла производителя был освобождён",
      "Удаляет тему для всех клиентов"
    ],
    "correctIndex": 2,
    "explanation": "onAbort отписывает источник производителя при уходе клиента.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```\nimport { serve } from '@hono/node-server'\nserve({ fetch: app.fetch, port: Number(process.env.PORT) })\n// PORT=4567 in the environment\n```\nСервер Node будет слушать на каком порту?",
    "options": [
      "3000 всегда",
      "4567",
      "80, нужны права root",
      "Случайный эфемерный порт"
    ],
    "correctIndex": 1,
    "explanation": "Здесь process.env.PORT равен 4567, и serve() слушает на заданном порту.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```\nexport default { fetch: app.fetch }\n```\nВ Cloudflare Workers кто вызывает fetch на входящих запросах?",
    "options": [
      "app.listen внутри модуля",
      "Маршрутизатор опрашивает сокет",
      "Рантайм Workers вызывает экспортированный fetch-обработчик на каждый запрос",
      "HTTP-сервер Node, созданный Hono"
    ],
    "correctIndex": 2,
    "explanation": "Workers вызывает экспортированный обработчик {fetch} на каждый входящий запрос.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```\nDeno.serve({ hostname: '0.0.0.0', port: 9000, handler: app.fetch })\n```\nЗапрос на порт 9000 этого хоста будет доставлен чему?",
    "options": [
      "Слушателю запросов Node",
      "Только цепочке мидлваров Deno",
      "Автоматически serveStatic",
      "app.fetch как стандартный Request, с ответом его Response"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve доставляет подходящие запросы обработчику app.fetch как стандартные Request.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```\nBun.serve({ fetch: app.fetch, port: 8080 })\n```\nHTTP-запрос на порт 8080 доходит до приложения Hono, поскольку Bun вызывает что?",
    "options": [
      "app.fetch с входящим стандартным Request",
      "getRequestListener(app)",
      "Прокладку адаптера Deno",
      "app.listen(8080)"
    ],
    "correctIndex": 0,
    "explanation": "Bun.serve вызывает предоставленный fetch (app.fetch) для входящих HTTP-запросов.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```\nimport { handle } from 'hono/vercel'\nexport default handle(app)\n```\nВ Vercel входящий запрос доставляется приложению через что?",
    "options": [
      "HTTP-сервер Node, запущенный handle()",
      "Экспортированный по умолчанию обработчик, адаптирующий платформенный запрос к app.fetch",
      "app.listen(3000), вызываемый адаптером",
      "Только экспорт fetch в стиле Workers"
    ],
    "correctIndex": 1,
    "explanation": "handle() из Vercel экспортирует по умолчанию обработчик, соединяющий платформенные запросы с app.fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```\n// Workers handler reads a secret binding\napp.get('/', (c) => c.text(c.env.API_KEY))\n```\nОткуда берётся API_KEY во время выполнения на Workers?",
    "options": [
      "process.env.API_KEY",
      "Cookie, отправленный клиентом",
      "Конфигурация привязок и секретов Worker, выведенная как c.env",
      "routes.json"
    ],
    "correctIndex": 2,
    "explanation": "Секреты и привязки Workers выводятся обработчикам через c.env.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```\nimport { serveStatic } from '@hono/node-server/serve-static'\napp.use('/static/*', serveStatic({ root: './public' }))\n```\nЗапрос GET /static/logo.png будет обслуживаться из какого файла?",
    "options": [
      "./static/logo.png",
      "Встроенная дисковая таблица маршрутизатора Hono",
      "Привязка ассетов Cloudflare",
      "./public/logo.png через статический помощник адаптера Node"
    ],
    "correctIndex": 3,
    "explanation": "Node serveStatic обслуживает ./public/logo.png под подключением /static/*.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```\n// Lambda adapter wraps app.fetch for an API Gateway proxy event\nconst res = await handler(event, context)\n```\nЧто адаптер возвращает в API Gateway?",
    "options": [
      "Объект ответа, построенный из Response Hono (статус, заголовки, тело)",
      "Ручку слушающего сервера",
      "Сырое приложение Hono",
      "Ответ-перенаправление всегда"
    ],
    "correctIndex": 0,
    "explanation": "Адаптеры Lambda преобразуют запросы и ответы между событиями API Gateway и fetch Request/Response.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```\napp.get('/hello', (c) => c.text('hi'))\nimport { serve } from '@hono/node-server'\nserve({ fetch: app.fetch, port: 3000 })\n```\nЗапрос GET http://localhost:3000/hello вернёт что?",
    "options": [
      "404, serve() игнорирует маршруты GET",
      "hi",
      "hi только через app.request",
      "Пустой 200 от адаптера"
    ],
    "correctIndex": 1,
    "explanation": "serve() из @hono/node-server открывает app.fetch по HTTP на выбранном порту.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```\nconst app2 = new Hono()\napp2.get('/ping', (c) => c.text('pong'))\nexport default app2\n```\nВ Workers запрос GET /ping запускает какой код?",
    "options": [
      "Ничего, пока не вызовут listen()",
      "Только мидлвары, обработчикам нужен serve()",
      "Обработчик /ping через fetch приложения, экспортированного по умолчанию",
      "Вызов serve в стиле Deno"
    ],
    "correctIndex": 2,
    "explanation": "Приложение Workers, экспортированное по умолчанию, обслуживает свои маршруты через свой fetch-обработчик.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```\napp.use(csrf())\napp.post('/transfer', (c) => c.text('done'))\n```\nЧто получит POST /transfer с Origin https://evil.example (Host равен api.example)?",
    "options": [
      "200 done",
      "403 от мидлвара CSRF",
      "401 unauthorized",
      "Ответ предварительного запроса CORS"
    ],
    "correctIndex": 1,
    "explanation": "csrf() отклоняет межсайтовые небезопасные запросы, чей Origin не совпадает с Host (403).",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "cors"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```\napp.use(prettyJSON({ space: 4 }))\napp.get('/', (c) => c.json({ a: 1 }))\n```\nТело GET / будет отформатировано с каким отступом?",
    "options": [
      "2 пробела всегда",
      "Табуляции",
      "4 пробела на уровень",
      "Без отступа, prettyJSON только проверяет"
    ],
    "correctIndex": 2,
    "explanation": "prettyJSON({space:4}) форматирует тела JSON с отступом в четыре пробела на уровень.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```\napp.use(logger())\napp.use(cors())\napp.get('/', (c) => c.text('ok'))\n```\nОтвет на GET / включает заголовки CORS, а logger делает что?",
    "options": [
      "Logger заменяет заголовки CORS",
      "CORS пропускается после logger",
      "500 из-за порядка мидлваров",
      "Записывает строку запроса в консоль; заголовки CORS по-прежнему применяются"
    ],
    "correctIndex": 3,
    "explanation": "Logger записывает запрос, а нижестоящий cors() по-прежнему добавляет свои заголовки.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "middleware",
      "cors"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```\napp.post('/relay', async (c) => proxy('https://upstream.example/echo', { method: 'POST', body: await c.req.text() }))\n```\nЗапрос POST /relay вернёт что?",
    "options": [
      "Ответ верхнего уровня на это отправленное тело POST",
      "Локальный текст 'done'",
      "Перенаправление на URL верхнего уровня",
      "404, прокси-помощники не могут пересылать тела"
    ],
    "correctIndex": 0,
    "explanation": "proxy() пересылает метод и тело на верхний уровень и возвращает его ответ.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes",
      "request-and-response"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```\napp.use(languageDetector())\napp.get('/', (c) => c.text(c.get('language') ?? 'en'))\n```\nЗапрос с Accept-Language: fr-FR получит какое тело?",
    "options": [
      "en всегда",
      "fr (или fr-FR после нормализации определителем), а не en по умолчанию",
      "Ответ 406",
      "fr-FR,en;q=0.9 дословно как тело"
    ],
    "correctIndex": 1,
    "explanation": "Определение языка читает Accept-Language и даёт для этого запроса fr.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "request-and-response"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```\nconst app = new OpenAPIHono()\n// routes registered with zod-openapi schemas\napp.doc('/spec', { openapi: '3.0.0', info: { title: 'API', version: '1' } })\n```\nЗапрос GET /spec вернёт что?",
    "options": [
      "Файл routes.json с диска",
      "Swagger UI без спецификации",
      "Документ OpenAPI JSON с описанием зарегистрированных маршрутов",
      "404, пока схемы не скомпилированы"
    ],
    "correctIndex": 2,
    "explanation": "Помощники OpenAPI генерируют документ спецификации на настроенном маршруте /spec.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "validators",
      "typescript"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```\napp.use(cors())\napp.use(etag())\napp.get('/d', (c) => c.text('payload'))\n```\nОтвет на GET /d будет нести какую комбинацию?",
    "options": [
      "Только ETag, cors его заменяет",
      "Ни того ни другого, оба только для разработки",
      "Вместо этого заголовок Server-Timing",
      "Заголовки CORS плюс заголовок ETag"
    ],
    "correctIndex": 3,
    "explanation": "cors() и etag() компонуются: присутствуют и заголовки политики, и заголовки валидатора.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "cors",
      "caching-and-compression"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```\napp.post('/jobs', async (c) => { const job = await queue.publish(await c.req.json()); return c.json({ id: job.id }, 202) })\n```\nЗапрос POST /jobs с допустимым JSON вернёт что?",
    "options": [
      "202 с идентификатором поставленной в очередь задачи от обычного async-вызова библиотеки",
      "500, очередям нужна поддержка в ядре Hono",
      "200 со всем объектом очереди",
      "Перенаправление на воркер"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики вызывают обычные async-функции библиотеки (queue.publish) и отвечают 202.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```\nimport { Hono } from 'hono/tiny'\nconst app = new Hono()\napp.get('/', (c) => c.text('tiny'))\n```\nЗапрос GET / на приложении пресета tiny вернёт что?",
    "options": [
      "500, у tiny нет обработчиков",
      "tiny (маршруты работают так же; пресет уменьшает объём)",
      "Фронтенд-бандл",
      "undefined, пока не добавлен мидлвар"
    ],
    "correctIndex": 1,
    "explanation": "Пресет tiny по-прежнему обслуживает маршруты обычным образом при меньшем объёме.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes",
      "middleware"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```\napp.use(timing())\napp.get('/', (c) => c.text('timed'))\n```\nОтвет на GET / будет включать какой отладочный заголовок?",
    "options": [
      "Cookie X-Timing-Id",
      "Тело JSON Content-Timing",
      "Заголовок Server-Timing с записями о времени",
      "Ничего, timing только для журнала сервера"
    ],
    "correctIndex": 2,
    "explanation": "timing() добавляет заголовок Server-Timing с описанием времён запроса.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "testing"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```\nconst leaf = new Hono().get('/leaf/node', (c) => c.text('leaf-node'))\nconst app = new Hono().route('/base', leaf)\n```\nЗапрос GET /base/leaf/node вернёт какое тело?",
    "options": [
      "404, вложенным подпутам нужно собственное подключение",
      "leaf-node",
      "Только leaf",
      "base/leaf/node"
    ],
    "correctIndex": 1,
    "explanation": "Подключение ставит корневой префикс перед полным внутренним путём вложенного приложения.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```\nconst cart = new Hono().post('/add', (c) => c.text('added'))\nconst app = new Hono().route('/shop', cart)\n```\nЗапрос POST /shop/add вернёт какое тело?",
    "options": [
      "404, маршруты cart остаются на /add",
      "added только для GET /shop/add",
      "added",
      "shop/add"
    ],
    "correctIndex": 2,
    "explanation": "route('/shop', cart) обслуживает /add от cart на /shop/add.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing",
      "handlers"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```\nconst sub = new Hono().basePath('/admin').get('/panel', (c) => c.text('panel-ok'))\nconst app = new Hono().route('/console', sub)\n```\nЗапрос GET /console/admin/panel вернёт какое тело?",
    "options": [
      "404, basePath нужно убрать перед подключением",
      "panel-ok только на /panel",
      "500, ошибка дублирующегося префикса",
      "panel-ok"
    ],
    "correctIndex": 3,
    "explanation": "Префикс подключения, basePath и путь маршрута компонуются по порядку: /console/admin/panel.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```\nconst only = new Hono().get('/x', (c) => c.text('x-here'))\nconst app = new Hono().route('/only', only)\n```\nЗапрос GET /only/x вернёт какое тело?",
    "options": [
      "x-here",
      "x",
      "404, для chained route() нужно два подключения",
      "only/x"
    ],
    "correctIndex": 0,
    "explanation": "Подключённый маршрут /x вложенного приложения обслуживается под префиксом /only.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```\nconst sub = new Hono()\nsub.use(async (c, next) => { c.header('X-Sub', 'yes'); await next() })\nsub.get('/a', (c) => c.text('a'))\nconst app = new Hono().route('/m', sub)\napp.get('/outside', (c) => c.text('out'))\n```\nБудет ли в GET /outside заголовок X-Sub?",
    "options": [
      "Да, мидлвар вложенного приложения становится глобальным",
      "Нет, мидлвар вложенного приложения применяется только к его подключённым маршрутам",
      "Только на ответах с ошибками",
      "Да, если зарегистрирован до route()"
    ],
    "correctIndex": 1,
    "explanation": "Мидлвар вложенного приложения ограничивается его подключёнными маршрутами, а не маршрутами, определёнными в корне.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.set('trace', 't-9'); await next() })\nconst sub = new Hono().get('/who', (c) => c.text(c.get('trace')))\napp.route('/s', sub)\n```\nЗапрос GET /s/who вернёт какое тело?",
    "options": [
      "undefined",
      "404, вложенные приложения получают свежий Context без корневых переменных",
      "t-9 (корневые переменные контекста доходят до подключённых обработчиков)",
      "s/who"
    ],
    "correctIndex": 2,
    "explanation": "Корневые и вложенные обработчики используют один Context, поэтому c.set и c.get пересекают подключение.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "context",
      "middleware"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```\nconst sub = new Hono().get('/ping', (c) => c.text('pong'))\nconst res = await sub.request('/ping')\n```\nДо любого подключения тело res — какое?",
    "options": [
      "404, неподключённые вложенные приложения нельзя вызвать",
      "Response без тела",
      "Сначала обязательно подключение",
      "pong"
    ],
    "correctIndex": 3,
    "explanation": "Вложенное приложение — самостоятельное приложение Hono и напрямую отвечает на app.request('/ping').",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "testing"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```\nconst v1 = new Hono().get('/items', (c) => c.text('v1-items'))\nconst v2 = new Hono().get('/items', (c) => c.text('v2-items'))\nconst app = new Hono().route('/v1', v1).route('/v2', v2)\n```\nЗапрос GET /v2/items вернёт какое тело?",
    "options": [
      "v2-items",
      "v1-items, подключения перезаписывают",
      "404, /items уже занят",
      "items"
    ],
    "correctIndex": 0,
    "explanation": "Каждый подключённый экземпляр обслуживает свои обработчики под своим префиксом.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```\nconst api = new Hono().get('/known', (c) => c.text('known'))\nconst app = new Hono().route('/api', api)\napp.notFound((c) => c.json({ error: 'gone' }, 404))\n```\nЗапрос GET /api/unknown вернёт какое тело?",
    "options": [
      "known",
      "{\"error\":\"gone\"} со статусом 404",
      "404 Not Found обычным текстом",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Несовпавшие пути вложенного приложения проваливаются в корневой обработчик notFound.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "error-handling"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```\nconst docs = new Hono().get('/', (c) => c.text('docs-home'))\nconst app = new Hono().route('/docs', docs)\n```\nЗапрос GET /docs вернёт какое тело?",
    "options": [
      "404, маршруту '/' во вложенном приложении нужен завершающий сегмент",
      "docs",
      "docs-home",
      "Перенаправление на /docs/"
    ],
    "correctIndex": 2,
    "explanation": "Маршрут '/' вложенного приложения обслуживает сам путь префикса подключения.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```\napp.use(etag())\napp.get('/data2', (c) => c.text('version-two'))\n```\nПовторный GET с текущим ETag в If-None-Match вернёт что?",
    "options": [
      "200 с version-two всегда",
      "304 с пустым телом",
      "200 с пустым телом",
      "206 partial content"
    ],
    "correctIndex": 1,
    "explanation": "Совпадающий If-None-Match даёт ответ 304 без тела от etag().",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```\nlet n = 0\napp.use(etag())\napp.get('/count', (c) => c.text('v' + (++n)))\n```\nВторой GET с ETag первого ответа в If-None-Match вернёт что?",
    "options": [
      "304, etag кэширует только по URL",
      "200 с кэшированным телом v1",
      "200 с телом v2 и новым ETag",
      "v2 со старым ETag"
    ],
    "correctIndex": 2,
    "explanation": "Изменившееся тело даёт новый ETag, поэтому условный запрос получает 200 v2.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```\napp.use(compress())\napp.get('/txt', (c) => c.text('compressible text body'))\n```\nЗапрос GET с Accept-Encoding: gzip получит какой Content-Encoding?",
    "options": [
      "identity всегда",
      "br насильно",
      "Без Content-Encoding, compress бездействует",
      "gzip (тело сжимается по проводу)"
    ],
    "correctIndex": 3,
    "explanation": "compress() согласует gzip из Accept-Encoding и задаёт Content-Encoding: gzip.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```\nlet hits = 0\napp.use('/feed2/*', cache({ cacheControl: 'max-age=30' }))\napp.get('/feed2/news', (c) => { hits++; return c.text('news-' + hits) })\napp.get('/other', (c) => c.text('other'))\n```\nДва одинаковых GET на /other запустят его обработчик сколько раз?",
    "options": [
      "Два раза (область кэша покрывает только /feed2/*)",
      "Один раз, cache() применяется везде",
      "Ноль после первого",
      "Чередующиеся обращения"
    ],
    "correctIndex": 0,
    "explanation": "Кэш ограничен областью /feed2/*, поэтому обработчики /other работают на каждый запрос.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```\nlet hits = 0\napp.use(cache({ cacheControl: 'max-age=0' }))\napp.get('/live', (c) => { hits++; return c.text('hit-' + hits) })\n```\nДва немедленных одинаковых GET вернут тела hit-1, а затем что?",
    "options": [
      "hit-1 снова из кэша",
      "hit-2 (max-age=0 не хранит ничего повторно используемого)",
      "live дважды",
      "304 Not Modified"
    ],
    "correctIndex": 1,
    "explanation": "max-age=0 не разрешает повторное использование, поэтому обработчик сразу запускается снова.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```\napp.use(etag({ weak: true }))\napp.get('/w', (c) => c.text('weak-body'))\n```\nЗначение заголовка ETag начнётся с чего?",
    "options": [
      "\"strong-",
      "Wbody-",
      "W/\" (префикс слабого валидатора)",
      "Без ETag, опция weak отключает etag"
    ],
    "correctIndex": 2,
    "explanation": "etag({weak:true}) ставит перед значениями валидатора префикс W/.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```\napp.use(cache({ cacheControl: 'public, max-age=60' }))\napp.get('/pub', (c) => c.text('public-data'))\n```\nЗаголовок Cache-Control кэшированного ответа — какой?",
    "options": [
      "private, насильно заданный no-store",
      "Только max-age=60 после преобразования",
      "Без Cache-Control на кэшируемых ответах",
      "public, max-age=60"
    ],
    "correctIndex": 3,
    "explanation": "Опция cacheControl записывается как заголовок Cache-Control ответа.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```\napp.use(compress())\napp.get('/big', (c) => c.text('x'.repeat(5000)))\n```\nЗапрос GET с Accept-Encoding: identity вернёт какую кодировку?",
    "options": [
      "identity (несжатое тело)",
      "gzip насильно",
      "br",
      "406 Not Acceptable"
    ],
    "correctIndex": 0,
    "explanation": "Без принятия gzip или br compress() оставляет тело с кодировкой identity.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```\napp.use(etag())\napp.use(compress())\napp.get('/both', (c) => c.text('repeatable'))\n```\nПовторный GET с совпадающим If-None-Match вернёт какой статус?",
    "options": [
      "200 с полным сжатым телом",
      "304",
      "500 из-за конфликта мидлваров",
      "206"
    ],
    "correctIndex": 1,
    "explanation": "Когда работают оба мидлвара, совпадающий условный запрос по-прежнему даёт короткое замыкание на 304.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```\napp.get('/priv', (c) => { c.header('Cache-Control', 'no-store'); return c.text('secret') })\n```\nЧто no-store в этом ответе предписывает делать кэшам?",
    "options": [
      "Хранить 60 секунд",
      "В следующий раз выполнить ревалидацию по ETag",
      "Вообще не хранить",
      "Сжать перед хранением"
    ],
    "correctIndex": 2,
    "explanation": "no-store предписывает кэшам вообще не хранить ответ.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```\nimport { raw } from 'hono/html'\nconst page = c.html(<div>{raw('<b>bold</b>')}</div>)\n```\nВыведенный результат содержит что?",
    "options": [
      "<div>&lt;b&gt;bold&lt;/b&gt;</div>",
      "<div><b>bold</b></div> (сырая разметка не экранируется)",
      "<div>bold</div> с вырезанными тегами",
      "Ошибка: raw() только для клиента"
    ],
    "correctIndex": 1,
    "explanation": "raw() вставляет доверенную разметку без её экранирования.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```\nconst Item = ({ label }) => <li>{label}</li>\nconst out = c.html(<ul><Item label=\"Pen\" /></ul>)\n```\nВывод содержит какую разметку?",
    "options": [
      "<ul><Item label=\"Pen\"></Item></ul>",
      "<ul>Pen</ul> без li",
      "<ul><li>Pen</li></ul>",
      "Ошибка: компонентам нужен синтаксис класса"
    ],
    "correctIndex": 2,
    "explanation": "Компонент с прописной буквы выводит возвращаемый <li> со свойством label.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```\nconst out = c.html(<button disabled={true}>Save</button>)\n```\nВыведенная разметка кнопки включает что?",
    "options": [
      "disabled=\"false\"",
      "disabled={true} буквально",
      "Без кнопки, булевы значения выбрасывают ошибку",
      "Атрибут disabled присутствует"
    ],
    "correctIndex": 3,
    "explanation": "disabled={true} выводит булев атрибут присутствующим.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```\nconst out = c.html(<button disabled={false}>Save</button>)\n```\nВыведенная разметка кнопки включает что?",
    "options": [
      "Без атрибута disabled",
      "disabled присутствует",
      "disabled=\"false\"",
      "Ошибку"
    ],
    "correctIndex": 0,
    "explanation": "disabled={false} полностью опускает булев атрибут.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```\nconst out = c.html(<p>{42}</p>)\n```\nТело вывода — какое?",
    "options": [
      "<p></p>, числа отбрасываются",
      "<p>42</p>",
      "<p>{42}</p> буквально",
      "500, дочерние элементы должны быть строками"
    ],
    "correctIndex": 1,
    "explanation": "Числовые дочерние элементы преобразуются в строки в разметочном выводе.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```\nconst Row = ({ children }) => <tr><td>{children}</td></tr>\nconst out = c.html(<table>{[<Row>a</Row>, <Row>b</Row>]}</table>)\n```\nВывод содержит какие ячейки?",
    "options": [
      "a,b одним текстовым узлом",
      "Только первую строку, массивы берут элемент 0",
      "<td>a</td> и <td>b</td> внутри строк таблицы",
      "Ошибка: массивам нужен map()"
    ],
    "correctIndex": 2,
    "explanation": "Дочерние элементы-массивы выводят каждый элемент по порядку внутри таблицы.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```\nconst out = c.html(<a title={quote}>x</a>)\n// quote = 'say \"hi\"'\n```\nКак выдаётся атрибут title?",
    "options": [
      "Дословно, ломая атрибут",
      "Полностью отбрасывается",
      "Всегда percent-encoded как %22",
      "Экранируется так, чтобы встроенные двойные кавычки не могли вырваться из атрибута"
    ],
    "correctIndex": 3,
    "explanation": "Значения атрибутов экранируются, чтобы встроенные кавычки не могли вырваться наружу.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```\nconst Badge = (props) => <span {...props}>hi</span>\nconst out = c.html(<Badge id=\"b1\" />)\n```\nКакой атрибут несёт span?",
    "options": [
      "id=\"b1\" из развёрнутых props",
      "Без атрибутов, spread на компонентах игнорируется",
      "children=\"b1\"",
      "class=\"b1\""
    ],
    "correctIndex": 0,
    "explanation": "Разворот props на встроенный элемент копирует их как атрибуты.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```\nconst out = c.html(<><p>one</p><p>two</p></>)\n```\nВывод — какой?",
    "options": [
      "<><p>one</p><p>two</p></>",
      "<p>one</p><p>two</p> без элемента-обёртки",
      "<div><p>one</p><p>two</p></div>",
      "Только текст one,two"
    ],
    "correctIndex": 1,
    "explanation": "Фрагмент выводит свои дочерние элементы без элемента-обёртки.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```\nimport { html } from 'hono/html'\nconst out = c.html(html`<p>${'<script>x</script>'}</p>`)\n```\nАбзац в выводе содержит что?",
    "options": [
      "<script>x</script> как настоящий элемент",
      "Пустой абзац, скрипты вырезаются",
      "Экранированный текст &lt;script&gt;x&lt;/script&gt;",
      "Только x"
    ],
    "correctIndex": 2,
    "explanation": "html`` экранирует интерполированные значения, нейтрализуя разметку скрипта как текст.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```\napp.get('/hdr2', (c) => c.text(c.req.header('x-mode') ?? 'unset'))\nconst req = new Request('http://test/hdr2', { headers: { 'x-mode': 'ci' } })\nconst res = await app.request(req)\n```\nЗначение await res.text() — какое?",
    "options": [
      "unset",
      "ci",
      "http://test/hdr2",
      "500, объектам Request нужна строка URL"
    ],
    "correctIndex": 1,
    "explanation": "app.request принимает объект Request, чьи заголовки доходят до обработчика.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```\napp.get('/kv', async (c) => c.text(await c.env.KV.get('color') ?? 'none'))\nconst fakeKV = { get: async () => 'blue' }\nconst res = await app.request('/kv', {}, { KV: fakeKV })\n```\nТело ответа — какое?",
    "options": [
      "none, аргументы окружения не могут нести объекты",
      "500, KV должно быть настоящим пространством",
      "blue",
      "color"
    ],
    "correctIndex": 2,
    "explanation": "Третий аргумент поставляет c.env; поддельный KV.get возвращает blue.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```\napp.post('/f', zValidator('form', z.object({ a: z.string() })), (c) => c.text(c.req.valid('form').a))\nconst body = new URLSearchParams({ a: 'from-params' })\nconst res = await app.request('/f', { method: 'POST', body })\n```\nТело ответа — какое?",
    "options": [
      "400, URLSearchParams не может быть телом",
      "{}",
      "Сырая строка запроса",
      "from-params"
    ],
    "correctIndex": 3,
    "explanation": "Тела URLSearchParams отправляются как данные формы, которые разбирают валидаторы форм.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```\nconst route = new Hono().get('/things', (c) => c.json({ q: c.req.query('q') }))\nconst client = testClient(route)\nconst res = await client.things.$get({ query: { q: 'zzz' } })\n```\nОбработчик видит q каким?",
    "options": [
      "zzz",
      "undefined, testClient отбрасывает аргументы строки запроса",
      "\"[object Object]\"",
      "Настоящий HTTP-запрос через порт"
    ],
    "correctIndex": 0,
    "explanation": "testClient отображает типизированный аргумент query у $get на строку запроса.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```\napp.post('/make2', (c) => c.json({ id: 5 }, 201))\nconst res = await app.request('/make2', { method: 'POST' })\nres.status === 201 && (await res.json()).id === 5\n```\nВыражение-проверка вычислится во что?",
    "options": [
      "false, статус 200 по умолчанию для c.json с 201",
      "true",
      "Выбросит ошибку: статус нельзя прочитать",
      "false, для json() тесту нужен Content-Type"
    ],
    "correctIndex": 1,
    "explanation": "c.json(data, 201) задаёт статус 201, а тело разбирается в id 5.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "handlers"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```\napp.post('/needs-json', zValidator('json', z.object({ n: z.number() })), (c) => c.text('ok'))\nconst res = await app.request('/needs-json', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad json' })\n```\nЗначение res.status — какое?",
    "options": [
      "200 ok",
      "500 unhandled",
      "400 (неудача валидатора на битом JSON)",
      "201"
    ],
    "correctIndex": 2,
    "explanation": "Битый JSON приводит к неудаче json-валидатора с его обычным ответом 400.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```\nconst ctrl = new AbortController()\nconst res = await app.request('/fast', { signal: ctrl.signal })\nconst body = await res.text()\n```\nПри непрорванном сигнале тело быстрого обработчика — какое?",
    "options": [
      "Пустое: любой сигнал отменяет запрос",
      "AbortError, выброшенный синхронно",
      "404",
      "Обычное тело обработчика (сигнал важен, только если прерван)"
    ],
    "correctIndex": 3,
    "explanation": "Непрорванный сигнал не влияет на обработчик, завершающийся обычным образом.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```\napp.get('/me2', (c) => c.json({ name: 'kim', age: 30 }))\nconst res = await app.request('/me2')\nconst data = await res.json()\nconst ok = data.name === 'kim' && data.age === 30\n```\nЗначение ok — какое?",
    "options": [
      "true",
      "false: age приходит строкой",
      "Выбросит ошибку: json() уже потреблён",
      "undefined: app.request возвращает без тела"
    ],
    "correctIndex": 0,
    "explanation": "Одно чтение res.json() даёт разобранный объект для проверок.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```\napp.get('/env2', (c) => c.text(c.env.MODE))\nconst res = await app.request('/env2', {}, { MODE: 'staging' })\n```\nТело ответа — какое?",
    "options": [
      "test",
      "staging",
      "undefined",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "Третий аргумент app.request становится c.env.MODE для обработчика.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```\napp.get('/streamed', (c) => streamText(c, async (s) => { await s.write('chunk') }))\nconst res = await app.request('/streamed')\nconst body = await res.text()\n```\nЗначение body — какое?",
    "options": [
      "Пустое: потокам нужен настоящий сервер",
      "Объект ReadableStream",
      "chunk (app.request собирает потоковое тело)",
      "500 от streamText в тестах"
    ],
    "correctIndex": 2,
    "explanation": "app.request собирает потоковые тела, поэтому res.text() возвращает текст части.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```\napp.onError((err, c) => err instanceof HTTPException ? err.getResponse() : c.text('boom', 500))\napp.get('/', () => { throw new HTTPException(401, { message: 'login first' }) })\n```\nЗапрос GET / вернёт какой статус и тело?",
    "options": [
      "500 boom",
      "401 с телом login first",
      "401 с пустым телом",
      "200 с login first"
    ],
    "correctIndex": 1,
    "explanation": "HTTPException.getResponse() сохраняет статус 401 и сообщение в onError.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```\napp.notFound((c) => c.html('<h1>Missing page</h1>', 404))\n```\nЗапрос GET /nope вернёт какой Content-Type и статус?",
    "options": [
      "application/json со статусом 404",
      "text/plain 404",
      "text/html со статусом 404",
      "text/html со статусом 200"
    ],
    "correctIndex": 2,
    "explanation": "notFound может возвращать HTML; здесь — явно со статусом 404.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```\napp.get('/conflict', () => { throw new HTTPException(409, { message: 'already exists' }) })\n```\nБез пользовательского onError запрос GET /conflict вернёт что?",
    "options": [
      "500 Internal Server Error",
      "409 с пустым телом",
      "404 not found",
      "409 с телом already exists"
    ],
    "correctIndex": 3,
    "explanation": "Обработка по умолчанию превращает HTTPException(409) в 409 с телом из его сообщения.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```\napp.onError((err, c) => c.json({ error: 'hidden detail' }, 500))\napp.get('/', () => { throw new Error('db password leaked') })\n```\nЧто тело клиента содержит о выброшенном сообщении?",
    "options": [
      "Ничего из него: клиент видит только hidden detail",
      "db password leaked в поле error",
      "Стек вызовов",
      "error: db password leaked"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательский onError решает, каким будет тело клиента; здесь выброшенная деталь скрыта.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "request-and-response"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { throw new Error('middleware down') })\napp.onError((err, c) => c.text('caught: ' + err.message, 503))\napp.get('/', (c) => c.text('never'))\n```\nЗапрос GET / вернёт что?",
    "options": [
      "never",
      "503 с телом caught: middleware down",
      "500 с текстом по умолчанию",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Выбросы мидлваров направляются в onError так же, как выбросы обработчиков.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```\napp.get('/only-get2', (c) => c.text('got'))\n```\nЗапрос PUT /only-get2 (нет маршрута PUT и нет notFound) вернёт какой статус?",
    "options": [
      "405 Method Not Allowed",
      "501",
      "404",
      "200 got"
    ],
    "correctIndex": 2,
    "explanation": "Без совпадающего маршрута по методу запрос остаётся несовпавшим и получает 404.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```\napp.onError((err, c) => err instanceof HTTPException ? err.getResponse() : c.text('generic', 500))\napp.get('/a', () => { throw new HTTPException(418, { message: 'teapot' }) })\napp.get('/b', () => { throw new Error('x') })\n```\nЗапросы GET /a и GET /b вернут соответственно что?",
    "options": [
      "500 generic для обоих",
      "418 для обоих",
      "teapot как тело 200 для /a",
      "418 teapot, затем 500 generic"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException показывают свой статус и сообщение, а обычные ошибки становятся 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```\napp.get('/custom', (c) => { throw new HTTPException(400, { res: c.json({ field: 'email' }, 400) }) })\n```\nЗапрос GET /custom (обработка по умолчанию) вернёт какое тело?",
    "options": [
      "{\"field\":\"email\"} со статусом 400",
      "400 с пустым телом",
      "{\"field\":\"email\"} только через onError",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "Опция res у HTTPException поставляет точное пользовательское тело Response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```\napp.onError((err, c) => { console.error(err); return c.json({ error: 'oops' }, 500) })\napp.get('/', () => { throw new Error('secret cause') })\n```\nТело JSON клиента — какое?",
    "options": [
      "{\"error\":\"secret cause\"}",
      "{\"error\":\"oops\"} (причина только записывается в журнал)",
      "{\"error\":\"oops\",\"cause\":\"secret cause\"}",
      "Пустое тело 500"
    ],
    "correctIndex": 1,
    "explanation": "onError оформляет ответ клиенту, записывая настоящую ошибку в серверный журнал.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```\napp.get('/gone', () => { throw new HTTPException(404, { message: 'user missing' }) })\napp.notFound((c) => c.text('custom missing', 404))\n```\nЗапрос GET /gone вернёт какое тело?",
    "options": [
      "custom missing",
      "Стандартное 404 Not Found",
      "user missing (выброшенные ошибки идут через onError или по умолчанию, а не через notFound)",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Выброшенный HTTPException обходит notFound, который обрабатывает только несовпавшие маршруты.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  }
];

