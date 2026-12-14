// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Hono 主要被设计成哪一类框架？",
    "options": [
      "带有虚拟 DOM 的前端 UI 库",
      "内置迁移功能的数据库 ORM",
      "基于 Web 标准构建的超快速 Web 框架，可运行在多种 JavaScript 运行时上",
      "桌面 GUI 工具包"
    ],
    "correctIndex": 2,
    "explanation": "Hono 是一个基于 Request、Response 等 Web 标准的小型服务端 Web 框架，因此可以在 Workers、Bun、Deno、Node.js 等环境中运行。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "在 Hono 中如何定义一个简单的 GET 路由？",
    "options": [
      "使用 app.route(path) 并传入 SQL 查询字符串",
      "使用 app.get(path, handler)，其中 handler 接收 Context",
      "只能在 React 组件内部定义",
      "通过编辑 routes.json 文件完成"
    ],
    "correctIndex": 1,
    "explanation": "app.get 会为某个路径注册处理函数；处理函数将 Context 对象作为第一个参数接收。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "像 /users/:id 这样的路径参数声明的是什么？",
    "options": [
      "从 URL 中捕获其值的命名片段",
      "客户端必须发送的查询字符串键",
      "正则表达式文件名",
      "要从磁盘提供的静态文件"
    ],
    "correctIndex": 0,
    "explanation": "以冒号为前缀的片段是路径参数，可在处理函数中通过 c.req.param('id') 读取。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "在 Hono 中可选路由片段如何书写？",
    "options": [
      "使用从文件系统借来的方括号",
      "在 new Hono() 中添加 optional 标志",
      "根本不支持可选片段",
      "在参数后面加问号，例如 /posts/:id?"
    ],
    "correctIndex": 3,
    "explanation": "Hono 支持使用 ':param?' 语法在路由路径中声明可选参数。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Hono 中的通配符路由有什么用途？",
    "options": [
      "只匹配数字 ID",
      "拒绝没有 Cookie 的请求",
      "匹配任意剩余的路径后缀，例如 /static/*",
      "按字母顺序对路由排序"
    ],
    "correctIndex": 2,
    "explanation": "* 这样的通配符片段会捕获路径的其余部分，常用于静态资源或兜底处理函数。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "app.route('/api', subApp) 会做什么？",
    "options": [
      "在 80 端口启动 TCP 服务器",
      "将子应用的路由挂载到 /api 前缀下",
      "将 routes.json 复制到项目中",
      "将 /api 注册为静态文件夹"
    ],
    "correctIndex": 1,
    "explanation": "app.route 会把另一个 Hono 应用（或路由）挂载到某个前缀下，有助于将大型 API 拆分为多个模块。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Hono 中的 Context 对象是什么？",
    "options": [
      "每个请求一个的对象，提供对请求、响应辅助方法、变量和环境绑定的访问",
      "所有请求共享的全局单例",
      "数据库连接池",
      "类似 React 的组件树"
    ],
    "correctIndex": 0,
    "explanation": "每个请求都会创建一个新的 Context，其中包含 c.req、c.env、c.var 辅助方法和响应构建器。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "在 Hono 处理函数中如何读取请求头？",
    "options": [
      "使用 c.env.header('Header-Name')",
      "使用 process.headers.get('Header-Name')",
      "使用 c.header.req('Header-Name')",
      "使用 c.req.header('Header-Name')"
    ],
    "correctIndex": 3,
    "explanation": "c.req.header(name) 返回传入请求中指定的请求头，不存在时返回 undefined。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "在 Hono 处理函数中如何读取查询参数？",
    "options": [
      "只能使用 c.req.param('name')",
      "使用 c.queryString.name",
      "使用 c.req.query('name')",
      "使用 c.env.query('name')"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query() 读取查询字符串值，而 c.req.param() 读取路径参数。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "c.json(object, status) 返回什么？",
    "options": [
      "等运行时稍后序列化的普通 JavaScript 对象",
      "带有 JSON 响应体和给定状态码的 Response",
      "跳转到该对象 URL 的重定向",
      "流式文本块"
    ],
    "correctIndex": 1,
    "explanation": "c.json 会构建一个符合 Web 标准的 Response，其 Content-Type 为 application/json。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "c.text('hello') 返回什么？",
    "options": [
      "包含该字符串的 text/plain Response",
      "HTML 页面",
      "字符组成的 JSON 数组",
      "204 No Content 响应"
    ],
    "correctIndex": 0,
    "explanation": "c.text 是一个便捷辅助方法，用于创建纯文本 Response。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "中间件如何向同一请求中后续的处理函数传递数据？",
    "options": [
      "通过模块级全局变量",
      "通过修改 URL 查询字符串",
      "只能通过 process.env",
      "使用 c.set(key, value) 和 c.get(key)，通常通过 Variables 进行类型声明"
    ],
    "correctIndex": 3,
    "explanation": "c.set/c.get 保存请求作用域内的数据，因此中间件可以将已认证用户等数据共享给处理函数。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "什么是 Hono 中间件？",
    "options": [
      "数据库迁移脚本",
      "仅用于压缩静态资源",
      "在处理函数之前（以及可选地在之后）运行、可以检查或修改请求与响应的函数",
      "路由处理函数的替代品"
    ],
    "correctIndex": 2,
    "explanation": "中间件接收 (c, next)；调用 await next() 继续执行链，其后面的代码会在返回时运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "如果中间件从不调用 next() 并返回一个 Response，会发生什么？",
    "options": [
      "Hono 无论如何都会自动调用下一个处理函数",
      "它的 Response 会短路该链，后续处理函数不会运行",
      "请求会挂起直到超时",
      "总是会抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "不调用 next() 就返回 Response 会停止处理，这正是认证中间件拒绝请求的方式。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "通过 app.use 注册的多个中间件按什么顺序运行？",
    "options": [
      "进入时按注册顺序，await next() 之后按相反顺序",
      "按函数名的字母顺序",
      "进入时按注册的反序",
      "每个请求随机运行"
    ],
    "correctIndex": 0,
    "explanation": "中间件形成洋葱模型：较早注册的中间件包裹较晚注册的，因此 next() 之后的代码按反序运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "如何将中间件限定在某个路径前缀上？",
    "options": [
      "中间件总是作用于所有路由，无法限定范围",
      "仅使用 app.get 并传入中间件",
      "为每条路由单独创建一个 Hono 实例",
      "使用 app.use('/api/*', middleware) 或匹配的路径模式"
    ],
    "correctIndex": 3,
    "explanation": "app.use 可以接受可选的路径模式，让中间件只保护匹配的路由。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Hono 中的处理函数（handler）是什么？",
    "options": [
      "仅是中间件工厂",
      "WebSocket 服务器类",
      "为匹配的路由生成 Response 的函数，接收 (c, next)",
      "Vite 的构建插件"
    ],
    "correctIndex": 2,
    "explanation": "处理函数是像 (c) => c.json(...) 这样的函数，通过 app.get、app.post 等方法注册。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Hono 应用上哪些 HTTP 方法有专门的注册辅助方法？",
    "options": [
      "只有 get 和 post",
      "get、post、put、patch、delete、options 和 head（以及 app.on 和 all）",
      "仅在配置文件中定义的 REST 方法",
      "方法只能通过 app.use 添加"
    ],
    "correctIndex": 1,
    "explanation": "Hono 为每种方法提供了辅助方法，并提供 app.on([...methods], path, handler) 和适用于所有方法的 app.all。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "处理函数不返回任何内容（undefined）会怎样？",
    "options": [
      "这是错误做法：处理函数应返回 Response（或调用 next），否则行为未定义/会报错",
      "Hono 会自动发送空的 200 响应",
      "Hono 会重新运行上一个处理函数",
      "Hono 会返回请求体"
    ],
    "correctIndex": 0,
    "explanation": "处理函数必须返回 Response；返回 undefined 通常会表现为错误，应避免这样做。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "error-handling"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "验证器运行后，处理函数如何访问已验证的输入？",
    "options": [
      "使用 c.req.json() 且总是覆盖验证结果",
      "使用 c.validated.input",
      "验证结果只会被记录日志",
      "使用 c.req.valid('json')（或 'query'、'param'、'header'、'form'）"
    ],
    "correctIndex": 3,
    "explanation": "验证器保存带类型的结果，处理函数通过 c.req.valid(target) 读取。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "handlers"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "c.req 是什么？",
    "options": [
      "传出的 Response 对象",
      "环境绑定对象",
      "包裹传入 Request 的 HonoRequest，带有 param/query/header/json 辅助方法",
      "数据库查询构建器"
    ],
    "correctIndex": 2,
    "explanation": "c.req 在标准 Request 基础上扩展了 param()、query() 和 valid() 等 Hono 辅助方法。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "不使用验证器时如何读取解析后的 JSON 请求体？",
    "options": [
      "使用 c.req.query('body')",
      "使用 await c.req.json()",
      "同步使用 c.json(req.body)",
      "在 Hono 中无法读取 JSON 请求体"
    ],
    "correctIndex": 1,
    "explanation": "c.req.json() 以异步方式解析 JSON 请求体；注意请求体流通常只能消费一次。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "c.redirect(url) 产生什么？",
    "options": [
      "带有 Location 头的重定向 Response",
      "包含 URL 的 JSON 请求体",
      "404 响应",
      "调用中间件 next() 的结果"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect 会创建指示客户端跳转到给定 URL 的 Response。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "c.html(markup) 产生什么？",
    "options": [
      "包含 markup 的 JSON 字符串",
      "纯文本响应",
      "必须在别处渲染的 JSX 元素",
      "Content-Type 为 text/html 的 HTML Response"
    ],
    "correctIndex": 3,
    "explanation": "c.html 会构建 HTML Response，常与 html 辅助方法或 JSX 输出一起使用。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "context",
      "jsx-and-html"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "为什么 Hono 强调基于 Web 标准的 Request/Response？",
    "options": [
      "为了强制在各处使用 Node.js http API",
      "为了不再需要 TypeScript",
      "让同一份应用代码能在 Workers、Bun、Deno、Node.js 适配器和其他运行时上运行",
      "为了让每个应用都成为静态站点"
    ],
    "correctIndex": 2,
    "explanation": "由于 Hono 基于 fetch API 的 Request/Response 对象构建，适配器负责转换平台差异，而应用代码保持可移植。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "zValidator 这类验证器中间件的用途是什么？",
    "options": [
      "压缩响应体",
      "按照模式验证请求输入，并将带类型的取值暴露给处理函数",
      "启动 HTTP 服务器",
      "生成数据库迁移"
    ],
    "correctIndex": 1,
    "explanation": "zValidator（来自 @hono/zod-validator）在处理函数运行前，用 Zod 模式检查 json/query/param 等目标。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "除 json 外，Hono 的验证器系列支持哪些验证目标？",
    "options": [
      "query、header、param、cookie 和 form",
      "只有 cookie",
      "只有 URL 片段",
      "只有响应头"
    ],
    "correctIndex": 0,
    "explanation": "目标包括 'json'、'query'、'form'、'header'、'param' 和 'cookie'，均可通过 c.req.valid(target) 读取。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "来自 hono/validator 的手写 validator() 辅助方法做什么？",
    "options": [
      "完全替代 Zod",
      "只验证 cookie",
      "启动 TLS 终止",
      "让你为某个目标编写自定义验证逻辑，并返回取值或 Response"
    ],
    "correctIndex": 3,
    "explanation": "validator(target, fn) 会用解析后的值运行你的函数；返回该值继续执行，或返回 Response 拒绝请求。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "要让 RPC 客户端的类型推断良好运作，需要满足什么条件？",
    "options": [
      "路由可以任意注册、无需链式调用",
      "客户端必须直接调用服务端的函数",
      "路由必须链式挂在 Hono 实例上，并导出应用类型（例如 export type AppType = typeof app）",
      "RPC 需要单独的 OpenAPI 文件"
    ],
    "correctIndex": 2,
    "explanation": "Hono Client 从链式路由定义和验证器推断输入/输出类型，因此链式声明至关重要。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "来自 hono/client 的 hc<AppType>(baseUrl) 给你什么？",
    "options": [
      "直接在进程内调用处理函数的函数调用",
      "调用方式与服务端路由和验证器镜像对应的类型安全客户端",
      "数据库客户端",
      "仅自动生成的 React Hook"
    ],
    "correctIndex": 1,
    "explanation": "hc 创建基于 fetch 的客户端，其类型来自 AppType，可为路径、输入和输出提供自动补全与类型检查。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Hono RPC 示例中的 AppType 是什么？",
    "options": [
      "导出的应用类型，通常写为 export type AppType = typeof app",
      "启动服务器的运行时类",
      "CSS 工具类型",
      "部署目标的名称"
    ],
    "correctIndex": 0,
    "explanation": "typeof app 捕获链式路由类型，随后 hc<AppType> 消费这些类型。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Hono 认证中间件的主要工作是什么？",
    "options": [
      "自动对密码进行哈希存储",
      "提供静态文件",
      "为每条路由从头生成 JWT",
      "在受保护的处理函数运行前验证凭据或令牌，并拒绝未经认证的请求"
    ],
    "correctIndex": 3,
    "explanation": "认证中间件检查凭据/令牌，要么调用 next()，要么返回 401 风格的 Response。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "bearer-auth 中间件期望哪种认证方案？",
    "options": [
      "仅名为 token 的 cookie",
      "URL 路径中的 Basic 认证",
      "与验证函数或令牌比对的 Authorization: Bearer <token> 请求头",
      "自动使用的查询参数"
    ],
    "correctIndex": 2,
    "explanation": "bearerToken/bearerAuth 读取 Authorization 头，去掉 Bearer 前缀后验证令牌。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "basic-auth 中间件验证什么？",
    "options": [
      "JWT 签名",
      "来自 Authorization 头的 HTTP Basic 凭据（用户名/密码）",
      "OAuth 刷新令牌",
      "CSRF 令牌"
    ],
    "correctIndex": 1,
    "explanation": "basicAuth 将解码后的 Basic 凭据与传入的 verify 回调进行比对。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "在 Hono 的 jwt 中间件语境下，JWT 是什么？",
    "options": [
      "带签名的 JSON Web Token，中间件验证其声明（如 exp 和 sub）",
      "未签名的 cookie 值",
      "哈希后的密码",
      "TLS 证书"
    ],
    "correctIndex": 0,
    "explanation": "jwt 中间件使用密钥/算法验证签名与过期时间，并将载荷保存下来供处理函数使用。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "jwt 中间件运行后，处理函数从哪里读取已验证的 JWT 载荷？",
    "options": [
      "从 c.req.param('jwtPayload')",
      "总是从 c.env.jwtPayload",
      "验证后即被丢弃",
      "从 c.get('jwtPayload')"
    ],
    "correctIndex": 3,
    "explanation": "Hono 的 jwt 中间件将 jwtPayload 存入 Context，可用 c.get('jwtPayload') 读取。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Hono 的 jwt 中间件通常需要哪些选项？",
    "options": [
      "数据库 URL",
      "公共文件夹路径",
      "密钥（可选算法/algorithm 选项和 cookie 名）",
      "端口号"
    ],
    "correctIndex": 2,
    "explanation": "jwt({ secret, alg }) 验证令牌；令牌可来自 Authorization 头或配置的 cookie。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "在 Hono 中如何对 JWT 签名？",
    "options": [
      "使用 c.json({ token: ... })",
      "使用 hono/jwt 的 sign() 辅助方法（异步，使用所选算法和密钥）",
      "无法签名，必须在别处完成",
      "仅使用 app.use(jwt())"
    ],
    "correctIndex": 1,
    "explanation": "hono/jwt 导出了 sign、verify 和 decode 辅助方法，便于处理函数在登录时签发令牌。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "为什么 app.request 在测试中很有用？",
    "options": [
      "它无需打开网络端口就能在进程内把 Request 分发给应用",
      "它需要运行中的生产服务器",
      "它只测试静态文件",
      "它取代了写断言的需要"
    ],
    "correctIndex": 0,
    "explanation": "app.request(input, init, env, executionCtx) 返回 Promise<Response>，便于在 Vitest/Jest 等框架中写断言。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "来自 hono/testing 的 testClient(app) 提供什么？",
    "options": [
      "浏览器自动化驱动",
      "负载测试工具",
      "部署到 Workers 的方式",
      "类似 hc 的带类型进程内客户端，用于在测试中调用路由"
    ],
    "correctIndex": 3,
    "explanation": "当路由采用链式写法时，testClient 将 app.request 包装为 RPC 风格的带类型调用。",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "在 app.request 测试中如何设置模拟的环境绑定（c.env）？",
    "options": [
      "只能编辑 process.env",
      "绑定无法模拟",
      "将 env 对象作为 app.request 的第三个参数传入",
      "在应用存在之前调用 c.set"
    ],
    "correctIndex": 2,
    "explanation": "app.request(path, init, env) 可以注入 KV/密钥样式的绑定，供读取 c.env 的处理函数使用。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "app.onError((err, c) => ...) 定制的是什么？",
    "options": [
      "仅 404 响应",
      "当处理函数或中间件抛出错误时产生的 Response",
      "静态文件服务",
      "TLS 握手错误"
    ],
    "correctIndex": 1,
    "explanation": "onError 捕获链中抛出的错误，让你可以构建一致的错误 Response。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "app.notFound(handler) 定制的是什么？",
    "options": [
      "不匹配任何路由的请求得到的 Response",
      "仅抛出的错误",
      "成功响应",
      "WebSocket 升级"
    ],
    "correctIndex": 0,
    "explanation": "notFound 处理未匹配的路径，取代默认的 404 响应。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "在 Hono 中如何抛出带特定状态码的 HTTP 错误？",
    "options": [
      "调用 Hono 总是提供的 c.throw(status)",
      "设置 process.exitCode",
      "返回 next()",
      "抛出来自 hono/exceptions 的 HTTPException，或直接返回错误 Response"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException 携带状态码和可选消息/cause；onError 可以格式化它，否则 Hono 发送其状态/文本。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Hono 的 logger 中间件有什么用途？",
    "options": [
      "将日志持久化到数据库",
      "加密响应",
      "将每个请求（方法、路径、状态、耗时）记录到控制台",
      "验证 JWT"
    ],
    "correctIndex": 2,
    "explanation": "来自 hono/logger 的 logger() 会打印请求日志行；通常最先添加，这样失败请求也会被记录。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "CORS 中间件配置什么？",
    "options": [
      "服务器证书",
      "跨源请求头，如 Access-Control-Allow-Origin，以及预检处理",
      "Cookie 签名密钥",
      "路由顺序"
    ],
    "correctIndex": 1,
    "explanation": "cors() 添加浏览器跨源调用所需的请求头，并可限制来源/方法/凭据。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "为什么 Hono 提供许多小型的内置中间件，而不是一个庞大的框架核心？",
    "options": [
      "让应用只导入用到的部分，在边缘运行时保持打包体积小",
      "因为用户无法编写中间件",
      "为了避开 TypeScript 类型",
      "为了强制每条路由都具备每个功能"
    ],
    "correctIndex": 0,
    "explanation": "logger、cors、etag、secure-headers 等内置中间件都是可选导入，核心保持极小体积。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Hono 中 SmartRouter/RegExpRouter 的思路是什么？",
    "options": [
      "通过扫描磁盘上的文件匹配路由",
      "通过数据库查询进行路由",
      "只允许一条静态路由",
      "RegExpRouter 将路由编译为快速正则表达式；SmartRouter 选择支持这些模式的合适路由器"
    ],
    "correctIndex": 3,
    "explanation": "Hono 默认的 RegExpRouter 非常快；SmartRouter 会回退到支持全部模式特性的路由器。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "hono/tiny 预设强调什么？",
    "options": [
      "完整的管理后台",
      "内置数据库支持",
      "最小打包体积，仅包含核心功能",
      "默认进行 React 渲染"
    ],
    "correctIndex": 2,
    "explanation": "hono/tiny 是面向对体积敏感的边缘部署的精简预设；许多功能需单独导入。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "c.header(name, value) 做什么？",
    "options": [
      "读取请求头",
      "在 Context 的响应上设置（或通过 append 选项追加）响应头",
      "自动设置 cookie",
      "修改请求 URL"
    ],
    "correctIndex": 1,
    "explanation": "c.header 修改将随 c.json 等辅助方法构建的响应一同发送的响应头。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "给定：app.get('/hello', (c) => c.text('Hello'))；GET /hello 请求返回什么？",
    "options": [
      "200，响应体为 'Hello'，内容类型为文本类型",
      "404 Not Found",
      "JSON 对象 {\"text\":\"Hello\"}",
      "重定向到 /hello"
    ],
    "correctIndex": 0,
    "explanation": "c.text 会生成纯文本 Response，默认状态码为 200。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "给定：app.get('/users/:id', (c) => c.json({ id: c.req.param('id') }))；GET /users/42 返回什么 JSON？",
    "options": [
      "{\"id\":42}",
      "{\"id\":\"users\"}",
      "缺少查询的错误",
      "{\"id\":\"42\"}（参数是字符串）"
    ],
    "correctIndex": 3,
    "explanation": "路径参数从 URL 片段中以字符串形式捕获。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "给定中间件：app.use(async (c, next) => { c.set('user', 'ada'); await next() })；处理函数读取 c.get('user')。它会看到什么？",
    "options": [
      "undefined，因为 set 只能在处理函数中生效",
      "后续请求可见的全局变量",
      "该请求中的 'ada'",
      "字符串 'user'"
    ],
    "correctIndex": 2,
    "explanation": "c.set/c.get 在中间件与处理函数之间传递请求作用域内的值。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "给定：app.use(async (c, next) => { await next(); c.res.headers.append('X-After', '1') })；处理函数返回 c.text('ok')。客户端会看到响应头 X-After 吗？",
    "options": [
      "不会，next() 之后无法修改响应头",
      "会，下游处理完成之后追加了 '1'",
      "只有处理函数也设置了它才会出现",
      "它会把响应体替换为 '1'"
    ],
    "correctIndex": 1,
    "explanation": "next() 之后的代码可以在分发完成前修改 c.res 的响应头。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "给定：app.use((c, next) => c.text('blocked', 401))；app.get('/', ...) 。GET / 返回什么？",
    "options": [
      "401 'blocked'；/ 的处理函数从不运行",
      "/ 处理函数的 200 响应",
      "404 Not Found",
      "两个响应拼接在一起"
    ],
    "correctIndex": 0,
    "explanation": "不调用 next() 就返回 Response 会短路下游处理函数。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "顺序检查：app.use(A)；app.use(B)；处理函数 H，三者都在 await next() 前后记录日志。执行顺序是？",
    "options": [
      "B-in、A-in、H、A-out、B-out",
      "先 H，再中间件",
      "A、B、H，没有 out 阶段",
      "A-in、B-in、H、B-out、A-in-reverse（A-out 在 B-out 之后）"
    ],
    "correctIndex": 3,
    "explanation": "洋葱模型：进入时按注册顺序，await next() 之后按反序退出。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "给定：const res = await app.request('/missing')；且没有 notFound 处理函数。res.status 是？",
    "options": [
      "200",
      "500",
      "404",
      "204"
    ],
    "correctIndex": 2,
    "explanation": "未匹配的路由会落入默认的 404 处理。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "给定：app.notFound((c) => c.json({ error: 'nope' }, 404))；GET /missing 的响应体是？",
    "options": [
      "'404 Not Found' 文本",
      "{\"error\":\"nope\"}，状态码 404",
      "抛出的错误",
      "空响应体，状态码 200"
    ],
    "correctIndex": 1,
    "explanation": "notFound 允许你自定义未匹配路由的 Response 形状。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "给定：app.onError((err, c) => c.json({ error: 'boom' }, 500))；处理函数抛出 new Error('x')。响应是？",
    "options": [
      "500 {\"error\":\"boom\"}",
      "未处理的抛出错误页面",
      "404",
      "200，内容为 'x'"
    ],
    "correctIndex": 0,
    "explanation": "onError 将抛出的错误转换为你选定的 Response。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "给定：使用默认处理（无自定义 onError）抛出 new HTTPException(403, { message: 'Forbidden' })。状态码是？",
    "options": [
      "总是 500",
      "401",
      "200",
      "403，并带上异常消息"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException 将其状态码/消息带入默认错误响应。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "给定：app.get('/q', (c) => c.json({ name: c.req.query('name') }))；GET /q?name=kim 会序列化什么？",
    "options": [
      "{\"name\":\"/q\"}",
      "因 query 需要验证器而报错",
      "{\"name\":\"kim\"}",
      "{\"name\":undefined}"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query('name') 读取 name 查询参数，无需验证器。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "给定重复查询：GET /t?tag=a&tag=b，处理函数使用 c.req.queries('tag')。结果是？",
    "options": [
      "'a&tag=b'",
      "['a', 'b']",
      "'a'",
      "['tag=a','tag=b']"
    ],
    "correctIndex": 1,
    "explanation": "queries(name) 收集重复查询键的每次出现。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "给定 POST 处理函数：const body = await c.req.json(); return c.json(body)。客户端以 Content-Type application/json 发送 JSON {\"n\":1}。响应是？",
    "options": [
      "回显 {\"n\":1}",
      "空对象，因为 JSON 需要验证器",
      "总是 400",
      "以文本形式返回原始字符串 '{\"n\":1}'"
    ],
    "correctIndex": 0,
    "explanation": "不使用验证器时，c.req.json() 会解析请求体供处理函数回显。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "给定：app.post('/x', validator('json', (v, c) => typeof v.n === 'number' ? v : c.json({ error: 'bad' }, 400)), handler) 且请求体为 {\"n\":\"s\"}，返回什么？",
    "options": [
      "200 并回显请求体",
      "500 崩溃",
      "处理函数运行，且 v.n 已转换",
      "验证器返回 400 {\"error\":\"bad\"}；处理函数不运行"
    ],
    "correctIndex": 3,
    "explanation": "验证器返回 Response 会在处理函数之前拒绝请求。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "给定 zValidator('query', z.object({ page: z.coerce.number() }))，且处理函数读取 ?page=2 的 c.req.valid('query').page。其类型/值是？",
    "options": [
      "总是字符串 '2'",
      "undefined，因为 query 保持字符串",
      "数字 2（强制转换后运行时为 number 类型）",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "z.coerce.number() 会在验证结果中把查询字符串转换为数字。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "给定：使用了 c.req.valid('json')，但没有运行任何验证器中间件。会发生什么/应预期什么？",
    "options": [
      "它会自动运行 Zod",
      "它不会神奇地验证；必须注册验证器（否则走的不是已验证路径）",
      "它总是等于 c.req.json()",
      "Hono 会拦截该请求"
    ],
    "correctIndex": 1,
    "explanation": "valid() 读取验证器中间件保存的结果；没有验证器就没有可信的已验证值。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "给定：app.get('/a', h1)；app.get('/a', h2) 重复注册两次。在不调用 next() 的前提下，哪一个处理函数服务 GET /a？",
    "options": [
      "第一个匹配且不调用 next() 就返回 Response 的处理函数",
      "两者都运行且响应体合并",
      "总是后注册的静默胜出",
      "启动时抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "路由匹配取第一个处理函数不调用 next() 继续传递的匹配项。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "给定通配符：app.get('/static/*', (c) => c.text(c.req.param('*'))) 且请求 GET /static/css/a.css。参数 '*' 是？",
    "options": [
      "'static'",
      "undefined，因为通配符没有名称",
      "['css','a.css']",
      "'css/a.css'"
    ],
    "correctIndex": 3,
    "explanation": "'*' 通配符捕获剩余的路径后缀。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "给定可选参数路由 '/posts/:id?' 和请求 GET /posts。处理函数中 c.req.param('id') 是？",
    "options": [
      "404，因为 id 是必填的",
      "保证为空字符串 ''",
      "undefined（片段缺失但路由仍匹配）",
      "字符串 'posts'"
    ],
    "correctIndex": 2,
    "explanation": "可选的 '?param' 路由在片段存在或缺失时都匹配；缺失的参数为 undefined。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "给定 app.route('/api', api)，其中 api 有 get('/items')。完整路径是？",
    "options": [
      "//items",
      "/api/items",
      "/items（前缀被忽略）",
      "只能是 /api//items"
    ],
    "correctIndex": 1,
    "explanation": "app.route 会给子应用路径加上挂载点前缀。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "给定：app.get('/', (c) => c.redirect('/login'))。客户端会看到什么？",
    "options": [
      "重定向 Response（默认 302），Location 为 /login",
      "包含该 URL 的 200 JSON",
      "404",
      "流式响应体"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect 会构建带 Location 头的重定向。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "给定中间件在 c.json({ ok: true }) 之前设置了 c.header('X-Env', 'test')。响应头包含什么？",
    "options": [
      "只有 Content-Type，预设响应头被丢弃",
      "作为请求头的 X-Env",
      "错误",
      "X-Env: test，并带 JSON 内容类型"
    ],
    "correctIndex": 3,
    "explanation": "预设的 Context 响应头会合并进辅助方法构建的响应中。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "给定先调用 c.status(201)，然后返回 c.json({ id: 1 })。状态码是？",
    "options": [
      "200，因为 c.json 的默认值覆盖了预设值",
      "204",
      "201",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "c.status 会预设状态码，后续响应辅助方法会应用该值。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "给定顶层代码：const client = hc<AppType>('http://localhost:8787')；const res = await client.posts.$get({ query: { id: '1' } })；res.ok 为 true 意味着？",
    "options": [
      "true 保证该帖子在语义上存在",
      "服务器回复了 2xx；类型收窄后可读取成功 JSON 的形状",
      "ok 只是一个编译期标志",
      "hc 的 res.ok 总是 true"
    ],
    "correctIndex": 1,
    "explanation": "hc 包装 fetch 的 Response；ok 反映 HTTP 成功状态，并支持带类型的分支收窄。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "给定服务端：.post('/login', zValidator('json', schema), (c) => c.json({ token }, 200)) 和 hc 客户端。调用 client.login.$post({ json: {...} }) 发送什么？",
    "options": [
      "由参数构建并按模式定型的 JSON 请求体",
      "查询字符串参数",
      "名为 json 的表单字段",
      "没有请求体"
    ],
    "correctIndex": 0,
    "explanation": "hc 会将参数序列化为路由上声明的验证器目标（此处为 json）。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "给定通过 typeof app 传给 hc 的未链式注册路由（const app = new Hono()；app.get(...)）。RPC 推断如何？",
    "options": [
      "无论如何都完美推断",
      "导入时运行时错误",
      "hc 从 OpenAPI 生成",
      "该路由的推断基本丢失/很弱；文档建议链式写法以获得完整推断"
    ],
    "correctIndex": 3,
    "explanation": "typeof 捕获到的是实例上的链式定义，因此路由级推断依赖链式写法。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "给定：await app.request('/items', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({name:'x'}) })，请求一个经过 json 验证的 POST。处理函数会看到什么？",
    "options": [
      "空对象，因为 app.request 会剥离请求体",
      "404",
      "通过 c.req.valid('json') 得到的已验证输入，其中包括 name 'x'",
      "只有请求头"
    ],
    "correctIndex": 2,
    "explanation": "测试必须发送匹配的 Content-Type，否则 json 解析会得到空输入。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "给定：const res = await app.request('/x?name=a')；await res.json()。无需服务器端口也能工作，因为？",
    "options": [
      "它暗中绑定了 3000 端口",
      "app.request 在进程内分发并返回 fetch 的 Response",
      "Hono 全局模拟了 fetch",
      "Vitest 注入了 socket"
    ],
    "correctIndex": 1,
    "explanation": "app.request 是进程内分发的辅助方法，返回 Promise<Response>。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "给定 app.request('/x', {}, { SECRET: 's' }) 且处理函数读取 c.env.SECRET。处理函数会看到什么？",
    "options": [
      "来自模拟 env 参数的 's'",
      "只能看到真实的 process.env.SECRET",
      "测试中总是 undefined",
      "抛出的绑定错误"
    ],
    "correctIndex": 0,
    "explanation": "app.request 的第三个参数在该次分发中成为 c.env。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "给定 jwt 中间件加返回 c.get('jwtPayload') 的处理函数。有效令牌请求会得到什么？",
    "options": [
      "原始的 Authorization 头",
      "undefined，因为载荷需要手动解码",
      "签名密钥",
      "已解码且已验证的载荷对象（声明）"
    ],
    "correctIndex": 3,
    "explanation": "jwt 中间件验证并将声明作为 jwtPayload 存入 Context。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "给定向受 jwt 保护的路由发送过期的 JWT。预期结果是什么？",
    "options": [
      "处理函数运行；exp 只是建议性的",
      "500 错误",
      "在处理函数运行前被拒绝（401 风格）",
      "令牌自动刷新"
    ],
    "correctIndex": 2,
    "explanation": "验证包括过期时间；无效/过期的令牌会被中间件拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "给定 bearerAuth({ verifyToken: async (token, c) => token === 'good' }) 且请求头为 'Bearer bad'。结果是？",
    "options": [
      "200，因为任何 Bearer 令牌都能通过",
      "401，且处理函数不运行",
      "403 并带载荷",
      "重定向到 /login"
    ],
    "correctIndex": 1,
    "explanation": "验证回调返回 false 会以未授权处理拒绝请求。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "给定 basicAuth 验证对错误密码返回 false。响应是？",
    "options": [
      "401 Unauthorized",
      "200",
      "500",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Basic 凭据验证失败会以未授权方式被拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "给定默认的 cors() 且来自其他来源的跨源 GET（简单请求）。浏览器需要什么？",
    "options": [
      "简单 GET 总是需要预检",
      "服务端 cookie",
      "JWT",
      "实际响应上的 Access-Control-Allow-Origin，由 cors 中间件添加"
    ],
    "correctIndex": 3,
    "explanation": "CORS 中间件添加允许来源响应头；预检处理非简单请求。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "给定 cors({ origin: 'https://app.example', credentials: true }) 且预检来自该来源。Allow-Origin 是？",
    "options": [
      "'*'，因为凭据被忽略",
      "缺失",
      "https://app.example（回显的特定来源）",
      "服务器主机名"
    ],
    "correctIndex": 2,
    "explanation": "带凭据的 CORS 会回显受信任的特定来源，而不是 '*'。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "给定最先注册 logger() 且处理函数抛错、由 onError 返回 500 处理。logger 看到了什么？",
    "options": [
      "什么都没看到，因为先注册的日志会跳过错误",
      "该请求的一行日志（包括最终状态处理）",
      "只有成功的请求才记录日志",
      "总是打印堆栈跟踪"
    ],
    "correctIndex": 1,
    "explanation": "较早注册 logger 意味着它包裹下游，包括错误响应。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "给定 streamSSE 处理函数写入 { data: 'hello' }。客户端收到的 SSE 行以什么开头？",
    "options": [
      "'data: hello'（SSE 帧格式）",
      "仅原始 JSON '{\"data\":\"hello\"}'",
      "'event: hello'",
      "手动写入的 HTTP 分块头"
    ],
    "correctIndex": 0,
    "explanation": "streamSSE 将写入帧化为 Server-Sent Events 数据行。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "给定 stream(c, async (stream) => { await stream.write('a'); await stream.write('b') })。响应体是？",
    "options": [
      "只有最后一次写入的 'b'",
      "分块组成的数组",
      "JSON 数组",
      "按写入顺序拼接的分块 'ab'"
    ],
    "correctIndex": 3,
    "explanation": "流式写入器按顺序将分块追加到响应体中。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "给定 Node 入口：import { serve } from '@hono/node-server'; serve({ fetch: app.fetch, port: 3000 })。这做了什么？",
    "options": [
      "将应用导出给 Workers",
      "运行迁移",
      "启动 Node HTTP 服务器来适配 fetch 处理函数 app.fetch",
      "仅打开 WebSocket"
    ],
    "correctIndex": 2,
    "explanation": "Node 适配器将 Node http 桥接到 Web 标准的 fetch 接口。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "给定 Workers 入口只是 export default app。谁调用 app.fetch？",
    "options": [
      "处理函数内部的 app.listen",
      "每个传入请求的 Cloudflare Workers 运行时",
      "Node 适配器",
      "开发者的浏览器"
    ],
    "correctIndex": 1,
    "explanation": "Workers 会自动调用默认导出的 fetch 处理函数。",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "给定处理函数返回 c.html('<h1>Hi</h1>')。Content-Type 是？",
    "options": [
      "text/html（不论字符集变体）",
      "application/json",
      "text/plain",
      "缺失"
    ],
    "correctIndex": 0,
    "explanation": "c.html 为服务端渲染的标记设置 HTML 内容类型。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "给定 html`<p>${userInput}</p>`，其中 userInput 为 '<script>'。输出会转义为？",
    "options": [
      "<script> 作为标记执行",
      "错误",
      "JSON 编码",
      "'&lt;script&gt;' 位于段落内部（已转义，不是原始 HTML）"
    ],
    "correctIndex": 3,
    "explanation": "html 辅助方法会转义插值的值，防止意外注入标记。",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "给定客户端发送 Cookie: session=abc 后调用 getCookie(c, 'session')。结果是？",
    "options": [
      "['session=abc']",
      "总是 undefined",
      "'abc'",
      "c.env.session"
    ],
    "correctIndex": 2,
    "explanation": "getCookie 从 Cookie 头解析指定名称的 cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "给定 setCookie(c, 'sid', 'v', { httpOnly: true, path: '/' })。响应包含什么？",
    "options": [
      "document.cookie 赋值",
      "Set-Cookie: sid=v; HttpOnly; Path=/ 响应头",
      "JSON 字段",
      "修改 c.req 请求头"
    ],
    "correctIndex": 1,
    "explanation": "setCookie 通过 Context 响应发出 Set-Cookie 头。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "给定 app.use('/admin/*', authMiddleware)；app.get('/admin/users', h)。GET /public 跳过认证，因为？",
    "options": [
      "中间件路径模式只匹配 /admin/* 路由",
      "认证对所有路由都运行，与此无关",
      "/public 匹配 /admin/*",
      "中间件路径被忽略"
    ],
    "correctIndex": 0,
    "explanation": "限定范围的 app.use 模式将中间件限制在匹配的路径上。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "给定 new Hono<{ Variables: { userId: string } }>() 且在 c.set('userId','7') 后读取 c.var.userId。类型保证是什么？",
    "options": [
      "总是 any",
      "数字 7",
      "编译错误，因为 var 没有类型",
      "string（由 Variables 定型），值为 '7'"
    ],
    "correctIndex": 3,
    "explanation": "Variables 泛型为该应用的 c.var 键/值定型。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "给定 new Hono<{ Bindings: { KV: KVNamespace } }>()，处理函数中 c.env.KV.get('k')。KV 类型来自哪里？",
    "options": [
      "运行时发现",
      "process.env",
      "你为 c.env 声明的 Bindings 泛型",
      "全局 KV 变量"
    ],
    "correctIndex": 2,
    "explanation": "Bindings 泛型描述注入为 c.env 的平台绑定。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "给定处理函数：return c.json({ ok: true }, 201) 与 c.json({ ok: true })。默认状态码有何不同？",
    "options": [
      "两者都是 201",
      "明确的 201 与默认的 200",
      "两者都是 204",
      "第一个会变成 500"
    ],
    "correctIndex": 1,
    "explanation": "c.json 的第二个参数会覆盖默认的 200 状态码。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "rpc-client"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "给定路由 app.get('/files/*', ...) 但请求 GET /files（没有尾随片段）。会匹配吗？",
    "options": [
      "一般不会：'/*' 期望通配符片段部分按注册形态出现",
      "会，'*' 总是匹配空值",
      "它会重定向到 /files/",
      "它会匹配所有路由"
    ],
    "correctIndex": 0,
    "explanation": "通配符模式要求相应的片段结构；如果裸路径访问重要，还应注册 '/files'。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "给定一个两次调用 await next() 的中间件（第二次调用在下游之后）。预期什么？",
    "options": [
      "下游运行两次并产生合并的响应体",
      "服务器重启",
      "它会创建第二个响应",
      "下游只运行一次；第二次 next() 基本是无操作/易出错的误用——不要依赖它"
    ],
    "correctIndex": 3,
    "explanation": "next() 只会沿链继续一次；重复调用是误用，下游处理函数不应再次运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "对尾随斜杠敏感的路由差异如何处理？",
    "options": [
      "Hono 总是自动去掉尾随斜杠",
      "在所有运行时斜杠都会被忽略",
      "路径按原样匹配；需要宽容时注册两种变体或通配符",
      "总是生成 301"
    ],
    "correctIndex": 2,
    "explanation": "Hono 按注册模式字面匹配，因此在意尾随斜杠容忍度时，应用通常显式注册各个变体。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "不带参数调用 c.req.param() 时返回什么？",
    "options": [
      "原始 URL 字符串",
      "包含该路由所有命名路径参数的对象",
      "只有第一个参数",
      "总是 undefined"
    ],
    "correctIndex": 1,
    "explanation": "不带键调用时，c.req.param() 以对象形式返回每个已捕获的参数。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "如何取同一查询键的多个值，例如 ?tag=a&tag=b？",
    "options": [
      "使用 c.req.queries('tag')，其返回数组",
      "c.req.query('tag') 总是返回数组",
      "c.req.param('tag')",
      "在 Hono 中无法读取"
    ],
    "correctIndex": 0,
    "explanation": "queries(name) 返回重复查询键的所有值，而 query(name) 返回单个值的首个/合并字符串处理结果。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "c.req.raw 给你什么？",
    "options": [
      "Node.js 的 IncomingMessage",
      "Response 对象",
      "环境绑定",
      "底层的标准 Request 对象"
    ],
    "correctIndex": 3,
    "explanation": "c.req.raw 是原始的 fetch Request，适用于 Hono 辅助方法未包装的 API（例如 formData()）。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "为支持 RPC，直接在全新应用实例上注册的路由通常如何链式书写？",
    "options": [
      "app.use(...).listen(...)",
      "只能写在异步函数内部",
      "new Hono().get(...).post(...) 让推断出的类型流入 typeof app",
      "通过传给 Hono() 的路由数组"
    ],
    "correctIndex": 2,
    "explanation": "在实例上链式调用路由方法可保留字面路由/输入/输出类型，供 hc 和 testClient 使用。",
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
    "question": "异步中间件中 next() 的作用是什么？",
    "options": [
      "无条件跳过所有剩余处理函数",
      "运行下游中间件/处理函数，并在它们完成后解析，从而支持后处理",
      "重启服务器",
      "返回请求体"
    ],
    "correctIndex": 1,
    "explanation": "await next() 让出给下游，执行随后恢复，中间件就可以修改 c.res 或响应头。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "中间件能否在 await next() 之后修改响应？",
    "options": [
      "可以，在响应发送前通过 c.res（例如追加响应头）修改",
      "不能，处理函数运行后响应就被冻结了",
      "只能重新注册路由",
      "只能在 Node.js 适配器中"
    ],
    "correctIndex": 0,
    "explanation": "next() 之后，c.res 就是下游的 Response；中间件通常在此处添加响应头或记录状态。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "中间件抛出错误时会发生什么？",
    "options": [
      "Hono 总是返回 200",
      "错误被静默吞掉",
      "只有路由处理函数能抛错",
      "若中间件内部未捕获，会向上冒泡到 app.onError 处理"
    ],
    "correctIndex": 3,
    "explanation": "若本地未处理，抛出的错误会沿链冒泡到 onError（或默认错误响应）。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "来自 hono/factory 的 createMiddleware 有什么帮助？",
    "options": [
      "创建数据库表",
      "启动 WebSocket 服务器",
      "用共享泛型/变量编写可复用的带类型中间件和处理函数",
      "仅编译 JSX"
    ],
    "correctIndex": 2,
    "explanation": "createMiddleware/createFactory 为中间件/处理函数提供带类型辅助，并支持组合中间件工厂。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Environment 和 Variables 泛型在 new Hono<E>() 中如何出现？",
    "options": [
      "它们只是运行时选项",
      "new Hono<{ Variables: ...; Bindings: ... }>() 为处理函数定型 c.var 和 c.env",
      "它们必须以字符串传递",
      "泛型会改变路由匹配"
    ],
    "correctIndex": 1,
    "explanation": "Hono<E> 用 Bindings（c.env）和 Variables（c.var）参数化 Context，提供自动补全与检查。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "返回 c.json(obj, 201) 的处理函数为 RPC 输出推断贡献什么类型？",
    "options": [
      "推断出的 JSON 响应体类型加上 201 状态码特化",
      "只有状态码数字",
      "什么都不贡献；hc 无法推断响应体",
      "总是字符串"
    ],
    "correctIndex": 0,
    "explanation": "hc 从 c.json 返回值推断响应数据类型，使用时还包含按状态码特化的变体。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Hono RPC 指南为 monorepo 指出的严格 TypeScript 设置是什么？",
    "options": [
      "为推断设置 strict: false",
      "仅禁用 noImplicitAny",
      "改用 allowJs",
      "客户端和服务端的 tsconfig.json 都启用 strict: true"
    ],
    "correctIndex": 3,
    "explanation": "RPC 类型依赖跨包严格检查；文档建议两端都开启严格模式。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "验证失败时 zValidator('json', schema) 默认做什么？",
    "options": [
      "抛错并使进程崩溃",
      "以空响应体调用处理函数",
      "在处理函数运行前返回带验证错误详情的 400 Response",
      "重定向到 /login"
    ],
    "correctIndex": 2,
    "explanation": "Zod 验证器中间件在解析失败时以验证错误 Response 短路。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "如何自定义验证器的失败响应（例如 zValidator 的 hook）？",
    "options": [
      "验证器无法自定义",
      "传入接收结果与 Context 的 hook 选项，它可返回自定义 Response",
      "只能包装整个应用",
      "通过编辑模式完成"
    ],
    "correctIndex": 1,
    "explanation": "zValidator 接受 hook（Standard Schema 验证器也支持类似 hook）来定制错误响应形状。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "在 Hono 验证器体系中 Standard Schema 是什么？",
    "options": [
      "一项通用规范，让 Zod、Valibot 或 ArkType 等库以统一方式接入 Hono 验证器",
      "Hono 独有的路由格式",
      "CSS 标准",
      "JWT 声明"
    ],
    "correctIndex": 0,
    "explanation": "Hono 的验证器辅助方法接受兼容 Standard Schema 的验证器，因此多个模式库共享一套集成方式。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "验证之后为什么首选 c.req.valid('json') 而不是 await c.req.json()？",
    "options": [
      "没有验证器也能用",
      "它不解析 JSON",
      "它返回字符串",
      "它返回已经解析、带类型、已验证的值，无需重新读取已消费的请求体流"
    ],
    "correctIndex": 3,
    "explanation": "请求体只能消费一次；valid() 返回验证器中间件保存的带类型结果。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "手动 validator 辅助方法返回什么来表示拒绝？",
    "options": [
      "空对象",
      "next()",
      "Response，它在处理函数之前短路该链",
      "仅状态码数字"
    ],
    "correctIndex": 2,
    "explanation": "validator(target, fn) 将返回的 Response 视为拒绝，其他任何结果视为已验证值。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "使用验证器解析时，哪些目标受 Content-Type 影响？",
    "options": [
      "只有查询字符串",
      "json 和 form，因为只有内容类型匹配时才解析请求体（例如 application/json）",
      "只有 cookie",
      "Content-Type 从不重要"
    ],
    "correctIndex": 1,
    "explanation": "如果 Content-Type 与目标不匹配，Hono 可能给验证器空对象而不是请求体。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "hc 客户端对 POST 验证器输入做什么？",
    "options": [
      "将参数作为 JSON 请求体（或目标载荷）发送，并按模式为调用定型",
      "忽略输入并发送 GET",
      "在进程内直接调用处理函数",
      "总是要求 FormData"
    ],
    "correctIndex": 0,
    "explanation": "hc 镜像服务端契约：参数被序列化到验证器声明的目标（json/query/param...）。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "hc 在运行时如何处理非 2xx 响应？",
    "options": [
      "对 404 总是抛错，类型便没有必要",
      "返回 undefined",
      "无限重试",
      "解析为类似 Response 的结果，其 ok/status 反映状态码；类型分支区分成功与错误"
    ],
    "correctIndex": 3,
    "explanation": "基于 fetch 的 hc 返回响应对象；RPC 类型让你在读取数据前收窄 res.ok。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "共享 AppType 而不在客户端复制类型有什么好处？",
    "options": [
      "不再需要 fetch",
      "保证客户端运行时验证",
      "通过推断让客户端调用自动与服务端路由/验证器保持同步",
      "让服务器更快"
    ],
    "correctIndex": 2,
    "explanation": "AppType 仅在编译期发挥作用：无需代码生成步骤即可让客户端签名与服务端定义对齐。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "如何为 c.get/c.set 的自定义 Variables 值定型？",
    "options": [
      "存入 process.env",
      "在 Variables 泛型中声明，例如 new Hono<{ Variables: { user: User } }>()",
      "到处把 c 转为 any",
      "Variables 键总是字符串"
    ],
    "correctIndex": 1,
    "explanation": "Variables 泛型为请求作用域数据提供带类型的 c.set/c.get/c.var 键。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "c.var 包含什么？",
    "options": [
      "快捷访问通过 c.set 设置的值，因此 c.var.user 读取 'user' 变量",
      "环境绑定",
      "查询参数",
      "Set-Cookie 响应头"
    ],
    "correctIndex": 0,
    "explanation": "c.var 代理已知键的 c.get，并提供由 Variables 泛型定型的点访问。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Cloudflare 风格的绑定在处理函数中如何访问？",
    "options": [
      "在 Workers 上通过 process.env",
      "通过 c.req.env",
      "绑定是全局变量",
      "通过 c.env（由 Bindings 泛型定型），例如 c.env.KV 或 c.env.DB"
    ],
    "correctIndex": 3,
    "explanation": "c.env 保存运行时注入的平台绑定；Node 应用常将配置映射进去。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "在 Cloudflare Workers 上 c.executionCtx 提供什么？",
    "options": [
      "数据库连接",
      "JWT 载荷",
      "访问 ctx.waitUntil / passThroughOnException，以在响应后延长工作",
      "静态文件服务"
    ],
    "correctIndex": 2,
    "explanation": "在 Cloudflare 上运行时，executionCtx 暴露 Workers ExecutionContext 辅助方法。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "secureHeaders 中间件的用途是什么？",
    "options": [
      "加密请求体",
      "设置安全相关的响应头，如 X-Content-Type-Options 和框架防护头",
      "验证 JWT 签名",
      "压缩 HTML"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders() 添加一套合理的安全加固响应头，并允许逐头覆盖。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "bodyLimit 中间件做什么？",
    "options": [
      "以 413 风格响应拒绝大于配置尺寸的请求体",
      "限制响应 JSON 的深度",
      "按 IP 限流",
      "设置 cookie 大小"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit 在处理函数消费巨大载荷前，按 maxSize 检查 Content-Length/流式大小。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "etag 中间件添加什么？",
    "options": [
      "JWT 验证",
      "CORS 预检",
      "请求日志记录",
      "ETag 响应头和条件请求处理（304），适用于可缓存响应"
    ],
    "correctIndex": 3,
    "explanation": "etag() 计算/使用 ETag，使客户端和代理可以重新验证，而无需重复下载响应体。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "compress 中间件做什么？",
    "options": [
      "压缩请求 JSON 模式",
      "压缩 JavaScript 路由",
      "当客户端接受时压缩响应（例如 gzip），以 CPU 换带宽",
      "启动时把静态文件夹打包成 zip"
    ],
    "correctIndex": 2,
    "explanation": "compress() 在运行时支持时，用基于 CompressionStream 的编码包装响应。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "contextStorage 中间件启用了什么？",
    "options": [
      "全局访问所有 Context",
      "通过请求作用域存储辅助方法，在处理函数之外访问当前 Context",
      "数据库事务",
      "静态资源缓存"
    ],
    "correctIndex": 1,
    "explanation": "它以 AsyncLocalStorage 风格保存当前 Context，使辅助方法无需在每次调用中穿引 c。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Hono 中哪个辅助方法读写 cookie？",
    "options": [
      "来自 hono/cookie 的 getCookie/setCookie（以及 deleteCookie）",
      "仅 c.req.cookie()",
      "服务端上的 document.cookie",
      "c.env.cookie"
    ],
    "correctIndex": 0,
    "explanation": "hono/cookie 提供服务端辅助方法，用于解析 Cookie 头和设置 Set-Cookie 属性。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "setCookie 可以应用哪些属性？",
    "options": [
      "只有名称和值",
      "JWT 算法",
      "路由模式",
      "path、domain、maxAge、secure、httpOnly 和 sameSite 等选项"
    ],
    "correctIndex": 3,
    "explanation": "setCookie(name, value, options) 支持常见的 cookie 属性，session cookie 通常使用 httpOnly + secure + sameSite。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "来自 hono/streaming 的 stream() 有什么用途？",
    "options": [
      "仅从磁盘提供文件",
      "仅 WebSocket 消息",
      "逐块构建可转换的 ReadableStream 响应",
      "压缩请求"
    ],
    "correctIndex": 2,
    "explanation": "stream(c, executor) 提供写入器，可在 fetch Response 内推送分块。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "streamSSE 相比普通流式传输提供什么？",
    "options": [
      "自动 JWT 认证",
      "Server-Sent Events 格式化（data: 行、id/event 字段），带心跳/关闭辅助方法",
      "数据库持久化",
      "HTTP/2 服务器推送保证"
    ],
    "correctIndex": 1,
    "explanation": "streamSSE 用 SSE 帧化和 writeSSE 辅助方法包装流，适用于事件导向的端点。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "惯用地如何从处理函数返回流？",
    "options": [
      "返回 stream(c, async (s) => { await s.write(...) }) 或 streamText/streamSSE 变体",
      "把所有分块急切地拼成普通字符串返回",
      "对每个分块调用 c.json",
      "写入后抛错"
    ],
    "correctIndex": 0,
    "explanation": "流式辅助方法返回一个 Response，其响应体由执行器惰性生成。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "handlers"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "在 Node.js 上运行 Hono 需要哪种运行时适配器？",
    "options": [
      "Node 无需适配器即可原生运行 Hono",
      "必须安装 Express 作为服务器",
      "Cloudflare wrangler 配置",
      "@hono/node-server（serve(app) 或 getRequestListener），桥接 Node http 与 fetch API"
    ],
    "correctIndex": 3,
    "explanation": "Node 不原生暴露 Workers 的 fetch 处理函数形态，因此 @hono/node-server 适配请求/响应。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Hono 应用通常如何为 Cloudflare Workers 导出？",
    "options": [
      "在 Workers 上必须通过 app.listen(3000)",
      "只能通过 @hono/node-server",
      "作为默认导出（export default app），由运行时处理 fetch/request",
      "作为 CommonJS module.exports 调用"
    ],
    "correctIndex": 2,
    "explanation": "Workers 调用导出的 fetch 处理函数；app 本身符合该形态，因此 export default app 是惯用法。",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "为什么同一份 Hono 应用代码可以在 Bun 和 Deno 之间移植？",
    "options": [
      "两者内部都使用 Express",
      "两者运行时都实现了 Hono 所面向的 Web 标准 fetch API",
      "Hono 会在每次请求时自我转译",
      "移植总是需要重写处理函数"
    ],
    "correctIndex": 1,
    "explanation": "借助标准 Request/Response 以及 Bun.serve/Deno.serve 等平台全局，处理函数在不同运行时间保持不变。",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "app.fetch 做什么？",
    "options": [
      "它是 fetch 处理函数，把 Request 分发给中间件和路由",
      "它从互联网下载 URL",
      "它获取环境变量",
      "它编译 TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "app.fetch(request, env, executionCtx) 是运行时调用的入口；app.request 是便于测试的包装。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "app.request 在测试中接受什么签名？",
    "options": [
      "app.request(host, port, body)",
      "app.request(schema)",
      "不接受任何参数",
      "app.request(pathOrRequest, init?, env?, executionCtx?)，返回 Promise<Response>"
    ],
    "correctIndex": 3,
    "explanation": "app.request 在进程内模拟对应用的 fetch 调用，包括可选的模拟 env/执行上下文。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "app.request 测试适合哪种断言风格？",
    "options": [
      "只断言内部中间件调用次数",
      "请求后读取 c.var",
      "对返回 Response 的 res.status 及 await res.json()/res.text() 做断言",
      "仅 socket 层面的断言"
    ],
    "correctIndex": 2,
    "explanation": "由于 app.request 返回真实的 Response，测试可以像 fetch 集成测试那样断言，无需端口。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "应在何时用 app.request 设置 Content-Type: application/json？",
    "options": [
      "永不；Hono 会忽略 Content-Type",
      "每当测试 JSON POST 路由时，以便验证器/处理函数解析请求体",
      "只用于 GET 请求",
      "只在生产代码中"
    ],
    "correctIndex": 1,
    "explanation": "验证器/处理函数只对匹配的内容类型解析 json 请求体；测试必须显式发送该头。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "普通 Hono 中默认 notFound 响应形状是什么？",
    "options": [
      "文本为 '404 Not Found' 的 404 响应",
      "总是 JSON 错误对象",
      "重定向到 /",
      "空的 204"
    ],
    "correctIndex": 0,
    "explanation": "没有 app.notFound 时，未匹配请求得到 Hono 默认的 404 文本响应。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "抛出 HTTPException(403) 时默认 onError 行为做什么？",
    "options": [
      "总是发送 500 并覆盖状态码",
      "返回 404",
      "重新抛给运行时",
      "发送 403 状态（并带其消息），而不是通用 500"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException 携带自身状态/解析结果；自定义 onError 处理器常格式化 err.getResponse()。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "HTTPException 上的 getResponse() 有什么用？",
    "options": [
      "解析 cookie",
      "对 JWT 签名",
      "在 onError 内构建该异常的 Response，包括自定义响应头/响应体",
      "注册路由"
    ],
    "correctIndex": 2,
    "explanation": "err.getResponse() 返回抛出的 HTTPException 所表示的 Response，便于在自定义错误处理器中使用。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "CORS 预检成功处理时使用什么 HTTP 状态码？",
    "options": [
      "200 并带路由响应体",
      "用于 OPTIONS 预检的 204 No Content（并带 CORS 响应头）",
      "301 重定向",
      "401 unauthorized"
    ],
    "correctIndex": 1,
    "explanation": "浏览器发送 OPTIONS 预检；cors 中间件在实际处理函数运行前回答它。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "为什么不能随意将 cors({ credentials: true }) 与通配符来源组合？",
    "options": [
      "带凭据的 CORS 在浏览器中禁止 '*' 来源；必须列出特定来源",
      "CORS 会忽略 credentials 标志",
      "通配符加凭据是必需的",
      "这只影响非浏览器客户端"
    ],
    "correctIndex": 0,
    "explanation": "带 credentials 时，Access-Control-Allow-Origin 必须回显特定受信任来源，而不是 '*'。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "timing 中间件添加什么？",
    "options": [
      "JWT 过期检查",
      "响应压缩等级",
      "Cookie 签名",
      "Server-Timing 响应头（及计时数据），用于观察处理函数/中间件耗时"
    ],
    "correctIndex": 3,
    "explanation": "timing() 记录开始/结束标记并发出 Server-Timing 条目，便于调试性能。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "使用 app.route 时，为什么要让路由模块导出各自的 AppType？",
    "options": [
      "否则 app.route 会在运行时擦除所有类型",
      "子应用类型只用于文档",
      "客户端可只针对该子应用，或组合后应用的链式类型保持可推断",
      "运行时路由需要类型导出"
    ],
    "correctIndex": 2,
    "explanation": "导出每个子应用的 typeof 支持按模块的 hc 客户端；链式组合应用保持完整推断。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "用 app.route() 将 Hono API 拆分为子应用的常见原因是什么？",
    "options": [
      "自动并行处理请求",
      "组织代码：将 authors、books、auth 等模块分别挂载到不同前缀下",
      "移除中间件",
      "替换验证器"
    ],
    "correctIndex": 1,
    "explanation": "app.route('/books', booksApp) 将独立开发的路由模块组装成一个应用。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "给定：app.get('/n/:id', (c) => c.json({ doubled: Number(c.req.param('id')) * 2 })); GET /n/21 返回的 JSON 是什么？",
    "options": [
      "{\"doubled\":42}",
      "{\"doubled\":\"2121\"}",
      "{\"doubled\":null}",
      "错误：params 是数字而不是字符串"
    ],
    "correctIndex": 0,
    "explanation": "Params 以字符串形式传入；进行算术运算前需用 Number() 转换。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "给定：await app.request('/users/7'); res = ...; handler 回显 c.req.param('id')。res 文本包含什么？",
    "options": [
      "'users'",
      "undefined",
      "'/users/7'",
      "来自路径的 '7'"
    ],
    "correctIndex": 3,
    "explanation": "param('id') 只捕获 :id 段。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "testing"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "给定中间件：next() 之后执行 c.res.headers.append，且 handler 使用 c.json。重复追加 header 时，值如何合并？",
    "options": [
      "替换 handler 的响应体",
      "总是抛出 TypeError",
      "作为附加的 header 值追加（按 Fetch headers 语义合并）",
      "删除其他 header"
    ],
    "correctIndex": 2,
    "explanation": "根据 Web Fetch Headers 的行为，headers.append 会添加值，而不是覆盖它们。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "给定：app.use('/api/*', async (c, next) => { await next(); c.header('X-API', '1') }); GET /api/x 与 GET /web 相比，X-API 出现在何处？",
    "options": [
      "两者都出现",
      "出现在 /api/x 的响应上；该中间件不会让 /web 带上它",
      "两者都不出现，因为 next() 之后的 c.header 会被忽略",
      "只出现在 /web 上"
    ],
    "correctIndex": 1,
    "explanation": "限定路径的中间件只对匹配的路由运行；next() 之后的 c.header 会修改 c.res。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "给定 validator hook 返回 c.json({ error: 'custom' }, 422)。校验失败时的响应是什么？",
    "options": [
      "422，并带上 hook 的自定义响应体",
      "总是默认的 400",
      "handler 的回显",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "Hooks 可以覆盖默认的校验失败响应形状和状态码。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "给定 zValidator('json', z.object({ email: z.string().email() })) 且请求体为 {\"email\":\"nope\"}。结果是什么？",
    "options": [
      "200，存储这个无效的邮箱",
      "500，schema 崩溃",
      "邮箱被自动纠正",
      "400 校验错误；不调用 handler"
    ],
    "correctIndex": 3,
    "explanation": "Schema 校验会在 handler 运行前拒绝格式错误的邮箱。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "给定手动 validator('query', (v) => ({ q: v.q?.trim() ?? '' })) 且查询为 ?q=%20hi%20。c.req.valid('query') 得到什么？",
    "options": [
      "未改动的原始查询对象",
      "undefined",
      "{ q: 'hi' }，已由你的 validator 去除空格",
      "一个 Response"
    ],
    "correctIndex": 2,
    "explanation": "手动 validator 可以转换值；valid() 返回转换后的结果。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "给定 POST json validator 测试没有 Content-Type（请求体为字符串）。Validator 很可能看到什么？",
    "options": [
      "无论如何都解析为 JSON",
      "空对象，导致必填字段校验失败",
      "表单字段",
      "查询参数"
    ],
    "correctIndex": 1,
    "explanation": "JSON 解析需要 Content-Type 为 application/json，这是 app.request 测试中常见的陷阱。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "给定 RPC client 调用 client.items.$get({ query: { page: 2 } })，其中 schema 将 page 强制转为数字。在线上传输发送什么？",
    "options": [
      "查询字符串中的 page=2（数字在传输时序列化为字符串）",
      "GET 上的 JSON 请求体",
      "作为路径参数的 page",
      "不发送查询，因为 GET 没有输入"
    ],
    "correctIndex": 0,
    "explanation": "query 目标会把值序列化到 URL 中；服务端强制转换会恢复数字。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "给定服务端返回 c.json({ error: 'unsaved' }, 422)。hc 的 res.ok 与类型化读取是怎样的？",
    "options": [
      "res.ok 为 true，因为 JSON 已解析",
      "hc 会自动抛出错误",
      "客户端看不到状态码",
      "res.ok 为 false；按收窄后的类型从响应中读取错误形状"
    ],
    "correctIndex": 3,
    "explanation": "Fetch 语义：ok 反映 2xx 状态；RPC 类型会区分成功体与错误体。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "给定链式 app：export const route = new Hono().get('/a', ...).post('/b', ...); export type RouteType = typeof route。hc<RouteType> 以谁为目标？",
    "options": [
      "只以最后一条路由 /b 为目标",
      "没有 OpenAPI 就两者都不是",
      "/a 和 /b 两者，并带有各自推断出的契约",
      "只以带 validator 的路由为目标"
    ],
    "correctIndex": 2,
    "explanation": "对链式变量使用 typeof 可以捕获所有链式路由的类型。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "给定导出了子应用的 AppType 且使用 hc<SubType>('/authors')。client.$get 是否以该基础 URL 下的子应用路由为目标？",
    "options": [
      "否，base URL 必须与服务端源路径完全相等，且还要带 /authors 后缀",
      "是，运行时相对所提供的 base URL 解析",
      "它会忽略 baseUrl",
      "它在进程内调用 handler"
    ],
    "correctIndex": 1,
    "explanation": "客户端会相对于你传给 hc 的 base URL 解析路由路径。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "sub-apps"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "给定在 Vitest 中使用 testClient(app).items.$post({ json: { name: 'x' } })。它如何执行？",
    "options": [
      "通过 app.request 机制在进程内执行，并带类型化签名",
      "通过真实 HTTP 请求 localhost:3000",
      "直接调用 handler 函数，绕过中间件",
      "只有运行 app.listen 时才执行"
    ],
    "correctIndex": 0,
    "explanation": "testClient 像 hc 一样在进程内通过应用分发，但不走网络。",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "给定 testClient 未使用链式路由（使用独立的 app.get 调用）。预期的开发体验是什么？",
    "options": [
      "运行时路由会中断",
      "无论如何都有完美的推断",
      "testClient 会抛出错误",
      "运行时仍可工作，但测试客户端的路由类型较弱或缺失"
    ],
    "correctIndex": 3,
    "explanation": "testClient 的推断依赖链式声明；运行时分发仍然可以工作。",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "给定 handler：const auth = c.req.header('Authorization'); if (!auth) return c.json({error:'x'},401)。缺少该 header 时得到什么？",
    "options": [
      "200 回显",
      "500",
      "401 JSON {\"error\":\"x\"}",
      "重定向"
    ],
    "correctIndex": 2,
    "explanation": "手动检查 header 时通常返回显式的错误 Response。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "authentication",
      "handlers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "给定全局应用 secureHeaders()。普通的 GET 响应会新增哪些 header？",
    "options": [
      "自动 Set-Cookie session",
      "X-Content-Type-Options (nosniff) 以及相关的加固头",
      "Authorization 回显",
      "只有 ETag"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders 默认会打上一整组保护性响应头。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "给定 bodyLimit({ maxSize: 1024 }) 和一个 2KB 的 POST 请求体。结果是什么？",
    "options": [
      "在 handler 消费这个超大请求体前就被拒绝（413 类）",
      "handler 收到完整请求体",
      "请求体被静默截断为 1024",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit 强制执行请求最大尺寸的门限。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "给定 etag() 且 handler GET 返回相同响应体、客户端 If-None-Match 匹配时。结果是什么？",
    "options": [
      "总是 200 完整响应体",
      "404",
      "401",
      "304 Not Modified 且无响应体"
    ],
    "correctIndex": 3,
    "explanation": "ETag 匹配后，中间件/缓存可以返回 304。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "给定 compress() 且客户端对可压缩文本响应发送 Accept-Encoding: gzip。在线上传输的响应体是什么？",
    "options": [
      "总是明文",
      "字节数字组成的 JSON 数组",
      "Gzip 编码字节并带 Content-Encoding: gzip（运行时允许时）",
      "加密的 TLS 记录"
    ],
    "correctIndex": 2,
    "explanation": "压缩中间件会对客户端接受的响应进行编码。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "给定只使用 logger() 且 GET / -> 200。控制台日志包含什么？",
    "options": [
      "JWT payload",
      "方法、路径和状态（措辞各异）",
      "总是请求体",
      "堆栈跟踪"
    ],
    "correctIndex": 1,
    "explanation": "logger 打印请求摘要，默认不会打印请求体或密钥。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "给定 timing() 中间件。调试客户端可以查看什么？",
    "options": [
      "已测量片段的 Server-Timing header 条目",
      "只能看 c.var 的 timings 对象",
      "数据库耗时",
      "客户端的 performance.now"
    ],
    "correctIndex": 0,
    "explanation": "timing() 通过 Server-Timing 响应头暴露各段耗时。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "给定使用了 contextStorage()，且某个辅助函数在请求处理中调用 storage.getStore()。它返回什么？",
    "options": [
      "全局所有 Context",
      "按设计在 handler 外返回 undefined",
      "c.env",
      "当前请求的 Context"
    ],
    "correctIndex": 3,
    "explanation": "Context 存储让更深层的辅助函数也能访问当前请求的 Context。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "给定 setCookie 设置 sameSite: 'Lax', secure: true, httpOnly: true。浏览器何时发送该 cookie？",
    "options": [
      "在无任何条件时每次跨站 POST xhr 都发送",
      "只在 fetch init 中发送",
      "在 HTTPS 上的同站/顶级 GET 导航时发送，且对 JS 隐藏",
      "永不发送，因为 httpOnly 会阻止发送"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly 会对 JS 隐藏，但不会阻止发送；Secure/Lax 决定传输与站点条件。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "给定登出 handler 中调用 deleteCookie(c, 'sid')。响应是什么？",
    "options": [
      "自动删除服务端 session 数据",
      "为匹配的路径/选项发送让 'sid' 过期的 Set-Cookie（为空/已过期）",
      "删除所有 cookie",
      "总是返回 204"
    ],
    "correctIndex": 1,
    "explanation": "deleteCookie 会发出一个过期的 cookie；服务端 session 的失效是另外的逻辑。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "给定 streamText 先写 'one'，然后在客户端中止之后等待第二次写入。执行者应该怎么做？",
    "options": [
      "响应 signal 并停止/中止工作；向已关闭的流写入会失败，并运行清理逻辑",
      "永远持续生成",
      "抛出错误使服务器崩溃",
      "在内存中无界地缓冲"
    ],
    "correctIndex": 0,
    "explanation": "尊重中止 signal 可以避免为已离开的客户端泄漏定时器和工作。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "给定支持 last-event-id 的 SSE 端点。重连的客户端发送 Last-Event-ID 时，服务端应该怎么做？",
    "options": [
      "总是忽略重连",
      "发送一个完整的 HTML 页面",
      "以 500 关闭",
      "利用该 header 按应用逻辑从错过的 id 处恢复/重播"
    ],
    "correctIndex": 3,
    "explanation": "SSE 的恢复语义由应用定义；辅助函数暴露 id，以便服务端重播错过的事件。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "给定等价设置 Bun.serve({ fetch: app.fetch, port: 3000 })。Bun 会调用什么？",
    "options": [
      "Express 中间件",
      "@hono/node-server serve",
      "像其他 fetch 运行时一样按请求调用 app.fetch",
      "app.listen()"
    ],
    "correctIndex": 2,
    "explanation": "Bun 的服务器可以直接接受 fetch handler。",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "给定 Deno.serve(app.fetch)。与 Node adapter 的 serve() 等价的是什么？",
    "options": [
      "必须使用 @hono/node-server",
      "Deno.serve 内置；不需要 node adapter",
      "wrangler dev",
      "Express app.listen"
    ],
    "correctIndex": 1,
    "explanation": "Deno 原生提供服务于 fetch handler 的能力。",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "给定在重写的 http.createServer 内部使用 Node adapter 的 getRequestListener(app)。响应由谁写出？",
    "options": [
      "adapter 将 fetch Response 转换为 Node 的 res",
      "handler 中 Hono 直接调用 res.end",
      "客户端",
      "Chromium"
    ],
    "correctIndex": 0,
    "explanation": "在 Node 集成中，adapter 会在 fetch Response 对象与 http ServerResponse 之间架桥。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "给定 Cloudflare worker：handler 访问 c.env.MY_SECRET。Secrets 以什么形式提供？",
    "options": [
      "在 Workers 上自动作为 process.env",
      "查询参数",
      "Cookie",
      "在 Worker 环境中配置的绑定，通过 Bindings 泛型进行类型化/断言"
    ],
    "correctIndex": 3,
    "explanation": "Workers 把配置以 env 绑定的形式注入，这与 Node 的 process.env 不同。",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "给定 JSX 组件返回 <p>{name}</p>，通过 c.html 渲染且 name 为 '<b>x</b>'。输出是什么？",
    "options": [
      "嵌套的 <b> 元素（原始 HTML）",
      "JSON 字符串",
      "段落内转义后的文本 &lt;b&gt;x&lt;/b&gt;",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "JSX 子元素字符串默认会被转义，从而防止通过文本注入标记。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "给定 c.html(html`<a href=\"${url}\">x</a>`) 且 url 包含双引号。html helper 应该怎么做？",
    "options": [
      "插入原始引号，导致属性被破坏",
      "转义属性插值，使其无法逃逸出属性",
      "必然把所有内容都 URL 编码为 %22",
      "抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "html 标签模板会按上下文内容转义插值。",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "给定 handler：return c.newResponse('made', 201, { 'X-Made': '1' })。结果是什么？",
    "options": [
      "201 响应体 'made'，并带 X-Made: '1' header/条目",
      "JSON {made}",
      "忽略参数的默认 200",
      "重定向"
    ],
    "correctIndex": 0,
    "explanation": "newResponse 用显式的响应体/状态/headers 构建一个 Response。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "给定向只有 GET 路由（没有显式 head handler）发送 HEAD 请求。按 Hono 的处理方式会怎样？",
    "options": [
      "404 Not Found",
      "总是 405",
      "运行 POST handler",
      "像 GET 一样处理但去掉响应体，保留 headers/状态"
    ],
    "correctIndex": 3,
    "explanation": "Hono 的分发会把 HEAD 与 GET 统一处理并移除响应体。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "给定 app.all('/ping', (c) => c.text('pong'))。POST /ping 返回什么？",
    "options": [
      "405 Method Not Allowed",
      "404",
      "200 'pong'（匹配所有方法）",
      "只有 GET 可以工作"
    ],
    "correctIndex": 2,
    "explanation": "app.all 对该路径匹配所有方法。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "给定 app.on(['PUT','PATCH'], '/doc', h)。DELETE /doc 返回什么？",
    "options": [
      "h 对 DELETE 运行",
      "404（除非存在另一条路由，否则 DELETE 不匹配）",
      "对每次不匹配 Hono 默认都返回 405",
      "重定向"
    ],
    "correctIndex": 1,
    "explanation": "方法+路径匹配的逻辑：未匹配的方法/路径组合会落入 notFound 处理。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "给定 POST 上依次使用两个 validator，先 zValidator('query',...) 再 zValidator('json',...)。两者都通过后会怎样？",
    "options": [
      "handler 运行，并通过 c.req.valid('query') 与 valid('json') 分别读取两者",
      "第二个会替换第一个的存储",
      "每条路由只允许一个目标",
      "handler 被阻止"
    ],
    "correctIndex": 0,
    "explanation": "多个 validator 可以守护不同的目标；结果按目标键共存。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "给定对 /items/9 使用 zValidator('param', z.object({ id: z.coerce.number() })) 后调用 valid('param')。handler 中的 id 是什么？",
    "options": [
      "运行时字符串 '9'",
      "undefined",
      "NaN，因为 params 是字符串",
      "类型为 number 的 9"
    ],
    "correctIndex": 3,
    "explanation": "param schema 中的强制转换会在 valid 结果中产生类型化的数字。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "给定表单 POST 并在 app.request 中用 FormData 请求体测试 zValidator('form', ...)。Content-Type 如何自动设置？",
    "options": [
      "必须手动设为 application/json",
      "app.request 禁止 FormData",
      "fetch init 中的 FormData 请求体会设置 multipart/form-data",
      "按 query 处理"
    ],
    "correctIndex": 2,
    "explanation": "按 fetch 语义，FormData 请求体会自带 multipart 内容类型。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "给定 onError 接收 handler 中抛出的 HTTPException(404)。典型的自定义格式化使用什么？",
    "options": [
      "err.c.json（异常没有 Context）",
      "err.getResponse() 或 err.status/message 来组装响应体",
      "process.exit(1)",
      "next()"
    ],
    "correctIndex": 1,
    "explanation": "HTTPException 暴露 status/message/getResponse 供错误处理器使用。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "给定中间件捕获自身下游错误：try { await next() } catch { return 502 }。客户端得到什么？",
    "options": [
      "中间件返回的 502；该错误不会调用全局 onError",
      "总是 onError 的 500",
      "下游响应体加上 502",
      "崩溃"
    ],
    "correctIndex": 0,
    "explanation": "围绕 next() 的局部 try/catch 会拦截传播。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "给定 notFound handler 本身抛错。结果是什么？",
    "options": [
      "进入无限 notFound 循环",
      "保证返回 404 文本",
      "服务器崩溃",
      "会升级到错误处理（onError/默认 500），而不是循环调用 notFound"
    ],
    "correctIndex": 3,
    "explanation": "notFound 抛出的错误会走错误处理，不会重新分发到 notFound。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "给定 cors 的 origin 函数对某个 origin 返回 undefined。预检/实际响应会怎样？",
    "options": [
      "自动回退到 '*'",
      "无论如何都会反射该 origin",
      "不会为该 origin 回显 allow-origin；浏览器会阻止跨源读取",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "origin 回调控制反射；未被允许的 origin 得不到 CORS 许可。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "给定 Authorization header 为 'Bearer' 且没有 token 发送到 bearerAuth。结果是什么？",
    "options": [
      "200 匿名放行",
      "401（凭据缺失/格式无效）",
      "handler 以空 user 运行",
      "总是 400"
    ],
    "correctIndex": 1,
    "explanation": "格式错误或缺失的 bearer 凭据会认证失败。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "给定用 hono/jwt 的 sign({ sub: '42' }, secret, 'HS256') 签名，再用同一个 secret 的 jwt 中间件。handler 中 c.get('jwtPayload').sub 是什么？",
    "options": [
      "'42'",
      "undefined",
      "secret 本身",
      "一个永不 resolve 的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "sign/verify 的往返会保住 claims，供 handler 使用。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "给定对被篡改的 token 使用 hono/jwt 的 decode(token)。decode 得到什么？",
    "options": [
      "保证已验证的 claims",
      "总是出错并能区分篡改",
      "secret 本身",
      "未经签名验证的 payload——只有在 verify() 后才能信任"
    ],
    "correctIndex": 3,
    "explanation": "decode 只解析不信任内容；必须由 verify 来把关接受与否。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "给定 createMiddleware<{ Variables: { user: User } }>(async (c, next) => {...}) 工厂用法，目标是什么？",
    "options": [
      "自动创建路由",
      "对 JWT 签名",
      "创建可复用的、带有类型化 c.var 的中间件，供声明了该 Variables 形状的应用使用",
      "提供静态文件"
    ],
    "correctIndex": 2,
    "explanation": "工厂会打包出带类型的中间件，并与匹配的应用泛型组合使用。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "给定把 app.use(logger(), etag()) 的顺序换成 etag(), logger()。功能差异是什么？",
    "options": [
      "路由注册不同",
      "大多是日志/组合层面的细微差别；两者都包裹 handler，顺序影响 header/日志的相互作用而不是路由",
      "ETag 放在第二位就不能工作",
      "logger 变成 handler"
    ],
    "correctIndex": 1,
    "explanation": "中间件顺序对包裹语义很重要，但两者仍然都会作用于 handler 周围。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "给定子应用挂载在 /v1 且有自己的中间件（通过 subApp.use(...)）。请求 /v1/... 会得到什么？",
    "options": [
      "子应用的中间件会为其路由运行（按挂载/应用限定范围）",
      "完全跳过全局 app 中间件",
      "中间件在挂载时丢失",
      "只有根路由有中间件"
    ],
    "correctIndex": 0,
    "explanation": "子应用会在挂载前缀下保留其中间件和 handler，同时与全局中间件并存。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "给定组合后的 app 类型 AppType = typeof app，其中 app = root.route('/a', aApp).route('/b', bApp) 是链式的。hc 能看到什么？",
    "options": [
      "只能看到 root 自身的路由",
      "看不到任何挂载的路由",
      "只能看到最后一个挂载",
      "两个链式挂载中挂载路由的并集"
    ],
    "correctIndex": 3,
    "explanation": "在实例上链式调用 app.route() 会在 typeof 中保留挂载路由的类型。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "hono/html 的 html helper 提供什么？",
    "options": [
      "完整的 JSX 运行时别名",
      "CSS 预处理器",
      "标签模板辅助函数，为 c.html 响应安全地构建 HTML 字符串（转义插值的值）",
      "数据库模板引擎"
    ],
    "correctIndex": 2,
    "explanation": "html`...` 会组合带转义的标记字符串，适用于小型服务端渲染片段。",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Hono 能在服务端渲染 JSX 吗？",
    "options": [
      "不能，Hono 中的 JSX 仅限客户端",
      "能，使用 JSX 运行时（hono/jsx）产生 HTML 响应，无需单独的视图引擎",
      "只能通过 React DOM server",
      "只能配合 Next.js"
    ],
    "correctIndex": 1,
    "explanation": "Hono 自带独立于 React 的服务端渲染 JSX 支持。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "在使用的配置中，hono/jsx/dom 绑定的目的是什么？",
    "options": [
      "在某些配置下为 Hono JSX 提供客户端渲染/DOM 更新",
      "服务端路由",
      "JWT 签名",
      "数据库访问"
    ],
    "correctIndex": 0,
    "explanation": "Hono 同时为服务端 HTML 输出和受支持环境中的面向 DOM 的用法提供了 JSX 运行时。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "ecosystem"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "c.newResponse(body, status|init) 给你什么？",
    "options": [
      "一个新的 Hono app 实例",
      "一个克隆的请求",
      "一个 cookie jar",
      "当 c.json 等辅助函数不够用时，Context 上更底层的一种 Response 构造方式"
    ],
    "correctIndex": 3,
    "explanation": "newResponse 可以直接设置响应体/状态/headers，同时尊重 Context 上预设的 headers/状态。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "预设的 headers 如何与 c.json()/c.text() 相互作用？",
    "options": [
      "辅助函数总是丢弃预设的 headers",
      "预设会创建第二个响应",
      "在调用辅助函数前通过 c.header()/c.status() 设置的 headers/状态会被合并进产生的 Response",
      "只有 c.redirect 会尊重预设"
    ],
    "correctIndex": 2,
    "explanation": "Context 会累积状态/headers，响应辅助函数会应用它们，除非被其参数覆盖。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "c.status(code) 做什么？",
    "options": [
      "立即抛出 HTTPException",
      "为这个 Context 上下一次响应辅助函数的调用设置默认状态",
      "改变请求方法",
      "设置一个 cookie"
    ],
    "correctIndex": 1,
    "explanation": "c.status 预设后续 c.json/c.text 调用所用的状态。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "中间件如何高效地为每个响应设置一个 header？",
    "options": [
      "在 next() 前调用 c.header('X-Name', ...)，或在 await next() 后向 c.res.headers 追加",
      "为这个 header 注册一条路由",
      "修改 Request 对象",
      "只使用 app.onError"
    ],
    "correctIndex": 0,
    "explanation": "next() 之前的 Context headers 和 next() 之后的 c.res 修改都是设置全响应 headers 的标准模式。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "app.all(path, handler) 注册什么？",
    "options": [
      "单个方法的所有路径",
      "静态文件服务",
      "只有 WebSocket 路由",
      "该路径上每种 HTTP 方法的 handler"
    ],
    "correctIndex": 3,
    "explanation": "app.all 匹配任意方法，适用于健康检查或兜底处理，不过通常更窄的方法更清晰。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "app.on(['GET','POST'], path, handler) 提供什么？",
    "options": [
      "可链式的 WebSocket 服务器",
      "中间件顺序控制",
      "为所选的一组方法注册同一个 handler",
      "一个静态文件夹"
    ],
    "correctIndex": 2,
    "explanation": "当一个 handler 应服务多个动词时，app.on 接受方法数组。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "为什么 GET 路由可能也会回答 HEAD 请求？",
    "options": [
      "HEAD 被别名为 POST",
      "Hono 转换 HEAD 处理，使 headers/状态与 GET 一致但不带响应体",
      "浏览器会为 POST 发送 HEAD",
      "否则 HEAD 总是返回 404"
    ],
    "correctIndex": 1,
    "explanation": "按照 Hono 的指南，HEAD 通过 GET 管线处理并去掉响应体，符合 HTTP 预期。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Hono 生态中的 preview/proxy 辅助函数家族通常需要注意什么？",
    "options": [
      "忠实转发方法/headers/请求体，且不泄漏内部 headers",
      "JWT 算法",
      "路由参数类型",
      "只需要注意 cookie 解析"
    ],
    "correctIndex": 0,
    "explanation": "Proxy 辅助函数是生态工具；正确转发 headers/请求体和错误映射最为重要。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "什么是 Hono Stacks？",
    "options": [
      "Docker 部署预设",
      "CSS 框架",
      "数据库技术栈",
      "推荐的 Hono + validator（如 Zod）+ RPC client 组合，用于类型安全的全栈 API"
    ],
    "correctIndex": 3,
    "explanation": "文档把 Hono Stack 描述为共享 AppType 的 Hono 服务端、validator 中间件与 hc 客户端。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "rpc-client"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "为什么在 RPC monorepo 中，服务端代码常与客户端的类型导入分开？",
    "options": [
      "类型会创建运行时服务器",
      "客户端运行时需要 handler 源码",
      "只导入类型，避免把服务端运行时代码打进客户端 bundle",
      "导入类型总是会拉入依赖"
    ],
    "correctIndex": 2,
    "explanation": "import type { AppType } 在编译时会被擦除，因此客户端能得到推断而不需要服务端代码。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "如果客户端调用一个在服务端已不存在的 RPC 路由，运行时会发生什么？",
    "options": [
      "编译器会在运行时阻止该请求",
      "会收到普通的 HTTP 错误 Response（如 404）；类型安全只在编译期，不是运行时保证",
      "hc 会抛出类型错误",
      "Hono 会自动创建该路由"
    ],
    "correctIndex": 1,
    "explanation": "AppType 只对齐编译期签名；部署不匹配时仍会以普通 HTTP 错误失败。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Hono 的 validator 集成如何避免把你锁死在 Zod 上？",
    "options": [
      "它支持 Standard Schema validator，并有内置 validator() 作为自定义逻辑的逃生口",
      "每个 validator 都必须是 Zod",
      "校验只能内置于路由",
      "只允许手动检查"
    ],
    "correctIndex": 0,
    "explanation": "Standard Schema 支持可让 Zod/Valibot/ArkType 等共享中间件，并用 validator() 处理 bespoke 规则。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "validator('param', ...) 手动校验的常见用途是什么？",
    "options": [
      "校验响应 JSON",
      "对 cookie 签名",
      "压缩请求体",
      "在 handler 通过 c.req.valid('param') 读取之前，检查/规范化路径参数（如数字 ID）"
    ],
    "correctIndex": 3,
    "explanation": "手动 validator 可以转换或拒绝任何目标（包括 params），超出 schema 库的默认行为。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "即使有类型化的 RPC client，在服务端校验的取舍是什么？",
    "options": [
      "类型化客户端使服务端校验变得多余",
      "validator 只改善开发体验",
      "服务端校验仍然必需：客户端可以被绕过，所以服务端不能信任输入",
      "校验会以同等程度拖慢每个请求"
    ],
    "correctIndex": 2,
    "explanation": "类型可以帮助诚实的客户端，但攻击者会发送原始 HTTP；服务端校验仍是安全边界。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "配置后 jwt 中间件如何从 cookie 读取 token？",
    "options": [
      "总是读取一个名为 'token' 的 cookie",
      "使用 cookie 选项指定承载 JWT 的 cookie 名称",
      "Hono 中 cookie 不能承载 JWT",
      "改为读取查询字符串"
    ],
    "correctIndex": 1,
    "explanation": "jwt({ secret, cookie: 'session' }) 会按文档在 header 策略之外/同时验证指定的 cookie。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "使用 jwt 中间件的 handler 中，jwtPayload 的类型应该如何处理？",
    "options": [
      "用 Variables 声明 jwtPayload，使 c.get('jwtPayload') 带类型（中间件自带泛型辅助）",
      "Payload 总是 any",
      "handler 必须手动解码 header",
      "类型化需要把 Context 强转成 any"
    ],
    "correctIndex": 0,
    "explanation": "给 jwt 中间件传入 Variables 形状后，下游代码可以安全读取 payload claims。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "typescript"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "token 过期（exp）和签发者（iss）通常如何被 jwt 中间件处理？",
    "options": [
      "过期仅供参考",
      "中间件自动刷新 token",
      "从不检查 claims",
      "验证会检查签名和配置的 claims（如 exp）；过期 token 会被拒绝"
    ],
    "correctIndex": 3,
    "explanation": "verify/jwt 中间件会强制执行 exp（以及其他已配置的检查）；过期/无效的 token 会被以 401 类方式拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "bearerAuth 的 verify 回调接收什么、返回什么？",
    "options": [
      "只接收密码哈希",
      "完整的 Request 请求体",
      "接收提取出的 token（和 Context）；返回 true 放行，返回 false 得到 401",
      "一个 JWT secret"
    ],
    "correctIndex": 2,
    "explanation": "该回调决定有效性，使检查可以超出简单的共享 token 比较，扩展到 DB/session 检查。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "basicAuth/bearerAuth 失败通常返回什么状态？",
    "options": [
      "总是 403 Forbidden",
      "401 Unauthorized（如适用时带 WWW-Authenticate）",
      "500 Server Error",
      "302 Redirect"
    ],
    "correctIndex": 1,
    "explanation": "认证中间件以 401 拒绝未认证的请求；授权失败是另一个范畴的问题（403）。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "在 Hono API 中，认证（authentication）与授权（authorisation）有何不同？",
    "options": [
      "认证验证身份；授权（常由 handler/中间件逻辑完成）决定允许的操作",
      "在 Hono 中两者相同",
      "授权由 CORS 完成",
      "认证只设置 cookie"
    ],
    "correctIndex": 0,
    "explanation": "先验证调用者是谁（auth），再在你自己的逻辑中按路由检查角色/权限（authz）。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "cors() 的 origin 选项接受什么？",
    "options": [
      "只允许 '*'",
      "JWT secret",
      "文件路径",
      "字符串、origin 数组，或逐请求决定允许 origin 的函数"
    ],
    "correctIndex": 3,
    "explanation": "灵活的 origin 选项让应用可以回显可信的 origin，尤其是在启用凭据时。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "CORS 预检响应需要哪些 headers？",
    "options": [
      "只有 Set-Cookie",
      "Server-Timing",
      "Access-Control-Allow-Origin/Methods/Headers（在已配置时还有 credentials/max-age）",
      "ETag"
    ],
    "correctIndex": 2,
    "explanation": "预检回答会告诉浏览器哪些跨源请求形状是被允许的。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "与 cookie 相关时，CSRF 防护关注的是什么？",
    "options": [
      "压缩 HTML 表单",
      "确保带 cookie 认证的状态变更请求带有攻击者无法伪造的 token/origin 检查",
      "对 JWT 签名",
      "自动设置 SameSite=None"
    ],
    "correctIndex": 1,
    "explanation": "Cookie session 需要 CSRF 防御（token 以及/或 SameSite/origin 检查），因为浏览器会自动附带 cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "prettyJSON 中间件做什么？",
    "options": [
      "用缩进美化打印 JSON 响应，便于人阅读",
      "大幅压缩 JSON",
      "校验 schema",
      "设置安全头"
    ],
    "correctIndex": 0,
    "explanation": "prettyJSON() 会让响应使用带缩进的 JSON，在开发中很方便。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "language 中间件/helper 关注什么？",
    "options": [
      "翻译路由路径",
      "检测文件中的编程语言",
      "JWT 的语言环境",
      "从 headers/cookie 检测偏好语言以便本地化"
    ],
    "correctIndex": 3,
    "explanation": "Hono 生态的 helper 可以协商语言，使 handler/应用能本地化响应。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Deno 以何种惯用方式服务 Hono app？",
    "options": [
      "必须通过 @hono/node-server",
      "只能通过 Express",
      "用 Deno.serve(app.fetch)，或把 app 作为 fetch handler 导出供 Deno.serve 使用",
      "Deno 不能运行 Hono"
    ],
    "correctIndex": 2,
    "explanation": "Deno 实现了 fetch API，因此其内置服务器可直接接受 Hono 的 fetch handler。",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Bun 以何种惯用方式服务 Hono app？",
    "options": [
      "只能通过 Node adapter",
      "把 app/fetch handler 导出给 Bun.serve（或 Bun 的 HTTP 服务器集成）",
      "Bun 没有 HTTP 服务器",
      "必须使用 Cloudflare wrangler"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve 接受 fetch 函数，与 Hono 基于 Web Standards 的 handler 形状相匹配。",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "什么 adapter 方案覆盖 AWS Lambda / Vercel 风格的部署？",
    "options": [
      "官方/社区 adapter 把平台事件转换为 fetch Request/Response，供同一个 app 使用",
      "Hono 只能在 Workers 上运行",
      "每个平台都需要重写 handler",
      "Lambda 需要 Express"
    ],
    "correctIndex": 0,
    "explanation": "Adapter（如 hono/aws-lambda、vercel helper 等）桥接事件格式，而 handler 仍保持 fetch 风格。",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "与 stream 相比，streamText 帮助构建什么？",
    "options": [
      "只构建二进制文件下载",
      "WebSocket 帧",
      "JSON 响应",
      "基于 ReadableStream 且 writeText API 更简单的文本块响应"
    ],
    "correctIndex": 3,
    "explanation": "streamText(c, executor) 是面向文本流式响应的便捷包装。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "为什么要为长存的 SSE 流添加心跳？",
    "options": [
      "为事件签名",
      "压缩事件",
      "防止代理/客户端对空闲连接超时，并检测已死亡的对端",
      "对客户端认证"
    ],
    "correctIndex": 2,
    "explanation": "定期的 SSE 注释/事件可以让连接穿过中间环节保持存活，并暴露断开。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "handler 断开时应如何清理 SSE/流式的订阅者？",
    "options": [
      "流在所有运行时都会自行清理",
      "监听 abort/onAbort（或流的 onAbort）以停止定时器并取消工作订阅",
      "抛错就是清理机制",
      "每位客户端都重启 app"
    ],
    "correctIndex": 1,
    "explanation": "流辅助函数暴露 abort signal，使生成器在客户端离开时取消订阅并清除 interval。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "内置的 cache 中间件通常缓存什么？",
    "options": [
      "按其 cacheName/指令可缓存请求的响应，常使用 Cache API 存储",
      "只有请求体",
      "路由定义",
      "JWT secret"
    ],
    "correctIndex": 0,
    "explanation": "cache 中间件在受支持的环境中利用运行时缓存存储，存放可重复的 GET 响应。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "压缩已经压缩过或很小的响应有什么风险？",
    "options": [
      "压缩总是减小尺寸",
      "小响应体会无界增长",
      "压缩会破坏 HTTP",
      "CPU 开销和可能膨胀而收益甚微；中间件/运行时有阈值或条件"
    ],
    "correctIndex": 3,
    "explanation": "压缩是用 CPU 换字节；编码器通常会跳过非常小或已编码的响应体。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "etag 如何帮助重复 GET 节省带宽？",
    "options": [
      "对密码做哈希",
      "设置 cookie",
      "客户端重发 If-None-Match；未变化的资源返回 304 且无响应体",
      "对 URL 签名"
    ],
    "correctIndex": 2,
    "explanation": "ETag 让缓存/代理可以低成本地重新验证，而不是传输完整的表示。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "adapter 提供的 serveStatic 类 helper 做什么？",
    "options": [
      "编译 TypeScript 路由",
      "以正确的 content type 从平台文件系统/blob 存储提供文件",
      "校验 JSON schema",
      "管理 JWT session"
    ],
    "correctIndex": 1,
    "explanation": "Adapter 的静态 helper 把 URL 映射到平台资源，这与某些部署中 Workers assets 配置不同。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "app.fetch 与 app.request 的主要区别是什么？",
    "options": [
      "app.fetch 是运行时入口；app.request 是为测试提供的便利方法，替你构建 Request",
      "app.request 打开一个 TCP 端口",
      "app.fetch 只能在浏览器中工作",
      "两者是无关的 API"
    ],
    "correctIndex": 0,
    "explanation": "两者都在进程内分发；app.request 接受路径/init 糖以及可选的 env 以便测试。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "handlers"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "如何在 app.request 调用中传自定义 headers？",
    "options": [
      "作为第三个位置的字符串参数",
      "只能通过真实 socket",
      "在分发前通过 c.set",
      "通过 init 参数，例如 app.request('/x', { headers: { Authorization: 'Bearer t' } })"
    ],
    "correctIndex": 3,
    "explanation": "app.request 镜像 fetch 的 init，因此 headers/method/body 就像 fetch 调用那样提供。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "为强调一下，testClient 的类型化前提是什么？",
    "options": [
      "路由必须放在单独文件中",
      "需要一个正在运行的服务器",
      "路由必须在 Hono 实例上链式定义，使 typeof 流入测试客户端",
      "如果测试用 JS 就不需要链式"
    ],
    "correctIndex": 2,
    "explanation": "testClient（与 hc 一样）从链式定义推断；分开注册的路由会损失部分推断。",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "HTTPException 的 cause/message 自定义使 onError 能做到什么？",
    "options": [
      "自动重试",
      "记录根本原因，同时向客户端返回安全的消息/状态",
      "删除 cookie",
      "重新生成路由"
    ],
    "correctIndex": 1,
    "explanation": "异常可以携带 cause 以便可观测；由 onError 决定客户端看到什么。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "除了返回 404 JSON，在 handler 中表达“资源未找到”的惯用方式是什么？",
    "options": [
      "返回 c.json(..., 404) 以控制 RPC 形状，或一致地抛出 HTTPException(404) 并处理",
      "返回 200 且 c.text('')",
      "反复调用 next()",
      "总是重定向到 /404"
    ],
    "correctIndex": 0,
    "explanation": "两种风格都可以工作；显式的 c.json 404 与 RPC 客户端的收窄配合得很干净。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "哪种形式的表单目标校验适用于 multipart/urlencoded 提交？",
    "options": [
      "用 query 目标校验请求体",
      "用 param 目标处理文件",
      "header 目标",
      "validator('form', ...) / zValidator('form', ...) 通过 c.req.valid('form') 读取表单字段"
    ],
    "correctIndex": 3,
    "explanation": "表单目标会把提交的字段与查询字符串和 JSON 请求体区分开来解析。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "hc 客户端如何逐调用发送认证 headers？",
    "options": [
      "认证只能通过编辑服务端代码设置",
      "hc 自动注入 cookie",
      "在构造 hc 或逐请求的选项（客户端支持时）中传入 fetch options/headers",
      "Headers 是 AppType 运行时的一部分"
    ],
    "correctIndex": 2,
    "explanation": "hc 基于 fetch；调用方就像用 fetch 一样通过其选项提供 headers。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Env 泛型的 Bindings 形状自定义了什么？",
    "options": [
      "路由路径",
      "运行时注入的 c.env 类型（secrets、KV、DB、durable object 等）",
      "响应 JSON",
      "中间件顺序"
    ],
    "correctIndex": 1,
    "explanation": "Bindings 类型化使平台服务在 handler 中可发现且可检查。",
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
    "question": "handler 可以是 async 并返回流式响应吗？",
    "options": [
      "可以，许多流式辅助函数就是立即产生 Response 的异步执行器",
      "不能，流必须同步",
      "async handler 不能返回 Response",
      "流式禁止使用中间件"
    ],
    "correctIndex": 0,
    "explanation": "异步执行器运行时，Response 响应体会流式发送给客户端。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "handlers",
      "streaming"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "概念上，正则片段的严格路由模式语法支持什么？",
    "options": [
      "SQL LIKE 模式",
      "只支持 Glob",
      "查询字符串模式",
      "受限参数，如 /posts/:id{\\d+}，仅当片段符合该模式时才匹配"
    ],
    "correctIndex": 3,
    "explanation": "Hono 路由模式可以约束参数（支持程度取决于 router），SmartRouter 有助于覆盖特性。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "TypeScript 如何为 c.req.param 推断路径参数名？",
    "options": [
      "Params 总是按字符串索引",
      "名称来自 handler 注释",
      "已注册路径模式中的字面参数名会流入 param() 的补全/类型",
      "推断需要一个 schema 文件"
    ],
    "correctIndex": 2,
    "explanation": "Hono 的泛型提取 ':name' 片段，使 param('name') 会对照路由模式检查。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "hono/factory 的 createFactory<App>() 通常返回什么？",
    "options": [
      "一个新的 HTTP 服务器",
      "共享该 app 泛型的预绑定 createMiddleware/createHandlers 辅助函数",
      "一种 router 实现",
      "一个 JWT 签名器"
    ],
    "correctIndex": 1,
    "explanation": "工厂让库/作者导出的类型化中间件/handler 与 app 的 Env 保持一致。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "给定：app.get('/echo/:word', (c) => c.text(c.req.param('word'))); GET /echo/hono 返回什么？",
    "options": [
      "响应体 'hono'，状态 200",
      "响应体 'echo'",
      "JSON {\"word\":\"hono\"}",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "param('word') 把片段捕获进文本响应。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "给定：const { word } = c.req.param(); 路由为 /echo/:word/:n，GET /echo/a/3 时该对象是什么？",
    "options": [
      "只有 {\"word\":\"a\"}",
      "['a','3']",
      "没有 key 时为 undefined",
      "{\"word\":\"a\",\"n\":\"3\"}"
    ],
    "correctIndex": 3,
    "explanation": "param() 不带参数时返回所有捕获参数组成的单个对象。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "给定中间件在 next() 前设置 header 且 handler 返回 c.redirect('/x')。预设 header 会怎样？",
    "options": [
      "被丢弃，因为 redirect 会忽略 Context 构建全新响应",
      "改为加到请求上",
      "仍会应用到重定向响应，除非被覆盖",
      "导致重复的 Location"
    ],
    "correctIndex": 2,
    "explanation": "Context 预设的 headers 会合并进辅助函数产生的响应，包括重定向。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "给定：app.use(async (c,next)=>{ await next(); if (c.res.status===200) c.res.headers.append('X-Good','1') })。handler 通过 c.json(...,404) 返回 404 时，X-Good 会怎样？",
    "options": [
      "存在，因为 next() 已完成",
      "不存在，因为状态不是 200",
      "把状态替换为 200",
      "出现在请求上"
    ],
    "correctIndex": 1,
    "explanation": "next() 之后的逻辑可以依据最终的 c.res.status 分支处理。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "给定：实际上上游中间件已经返回了短路响应，handler 还会调用 next() 吗？handler 会运行吗？",
    "options": [
      "不会，短路阻止下游 handler",
      "会，handler 中的 next() 会重新进入",
      "只有 handler 是 GET 时才会",
      "会运行两次"
    ],
    "correctIndex": 0,
    "explanation": "一旦上游不调用 next() 就返回 Response，下游永远不会运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "给定路由 '/items/:id{[0-9]+}'（正则约束，运行在支持它的 router 上），请求 /items/abc 时结果是什么？",
    "options": [
      "以 id='abc' 匹配",
      "以 id 为 undefined 匹配",
      "500 模式错误",
      "不匹配（落入 404/其他路由），因为 'abc' 违反该模式"
    ],
    "correctIndex": 3,
    "explanation": "受限模式的片段必须满足约束才能匹配。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "给定 SmartRouter 回退情形：起初某个模式特性不被 RegExpRouter 支持。SmartRouter 会怎么做？",
    "options": [
      "在启动时拒绝该 app",
      "静默去掉该约束",
      "选择支持该模式的 router（如 LinearRouter），使路由可用",
      "总是崩溃"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter 会尝试不同的 router，使所有受支持的模式仍可用。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "给定：app.get('/dup', h1); app.get('/dup', h2); h1 调用 await next() 且不再返回其他内容。提供响应的 handler 是哪个？",
    "options": [
      "发出 h1 的 undefined 响应",
      "h1 通过 next() 让路后 h2 运行，其响应生效",
      "两个响应体拼接",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "从 handler 调用 next() 会继续到下一个匹配的 handler。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "给定 async handler 先 await 数据库调用再 c.json(data)。并发请求会共享 Context 变量吗？",
    "options": [
      "不会，每个请求都有自己的 Context/变量",
      "会，c.var 是全局的",
      "只有中间件设置了才会共享",
      "Async 会合并 Context"
    ],
    "correctIndex": 0,
    "explanation": "Context 是每请求一份的，因此并发 await 不会相互污染变量。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "给定请求 A 执行 c.set('n', 1)，请求 B 的 handler 在未设置的情况下读取 c.get('n')。结果是什么？",
    "options": [
      "泄漏自 A 的 1",
      "抛出错误",
      "字符串 'n'",
      "B 得到 undefined（请求作用域存储）"
    ],
    "correctIndex": 3,
    "explanation": "变量只存活于每请求的 Context 上。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "给定 header 大小写情况：客户端发送 'x-custom: v'，handler 使用 c.req.header('X-Custom')。结果是什么？",
    "options": [
      "undefined，因为大小写必须完全一致",
      "错误",
      "'v'（header 名不区分大小写）",
      "headers 对象"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers 对名称大小写不敏感地规范化。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "给定 c.req.header('Missing') 缺失时。结果是什么？",
    "options": [
      "保证为空字符串 ''",
      "undefined",
      "null",
      "抛错"
    ],
    "correctIndex": 1,
    "explanation": "缺失的 headers 通过 HonoRequest.header 读回为 undefined。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "给定 POST 请求体已在中间件中被 await c.req.json() 消费，handler 又 await c.req.json()。会怎样？",
    "options": [
      "第二次读取很可能失败/为空，因为流只能消费一次；应改为缓存/校验",
      "两者都会自动得到新解析的副本",
      "Hono 默认总是克隆请求体",
      "handler 得到查询副本"
    ],
    "correctIndex": 0,
    "explanation": "请求体是单次消费的流；validator/中间件应保存解析结果。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "给定在 handler 里手动 await c.req.json() 之前已用 zValidator('json', schema)。推荐的 handler 读取方式是什么？",
    "options": [
      "再次调用 c.req.json()（总是安全）",
      "再次调用 c.req.raw.text()",
      "c.env.body",
      "使用类型化的 c.req.valid('json') 结果，而不是重新解析"
    ],
    "correctIndex": 3,
    "explanation": "Validator 保存了已解析的输入；valid() 可以避免重新读取已被消费的流。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "给定 validator('header', (v,c)=> v['x-token'] ? v : c.json({error:'no token'},401))。缺少该 header 时结果是什么？",
    "options": [
      "200 且 headers 为空",
      "handler 以 undefined 运行",
      "validator 返回的 401 JSON；handler 被跳过",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "header 目标的手动 validator 和其他目标一样会守卫 handler。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "给定 cookie 目标 validator 检查 session cookie 是否存在。c.req.valid('cookie') 包含什么？",
    "options": [
      "Set-Cookie 响应头",
      "校验后供 handler 使用的已解析 cookie 对象",
      "查询参数",
      "自动得到的 JWT payload"
    ],
    "correctIndex": 1,
    "explanation": "Cookie validator 会把 Cookie header 解析为目标值。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "给定 schema z.object({ age: z.number().int() }) 用于没有 coerce 的查询 ?age=30。校验结果如何？",
    "options": [
      "失败（查询值是字符串），除非 schema 做了强制转换/解析",
      "自动通过并得到 number",
      "以错误地标为 number 方式通过字符串（不安全）",
      "对 query 跳过校验"
    ],
    "correctIndex": 0,
    "explanation": "查询字符串以字符串形式到达；在需要数字时使用 z.coerce.number()。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "给定通过 hono validator helper 使用来自 Valibot 的 Standard Schema validator。handler 读取模式是什么？",
    "options": [
      "为每个库提供单独的新 API",
      "Valibot 专属的 c.req.parse()",
      "没有类型",
      "与其它 validator 相同的 c.req.valid(target) 模式"
    ],
    "correctIndex": 3,
    "explanation": "Standard Schema 的统一性意味着面向 Hono 的集成模式只有一种。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "给定 hc client 的 POST 传入 { json: { name: 123 } }，而 schema 期望字符串 name。编译期结果是什么？",
    "options": [
      "运行时静默转为字符串",
      "客户端改为发送 query",
      "客户端调用处出现类型错误（且绕过检查时服务端会返回 400）",
      "任何地方都不检查"
    ],
    "correctIndex": 2,
    "explanation": "RPC 推断会在编译期对照 schema 检查参数类型。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "给定概念上带 param 的 hc GET 客户端调用：client.users[':id'].$get({ param: { id: '5' } }) 以何处为目标？",
    "options": [
      "GET /users/:id 字面路径",
      "GET /users/5（替换路径参数）",
      "查询 ?id=5",
      "JSON 请求体 {id:'5'}"
    ],
    "correctIndex": 1,
    "explanation": "RPC 客户端会把 param 参数编码进 URL 路径片段。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "给定服务端 handler 只返回 c.json({ id: '1' }, 201)。hc 对 200 的类型化成功分支怎样？",
    "options": [
      "没有 200 成功形状；推断会专门化到 201 响应",
      "默认存在 200 形状",
      "201 被当作错误（暂不论 ok=false 的语义）",
      "成功类型是 any"
    ],
    "correctIndex": 0,
    "explanation": "按状态区分的 c.json 返回会喂给 hc 的判别式响应类型。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "给定 monorepo 中客户端 tsconfig strict:false，而服务端 strict:true。对 RPC 指南有什么影响？",
    "options": [
      "毫无影响",
      "服务端运行时拒绝客户端",
      "类型故意安全地成为 any",
      "类型推断可能退化/不匹配；建议两边都开启 strict"
    ],
    "correctIndex": 3,
    "explanation": "严格程度差异会削弱跨包的字面推断。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "给定客户端 bundle 构建中 import type { AppType } from '../../server'。服务端 handler 代码会被包含吗？",
    "options": [
      "会，整个服务端被打包",
      "只打包路由",
      "不会，仅类型导入在编译时被擦除",
      "导入会在客户端运行 validator"
    ],
    "correctIndex": 2,
    "explanation": "import type 不向客户端 bundle 带入任何运行时内容。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "给定用 jwt 中间件期望来自测试 env 的 HS256 secret 发起 app.request('/protected', { headers: { Authorization: 'Bearer good' } })。需要怎样设置？",
    "options": [
      "自动使用真实的生产 secret",
      "在模拟 env（第 3 个参数）中传入 secret，或用测试 secret 配置中间件以便验证通过",
      "需要一个正在监听的服务器",
      "在 handler 中签名 token"
    ],
    "correctIndex": 1,
    "explanation": "测试应通过 env/中间件选项注入确定性的 secret。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "jwt"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "给定测试断言 (await app.request('/x')).status === 201 对应创建路由。该测试中 JSON POST 缺少 Content-Type 很可能导致什么？",
    "options": [
      "得到 400/校验失败而非 201，暴露测试设置 bug",
      "无论如何都 201，因为解析忽略 content type",
      "测试运行器崩溃 500",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "在测试中和真实的 fetch 调用中一样，JSON 目标解析都需要正确的 header。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "给定 testClient 调用对 422 返回 ok 为 false 的 res。类型化地读取错误的方式是什么？",
    "options": [
      "await res.json() 总按成功类型读取",
      "假定会抛错",
      "读取 c.var",
      "按 res.ok/status 分支，然后按服务端返回类型读取错误 JSON"
    ],
    "correctIndex": 3,
    "explanation": "RPC 的联合类型将成功/错误响应分开，以便安全收窄。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "给定传给 app.request 的假 env 缺少 handler 期望的 KV binding（c.env.KV.get）时，handler 会怎样？",
    "options": [
      "Hono 自动创建 KV",
      "返回空字符串",
      "抛出 TypeError，由 onError 捕获为 500，除非测试提供存根 binding",
      "跳过 handler"
    ],
    "correctIndex": 2,
    "explanation": "Handler 假定 binding 存在；测试必须打桩所用到的 env 形状。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "给定错误 handler：app.onError((err,c)=> c.json({ message: err.message }, 500))。handler 抛出 HTTPException(400,'bad input') 时，无条件的自定义 handler 会怎样？",
    "options": [
      "HTTPException 状态总能穿过自定义 handler 保留",
      "强制变成 500 形状，除非 handler 区分 HTTPException（尊重 err.status）",
      "自定义 handler 对 HTTPException 被绕过",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "自定义 onError 必须自己尊重 HTTPException，例如用 getResponse()/status，否则会掩盖 4xx 语义。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "给定 onError: (err,c)=> err.getResponse() 处理 HTTPException(403,{message:'No'})。客户端得到什么？",
    "options": [
      "由该异常定义的 403 响应",
      "通用的 500",
      "200 回显",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "getResponse 会渲染异常自身的状态/响应体/headers。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "给定在无 onError 的默认处理下抛出普通 Error('db down')。客户端看到什么？",
    "options": [
      "以 200 返回错误消息",
      "404",
      "堆栈跟踪 HTML",
      "500 响应（默认不会安全地回显细节）"
    ],
    "correctIndex": 3,
    "explanation": "未被处理器捕获的错误在自定义错误处理之外会变成通用 500。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "给定 notFound 返回 c.json({error:'missing'},404) 且 RPC client 命中未知路由时，客户端收到什么？",
    "options": [
      "运行时编译错误",
      "被抛出的 TypeError",
      "可通过响应读取的 404 JSON（暂不论编译期路由缺失）",
      "重定向"
    ],
    "correctIndex": 2,
    "explanation": "在类型化客户端之下，未知 URL 仍是运行时的 HTTP 结果。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "给定带 Access-Control-Request-Method: POST 的 cors 预检 OPTIONS，且只注册了 cors() 而没有 app.options 路由时，由谁处理？",
    "options": [
      "因为没有 OPTIONS 路由而返回 404",
      "CORS 中间件在路由前短路处理预检",
      "POST handler 运行",
      "GET 的 handler 运行"
    ],
    "correctIndex": 1,
    "explanation": "CORS 中间件会为已配置的 origin 自行回答预检。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "给定 cors({ origin: ['https://a.example','https://b.example'] }) 且请求来自 b.example。Allow-Origin 是什么？",
    "options": [
      "若被允许则回显 https://b.example",
      "总是 '*'",
      "不管请求 origin 如何都用数组第一个条目",
      "缺失"
    ],
    "correctIndex": 0,
    "explanation": "数组 origin 会反射匹配的请求 origin。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "给定 secureHeaders({ contentSecurityPolicy: \"default-src 'self'\" })。响应的 CSP header 是什么？",
    "options": [
      "没有 CSP，因为该选项禁用了全部",
      "总是发送两个冲突的 CSP header",
      "Set-Cookie",
      "已配置的 CSP 值（覆盖/合并默认包）"
    ],
    "correctIndex": 3,
    "explanation": "逐 header 的选项可自定义默认的安全头包。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "给定向期望正确密码的 basicAuth 发送 Authorization Basic base64('user:wrong')。结果是什么？",
    "options": [
      "200",
      "403 并带 payload",
      "401（verify 回调返回 false）",
      "永久锁定"
    ],
    "correctIndex": 2,
    "explanation": "Basic 认证按每个请求无状态地拒绝不匹配的凭据。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "给定 bearer token 只放在非 Authorization 的自定义 header 中。bearerAuth 默认读取什么？",
    "options": [
      "任何包含该 token 的 header",
      "默认读取 Authorization: Bearer，因此只用自定义 header 会失败，除非另行配置",
      "自动读取 Cookie",
      "查询 token"
    ],
    "correctIndex": 1,
    "explanation": "Bearer 的惯例以 Authorization header 为中心。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "给定 jwt({ secret, alg: 'HS256' }) 但 token 是用私钥以 RS256 签名的。验证会怎样？",
    "options": [
      "算法/签名检查失败；不要接受算法混淆",
      "因为 secret 能验证任何算法而通过",
      "自动升级到 RS256",
      "handler 无论如何都能收到 payload"
    ],
    "correctIndex": 0,
    "explanation": "固定 alg 可以防止算法混淆式的接受。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "给定登录 handler 签发 token 后客户端通过 setCookie 存入 httpOnly cookie。后续 jwt cookie 配置读取什么？",
    "options": [
      "总是查询字符串",
      "服务端的 LocalStorage",
      "c.env cookie",
      "设置了 cookie 选项时，由 jwt 中间件验证已命名的 cookie token"
    ],
    "correctIndex": 3,
    "explanation": "基于 cookie 的 JWT 流程把登录时的 setCookie 与 jwt 的 cookie 验证组合起来。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "给定未设置 httpOnly 的 session cookie。风险是什么？",
    "options": [
      "浏览器永不发送该 cookie",
      "服务端无法解析它",
      "JavaScript/XSS 可以读取该 cookie，削弱 session 的抗窃取能力",
      "它会静默变成 JWT"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly 可阻止脚本访问 session cookie，作为纵深防御。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "给定 SameSite=Strict 的 session cookie 用于跨站顶级 POST 回调。浏览器行为是什么？",
    "options": [
      "总是发送",
      "跨站 POST 时扣留该 cookie，需要它的流程必须相应设计",
      "被 Hono 服务端阻止",
      "转为 Bearer"
    ],
    "correctIndex": 1,
    "explanation": "SameSite 约束浏览器的发送行为，是 CSRF/session 设计的关键杠杆。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "给定流式 handler 缓慢写入 chunks，且 logger 中间件最先注册。logger 记录的耗时是什么？",
    "options": [
      "反映完成的流式响应耗时（包裹语义）",
      "只在保证 200 的情况下在第一个 chunk 前记录",
      "跳过流式路由",
      "默认逐 chunk 记录"
    ],
    "correctIndex": 0,
    "explanation": "外层中间件会度量到下游响应完成为止。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "给定 handler 不用 helper 直接返回 ReadableStream 响应（new Response(stream)）。中间件在 next() 之后修改 header 还可能吗？",
    "options": [
      "响应体是流后就不可能了",
      "必须改为返回 c.text",
      "headers 在 handler 返回、中间件恢复之前就已冻结",
      "仍可通过上游中间件在 next() 之后对 c.res.headers 追加实现"
    ],
    "correctIndex": 3,
    "explanation": "中间件会在下游返回 Response 对象后恢复，与响应体是否为流无关。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "给定 fetch 客户端在 SSE 中途断开。服务端执行器正等待长时的 queue.pop() 时应该怎么做？",
    "options": [
      "无限继续 pop",
      "调用 process.exit",
      "与 abort signal 竞速，使其退出并取消订阅，而不是永远挂起",
      "向客户端抛出 HTTPException"
    ],
    "correctIndex": 2,
    "explanation": "感知 abort 的生产者会在断开时清理订阅。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "给定 new Hono().get('/a', ...).get('/b', ...) 赋给 const app 但未导出类型。hc<typeof app> 的基础为 '/api' 时，调用路径是什么？",
    "options": [
      "忽略基础 URL 的 '/a'",
      "由基础加上路由路径解析出的 '/api/a' 和 '/api/b'",
      "丢弃服务端源根路径",
      "保证出现双斜杠导致无效"
    ],
    "correctIndex": 1,
    "explanation": "hc 会在运行时把 base URL 与路由路径拼接起来。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "给定路由 '/orgs/:orgId/users/:userId'，handler 的 param 对象 key 是哪些？",
    "options": [
      "{ orgId, userId }，来自模式的字面名称",
      "{ org, user }",
      "{ '0':..., '1':... }",
      "查询风格的命名"
    ],
    "correctIndex": 0,
    "explanation": "多参数模式会暴露每个已声明的名称。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "给定 app.use('*', middleware) 风格的全局注册（在支持该模式时）。范围是什么？",
    "options": [
      "只有字面路径 '*'",
      "只有静态文件",
      "没有任何路由",
      "所有路由（兜底模式）"
    ],
    "correctIndex": 3,
    "explanation": "兜底的中间件模式适用于整个 app。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "给定使用 createFactory 导出 handler：const { createHandlers } = createFactory<Env>(); createHandlers(...)。好处是什么？",
    "options": [
      "运行时的路由注册魔法",
      "自动校验",
      "handler 按 Env 类型化，无需每个文件都重建 app 泛型",
      "服务器启动"
    ],
    "correctIndex": 2,
    "explanation": "工厂集中了 handler/中间件模块的 Env 类型化。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "给定在开发中 PrettyJSON 与 c.json 一起使用时，线上传输是带缩进的 JSON；生产建议是什么？",
    "options": [
      "API 总是开启美化",
      "省略美化打印以得到紧凑的 payload/带宽",
      "它会校验输出",
      "它会压缩"
    ],
    "correctIndex": 1,
    "explanation": "美化 JSON 是可读性辅助，不是生产默认的必需品。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "给定语言协商 helper 读取 Accept-Language。handler 从何处本地化？",
    "options": [
      "helper/中间件提供的已协商语言值或已解析列表",
      "隐含的路径参数",
      "总是 JWT claim",
      "总是 c.env"
    ],
    "correctIndex": 0,
    "explanation": "语言 helper 会解析浏览器偏好以作本地化选择。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "给定关于 Workers 资产/静态设置的困惑：只导出默认 app、没有静态 handler，GET /favicon.ico 时结果是什么？",
    "options": [
      "Hono 在 Workers 上自动提供 ./public",
      "Node fs 读取文件",
      "路由 /* 自动提供文件",
      "若未配置 Workers assets/静态集成，则为 404/notFound"
    ],
    "correctIndex": 3,
    "explanation": "静态服务取决于平台/adapter，而不是 Workers 上 Hono 核心的魔法。",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "当 /users/new 和 /users/:id 都可能匹配对 /users/new 的请求时，哪一个处理函数运行？",
    "options": [
      "运行匹配 :id 的处理函数，因为参数优先检查",
      "都不运行；Hono 会抛出路由冲突错误",
      "运行静态的 /users/new 处理函数，因为字面片段比参数更具体",
      "运行后注册的那个处理函数，与路径模式无关"
    ],
    "correctIndex": 2,
    "explanation": "路由器优先选择更具体的静态片段而非命名参数，因此对于该确切路径，/users/new 获胜。:id 处理函数仍然服务于 /users/42 之类的值。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "处理函数结束时，用 c.set('key', value) 存储的值会怎样？",
    "options": [
      "它们保存在全局映射中，伴随应用进程的整个生命周期",
      "它们随每次请求专属的 Context 一起被丢弃，不会与下一个请求共享",
      "它们会自动写入 Cookie",
      "它们默认存储在 session adapter 中"
    ],
    "correctIndex": 1,
    "explanation": "Context 变量只在一次请求/响应周期内有效。下一个请求会得到全新的 Context，因此 c.set 不会在并发或连续请求之间泄漏数据。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "为什么不需要读取请求体的中间件应避免用 await c.req.json() 或 c.req.text() 读取它？",
    "options": [
      "读取请求体会让 Hono 切换到 HTTP/2",
      "只要存在任何中间件，验证器就拒绝运行",
      "它会自动压缩响应",
      "请求体流通常只能消费一次，因此下游处理函数或验证器随后可能会看到空的或已被打乱的请求体"
    ],
    "correctIndex": 3,
    "explanation": "原始 Fetch 请求体是一次性流。如果中间件在没有缓存的情况下消费它，后面也需要解析请求体的验证器和处理函数可能会得不到数据。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Hono 的处理函数必须是 async 函数吗？",
    "options": [
      "是，处理函数必须始终返回 Promise",
      "不是，同步处理函数返回 Response（例如通过 c.text()）即可；只有处理函数需要 await 某些操作时才需要 async",
      "同步处理函数会被 RegExpRouter 拒绝",
      "只有中间件可以是同步的"
    ],
    "correctIndex": 1,
    "explanation": "Hono 处理函数接收 Context 并返回 Response。返回 c.json(...) 或 c.text(...) 的普通同步函数是有效的；async/await 用于执行异步工作的处理函数。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "处理函数如何分别读取完整的请求 URL 和路径名？",
    "options": [
      "c.req.url 给出完整 URL，c.req.path 给出路径名",
      "c.req.rawPath() 给出 URL，c.req.url 只给出查询字符串",
      "只有 c.req.query() 能暴露 URL",
      "完整 URL 只能通过 c.env 获取"
    ],
    "correctIndex": 0,
    "explanation": "HonoRequest 提供 url 表示完整 URL（包括查询字符串），path 表示路径名部分，这便于记录日志和进行路径检查，无需手动解析。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "在 zValidator 的 hook 中，结果参数的 success 属性告诉你什么？",
    "options": [
      "hook 函数本身是否抛出了异常",
      "数据库写入是否成功",
      "模式解析是否成功，从而你可以根据 result.data 与 result.error 分支处理并返回自定义响应",
      "客户端是否已通过身份验证"
    ],
    "correctIndex": 2,
    "explanation": "hook 接收的是 Standard Schema 的结果：成功时得到已解析的数据，失败时得到错误，你可以将其转换为自定义状态码和响应体，而不是默认的失败响应。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "RPC 客户端上的 hc 的 $url 方法有什么用途？",
    "options": [
      "它在不发送请求的情况下为某条路由构建请求 URL，适用于链接、重定向或调试",
      "它向服务器上传文件",
      "它从服务器删除该路由",
      "它返回服务器的 OpenAPI 文档"
    ],
    "correctIndex": 0,
    "explanation": "$url 纯粹在客户端把带类型的路径（包括参数）组合成 URL 字符串。它不执行 fetch，因此适合生成链接或共享规范地址。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "为什么从服务器模块 `import type { AppType }` 不会把服务器处理函数代码拉入客户端打包结果？",
    "options": [
      "仅类型导入会在编译时被擦除，因此只使用类型信息，不会生成任何服务器代码",
      "appType 导入会在运行时从 CDN 懒加载",
      "打包器始终会把类型导入内联为 JavaScript",
      "Hono 会把类型导入重写为 fetch 调用"
    ],
    "correctIndex": 3,
    "explanation": "仅类型导入只供编译器使用，会从生成的 JavaScript 中擦除。hc 客户端在运行时只执行 fetch 调用，因此服务器处理函数实现永远不会被打包进客户端代码。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "401 响应应带哪个头来请求 Bearer 凭据？",
    "options": [
      "WWW-Authenticate: Bearer realm=\"api\"（或类似值），告诉客户端哪种身份验证方案失败了",
      "强制新建 session 的 Set-Cookie",
      "只允许 GET、POST 的 Allow: GET, POST",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 0,
    "explanation": "符合 RFC 风格的 401 挑战应包含 WWW-Authenticate，让客户端和浏览器知道预期的方案。它是对状态码的补充；它本身并不能让任何人通过身份验证。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "为什么 JWT 验证必须使用服务器上配置的算法和密钥，而不能信任令牌头中命名的 alg？",
    "options": [
      "因为头是 base64url 编码的 JSON，因此“已加密”",
      "因为令牌从不携带 alg 字段",
      "必须防止算法混淆（例如把已签名令牌改成 alg none，或非对称/对称算法不匹配），不能让攻击者选择验证方法",
      "因为 alg 缺失时 Hono 会忽略签名"
    ],
    "correctIndex": 2,
    "explanation": "服务器自行决定接受哪些算法，并用自己的密钥/私钥验证签名。信任攻击者可控的 alg 头是经典的 JWT 算法混淆漏洞。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "CORS 的 exposeHeaders 选项控制什么？",
    "options": [
      "服务器接受哪些请求头",
      "通过 Access-Control-Expose-Headers，浏览器允许跨源响应上的 JavaScript 暴露哪些响应头",
      "哪些来源可以发送 Cookie",
      "预检缓存条目的最长有效期"
    ],
    "correctIndex": 1,
    "explanation": "默认情况下，跨源 JavaScript 只能读取少量简单的响应头。exposeHeaders 列出额外的响应头名称（例如自定义的分页总数），浏览器可以将这些头暴露给脚本。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "当客户端没有发送某个 Cookie 时，getCookie(c, 'name') 返回什么？",
    "options": [
      "可以安全地用作 session id 的空字符串",
      "抛出 TypeError，需要 onError 处理",
      "undefined，因此处理函数应把缺失的 Cookie 当作不存在，而不是当作已存在的空值",
      "字面字符串 'undefined'"
    ],
    "correctIndex": 2,
    "explanation": "Cookie helper 对不存在的 Cookie 返回 undefined。Session 代码在使用或比较该值之前必须检查这种情况。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "用 streamSSE 写 SSE 时，writeSSE({ event, id, data }) 会在线路上写入什么？",
    "options": [
      "把这些字段作为 HTTP 头的 JSON 响应体",
      "处理函数返回前什么都不写，返回后发一个 JSON 响应",
      "每个事件后都终止流的响应头",
      "命名的 SSE 字段（event:、id:、data:），格式化为该事件的一个 text/event-stream 数据块"
    ],
    "correctIndex": 3,
    "explanation": "writeSSE 把字段序列化为服务器发送事件的文本格式，让 EventSource 客户端能按事件名分发，并追踪最后一个事件 id 以便重连。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Node adapter 的 serveStatic helper 需要什么才能提供文件？",
    "options": [
      "一个 root/文件系统配置来告诉它文件所在位置，因为 Hono 核心自身没有文件系统访问能力",
      "c.env 中的 JWT 密钥",
      "一个 RegExpRouter 实例",
      "允许浏览器调用 app.request 的权限"
    ],
    "correctIndex": 0,
    "explanation": "提供静态文件是 adapter 层面的职责：Node helper 把 URL 映射到已配置根目录下的文件。Hono 核心只负责路由；它本身不读取磁盘。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Hono 那批小而可组合的内置中间件包（logger、cors、etag 等）有什么意义？",
    "options": [
      "它们取代了任何应用代码的必要性",
      "即使从未注册它们也会全部运行",
      "它们让你只选用需要的行为（保持打包结果小巧），而不是导入一个庞大的框架核心",
      "它们由 RPC 客户端提供，而不是服务器"
    ],
    "correctIndex": 2,
    "explanation": "每个 helper 都是一小段可显式注册的中间件。这样核心保持精简，也不会为应用未使用的功能付出打包/运行时成本。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "当子应用定义了 '/' 或 '/items' 时，app.route('/api', subApp) 如何拼接路径？",
    "options": [
      "子应用的路径被追加到前缀下，子应用中的 '/' 服务于挂载点本身（/api）",
      "除非子应用也调用 basePath，否则会忽略前缀",
      "路径会按字面拼接成双斜杠",
      "合并后只保留子应用的根路由"
    ],
    "correctIndex": 0,
    "explanation": "app.route 把子应用挂载到给定前缀下：它的 '/' 变成前缀路径，'/items' 变成 '/api/items'。模块由此组合，无需重复写前缀。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "ETag 如何帮助重复的 GET 请求节省带宽？",
    "options": [
      "它用 gzip 压缩请求体",
      "它把响应体存入 IndexedDB",
      "客户端用存储的标签发送 If-None-Match，当标签仍匹配时服务器可返回无响应体的 304 Not Modified",
      "它在所有情况下自动设置远期 Cache-Control"
    ],
    "correctIndex": 2,
    "explanation": "etag 中间件根据响应体给响应打上标签。在 If-None-Match 匹配时服务器回复 304，不再重发载荷。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "在 Hono JSX 中，小写标签和大写标识符有什么区别？",
    "options": [
      "大写名称被当作 HTML 元素，小写名称被当作组件",
      "两者相同；JSX 中大小写从不重要",
      "小写名称成为原生 HTML 元素，大写标识符则被当作组件（以 props 调用渲染的函数/类式渲染器）",
      "大写名称只是 CSS 类"
    ],
    "correctIndex": 2,
    "explanation": "与 JSX 的一般规则一样，<div> 是原生元素，<Widget> 是组件引用。Hono 的 JSX runtime 通过 c.html 渲染时，会把两者都在服务器端转为 HTML。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "在 app.request('/path', init) 中，第二个参数是什么，其默认请求方法是什么？",
    "options": [
      "要合并的完整 Hono 应用；默认方法是 POST",
      "一个 RequestInit 对象；省略时方法默认是 GET",
      "一个 Cookie 值；方法默认是 DELETE",
      "一个环境对象；方法默认是 PUT"
    ],
    "correctIndex": 1,
    "explanation": "app.request(path, init) 模仿 fetch 的 RequestInit：按需提供 method、headers 和 body。完全省略 init 时执行 GET，适合简单的路由测试。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "HTTPException 如何在保留自身状态码的同时携带完全自定义的 Response 响应体？",
    "options": [
      "构造异常时传入 { res: new Response(...) }（或一个 Response），使 getResponse()/默认处理使用该响应",
      "抛异常后设置 c.status(500)；异常会被吞掉",
      "从验证器 hook 中返回异常",
      "把响应体挂到 c.env 上"
    ],
    "correctIndex": 0,
    "explanation": "HTTPException 接受 res 选项；存在该选项时，发送的就是那个 Response（仍受异常状态处理约束），让你可以为错误发送 HTML 或问题形状的响应体。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "new Hono().basePath('/api') 改变了该应用上注册的路由的什么？",
    "options": [
      "它让你不再需要 app.route 挂载",
      "它给该应用后续定义的路由加上 /api 前缀，处理函数无需重复写前缀",
      "它把服务器端口改成 8080",
      "它会自动添加 CORS 中间件"
    ],
    "correctIndex": 1,
    "explanation": "basePath 为该应用实例设置前缀：之后 app.get('/items') 将服务 /api/items。大型多模块应用通常更偏好 app.route 挂载，但 basePath 是单个应用的快捷做法。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "c.req（HonoRequest）与 c.req.raw 有什么区别？",
    "options": [
      "c.req.raw 是已解析的 JSON 请求体；c.req 是路径",
      "c.req 是一个 Response；c.req.raw 是一个 Request",
      "c.req.path 返回原始流，c.req.raw 返回请求头",
      "c.req 是 Hono 的封装（param/query/header helper、valid()）；c.req.raw 是底层的标准 Request 对象"
    ],
    "correctIndex": 3,
    "explanation": "HonoRequest 在 Fetch Request 之上提供便捷的访问器。当 helper 不够用时，降到 .raw 就能拿到原生 Request（其请求体流、clone()、signal 等）。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Hono 中间件执行的“洋葱”形态是什么？",
    "options": [
      "中间件只按注册顺序的逆序运行",
      "所有中间件都在路由前运行，之后不运行任何中间件",
      "每个中间件可以在 await next() 之前做工作，然后下游中间件/处理函数运行，接着中间件在 await next() 之后恢复并做工作",
      "中间件由客户端而不是服务器执行"
    ],
    "correctIndex": 2,
    "explanation": "await next() 是枢纽：它之前的代码在进入时运行，下游接着运行，它之后的代码在返回的路上运行，因此后面的中间件仍可修饰响应。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "异步箭头函数处理函数等待一次数据库调用后返回 c.json(rows)，可以吗？",
    "options": [
      "不可以，在处理函数内 await 需要改用回调",
      "可以；Hono 会在定型 Response 前等待处理函数的 Promise，这是 I/O 密集型处理函数的正常写法",
      "异步处理函数只能在 Node.js 上运行，不能在 Workers 上运行",
      "异步处理函数仍须手动调用 c.res.send()"
    ],
    "correctIndex": 1,
    "explanation": "处理函数可以是同步或异步；Hono 会把返回的 Promise 解析为 Response。在异步处理函数中做数据库和 fetch 工作是所有受支持运行时上的标准用法。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "什么时候处理函数应当用 c.req.text() 而不是 c.req.json() 读取请求体？",
    "options": [
      "从不应该用；text() 只用于 SSE",
      "只用于没有请求体的 GET 请求",
      "text() 会把请求体 base64 编码用于 JWT",
      "当载荷是纯文本或表单样式数据而非 JSON 时，这样能拿到原始字符串而不会遇到 JSON 解析错误"
    ],
    "correctIndex": 3,
    "explanation": "json() 会解析，遇到非 JSON 就抛错。text() 返回解码后的字符串，适用于 webhook 载荷、纯文本提交，或你打算自行解析/哈希的请求体。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "当没有中间件为本次请求设置某个键时，c.get('key') 返回什么？",
    "options": [
      "undefined，表示该值从未为本次请求存储",
      "字符串 'undefined'",
      "一个空的 Hono 应用",
      "除非 Variables 声明了该键，否则会抛错"
    ],
    "correctIndex": 0,
    "explanation": "运行时未设置的变量读回为 undefined，即使 Variables 类型承诺了某种形状。处理函数仍须保护那些依赖较早中间件已运行的值。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "在 Hono 中，app.use('/api/*', mw) 与 app.use(mw) 有何区别？",
    "options": [
      "路径形式只为匹配的路径注册中间件，无参形式则适用于每条路由",
      "两者相同；路径对中间件被忽略",
      "路径形式只在处理函数运行之后才应用",
      "无参形式会把中间件注册成路由处理函数"
    ],
    "correctIndex": 0,
    "explanation": "按路径范围限定的中间件只在请求路径匹配其模式时才参与。全局的 app.use(mw) 适用于整个应用，因此限范围是让身份验证或日志不覆盖公开路由的方式。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "与中间件相比，终端路由处理函数接收什么参数？",
    "options": [
      "处理函数接收 (c, next)，必须调用 next() 才能结束",
      "处理函数只接收 Context；next 回调是中间件用来委派下游的概念",
      "处理函数接收原始的 Node req/res 对",
      "处理函数不接收任何参数，而是读取全局 Context"
    ],
    "correctIndex": 1,
    "explanation": "处理函数的职责是产生 Response，因此其签名本质上就是 (c)。中间件额外接收 next，以便在自身工作前后调用链的其余部分。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "c.req.query() 不带参数调用时返回什么？",
    "options": [
      "完整的 URL 字符串",
      "始终为 undefined",
      "包含所有查询参数的对象（每个键的第一个值）",
      "把查询回显出来的 Response"
    ],
    "correctIndex": 2,
    "explanation": "不带键时，query() 返回整个已解析的查询对象，便于记录日志或转发。重复键重要时用 queries(key)，单个值用 query(key)。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "如果 Zod 模式对查询值使用 z.coerce.number()，处理函数通过 c.req.valid('query') 看到的是什么？",
    "options": [
      "原始字符串，因为验证器从不改变值",
      "数字，因为强制转换在解析期间把查询字符串转换了，然后处理函数才读取它",
      "仍看到字符串，只是 TypeScript 在说谎",
      "除非客户端发送 JSON，否则该值被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "查询和参数值以字符串形式到达；coerce 在模式中转换它们。处理函数随后通过 valid() 读取已转换的、带类型的值，而不是线上的原始字符串。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "hc 客户端如何把像 client.posts.$post 这样的 RPC 方法名映射到一次 HTTP 调用？",
    "options": [
      "$post 对从服务器应用类型推断出的 /posts 路由执行 POST",
      "$post 始终发送 GET，因为 $ 方法都是只读的",
      "$post 对该路由打开 WebSocket",
      "$ 后缀被忽略，方法来自 JSON 请求体"
    ],
    "correctIndex": 0,
    "explanation": "以 $ 开头的动词对应 HTTP 方法：$get、$post、$put、$delete 等向相应的带类型路由发出请求，并返回 Response 形状的结果。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "hono/factory 的 createMiddleware<E>() 比普通的 (c, next) => {} 函数多提供了什么？",
    "options": [
      "它把中间件自动转换为路由处理函数",
      "运行时什么都不多；它为中间件的类型标注 Env（Variables/Bindings），使 c.get/c.set/c.env 得到检查",
      "它把中间件全局注册到每个应用上",
      "它禁用中间件内部的 TypeScript 严格检查"
    ],
    "correctIndex": 1,
    "explanation": "createMiddleware 是类型 helper：构建中间件时提供一次 Env，内部的 Context 类型便正确，各使用处无需强制转换。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "在 Hono 中，basicAuth 的 verify 回调会收到什么？",
    "options": [
      "原始的 Authorization 头和一个 Response",
      "数据库中存储的、仅哈希后的密码",
      "从 Basic 凭据解码出的用户名和密码，外加 Context，并返回是否接受",
      "一个 JWT 和已配置的密钥"
    ],
    "correctIndex": 2,
    "explanation": "basicAuth 解码 'Basic base64(user:pass)'，并把接受/拒绝的决定委派给你的 verify 回调（username、password、c）。返回 false 会产生 401 挑战。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Hono 的 jwt 中间件处理的 JWT 载荷中通常有哪些数据？",
    "options": [
      "sub、exp、iss 等标准声明，加上你签名时加入的自定义声明，验证后可通过 c.get('jwtPayload') 读取",
      "服务器的签名私钥",
      "加密的请求体",
      "仅密码的 HMAC"
    ],
    "correctIndex": 0,
    "explanation": "载荷是经签名（非加密）的 JSON 声明。jwt 中间件验证签名和过期后，处理函数从 jwtPayload 读取 sub 之类的声明。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "CORS 的 maxAge 选项控制什么？",
    "options": [
      "浏览器可以缓存预检结果（Access-Control-Max-Age）多长时间，然后再重新询问",
      "响应体的最大大小",
      "JWT 的有效时长",
      "etag 值的生命周期"
    ],
    "correctIndex": 0,
    "explanation": "maxAge 告诉浏览器可复用成功预检结果多长时间，从而减少 OPTIONS 往返。数值过大可能让过期权限保留比预期更久。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "用 deleteCookie 使 Cookie 过期时，为什么路径应与设置它时使用的路径一致？",
    "options": [
      "浏览器以名称+路径（以及域）为 Cookie 的键，因此路径不同的已过期 Cookie 可能不会删除原 Cookie",
      "deleteCookie 完全忽略属性",
      "路径仅对安全 Cookie 重要",
      "路径不一致会把 Cookie 变成 session Cookie"
    ],
    "correctIndex": 0,
    "explanation": "删除的方式是发送名称/路径/域相同的 Cookie 并带过期日期。如果退出时的路径与登录时的路径不同，浏览器会保留另一个仍然有效的 Cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Hono 的流式 helper 中 onAbort 回调有什么用途？",
    "options": [
      "出错后自动重启流",
      "在客户端断开时收到通知，让生产者可以停止生成事件并清理",
      "发送前压缩每个数据块",
      "设置 SSE 心跳间隔"
    ],
    "correctIndex": 1,
    "explanation": "流比初始响应存活得更久，因此检测断开很重要：onAbort 让你取消定时器、从队列退订，并停止做无人接收的工作。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "要让 Node.js 这类非 Web 标准运行时运行 Hono 应用，adapter 必须提供什么？",
    "options": [
      "一座桥梁：从运行时的原生请求创建标准 Request 对象，调用 app.fetch，再把返回的 Response 原生写回",
      "把每个处理函数重写成 Express 中间件",
      "浏览器 DOM 实现",
      "替换 hono/jsx 的自有 JSX runtime"
    ],
    "correctIndex": 0,
    "explanation": "Hono 应用使用 Fetch 的 Request/Response。@hono/node-server（及类似 adapter）在 Node 的 http req/res 与这些标准对象之间转换，中间调用 app.fetch。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "基于 Web 标准构建为什么能让同一个 Hono 应用在 Workers、Bun、Deno 和 Node adapter 之间可移植？",
    "options": [
      "因为这些运行时都实现了兼容的 fetch Request/Response 处理，供 app.fetch 使用",
      "因为 Hono 在启动时为每个运行时自行转译",
      "因为处理函数到处使用运行时专属的全局变量",
      "因为 RPC 客户端在每个运行时都内嵌了服务器"
    ],
    "correctIndex": 0,
    "explanation": "可移植性来自共享接口：只要运行时能给 app.fetch 一个 Request 并接受一个 Response，相同的路由就能在那里运行。adapter 只补运行时缺少原生服务器的空缺。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "用 app.route 挂载的子应用有自己的 app.use 中间件时，该中间件影响哪些请求？",
    "options": [
      "整个组合应用的每条路由",
      "只有该子应用路由处理的请求（在其挂载前缀之下）",
      "只有精确命中挂载路径且没有尾随片段的请求",
      "没有请求；子应用中间件在合并时被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "挂载把子应用作为一个整体保留：它的中间件为前缀下的自有路由运行，这正是 /admin 之类模块把身份验证局限于自身内部的方式。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "为什么对已通过身份验证的、按用户定制的 GET 端点一概使用响应缓存很危险？",
    "options": [
      "跨用户共享的缓存键可能把一个用户的私有响应服务给另一个用户，除非排除带凭据的响应或正确键控",
      "缓存会禁用该路由的 TypeScript 类型推断",
      "第一次缓存命中后 ETag 就失效",
      "缓存中间件会自动让用户退出登录"
    ],
    "correctIndex": 0,
    "explanation": "仅以 URL 键控的缓存不知道它存的是谁的数据。个性化响应需要 Vary/与授权相关的处理，或者根本不缓存。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "JSX fragment（<>...</>）在 Hono 服务器渲染中做什么？",
    "options": [
      "它在输出中创建一个 <fragment> HTML 元素",
      "它分组同级元素，但不输出自身的包裹元素",
      "它在客户端懒加载子元素",
      "它仅在 hono/jsx/dom 中有效，在服务器上从不有效"
    ],
    "correctIndex": 1,
    "explanation": "Fragment 让组件返回多个同级元素而无需虚构一个包裹 div，由此在用组件拼装布局时保持输出 HTML 干净。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "对于许多路由，testClient(app) 相比手写的 app.request 调用有何优势？",
    "options": [
      "它在随机端口启动真实 HTTP 服务器",
      "它按设计跳过验证中间件",
      "它提供与生产环境相同的带类型 RPC 风格客户端，因此测试调用得到路由/输入/输出推断",
      "它只适用于 GET 路由"
    ],
    "correctIndex": 2,
    "explanation": "testClient 构建携带应用类型的进程内客户端，因此拼错的路径或错误的载荷形状在测试中会在编译时失败，正如对 hc 用户一样。",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "为什么自定义 onError 通常应先对 HTTPException 特殊处理，而不是把一切格式化为 500？",
    "options": [
      "HTTPException 是数据库错误的子类",
      "onError 从不会收到 HTTPException 实例",
      "有意抛出的 HTTPException 携带预期的状态码（400、403、404 等），一概 500 的格式化会掩盖它们",
      "自定义 onError 处理函数被禁止读取 err.status"
    ],
    "correctIndex": 2,
    "explanation": "抛出 HTTPException 是带有选定状态码的控制流信号。好的 onError 对这类异常返回 err.getResponse()，只对意外错误才合成 500。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "同一路径模式可以分别为 GET 和 POST 注册吗？",
    "options": [
      "可以；处理函数以方法+路径为键，因此 /items 可以有不同的 GET 和 POST 处理函数",
      "不可以；Hono 允许每条路径跨所有方法只有一个处理函数",
      "只能通过 app.all，不能用 app.get/app.post",
      "同时注册两者会让第二次注册替换第一次注册对所有方法的处理"
    ],
    "correctIndex": 0,
    "explanation": "路由表感知方法：一个资源在同一路径上通常有 GET /items（列表）和 POST /items（创建）两个独立处理函数。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "中间件在 await next() 之后赋值 c.res = someResponse 会怎样？",
    "options": [
      "赋值被忽略；第一个响应始终获胜",
      "它替换下游响应，因此外层中间件可以在响应到达客户端前改写状态码、响应头或响应体",
      "除非应用使用 contextStorage，否则会抛错",
      "它并行发送第二个响应"
    ],
    "correctIndex": 1,
    "explanation": "c.res 可以赋值：返回路上的中间件可以换掉或增强已产生的 Response。追加响应头会改变它；赋一个新 Response 则整体替换它。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "如果内层中间件不调用 next() 就返回一个 Response，还有什么会运行？",
    "options": [
      "匹配的处理函数随后仍会运行",
      "下游中间件和处理函数不会运行，但已 await next() 的外层中间件随后会恢复，并可修饰该响应",
      "处理函数会运行，但它的响应有时会被静默丢弃",
      "所有剩余中间件都被跳过，响应立即发送，完全绕过外层中间件"
    ],
    "correctIndex": 1,
    "explanation": "短路意味着下游（更靠近处理函数的一侧）不运行，但已在 await next() 的外层中间件会随后恢复，仍可给短路响应加上响应头或日志。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "处理函数可以返回另一个处理函数调用产生的 Response 吗？",
    "options": [
      "不可以，返回的 Response 必须来自 c.json/c.text helper",
      "可以，处理函数本质上就是返回 Response 的函数，因此组合处理函数结果就是普通的函数组合",
      "只有两个处理函数都用 app.all 注册时才可以",
      "返回外来的 Response 会强制状态码为 204"
    ],
    "correctIndex": 1,
    "explanation": "既然处理函数是 (c) => Response 函数，委派就是调用其中一个并返回其结果。c.json 之类的 helper 是便利，不是唯一的合法 Response 来源。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "对于 multipart 或 urlencoded 表单提交，c.req.parseBody() 做什么？",
    "options": [
      "把表单字段（及文件）解析为以字段名为键的对象，供未使用 'form' 验证器的处理函数使用",
      "把请求体序列化回 JSON 给客户端",
      "只适用于 GET 请求",
      "它把上传文件签名成 JWT"
    ],
    "correctIndex": 0,
    "explanation": "parseBody 把表单提交解码成普通对象，处理函数无需手写 multipart 解析即可读取字段；以 'form' 为目标的验证器是带类型的替代方案。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "用 'header' 验证器验证头时，处理函数之后应如何读取自定义令牌？",
    "options": [
      "从 c.req.valid('header')['x-token']（头名称已规范化以便查找）",
      "只能从 c.env，因为验证后头被剥离",
      "验证器会删除头，处理函数必须重新原始读取 c.req.header()，不能用 valid()",
      "头值会被合并进 JSON 请求体"
    ],
    "correctIndex": 0,
    "explanation": "header 目标把请求头收集成对象；验证后，已解析/已检查的值可通过 valid('header') 获取，头名称由底层的 Headers 大小写不敏感地处理。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "给定：app.get('/a/:x/b/:y', (c) => c.json({ x: c.req.param('x'), y: c.req.param('y') }))；GET /a/1/b/2 返回什么 JSON？",
    "options": [
      "{\"x\":\"1\",\"y\":\"2\"}",
      "{\"x\":1,\"y\":2}（以数字形式）",
      "只有 {\"y\":\"2\"}，因为后面的参数覆盖前面的参数",
      "{\"x\":\"a\",\"y\":\"b\"}，取自字面片段"
    ],
    "correctIndex": 0,
    "explanation": "路径参数从匹配的片段中以字符串形式捕获。两个命名捕获都存在，以声明的名称为键。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "给定中间件执行 c.set('count', 41)，处理函数返回 c.json({ n: (c.get('count') ?? 0) + 1 })，客户端收到什么？",
    "options": [
      "{\"n\":42}",
      "{\"n\":\"411\"}（字符串拼接）",
      "{\"n\":null}，因为处理函数看不到中间件的值",
      "{\"n\":0}，因为每一层都得到全新的 Context"
    ],
    "correctIndex": 0,
    "explanation": "中间件与处理函数共享每次请求的一个 Context，因此存储的数字在下游可见。处理函数算出 42，并将其序列化为 JSON 数字。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "给定中间件：await next(); c.res.headers.set('X-Mode', 'new')，而处理函数通过 c.header 设置了 X-Mode: old。客户端看到的 X-Mode 是？",
    "options": [
      "old，因为处理函数的值始终获胜",
      "old, new（两个值拼接）",
      "new，因为 headers.set 在返回路上替换任何已存在的值",
      "请求因重复头错误而失败"
    ],
    "correctIndex": 2,
    "explanation": "Headers.set 替换为单个值而不是追加。因此在 next() 之后运行的外层中间件会覆盖处理函数早先设置的头。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "给定：app.delete('/items/:id', (c) => c.json({ deleted: c.req.param('id') }))；DELETE /items/9 返回什么？",
    "options": [
      "404，因为 Hono 没有 delete helper",
      "{\"deleted\":\"9\"}",
      "{\"deleted\":9}（以数字形式）",
      "405 Method Not Allowed，列出 GET"
    ],
    "correctIndex": 1,
    "explanation": "app.delete 与 app.get/app.post 一样注册 DELETE 路由。捕获到的 id 是字符串 '9'。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "给定 POST 处理函数：const body = await c.req.text(); return c.text(body.toUpperCase());，客户端发送纯文本 hello，响应体是？",
    "options": [
      "HELLO",
      "{\"body\":\"hello\"}",
      "空响应体，因为 text() 需要 JSON Content-Type",
      "Hono 核心返回 415 Unsupported Media Type"
    ],
    "correctIndex": 0,
    "explanation": "text() 读取原始解码后的请求体，与 JSON 内容类型无关。把 'hello' 转大写得到文本响应 'HELLO'。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "给定 zValidator('query', z.object({ page: z.number() })) 和 GET /list?page=2（没有 coerce），验证结果是？",
    "options": [
      "通过，page === 2，因为查询字符串会自动转换",
      "通过，page === '2' 但类型标注为数字",
      "失败（默认 400），因为查询值是字符串 '2'，z.number() 在没有强制转换时拒绝字符串",
      "通过，因为处理函数从不读取 page"
    ],
    "correctIndex": 2,
    "explanation": "URL 查询值在线路上始终是字符串。没有 z.coerce.number()（或等价手段）时，数字模式看到的是字符串，验证以默认 400 响应失败。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "给定 const client = hc<AppType>('http://localhost:8787/api')；await client.posts[':id'].$get({ param: { id: '7' } })。请求的是哪个 URL？",
    "options": [
      "POST http://localhost:8787/api/posts，id 在请求体中",
      "GET http://localhost:8787/api/posts/7，参数替换进路径",
      "GET http://localhost:8787/api/posts?id=7，仅作为查询字符串",
      "不发送请求；$get 只构建 URL"
    ],
    "correctIndex": 1,
    "explanation": "参数输入填充带类型路由路径中的 ':' 占位符，$get 发出 GET。结果 URL 是客户端基础 URL 下的 /api/posts/7。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "给定 new Hono<{ Variables: { userId: string } }>()，中间件执行 c.set('userId', 42)，编译时发生什么？",
    "options": [
      "编译通过；Variables 只影响 c.get，不影响 c.set",
      "类型错误：42 是数字，但 userId 声明为 string",
      "编译通过，运行时把 42 转成 '42'",
      "TypeScript 忽略 Hono 实例上的泛型"
    ],
    "correctIndex": 1,
    "explanation": "Variables 泛型同时约束读取和写入。在声明为 string 的位置存入数字，会在代码运行之前就被拒绝。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "给定 basicAuth({ verify: (u, p) => u === 'ada' && p === 's3cret' })，请求携带 Authorization: Basic base64('ada:s3cret')，处理函数运行，状态码是？",
    "options": [
      "401，因为 Hono 从不接受 Basic 身份验证",
      "受保护处理函数返回 200，因为 verify 返回了 true",
      "403，因为 basic auth 始终禁止访问",
      "请求挂起，等待 Bearer 令牌"
    ],
    "correctIndex": 1,
    "explanation": "verify 批准后，有效的 Basic 凭据通过中间件。匹配的处理函数随后产生其正常响应。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "给定受 jwt 保护的路由和一个完全没有 Authorization 头的请求，响应是？",
    "options": [
      "200，jwtPayload 为空",
      "处理函数运行，jwtPayload 为 undefined",
      "500，因为 jwt 中间件抛出了非 HTTP 错误",
      "jwt 中间件返回 401，且处理函数不运行"
    ],
    "correctIndex": 3,
    "explanation": "没有可验证的令牌时，jwt 中间件在下游处理函数之前拒绝请求。客户端必须发送有效的 Bearer（或已配置的 Cookie）令牌才能继续。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "给定 cors({ origin: 'https://good.example' })，来自 https://evil.example 的预检请求，浏览器使用什么？",
    "options": [
      "回显的 Access-Control-Allow-Origin: https://evil.example",
      "没有与恶意来源匹配的 Access-Control-Allow-Origin，因此浏览器阻止后续请求",
      "自动的 Access-Control-Allow-Origin: *",
      "预检成功，因为 CORS 只检查简单请求"
    ],
    "correctIndex": 1,
    "explanation": "CORS 只授予已配置的来源。不允许的来源收不到匹配的 allow-origin 头，浏览器拒绝把响应暴露给脚本。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "给定处理函数在没有其他选项的情况下执行 setCookie(c, 'theme', 'dark')，响应包含什么？",
    "options": [
      "Set-Cookie: theme=dark 头（采用 Hono 的默认路径处理）",
      "自动添加的 JSON 响应体字段 theme",
      "什么都没有；Cookie 只能通过 c.header 写入",
      "setCookie 强制的 204 状态码"
    ],
    "correctIndex": 0,
    "explanation": "setCookie 向最终响应追加 Set-Cookie 头。浏览器随后在匹配路径的后续请求中回传 theme=dark。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "给定 stream 的 executor 写入 'a'，等待 10ms，然后写入 'b'，并以 c.newResponse(stream) 样式流式返回，客户端响应体读到的是？",
    "options": [
      "只有 'b'，因为较早的数据块被缓冲掉了",
      "500 错误，发生在处理函数返回时",
      "ab，按顺序以两个数据块送达",
      "ba，因为异步写入被重排序"
    ],
    "correctIndex": 2,
    "explanation": "流式 helper 在写入发生时即转发到响应体，并保持顺序。客户端把数据块拼接为 'ab'。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "给定 Node 入口：serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) })，且 PORT 未设置，服务器在哪个端口监听？",
    "options": [
      "端口 3000",
      "端口 8787（Workers 默认值）",
      "随机临时端口，仅在日志中报告",
      "没有显式端口就无法启动"
    ],
    "correctIndex": 0,
    "explanation": "?? 3000 的回退在 PORT 缺失时提供 3000，Node adapter 绑定该端口并把请求转发到 app.fetch。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "给定 app.use('*', logger()) 样式的全局日志，加上其后注册的 cors()，一个普通的 GET / 响应包含？",
    "options": [
      "只有日志行，因为 cors 让一切都短路了",
      "两种中间件对未匹配的路由都不运行",
      "两种中间件在适用处的全部效果：日志行以及最终响应上的 CORS 头",
      "注册两个全局中间件强制得到的 404"
    ],
    "correctIndex": 2,
    "explanation": "全局中间件按注册顺序围绕路由组合。请求被记录，通过 CORS 处理，到达处理函数，再返回穿过两者。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "给定 const sub = new Hono().get('/', (c) => c.text('root'))；app.route('/api', sub)；GET /api 返回？",
    "options": [
      "'root'，因为子应用的 '/' 服务于挂载点",
      "404，因为 '/' 路由在挂载时被丢弃",
      "只有带尾随斜杠的 /api/ 才返回 'root'",
      "重定向到 /，然后 / 返回 404"
    ],
    "correctIndex": 0,
    "explanation": "挂载把子应用根映射到前缀本身。因此 GET /api 到达 '/' 处理函数并返回 'root'。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "给定 etag() 中间件，客户端在 GET /data 上发送不匹配当前响应体的 If-None-Match: \"stale-tag\"，响应是？",
    "options": [
      "304 且无响应体，因为任何 If-None-Match 都产生 304",
      "200，带完整当前响应体和新的 ETag",
      "始终 412 Precondition Failed",
      "200 空响应，带旧响应体"
    ],
    "correctIndex": 1,
    "explanation": "只有提供的标签与当前表示匹配时 304 才正确。过期标签意味着客户端已过期，因此服务器以 200 发送完整响应体。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "给定 JSX 列表：<ul>{['a', 'b'].map((x) => <li>{x}</li>)}</ul> 并用 c.html 渲染，输出包含？",
    "options": [
      "<ul><li>a</li><li>b</li></ul>",
      "<ul>[object Object][object Object]</ul>",
      "字面文本 ['a','b']，因为数组不会被渲染",
      "只有 <li>b</li>，因为 map 只保留最后一项"
    ],
    "correctIndex": 0,
    "explanation": "Hono 的 JSX runtime 通过拼接渲染元素数组。每个映射出的 <li> 都按顺序出现在 <ul> 内。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "给定 const res = await app.request('/echo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ n: 3 }) })，处理函数回显 await c.req.json()，res 响应体是？",
    "options": [
      "{\"n\":3}",
      "空对象 {}，因为测试不能发送请求体",
      "{\"n\":\"3\"}（字符串形式）",
      "404，因为 POST 需要真实服务器"
    ],
    "correctIndex": 0,
    "explanation": "app.request 在进程内把 method、headers 和 body 转发到 app.fetch。JSON 请求体在处理函数中解析为 { n: 3 } 并回显。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "给定处理函数抛出 new HTTPException(429, { message: 'slow down' }) 且没有自定义 onError，客户端收到？",
    "options": [
      "500 并带堆栈跟踪",
      "429，响应体为默认处理给出的异常消息",
      "200 且响应体为空",
      "404，因为抛出的错误变成未找到"
    ],
    "correctIndex": 1,
    "explanation": "默认错误处理尊重 HTTPException：使用其状态码（429）和消息。仅非 HTTP 错误才塌缩为通用的 500。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "给定 const app = new Hono().basePath('/api')；app.get('/items', h)；请求 GET /items（无前缀）结果是？",
    "options": [
      "h 返回 200，因为 basePath 只是文档提示",
      "自动重定向到 /api/items",
      "404/notFound，因为路由注册为 /api/items",
      "405 Method Not Allowed"
    ],
    "correctIndex": 2,
    "explanation": "basePath 给注册加前缀，因此实际路由是 /api/items。无前缀的路径什么都不匹配，落入 notFound 处理。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "给定两次连续的 app.request 调用，中间件分别（在两个应用中）设置 c.set('who', 'first') 和 'second'，每个读取 c.get('who') 的处理函数看到？",
    "options": [
      "两次都是 'second'，因为 Context 存储是全局的",
      "依次是 'first'、'second'；每个请求得到全新 Context",
      "测试中两次都是 undefined",
      "两个值拼接为 'firstsecond'"
    ],
    "correctIndex": 1,
    "explanation": "Context 变量作用域限于单个请求/响应周期。连续或并发请求永远看不到彼此的 c.set 值。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "testing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "给定外层中间件 await next() 后追加 X-Outer: 1，内层中间件不调用 next() 就返回 c.text('stop', 401)，客户端收到？",
    "options": [
      "401 'stop'，并由外层中间件在返回路上追加 X-Outer",
      "路由处理函数返回 200 且没有 X-Outer",
      "401 'stop'，但外层 next() 之后的代码被完全跳过",
      "500，因为短路是错误"
    ],
    "correctIndex": 0,
    "explanation": "内层中间件让处理函数短路，但外层中间件 next() 之后的代码仍会恢复，可以修饰那个 401 响应。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "给定 app.on(['PUT', 'PATCH'], '/doc', (c) => c.text('saved')) 和 PATCH /doc 请求，响应是？",
    "options": [
      "404，因为 on() 只注册 PUT",
      "405 Method Not Allowed",
      "状态 200 的 'saved'",
      "在 GET 预检之后才返回 'saved'"
    ],
    "correctIndex": 2,
    "explanation": "app.on 为列出的每个方法注册处理函数。PATCH 在列表中，因此处理函数运行并返回其文本响应。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "给定处理函数 await c.req.json()，但客户端以 Content-Type: application/json 发送了请求体 'not json'，且没有自定义 onError，结果是？",
    "options": [
      "处理函数静默收到 {}",
      "Hono 核心解析自动生成 400",
      "JSON 解析抛出，通过错误处理表现为 500，除非 onError/验证器处理它",
      "200 并回显请求体 'not json'"
    ],
    "correctIndex": 2,
    "explanation": "手动 json() 解析在无效 JSON 上抛 SyntaxError；Hono 核心不会替你把它变成漂亮的 400。验证器或自定义 onError 是塑造解析失败之处。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "给定 const res = await client.items.$post({ json: { name: 'x' } })，路由成功返回 201 { id } 或失败返回 422 { error }，类型良好的客户端代码如何分支？",
    "options": [
      "检查 res.ok，然后通过与状态匹配的 success/error 联合类型读取 res.json()",
      "它只被类型标注为 201，因此 422 响应体若被读作 { id } 会是类型谎言",
      "无法分支；hc 对非 2xx 会抛错",
      "必须经过 any 强转，因为 hc 只返回 Response"
    ],
    "correctIndex": 0,
    "explanation": "hc 的带类型结果编码了路由声明的状态联合。检查 res.ok（或 res.status）可在编译时在成功载荷类型与错误载荷类型之间收窄。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "给定：const route = new Hono().get('/a', h)；export type Route = typeof route；const client = hc<Route>('http://x')。调用 client.a.$get() 指向哪里？",
    "options": [
      "除非该路由也用 export const app 导出，否则什么都不指向",
      "指向基础 URL 下的 GET /a，因为链式实例的 typeof 携带路由类型",
      "指向 POST /a，因为在 get 路由上用 $get 会翻转方法",
      "不调用 .basePath('/a') 就是编译错误"
    ],
    "correctIndex": 1,
    "explanation": "链式调用在实例类型中保留路由信息，因此 typeof route 正是 hc 所需的。$get 随后向 /a 执行 GET。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "给定 bearerAuth({ verifyToken: async (token) => token === 'good' }) 和请求头 Authorization: Bearer good，下游处理函数看到什么？",
    "options": [
      "401，因为 verifyToken 的结果被忽略",
      "处理函数返回 200，因为令牌通过了验证",
      "特别地 403 Forbidden",
      "重定向到 /login"
    ],
    "correctIndex": 1,
    "explanation": "bearerAuth 提取 Bearer 令牌并询问 verifyToken；真值结果让请求继续到处理函数，后者返回其正常响应。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "给定 hono/jwt 的 decode(token) 在一个用不同密钥伪造签名的令牌上成功，decode 实际保证了什么？",
    "options": [
      "签名对服务器密钥有效",
      "对真实性什么都没保证；decode 只对载荷做 base64 解码，不验证签名",
      "exp 还没有过期",
      "颁发者受信任"
    ],
    "correctIndex": 1,
    "explanation": "decode 是检查 helper，不是安全边界。真实性需要用正确密钥和算法调用 verify()/jwt 中间件。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "给定 cors({ allowMethods: ['GET', 'POST'] }) 和对 DELETE 的跨源预检，浏览器会怎样？",
    "options": [
      "允许 DELETE，因为方法只是建议",
      "收不到覆盖 DELETE 的 Access-Control-Allow-Methods，并阻止后续请求",
      "自动把 DELETE 降级为 GET",
      "照样发送 DELETE，让服务器返回 405"
    ],
    "correctIndex": 1,
    "explanation": "预检必须声明实际请求将用的方法。如果 DELETE 不被允许，浏览器在发出带凭据的跨源调用之前就停下。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "给定请求发送 Cookie: theme=dark; session=abc，处理函数读取 getCookie(c, 'session')，结果是？",
    "options": [
      "'abc'",
      "'dark'",
      "undefined，因为只保留第一个 Cookie",
      "整个 Cookie 头字符串"
    ],
    "correctIndex": 0,
    "explanation": "Cookie helper 把请求头解析成名称/值对。查找 'session' 返回其值 'abc'，与存在的其他 Cookie 无关。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "给定 SSE 处理函数在等待事件期间周期性写入 ': heartbeat\\n\\n' 注释，符合规范的 EventSource 客户端如何对待它们？",
    "options": [
      "作为可分发给应用的 'heartbeat' 事件",
      "作为关闭连接的错误",
      "作为保持连接存活但不触发消息事件的注释",
      "作为流的结尾"
    ],
    "correctIndex": 2,
    "explanation": "以 ':' 开头的行是 SSE 注释。它们刷新空闲超时/代理，但不投递应用事件，这正是使用心跳注释的原因。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "给定 Bun.serve({ fetch: app.fetch, port: 3000 })，传入的 HTTP 请求如何投递到 Hono 应用？",
    "options": [
      "Bun 把每个请求转换成标准 Request，并调用 app.fetch(request)",
      "Hono 在处理函数内部打开自己的 TCP 监听",
      "自动打包的 Node http adapter",
      "浏览器手动的 fetch 调用"
    ],
    "correctIndex": 0,
    "explanation": "Bun 原生使用 Fetch 风格的处理函数，因此把 app.fetch 作为 serve 回调传入就是全部集成；不需要 adapter 转换层。",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "给定已注册 timing() 中间件和处理函数响应，调试客户端可以从哪里查看性能？",
    "options": [
      "中间件添加的 Server-Timing 响应头条目",
      "追加到响应体中的隐藏 JSON 字段",
      "响应的 JWT 载荷",
      "始终的 c.env.TIMING"
    ],
    "correctIndex": 0,
    "explanation": "timing 中间件记录时长并在标准的 Server-Timing 头中暴露，因此浏览器 devtools 和 curl 可以把时间归因到应用阶段。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "给定 root.route('/a', aApp).route('/b', bApp)，其中 bApp 有 get('/x')，对 /b/x 的 GET 由谁服务？",
    "options": [
      "aApp 的处理函数，因为所有子应用都合并到第一次挂载",
      "/b 前缀下的 bApp /x 处理函数",
      "404，因为只保留一个 route() 挂载",
      "始终是根应用的 notFound 处理函数"
    ],
    "correctIndex": 1,
    "explanation": "链式 route() 挂载可组合：每个子应用保留其前缀。因此 /b/x 匹配 bApp 的 /x 路由。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "给定 compress() 中间件，客户端为文本响应发送 Accept-Encoding: identity（不接受 gzip/br），线上的响应体是？",
    "options": [
      "仍然 gzip 压缩，因为 compress() 忽略偏好",
      "空的，因为没有协商出编码",
      "纯的、未压缩的响应体",
      "Base64 编码的文本"
    ],
    "correctIndex": 2,
    "explanation": "压缩是协商出来的：没有可接受的内容编码时，中间件原样透传响应体，而不是强迫客户端接受它没有提供的 gzip。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "给定 JSX <p>{name}</p> 在服务器端用 name = '<script>alert(1)</script>' 渲染，输出的 HTML 包含？",
    "options": [
      "作为活元素执行的 script",
      "转义后的文本 &lt;script&gt;...，浏览器把它显示为文本",
      "什么都没有；JSX 丢弃包含 '<' 的表达式",
      "仅使用 hono/jsx/dom 时才渲染 name"
    ],
    "correctIndex": 1,
    "explanation": "JSX 文本插值会转义 HTML 元字符。因此用户数据字面显示而不是成为标记，防止通过该表达式注入。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "给定测试实际用的是 app.request('/env', {}, { MODE: 'test' })，处理函数返回 c.env.MODE，响应体是？",
    "options": [
      "undefined，因为 env 不能供给 app.request",
      "'test'，来自第三个参数的模拟环境",
      "401，因为 env 需要身份验证",
      "生产 Workers 环境，与参数无关"
    ],
    "correctIndex": 1,
    "explanation": "app.request 的第三个参数是模拟环境/bindings 对象。读取 c.env.MODE 的处理函数在测试中看到 'test'，无需任何平台启动。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "给定只注册了 app.get('/thing', h)（没有 app.all，没有自定义 notFound），到达 POST /thing 时状态是？",
    "options": [
      "405，并带 Hono 核心合成的 Allow: GET 头",
      "h 返回 200，因为任何方法都匹配该路径上的 get 路由",
      "默认 notFound 处理返回 404，因为没有匹配的 POST 路由",
      "路由异常导致的 500"
    ],
    "correctIndex": 2,
    "explanation": "Hono 路由是方法+路径：向只有 GET 的路径 POST 不匹配任何路由，因此 notFound 处理给出 404。核心路由没有自动的 405 层。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "给定 app.get('/files/*', (c) => c.text(c.req.param('*'))) 和 GET /files/a/b.txt，param('*') 是？",
    "options": [
      "'a'",
      "'a/b.txt'，即 /files/ 之后的路径余部",
      "'*'",
      "undefined，因为通配符捕获是未命名的"
    ],
    "correctIndex": 1,
    "explanation": "通配符捕获静态前缀之后的一切，包括斜杠。嵌套资源路径完整到达，为 'a/b.txt'。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "给定处理函数：c.status(404); return c.text('missing') —— 响应是？",
    "options": [
      "404，响应体 'missing'",
      "200，响应体 'missing'",
      "404 且响应体为空，因为 text() 不重置状态",
      "抛错，因为状态必须传给 text()"
    ],
    "correctIndex": 0,
    "explanation": "c.status 预设由下一个响应 helper 消费的状态。因此 text() 产生带 'missing' 响应体的 404 响应。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "给定 app.use('/api/*', spyMiddleware) 会递增计数器，然后请求 GET /api/users 和 GET /web/page，计数器最终是？",
    "options": [
      "2，因为按路径限定的中间件到处运行",
      "0，因为 use() 模式从不为路由运行",
      "1，因为只有 /api/users 匹配 /api/* 模式",
      "注册时抛错，因为 /* 对 use() 无效"
    ],
    "correctIndex": 2,
    "explanation": "限定范围的中间件只为匹配路径参与。/api/users 匹配 /api/* 而 /web/page 不匹配，因此计数器递增一次。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "给定异步处理函数：await sleep(10); return c.json({ ok: true })；GET 请求收到？",
    "options": [
      "await 解析前立即的空 200",
      "500，因为处理函数不能 await",
      "延迟后处理函数 Promise 解析时返回的 { \"ok\": true }",
      "sleep 的结果（undefined）作为响应体"
    ],
    "correctIndex": 2,
    "explanation": "Hono 在定型响应前等待处理函数的 Promise。10ms 暂停后正常发送 JSON 结果。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "给定路由 /org/:orgId/member/:memberId 和处理函数 const p = c.req.param()；GET /org/acme/member/7 使 p 等于？",
    "options": [
      "{ orgId: 'acme', memberId: '7' }",
      "{ org: 'acme', member: '7' }",
      "['acme', '7'] 数组",
      "undefined，因为 param() 需要参数"
    ],
    "correctIndex": 0,
    "explanation": "不带参数调用 param() 返回所有命名捕获构成的对象，以声明名称为键，值为字符串。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "给定处理函数前的 validator('header', (v, c) => v['x-request-id'] ? v : c.json({ error: 'missing id' }, 400))，且没有发送 x-request-id 头，客户端得到？",
    "options": [
      "验证器返回 400 { error: 'missing id' }，处理函数不运行",
      "处理函数返回 200，头对象为空",
      "500，因为手动验证器不能拒绝",
      "401，因为头验证意味着身份验证"
    ],
    "correctIndex": 0,
    "explanation": "从手动验证器函数返回 Response 会以该响应让链短路。只有验证器返回数据时处理函数才运行。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "给定 const client = hc<AppType>('http://localhost:8787')；const url = client.posts[':id'].$url({ param: { id: '3' } })；url 是什么，有发送任何请求吗？",
    "options": [
      "'http://localhost:8787/posts/3'，本地构建，没有发送请求",
      "'/posts/3'，立即以 GET 获取",
      "该帖子的 Promise<Response>",
      "undefined，因为 $url 需要先 fetch"
    ],
    "correctIndex": 0,
    "explanation": "$url 纯在客户端由带类型路由和提供的参数组合 URL。它返回字符串/URL 值用于链接，不通过网络发送任何内容。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "给定 new Hono<{ Bindings: { TOKEN: string } }>()，处理函数代码 c.env.TOKEN.toUpperCase()，而 TOKEN 运行时为 undefined，什么改善了编译时安全？",
    "options": [
      "什么都不改善；对 undefined 调用 toUpperCase 无论泛型如何都会在运行时抛错",
      "Bindings 泛型把 c.env.TOKEN 类型标为 string，因此缺失 env 的错误仅在你的配置要求严格空检查时会被捕获——泛型防止拼写错误和类型错误",
      "泛型在启动时注入默认 env 值",
      "测试中 c.env 总包含 TOKEN"
    ],
    "correctIndex": 1,
    "explanation": "Bindings 泛型给 c.env 精确的形状：错误名称/类型是编译错误。宽松配置下运行时仍可能缺失，这正是类型契约重要的原因。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "给定 bearerAuth 以坏令牌拒绝请求，响应通常包括？",
    "options": [
      "401 状态和 WWW-Authenticate: Bearer 挑战头",
      "302 重定向到登录页",
      "200 且响应体为空",
      "500 并把令牌回显在响应体中"
    ],
    "correctIndex": 0,
    "explanation": "Bearer 身份验证失败回复 401，并以 Bearer 方案挑战客户端，表示需要（新的）凭据，而不是被永久禁止。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "给定 jwt 中间件配置密钥 'server-secret'，令牌用 'attacker-secret' 签名，对受保护路由的请求收到？",
    "options": [
      "200，因为任何结构有效的 JWT 都通过",
      "401，因为签名对已配置密钥验证失败",
      "500，因为密钥不匹配是服务器配置错误",
      "200，并信任攻击者的 sub 声明"
    ],
    "correctIndex": 1,
    "explanation": "验证用服务器密钥重算签名；在别处签名的令牌会失败，在处理函数信任其声明之前以 401 被拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "给定 cors({ origin: 'https://app.example', exposeHeaders: ['X-Total'] }) 和成功的跨源 GET，浏览器中的脚本能读取？",
    "options": [
      "只能读取状态和简单头；X-Total 被隐藏",
      "X-Total 响应头，因为 exposeHeaders 把它列入脚本可访问白名单",
      "服务器回显的请求头",
      "Set-Cookie 值（跨源始终可读）"
    ],
    "correctIndex": 1,
    "explanation": "除非列在 Access-Control-Expose-Headers 中，跨源响应会向 JavaScript 隐藏非简单头。exposeHeaders 使 X-Total 对调用脚本可读。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "RegExpRouter（在支持的运行时上）如何高效地匹配请求？",
    "options": [
      "它把已注册的模式编译成组合正则表达式，一次遍历就把路径与它们匹配",
      "它同步调用每个处理函数，并丢弃方法不符的结果",
      "它只匹配最后一秒内注册的路由",
      "它把匹配委派给浏览器的地址栏"
    ],
    "correctIndex": 0,
    "explanation": "RegExpRouter 把许多路径模式融合成少数正则表达式，因此即使有数千条路由，分发也很快。SmartRouter 会为在用的模式挑选合适的路由器。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "为什么在测试中把 Request 对象而不是 URL 字符串传给 app.request 有用？",
    "options": [
      "它会自动启动 Node adapter",
      "它按设计绕过所有中间件",
      "你可以精确设置请求头、请求体、方法和 URL（包括绝对 URL）一次，并重用/检查处理函数作为 c.req.raw 收到的同一个 Request",
      "Request 对象是 app.request 唯一接受的输入"
    ],
    "correctIndex": 2,
    "explanation": "app.request 接受 URL 字符串加 init，或现成的 Request。提供 Request 让测试精确使用标准 Fetch 构造器——包括预构建的请求体和 signal——无需监听服务器。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "中间件在 await next() 已产生响应之后抛错，会发生什么？",
    "options": [
      "因为已有响应，错误被静默忽略",
      "它传播到 Hono 的错误处理（onError/默认 500），已产生的下游响应被错误响应替换",
      "下游响应保持不变重发",
      "客户端的下一个中间件被再次调用"
    ],
    "correctIndex": 1,
    "explanation": "组合链中任何位置的错误都会展开到应用的错误处理。如果 onError 返回响应，即便处理函数此前已产生响应，那个错误响应也成为最终响应。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "除了返回 Response 之外，处理函数还可以如何产生最终响应？",
    "options": [
      "它必须返回 Response；赋值 c.res 是被禁止的",
      "它可以赋值 c.res（或依赖存放在 Context 上的 helper）并什么都不返回，由 Hono 使用 Context 的响应",
      "它可以调用 process.exit 来刷出响应",
      "它可以直接写套接字句柄"
    ],
    "correctIndex": 1,
    "explanation": "处理函数通常返回 c.json(...)/c.text(...)，但 Context 保存着当前响应。在中间件/处理函数中赋值 c.res 是受支持的替换待发送响应的方式。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "中间件如何检查请求体，同时让验证器之后仍能解析它？",
    "options": [
      "消费其中一份副本之前先克隆 Request（c.req.raw.clone()），留原请求体供下游读取",
      "从同一流读两次；流会自动重播",
      "把 Content-Type 设置两次 application/json",
      "在两处都调用 c.req.json()；Hono 全局缓存已解析 JSON"
    ],
    "correctIndex": 0,
    "explanation": "Fetch 请求体是一次性流，但 Request 可以在任一副本被消费前克隆。记录日志的中间件克隆自己的副本，保留 c.req.raw 的请求体给验证器。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "验证失败但你需要带字段错误的 422 时，zValidator hook 能做什么？",
    "options": [
      "什么都做不了；模式始终决定状态码 400",
      "从 hook 返回 c.json({ errors: result.error }, 422)，替换默认失败响应",
      "抛 TypeError 让 onError 编造字段错误",
      "处理函数运行后设置 c.status(422)"
    ],
    "correctIndex": 1,
    "explanation": "hook 接收失败结果，可以返回任意 Response。在此处返回 422 JSON 体是针对字段级错误载荷的官方定制点。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "hc 客户端如何在构造时自定义每个请求（例如全局 Authorization 头）？",
    "options": [
      "只能编辑服务器中间件",
      "给 hc() 传入 headers/fetch 等选项，它们会被应用到客户端发出的请求上",
      "hc 客户端不能发送请求头",
      "对客户端对象调用 app.use"
    ],
    "correctIndex": 1,
    "explanation": "hc<AppType>(baseUrl, { headers, fetch }) 让你为每个客户端提供默认头或自定义 fetch 实现，所有 $ 方法调用都继承，除非逐调用覆盖。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "写 new Hono() 不带任何泛型参数时，默认 Env 是什么？",
    "options": [
      "Bindings 和 Variables 形状为空、按需放宽的 Env",
      "仅类型标注为 Workers 环境的 Bindings",
      "强制 userId: string 的 Variables",
      "没有显式 Env 就拒绝编译"
    ],
    "correctIndex": 0,
    "explanation": "无参应用使用宽松的默认 Env。只有声明 new Hono<E>() 才会把 c.env 和 c.var 收紧到你声明的 Bindings 与 Variables。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "为什么相比把 session 令牌存成页面 JavaScript 可读的形式，更偏好 httpOnly session Cookie？",
    "options": [
      "httpOnly Cookie 发送更快",
      "JavaScript 无法读取 httpOnly Cookie，因此 XSS 漏洞不能简单窃取 session 令牌并在别处重放",
      "httpOnly 会自动禁用 CSRF",
      "浏览器端到端加密 httpOnly Cookie"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly 让凭据不在 document.cookie 的触及范围。结合 Secure 和 SameSite 属性，脚本注入漏洞很难把 session 窃取出去。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "从结构上看，JWT 中签名的是什么？",
    "options": [
      "载荷本身，未经编码",
      "base64url(header) + '.' + base64url(payload) 被签名（例如 HMAC），并作为第三段附加",
      "仅 exp 声明的值",
      "服务器的密码哈希"
    ],
    "correctIndex": 1,
    "explanation": "签名覆盖编码后的 header 和 payload 段。改变任一段都会使验证失效，这就是为什么被篡改的令牌被 jwt 中间件拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "CORS 中间件动态反射任意 Origin 值时，为什么还应管理 Vary 头？",
    "options": [
      "Vary: Origin 告诉共享缓存响应因 Origin 而异，防止把其他来源 allow 头的缓存响应重放出去",
      "Vary 能把预检变成 204 从而加速",
      "没有 Vary，浏览器会完全忽略 CORS",
      "Vary 只需要用于 Cookie"
    ],
    "correctIndex": 0,
    "explanation": "动态 CORS 响应是来源专属的。声明 Vary: Origin 防止缓存把一个来源的 Access-Control-Allow-Origin 服务给另一个来源。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "caching-and-compression"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "对 session Cookie 而言，SameSite=Lax 相比 SameSite=Strict 允许什么？",
    "options": [
      "Lax 允许顶层跨站 GET 导航时发送 Cookie，但跨站 POST 时不发送；Strict 一般不对跨站请求发送",
      "Lax 禁用 Secure",
      "Strict 仍在跨站 POST 回调上发送 Cookie",
      "SameSite 只影响第三方分析"
    ],
    "correctIndex": 0,
    "explanation": "Lax 是务实的默认：从邮件/OAuth 链接正常导航回来时保留 session，而跨站 POST 表单攻击得不到 Cookie。Strict 更强，但进入链接可能让用户退出登录。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "为什么流式生产者应 await stream.write()，而不是在紧循环中自发地写入？",
    "options": [
      "await 施加背压：写入在数据块被接受/下游就绪时解析，让慢客户端的内存保持 bounded",
      "write() 仅同步，await 它会抛错",
      "await 会压缩每个数据块",
      "自发写入在断开时会自动重试"
    ],
    "correctIndex": 0,
    "explanation": "流式写入器的 Promise 反映下游就绪情况。await 它把生产节流到消费，而不是为慢的或已消失的客户端缓冲无界数据。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Hono 应用在 Cloudflare Workers 上常见的两种导出形式是什么？",
    "options": [
      "export default app，或 export default { fetch: app.fetch }",
      "module.exports = app，其他都不行",
      "只有具名导出 fetch = app.fetch",
      "Workers 忽略导出，全局发现应用"
    ],
    "correctIndex": 0,
    "explanation": "Workers 调用模块默认导出的 fetch 处理函数。导出应用本身可行，因为 Hono 实例暴露 fetch；用显式对象字面量包裹也一样。",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "基于 Hono 构建的生成 OpenAPI 的生态 helper（例如 zod-openapi 风格工具）典型目的是什么？",
    "options": [
      "用 WebSocket 替换 fetch",
      "从运行时验证请求的那同一套路由/模式定义派生 OpenAPI 文档",
      "压缩服务器打包结果",
      "把路由存储到数据库"
    ],
    "correctIndex": 1,
    "explanation": "这些 helper 复用你的路由和模式定义生成 OpenAPI 规约，让文档和运行时验证保持同步，而不是维护一份手写的 YAML 副本。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "validators"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "根中间件调用 c.set('requestId', id)，挂载的子应用处理函数读取 c.get('requestId')，会怎样？",
    "options": [
      "为 undefined，因为子应用得到独立的 Context",
      "能读到值，因为挂载的路由共享组合应用每次请求的那一个 Context",
      "子应用处理函数必须用 c.env 取共享值",
      "值在每个 app.route 边界重置"
    ],
    "correctIndex": 1,
    "explanation": "app.route 把路由组合成一个应用，每次请求服务一个 Context。因此根中间件的值在该请求的子应用处理函数中可见。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "context"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Cache-Control: no-store 与 ETag 在目的上有何不同？",
    "options": [
      "它们是同义词；单独任意一个都能永久防止所有缓存",
      "no-store 禁止存储响应，而 ETag 允许存储但支持用条件请求廉价再验证",
      "ETag 禁止存储；no-store 支持再验证",
      "no-store 只适用于 POST 响应"
    ],
    "correctIndex": 1,
    "explanation": "no-store 是隐私/不保留指令。ETag 则让已保留的副本可验证：匹配的 If-None-Match 换得无响应体的 304，而不是整包重新下载。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "在 Hono JSX 中，<Layout title=\"x\">body</Layout> 的 props.children 包含什么？",
    "options": [
      "字符串 'x'",
      "什么都没有；children 只用于 DOM 渲染",
      "标签之间传入的嵌套内容（'body'），供组件函数使用",
      "JWT 载荷"
    ],
    "correctIndex": 2,
    "explanation": "JSX 把嵌套内容编译为 props.children。Layout 组件通过包裹 {children} 组合页面，无需每个处理函数重复外层标记。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "为什么对同一 app.request 结果先读 res.json() 再读 res.text() 会失败？",
    "options": [
      "Response 响应体是一次性流；被 json() 消费后第二次读取会拒绝，因为响应体已被使用/打乱",
      "app.request 结果是不可变快照",
      "text() 在测试中不可用",
      "json() 会自动克隆响应体供后续读取"
    ],
    "correctIndex": 0,
    "explanation": "Fetch Response 响应体只能消费一次。测试应在双读前 clone()，或只读一次 text() 后自己 JSON.parse。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "HTTPException 的 cause 选项有什么帮助？",
    "options": [
      "它设置 HTTP 状态码",
      "它附上底层错误，让 onError/日志能检查原失败，同时以 HTTP 异常的状态/消息响应",
      "它自动重试处理函数",
      "它是错误的 Cookie 名"
    ],
    "correctIndex": 1,
    "explanation": "把底层错误作为 cause 包起来，保留诊断信息（堆栈、数据库错误码）供服务器日志，而客户端收到你选定的干净 HTTP 状态和消息。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "为什么 Hono 模式中的路径参数名必须是 :userId 这样有效标识符？",
    "options": [
      "因为它们成为 c.req.param() 中的对象键和 c.req.param('userId') 的 TypeScript 类型",
      "因为路由器把它们存为全局变量",
      "标识符仅对通配符路由是必需的",
      "':' 之后的任意字符串都会开始一条新路由"
    ],
    "correctIndex": 0,
    "explanation": "参数名表现为参数对象的键和带类型 param() 调用中的字面键。标识符式名称让运行时对象和推断类型都保持合理。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "c.var.userId 与 c.get('userId') 之间有什么实际区别？",
    "options": [
      "c.var 是请求体；c.get 读取请求头",
      "c.var 在未设置时抛错，c.get 返回 undefined",
      "c.var 是对 c.get/c.set 使用的同一 Variables 存储的带类型便捷访问器",
      "c.var 只在中间件中有效，在处理函数中无效"
    ],
    "correctIndex": 2,
    "explanation": "c.var 把声明的 Variables 镜像为属性以便易用和类型标注。底层是中间件通过 c.set 填充的同一个每次请求的存储。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "const { createMiddleware, createHandlers } = createFactory<E>() 给你什么？",
    "options": [
      "新的服务器和新的路由器",
      "绑定 Env 的工厂，你导出的中间件和处理函数都对 E 做类型标注，无需重复泛型",
      "导入时自动注册路由",
      "在处理函数中禁用严格模式的方法"
    ],
    "correctIndex": 1,
    "explanation": "createFactory 一次绑定 Env 并返回带类型的创建器。用 createHandlers 导出处理函数/中间件的模块，在每个定义点都得到正确的 c.env/c.var 类型。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "同一 method+path 注册了两个处理函数，第一个调用 await next()，由谁服务请求？",
    "options": [
      "第一个处理函数的返回值始终是最终的",
      "注册顺序无关；Hono 随机挑选",
      "第二个处理函数作为下游运行，其响应成为最终响应，除非第一个随后替换 c.res",
      "两者并行运行，响应合并"
    ],
    "correctIndex": 2,
    "explanation": "同一路由的多个处理函数形成迷你链。调用 next() 委派给后续处理函数；不调用 next() 则第一个处理函数的响应结束链。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "什么时候 c.req.parseBody() 比直接读 c.req.raw.formData() 更可取？",
    "options": [
      "当不需要文件元数据时，parseBody 对 urlencoded/multipart 请求体返回字段普通对象，比处理 FormData API 更简单",
      "parseBody 只适用于 JSON 请求体",
      "raw.formData() 在 Hono 中根本不能用",
      "parseBody 会自动验证上传文件类型"
    ],
    "correctIndex": 0,
    "explanation": "parseBody 把表单提交收拢为以字段为键的对象（与 'form' 验证器检查的形状相同）。需要 File 对象及其明细时降到 raw.formData()。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "两条路由仅参数名不同时可能出什么问题，例如 /users/:id 和 /users/:userId？",
    "options": [
      "没问题；参数名无关紧要，因为处理函数收不到名称",
      "路由器自动给两条路径都加 /users 前缀",
      "第二次注册会在闭包中静默改名第一个处理函数的参数",
      "两种模式匹配同一路径形状，因此分发取决于路由器规则，两个处理函数可能互相遮蔽，而不是服务不同的资源"
    ],
    "correctIndex": 3,
    "explanation": "两种模式描述同一路径形状。应把它们看作给一条路由起两个名字：选一个规范参数名，或用方法或静态片段把它们区分开。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "响应就绪后在 Cloudflare Workers 上为什么 c.executionCtx.waitUntil(...) 有用？",
    "options": [
      "它保持 HTTP 响应打开，直到后台工作完成",
      "调用 c.json() 前必须用它",
      "它把处理函数转换成 WebSocket",
      "它登记运行时在响应后仍可继续做的工作（例如日志或缓存预热），而不延迟客户端"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil 在响应立即返回的同时延长调用的生命周期。它适合那些不能拖慢客户端的自发分析或响应后写入。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "在一次调用中注册多个中间件，例如 app.use(a, b, c)，对执行顺序意味着什么？",
    "options": [
      "它们合并成一个中间件并行运行",
      "列表中只有最后一个中间件被注册",
      "使用时注册顺序被逆转",
      "它们按列出的顺序组成链运行：较早的中间件在 await next() 周围包裹较晚的中间件"
    ],
    "correctIndex": 3,
    "explanation": "可变参数的 use() 按顺序组合所列函数。第一个列出的最外层，因此其 next() 前代码最先运行，next() 后代码最后运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "中间件赋值 c.res，之后的处理函数什么都不返回，发送给客户端的是什么？",
    "options": [
      "500，因为处理函数必须始终返回 Response",
      "返回 undefined 强制的空 204",
      "上一个请求的响应，被运行时复用",
      "Context 上持有的响应不会因处理函数什么都不返回而消失，因此中间件赋值的 c.res 可作为最终响应"
    ],
    "correctIndex": 3,
    "explanation": "Context 携带当前响应。只读取数据（或依赖已设置 c.res 的上游代码）的处理函数可以保留该响应，而不是返回新响应。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "c.req.header('Authorization') 对头名称大小写的行为如何？",
    "options": [
      "头名称必须与客户端的原始大小写完全一致，否则结果为 undefined",
      "它只对 hc 客户端发送的请求返回该头",
      "它返回前把值转小写",
      "通过底层 Headers 对象的头查找大小写不敏感，因此 'authorization' 和 'Authorization' 找到同一值"
    ],
    "correctIndex": 3,
    "explanation": "HTTP 头名称大小写不敏感，Fetch Headers 使查找规范化。客户端发送 X-Custom 而处理函数询问 x-custom，两者仍会相遇。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "日志中间件中检查请求体而不破坏下游 JSON 验证器，安全做法是什么？",
    "options": [
      "在 logger 中读取并解析请求体，然后让验证器重读同一被打乱的流",
      "把已解析对象存入 c.env 给验证器",
      "让客户端把请求体发两遍",
      "先克隆原始 Request 再读自己的副本，把原请求体留给下游"
    ],
    "correctIndex": 3,
    "explanation": "消费前克隆让每边都有自己的可读副本。下游验证器随后照常解析未动的原始流。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "middleware"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "如何把 hc 客户端指向进程内测试替身而不是真实 HTTP 服务器？",
    "options": [
      "不能；hc 始终打开套接字",
      "用测试请求体调用 $url",
      "把客户端用 app.use() 注册",
      "在选项中给 hc 提供自定义 fetch 实现，拦截客户端发出的请求"
    ],
    "correctIndex": 3,
    "explanation": "hc 接受 fetch 选项。提供由 app.request 或桩支持的 fetch，测试无需监听端口就能演练带类型客户端。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "为什么角色检查应放在身份验证中间件填充用户之后的中间件或处理函数中？",
    "options": [
      "角色在签名检查前从 JWT 头读取",
      "角色中间件必须在令牌验证之前运行",
      "中间件无法读取 jwtPayload，因此检查必须在客户端",
      "身份验证回答“是谁”，授权回答“这个谁能否做这件事”；混淆它们会让 401 和 403 响应出错"
    ],
    "correctIndex": 3,
    "explanation": "身份验证确立身份；授权随后决定权限，并对已验证但被禁止的用户选择 403。分开步骤保持这些状态码有意义。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "jwt 中间件与在每个处理函数中手动验证令牌有什么实际区别？",
    "options": [
      "手动验证更快，因为跳过了头",
      "中间件根本不读取令牌",
      "手动代码产生不同的载荷格式",
      "中间件把密钥/算法/Cookie 配置和拒绝逻辑集中，处理函数只需读取已验证的载荷"
    ],
    "correctIndex": 3,
    "explanation": "把验证集中避免了在每个处理函数中重复密钥处理、过期检查和 401 塑形。处理函数可以信任：能到达它们就意味着令牌已验证。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "middleware"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "CORS 的 allowHeaders 选项在预检响应中控制什么？",
    "options": [
      "脚本可读取哪些响应头",
      "多少来源可调用 API",
      "最大请求体大小",
      "后续跨源请求可发送哪些请求头（Access-Control-Allow-Headers），由服务器许可"
    ],
    "correctIndex": 3,
    "explanation": "预检同时协商方法和头。allowHeaders 列出非简单请求头，例如 Authorization 或 X-Api-Key，浏览器在预检成功后可发送它们。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "处理函数中为什么用 getCookie 解析 Cookie，而不是手动拆分原始 Cookie 头？",
    "options": [
      "必须手动拆分，getCookie 已弃用",
      "原始拆分返回带类型的值而非字符串",
      "getCookie 自动验证 Cookie 签名",
      "getCookie 解析名称/值对（包括含 '=' 的值），处理函数无需重新实现头语法"
    ],
    "correctIndex": 3,
    "explanation": "Cookie 头是带自身分隔符规则的名称/值对列表。该 helper 集中处理这种解析，包括值内含 '=' 的边缘情况。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "把上游 fetch 响应体通过 Hono 处理函数管道转发时，用该响应体流喂入新 Response 返回，达到什么效果？",
    "options": [
      "迫使上游响应体先经过 JSON 解析",
      "发送任何内容前把整个响应体缓存在内存中",
      "把响应变成 SSE 流",
      "客户端在上游生产者发出数据块时即收到数据块，处理函数无需物化完整响应体"
    ],
    "correctIndex": 3,
    "explanation": "Fetch 请求体是流。把 ReadableStream 交给 Response，运行时即可增量转发数据块，大型或缓慢的上游延迟和内存都低。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "团队在 Node.js 上为什么选暴露 getRequestListener 的 adapter 而不是 serve()？",
    "options": [
      "它在监听器内禁用 Hono 路由",
      "serve() 不能与 app.fetch 一起用",
      "getRequestListener 启动 RPC 客户端",
      "团队已有自己的 http.Server（自定义超时、套接字，或另一个框架），希望 Hono 处理它收到的请求"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener 返回已存在的 Node 服务器每次请求调用的 (req, res) 回调。serve() 是 Hono 自行拥有服务器时的快捷方式。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "ORM、队列或 auth 库这类生态工具无需修改 Hono 核心即可与其集成，是什么意思？",
    "options": [
      "它们用自己的调度器替换 app.fetch",
      "它们需要分叉路由器",
      "它们只在浏览器中运行",
      "它们通过普通的处理函数/中间件代码和 Fetch 标准的 Request/Response 值工作，因此 Hono 仍是路由层"
    ],
    "correctIndex": 3,
    "explanation": "因为处理函数是基于标准对象的普通函数，ORM 调用、队列入队或身份验证检查可插入处理函数或中间件。集成不需要框架内部钩子。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "子应用已经用了 basePath('/v1')，又用 app.route('/api', subApp) 挂载时应注意什么警告？",
    "options": [
      "挂载会相互抵消，路由在 '/' 服务",
      "子应用一旦挂载到任何地方，basePath 就被忽略",
      "TypeScript 禁止 basePath 与 route() 组合",
      "前缀会叠加，实际路由变成 /api/v1/...，除非丢弃两个前缀中的一个"
    ],
    "correctIndex": 3,
    "explanation": "挂载加上 /api，而子应用的自有路由在 basePath 下已携带 /v1。每个前缀段应从一处负责，避免双重路径。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "内置 cache 中间件的 Cache-Control maxAge 与 ETag 有何不同？",
    "options": [
      "maxAge 是验证器；ETag 告诉缓存可复用响应多长时间",
      "它们是同一头两种拼写",
      "maxAge 给已存响应声明新鲜期，ETag 标识版本用于再验证",
      "两者都不适用于 GET 响应"
    ],
    "correctIndex": 2,
    "explanation": "新鲜期（max-age）表示无需询问即可复用；ETag 表示廉价地询问已存副本是否仍是最新的。缓存中间件依靠 Cache-Control 指令作用于其已存条目。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Hono JSX 中组件把 props 展开到原生元素上（例如 <a {...props}>）时会怎样？",
    "options": [
      "展开属性成为元素的文本内容",
      "展开仅在组件上有效，在元素上无效",
      "用展开后元素丢失全部属性",
      "展开的 props 作为属性传给该元素，调用方可用一个对象转发 href、class 和处理函数"
    ],
    "correctIndex": 3,
    "explanation": "JSX 把展开编译到目标上。在原生元素上，键成为 HTML 属性，这正是小封装组件无需枚举每个 prop 就能转发的方式。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "测试为何通过 Request signal 中止 app.request，而不是简单忽略其结果？",
    "options": [
      "app.request 对带 signal 的请求一律拒绝",
      "中止只改变响应状态文本",
      "各 Fetch 实现都忽略 signal",
      "已中止的 signal 模拟客户端断开到达处理函数，演练应用内部的超时和取消路径"
    ],
    "correctIndex": 3,
    "explanation": "处理函数可观察 c.req.raw.signal。测试中传入已中止或正在中止的 signal，验证应用以对消失客户端的方式停止工作。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "自定义 onError 处理函数在格式化错误时自身抛错，兜底是什么？",
    "options": [
      "客户端收到原处理函数的响应不变",
      "Hono 重试原处理函数一次",
      "错误传播到最后手段的 500 样式响应，而不是无限穿过 onError 循环",
      "进程以抛出的错误退出"
    ],
    "correctIndex": 2,
    "explanation": "错误处理必须收敛。如果格式化用的 onError 也失败，框架回退到通用错误响应，而不是递归穿过同一处理函数。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Hono 的 TrieRouter（某些配置使用）与纯模式列表路由器相比强调什么？",
    "options": [
      "它把处理函数存在 Cookie 中",
      "它要求每条路由都是 WebSocket",
      "它禁用静态片段优先级",
      "它把路径片段组织成树，匹配时共享前缀只遍历一次"
    ],
    "correctIndex": 3,
    "explanation": "片段树在查找时共享路由间的公共前缀。这适合有许多路由共享 /orgs/:id/... 之类前缀的 API。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "为什么应让 c.set 值限于每次请求，而不是在中间件中把每用户数据写进模块级变量？",
    "options": [
      "模块变量读取更慢",
      "Context 存储跨进程共享",
      "Hono 完全禁止模块级变量",
      "并发请求在 await 点交错，共享变量会把一个用户的值泄漏进另一个的响应"
    ],
    "correctIndex": 3,
    "explanation": "异步处理函数在 await 处让出，期间其他请求运行。每次请求专属的 Context 存储是防止跨用户泄漏的隔离边界。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "compress() 与 etag() 中间件同时注册时应考虑什么相互作用？",
    "options": [
      "它们互相抵消，都变为空操作",
      "compress() 完全禁用条件请求",
      "etag() 必须在路由器存在之前注册",
      "压缩会改变响应体，因此再验证语义必须指已协商编码实际发送的表示"
    ],
    "correctIndex": 3,
    "explanation": "ETag 标识一个表示。如果压缩按 Accept-Encoding 改变字节，缓存需要与正在服务的编码变体一致的验证器。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "服务器路由用状态码返回 c.json 但没有显式对象模式时，hc 的 TypeScript 故事如何变化？",
    "options": [
      "推断失败，客户端类型自动变成 any",
      "类型系统在所有情况下都忽略状态码",
      "客户端仍从 c.json 参数推断字面载荷形状，并把状态码推断为字面类型",
      "hc 在给任何路由标注类型前需要 Zod 模式"
    ],
    "correctIndex": 2,
    "explanation": "c.json(obj, 201) 同时贡献对象形状和 201 字面量到路由类型。hc 无需单独模式定义即可呈现该联合。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Hono 在处理函数中读取已验证的 cookie 目标的 helper 有什么目的？",
    "options": [
      "它以无类型方式从头重新解析 Cookie 头",
      "它在验证后删除 Cookie",
      "它把 Cookie 转成 JSON 请求体字段",
      "它在声明的模式下返回已检查的 Cookie 值，处理函数读取带类型的 session/theme 值，而不是原始头片段"
    ],
    "correctIndex": 3,
    "explanation": "'cookie' 目标验证器把 Cookie 对收集成对象并按模式检查。valid('cookie') 随后给处理函数带类型的值，而不是手动拆头。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "用自定义方法字符串（如 'PURGE'）的 app.on 什么时候比 app.all 更可取？",
    "options": [
      "app.all 不能注册任何处理函数",
      "自定义方法由 RPC 客户端处理",
      "app.on 正好针对所列方法，而 app.all 还会对同一路径上的 GET/POST 应答",
      "方法必须小写注册 app.all 才行"
    ],
    "correctIndex": 2,
    "explanation": "app.on 接受显式方法列表，因此只处理 PURGE 的处理函数不会吞掉该路径上的普通动词。app.all 是给真正任意方法的端点。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "给定 app.get('/shops/:shopId/items/:itemId', (c) => c.json(c.req.param())) 和 GET /shops/s9/items/i4，JSON 响应体是？",
    "options": [
      "{\"shopId\":\"s9\"}，因为嵌套参数在第一次捕获处停止",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"}，但 id 值是数字",
      "{\"s9\":\"i4\"}，以值而非名称为键",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"}，两个捕获都是字符串"
    ],
    "correctIndex": 3,
    "explanation": "param() 不带参数返回以声明名称为键的每个命名捕获。shopId 和 itemId 都是字符串出现。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "给定中间件：c.set('visits', 1); await next(); c.set('visits', 2)，处理函数返回 c.text(String(c.get('visits')))，客户端收到什么响应体？",
    "options": [
      "'2'，因为 next() 之后设置在处理函数前运行",
      "空响应体，因为 next() 之后的设置被丢弃",
      "'12'，因为两个值被拼接",
      "'1'，因为处理函数在两次设置之间作为下游运行，在第二次设置执行前作答"
    ],
    "correctIndex": 3,
    "explanation": "处理函数在两次 c.set 调用之间于 await next() 期间执行。因此它读到 1；之后设置成 2 发生在响应产生之后。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "给定 app.patch('/notes/:id', (c) => c.json({ id: c.req.param('id'), ok: true })) 和 PATCH /notes/n77 请求，响应是？",
    "options": [
      "404，因为 Hono 没有 patch helper",
      "405，因为 PATCH 需要 app.on",
      "{\"id\":77,\"ok\":true}，id 被解析为数字",
      "{\"id\":\"n77\",\"ok\":true}，回显自命名捕获"
    ],
    "correctIndex": 3,
    "explanation": "app.patch 与其他动词 helper 一样注册 PATCH 路由。捕获到的 id 仍是路径片段中的字符串 'n77'。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "给定处理函数：const raw = c.req.raw.clone(); const copy = await raw.text(); const parsed = await c.req.json(); return c.json({ copy, echoed: parsed.n })，客户端 POST JSON {\"n\":5}，响应是？",
    "options": [
      "500，因为 clone() 不能在 raw 上调用",
      "{\"copy\":\"\",\"echoed\":5}，因为克隆排空了原请求体",
      "{\"copy\":\"{\\\"n\\\":5}\",\"echoed\":5}，因为克隆在消费任一请求体前取了，两次读取都成功",
      "{\"copy\":\"\",\"echoed\":null}，因为 raw.text() 消费了原请求体"
    ],
    "correctIndex": 2,
    "explanation": "任何读取前克隆会把流分成两份可消费副本。克隆产生原始文本，原请求体下游仍可解析为 JSON。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "给定 POST /cart 上 zValidator('json', z.object({ qty: z.coerce.number().int() })) 和请求体 {\"qty\":\"3\"}，处理函数把 valid('json').qty 读为？",
    "options": [
      "字符串 '3'，因为强制转换仅用于输出",
      "被拒绝的请求，因为 JSON 数字必须以数字到达",
      "null，因为类型不同时 qty 被丢弃",
      "3（数字），因为 z.coerce.number() 在验证期间转换字符串"
    ],
    "correctIndex": 3,
    "explanation": "强制转换模式在解析时转换线上传输的值。JSON 中的字符串 '3' 仍可为处理函数强制转换为数字 3。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "给定 const client = hc<AppType>('http://api.test', { headers: { 'X-App': 'shop' } }) 和调用 client.items.$get()，请求使用哪个 URL 和头？",
    "options": [
      "GET http://api.test/items 且无自定义头，因为头只适用于 $post",
      "POST http://api.test/items，头在 JSON 请求体中",
      "GET http://api.test/X-App，shop 作为查询值",
      "GET http://api.test/items，每次调用都由客户端选项供给 X-App: shop"
    ],
    "correctIndex": 3,
    "explanation": "hc 选项中的客户端级头会被应用到客户端发出的请求。$get 到 /items 时携 X-App: shop，与带类型路由一起。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "给定 new Hono<{ Variables: { traceId: string } }>()，处理函数读取 c.var.traceId 而没有中间件设置它，处理函数运行时观察到什么？",
    "options": [
      "类型在编译时保证该值是非空字符串",
      "c.var 给出字符串 'undefined'",
      "运行时为 undefined，尽管声明了类型，因为类型不会填充每次请求的存储",
      "工厂供给的空 Hono 应用实例"
    ],
    "correctIndex": 2,
    "explanation": "泛型描述预期形状；它们不运行中间件。如果什么都没调用 c.set('traceId', ...)，运行时值就缺失，与声明类型无关。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "给定 app.use('/deals/*', basicAuth({ verify: (u, p) => u === 'promo' && p === 'deal1' }))，GET /deals/today 带 Basic promo:deal1，再加无身份验证的 GET /catalog，结果是？",
    "options": [
      "两个请求都返回 401，因为限范围身份验证全局生效",
      "GET /deals/today 返回 401，/catalog 返回 200",
      "GET /deals/today 通过身份验证到达其处理函数，而 /catalog 从不运行限定范围的中间件，正常返回",
      "两个处理函数都无身份验证运行，因为 basicAuth 只记录凭据"
    ],
    "correctIndex": 2,
    "explanation": "按路径限定的 basicAuth 只守卫 /deals/*。正确凭据到达 deals 处理函数；/catalog 在模式之外，不受影响。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "给定 jwt({ secret: 's3cr3t', cookie: 'auth' }) 和携带 Cookie: auth=<valid-token> 的请求，受保护处理函数如何读取载荷？",
    "options": [
      "401，因为设置 secret 时 jwt 中间件忽略 Cookie",
      "undefined，因为 Cookie 令牌需要在处理函数中用 decode()",
      "c.get('jwtPayload') 读取已验证载荷，因为 Cookie 令牌像 Bearer 令牌一样被验证了",
      "500，因为 Cookie 名不能含 'auth'"
    ],
    "correctIndex": 2,
    "explanation": "配置 cookie 后，jwt 中间件从该 Cookie 提取令牌并以同样方式验证。下游代码照常读取已验证载荷。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "给定 cors({ origin: 'https://shop.example', allowHeaders: ['X-Cart-Id'] }) 和请求 X-Cart-Id 的预检，预检响应包含？",
    "options": [
      "索要 X-Cart-Id 值的 401",
      "没有 allow-headers，因为 allowHeaders 只影响实际请求",
      "以 Access-Control-Allow-Origin: * 取代已配置来源",
      "Access-Control-Allow-Headers 列出 X-Cart-Id（外加默认项），浏览器可为后续实际请求发送该头"
    ],
    "correctIndex": 3,
    "explanation": "预检协商自定义请求头。在 allowHeaders 中列 X-Cart-Id，会在 Access-Control-Allow-Headers 中宣告，后续请求可携带它。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "给定处理函数：setCookie(c, 'lang', 'fr=CA', { path: '/' })；随后请求发送 Cookie: lang=fr=CA，getCookie(c, 'lang') 返回？",
    "options": [
      "'fr'",
      "整个 'lang=fr=CA' 对，包括名称",
      "undefined，因为含 '=' 的值被丢弃",
      "'fr=CA'，因为值合法地可能包含 '='，解析只在第一个 '=' 处拆分"
    ],
    "correctIndex": 3,
    "explanation": "Cookie 解析在每个对的第一个 '=' 处拆分。余下的 'fr=CA' 是值，这就是 getCookie 原样返回它的原因。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "给定用 streamSSE 写事件 'tick' 数据 '1'、再写 '2' 的 SSE 处理函数，发送 Last-Event-ID: 1 的重连 EventSource 应收到？",
    "options": [
      "两个事件合并为一个数据字段",
      "自动收到 Hono 核心重发的未收到的 '2' 事件",
      "404，因为 SSE 流不能重连",
      "只得到全新订阅，协议本身不保证重播；重播取决于服务器处理函数利用最后 id 恢复其事件源"
    ],
    "correctIndex": 3,
    "explanation": "SSE 重连是浏览器行为；恢复是应用逻辑。服务器自行读 Last-Event-ID，并决定从自身事件日志重播什么。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "给定把 getRequestListener(app) 传给已存在的 http.createServer，传入的 Node 请求由谁处理？",
    "options": [
      "RPC 客户端拦截套接字流量",
      "Hono 每次请求在随机端口打开第二个服务器",
      "由路由合成的 Express 中间件",
      "监听器把它转换成 Fetch Request，调用 app.fetch，并把 Response 写回 Node 响应对象"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener 是 Node 桥梁：它把 req/res 适配为 app.fetch 期望的 Fetch 对象，并把返回的 Response 流回。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "给定 const billing = new Hono().post('/charge', h)；app.route('/pay', billing)；POST /pay/charge 请求由谁服务？",
    "options": [
      "404，因为 route() 只挂载 GET 处理函数",
      "根应用的 notFound 处理函数，因为子应用 POST 被丢弃",
      "/pay 前缀下 billing 的 /charge 处理函数，返回其正常响应",
      "GET /charge 处理函数，因为 POST 在挂载时被改写"
    ],
    "correctIndex": 2,
    "explanation": "挂载保留方法和路径。POST /pay/charge 匹配在 /pay 下组合的子应用 POST /charge 路由。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "给定 GET /feed 上 maxAge 60 的 cache 中间件，返回 'v1'，60 秒内第二个相同 GET 收到？",
    "options": [
      "新的 500，因为缓存响应立即过期",
      "重定向到 /feed?cached=1",
      "只有客户端重发 ETag 时才收到 v1",
      "在 maxAge 内用 Cache-Control 新鲜期返回已存的 'v1' 响应，而不是重跑处理函数"
    ],
    "correctIndex": 3,
    "explanation": "缓存中间件在 maxAge 窗口内按其键存储响应。该窗口内的重复请求从缓存服务，不重跑处理函数。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "给定 JSX const Row = (p) => <li {...p}>{p.label}</li> 用作 <Row class=\"hot\" label=\"Sale\" />，渲染出的 <li> 包含？",
    "options": [
      "什么都没有，因为组件不能把 props 展开到元素上",
      "只有 label=\"Sale\"，因为 class 被组件消费了",
      "字面文本 '{...p}'，因为展开没有被编译",
      "class=\"hot\" label=\"Sale\" 作为属性，'Sale' 作为文本，因为展开转发 props，子元素渲染标签"
    ],
    "correctIndex": 3,
    "explanation": "把 p 展开到 <li> 上会把其条目转发为属性，{p.label} 渲染为元素文本。Row 这类封装组件正依靠这种转发。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "给定 app.onError((err, c) => { throw new Error('formatter down') }) 和处理函数抛 new Error('db')，GET 请求收到？",
    "options": [
      "原始 'db' 错误响应体，因为 onError 被重试",
      "格式化失败者返回的 200 空响应体",
      "挂起，因为错误处理等待 onError 返回",
      "通用 500 兜底响应，因为自定义错误格式化器自身失败了"
    ],
    "correctIndex": 3,
    "explanation": "抛错的 onError 不能自作兜底。Hono 面对这种情况用最后手段的错误响应作答，而不是递归或挂起。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "给定 Workers 处理函数：c.executionCtx.waitUntil(logLater()); return c.text('ok')，客户端收到？",
    "options": [
      "只有 logLater() 完成后才收到 'ok'，因为 waitUntil 阻塞响应",
      "流保持打开直到日志完成",
      "什么都不收到，直到下一个请求触发日志",
      "立即收到 'ok'，同时 logLater() 在 waitUntil 下于响应发送后继续"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil 是 Workers 上响应后工作的手段。客户端立即得到作答，运行时为日志 Promise 保持调用存活。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "给定 app.use(first, second)，两者都在 await next() 前记 'in'、之后记 'out'，处理函数记 'H'，日志序列是？",
    "options": [
      "second-in, first-in, H, first-out, second-out",
      "H, first-in, second-in, first-out, second-out",
      "first-in, H, second-in, second-out, first-out",
      "first-in, second-in, H, second-out, first-out"
    ],
    "correctIndex": 3,
    "explanation": "可变参数 use() 按列出顺序组合。first 是最外层：先进入、最后退出，second 和处理函数嵌在它内部。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "给定中间件：c.res = c.text('preset', 202)；处理函数从不调用 await next()、只是直接返回；GET 收到？",
    "options": [
      "500，因为处理函数返回 undefined",
      "返回 undefined 强制的 204 空响应体",
      "处理函数自身的隐式文本响应",
      "202 响应体 'preset'，因为上游设置的 Context 响应在处理函数无产出时站住"
    ],
    "correctIndex": 3,
    "explanation": "上游中间件用预设的 c.res 让链短路，因此没有下游处理函数运行。该预设响应就是最终作答。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "给定客户端发送头 'AUTHORIZATION: Bearer tok'，处理函数读取 c.req.header('authorization')，值是？",
    "options": [
      "undefined，因为大小写必须完全一致",
      "空字符串，因为 Fetch 中头名称大小写敏感",
      "'Bearer tok'，因为 Headers 查找大小写不敏感",
      "'authorization'，因为查找回显询问的名称"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers 对名称查找做大小写不敏感规范化。询问 'authorization' 的处理函数能找到客户端的 'AUTHORIZATION' 条目。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "给定 hc<AppType>('http://unused.test', { fetch: async () => new Response(JSON.stringify({ stub: true }), { status: 200 }) }) 和 await client.ping.$get()，调用返回？",
    "options": [
      "网络错误，因为 unused.test 无法解析",
      "通过 HTTP 获取的真实 /ping 响应",
      "unused.test 服务器的 404",
      "桩化的 200 { stub: true } 响应，因为自定义 fetch 应答而非网络"
    ],
    "correctIndex": 3,
    "explanation": "fetch 选项替换传输。hc 把请求交给所供 fetch，测试无需服务器即可确定性地桩化响应。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "给定 jwt 中间件及其后的角色中间件，请求带角色声明 'viewer' 的有效令牌命中仅管理员处理函数，响应是？",
    "options": [
      "401，因为角色失败是身份验证失败",
      "200，因为有效令牌授予每个角色",
      "重定向到 /login 并保留 viewer session",
      "403 Forbidden，因为用户已通过身份验证但未获管理员授权"
    ],
    "correctIndex": 3,
    "explanation": "401 表示身份不明；403 表示已识别但不被许可。身份验证成功后的角色检查正确地对 viewer 产生 403。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "给定 cors({ origin: 'https://admin.example', allowHeaders: ['Authorization', 'X-Trace'] }) 和来自该来源请求头 X-Trace 的预检，浏览器继续是因为？",
    "options": [
      "预检对同路径请求始终成功",
      "带凭据请求忽略 allowHeaders",
      "响应回显 admin.example 的 Access-Control-Allow-Origin，并在允许头中列出 X-Trace",
      "服务器以 X-Trace 值本身应答预检"
    ],
    "correctIndex": 2,
    "explanation": "匹配的来源加上 Access-Control-Allow-Headers 中的 X-Trace 满足预检协商。浏览器随后带该头发送实际请求。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "给定处理函数转发上游响应体：const up = await fetch('https://files.example/big'); return new Response(up.body)，下载它的客户端收到？",
    "options": [
      "Hono 核心重编码为 JSON 的完整响应体",
      "500，因为处理函数只能返回 c.text/c.json 结果",
      "空响应体，因为上游流不能返回",
      "上游产生数据块时即转发的数据块，处理函数无需缓冲完整文件"
    ],
    "correctIndex": 3,
    "explanation": "用上游 ReadableStream 返回 Response 会增量管道传输字节。内存保持有界，而不是先装入整个文件。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "给定 const listener = getRequestListener(app)；const server = http.createServer(listener)；server.listen(3100)，对 3100 端口的请求由谁处理？",
    "options": [
      "adapter 合成的 Express 风格路由",
      "仅静态文件服务，路由被忽略",
      "Node 进程内运行的 RPC 客户端",
      "通过监听器转换每个 Node 请求而到达的 Hono app.fetch"
    ],
    "correctIndex": 3,
    "explanation": "你自己的 Node 服务器接收套接字；监听器把每个请求适配为 Fetch 形式，调用 app.fetch，并把 Response 写回。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "给定 const sub = new Hono().basePath('/v2').get('/status', h)；app.route('/api', sub)；GET /api/status 返回？",
    "options": [
      "h 返回 200，因为挂载时丢弃 basePath",
      "404，因为 basePath 与 route() 不能共存",
      "只有 /api/v2/status 时 h 返回 200，因为两个前缀叠加",
      "从 /api/status 重定向到 /api/v2/status"
    ],
    "correctIndex": 2,
    "explanation": "挂载加上 /api，而子应用的 basePath 已经加了 /v2。实际路径是 /api/v2/status，因此 /api/status 什么都不匹配。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "给定 GET /feed 前有 maxAge 30 的缓存中间件，31 秒后到达的请求，处理函数再次运行是因为？",
    "options": [
      "缓存条目只以 user agent 为键",
      "maxAge 只是浏览器可能忽略的提示，在服务器端无效",
      "已存条目超过新鲜期，因此中间件重新执行下游并存储新响应",
      "客户端收到 304，因为 maxAge 过期合成了条件请求"
    ],
    "correctIndex": 2,
    "explanation": "maxAge 后缓存副本已过期。中间件未命中（或重新验证），处理函数产生新响应供下一窗口存储。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "给定 JSX <span {...{ id: 'x1', title: 'Tip' }}>hi</span> 用 c.html 渲染，输出的 span 带有？",
    "options": [
      "无属性，因为元素上对象展开被忽略",
      "id=\"x1\" 和 title=\"Tip\" 属性，文本 'hi'",
      "字面 '{...}' 属性名",
      "只有 title，因为 id 被运行时保留"
    ],
    "correctIndex": 1,
    "explanation": "把对象展开到原生元素上会把每个键赋为属性。span 渲染时文本周围带 id 和 title。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "给定 const ctrl = new AbortController()；ctrl.abort()；const res = await app.request(new Request('http://t/slow', { signal: ctrl.signal }))，处理函数等待长操作并检查 c.req.raw.signal.aborted，处理函数观察到？",
    "options": [
      "signal.aborted === false，因为 app.request 剥离 signal",
      "正常完成的响应，因为已中止请求被重试",
      "signal.aborted === true，处理函数可放弃为已离开客户端做的工作",
      "signal.aborted === true，但只在处理函数返回后，因为 signal 被缓冲"
    ],
    "correctIndex": 2,
    "explanation": "传给 app.request 的 Request 把其 signal 作为 c.req.raw.signal 带入处理函数。已中止的 signal 让感知取消的代码立即停止。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "给定 TrieRouter 风格前缀 /orgs/:org/settings 和 /orgs/:org/members，对 /orgs/o1/settings 的请求通过遍历什么来匹配？",
    "options": [
      "共享的 /orgs/:org 片段一次，然后分支到 settings 分支",
      "按注册顺序从头检查每个已注册模式",
      "路径匹配前的 Cookie 查找",
      "RPC 客户端路由表而非服务器路由器"
    ],
    "correctIndex": 0,
    "explanation": "片段树在查找时共享公共前缀。匹配走 /orgs、:org 捕获，然后选其下的 settings 分支。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "给定两个并发请求，其处理函数在中间件设置 c.set('userId', <各自请求的用户>) 后都 await 一次 sleep，每个读取 c.get('userId') 的处理函数看到？",
    "options": [
      "任一请求最近设置的那个 userId",
      "两者都为 undefined，因为设置在 await 间丢失",
      "两个响应都为同第一个 userId",
      "各自请求自己的 userId，因为 Context 存储按请求隔离，即便处理函数交错"
    ],
    "correctIndex": 3,
    "explanation": "每个请求拥有自己的 Context，与 await 处交错无关。并发处理函数永不观察彼此的 c.set 值。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "给定 app.on('PURGE', '/cache', (c) => c.text('purged')) 和 GET /cache，响应是？",
    "options": [
      "'purged'，因为 app.on 对该路径匹配每个方法",
      "核心路由合成的 405 Method Not Allowed",
      "notFound 的 404，因为 /cache 只注册了 PURGE 处理函数",
      "200 响应体为空的清除确认"
    ],
    "correctIndex": 2,
    "explanation": "app.on 只注册所列方法。GET 在该路径不匹配任何处理函数，因此默认 notFound 处理作答，而不是运行 PURGE 处理函数。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "给定 zValidator('cookie', z.object({ theme: z.enum(['light', 'dark']) })) 和 Cookie: theme=neon，结果是？",
    "options": [
      "通过，theme 为 'neon'，因为枚举接受任意字符串",
      "通过但 theme 被丢弃，因为未知枚举值被剥离",
      "验证失败（默认 400），因为 'neon' 不在枚举中",
      "500，因为 cookie 目标不能验证"
    ],
    "correctIndex": 2,
    "explanation": "cookie 目标把 Cookie 收集成对象供模式检查。'neon' 违反枚举，因此验证以默认失败响应失败。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "给定 const route = new Hono().get('/health', (c) => c.json({ ok: true }, 200))；export type Route = typeof route；hc<Route>('http://h').health.$get() 对 200 的类型包含？",
    "options": [
      "错误类型，因为 200 响应不能标注类型",
      "状态 200 匹配的成功分支上 { ok: boolean }",
      "只有 URL 字符串，因为 $get 不返回响应体类型",
      "文件中每条路由的属性合并"
    ],
    "correctIndex": 1,
    "explanation": "c.json(obj, 200) 把 { ok: boolean } 贡献为 200 载荷类型。hc 按该状态字面量收窄结果。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "给定 new Hono<{ Bindings: { DB: string } }>()，处理函数 c.env.DB.concat('!')，app.request('/x', {}, { DB: 'main' })，处理函数基于 DB 'main' 返回？",
    "options": [
      "app.request 调用点类型错误，因为 env 不能模拟",
      "undefined.concat 抛错，因为模拟绕过 Bindings 类型",
      "类型为 string 的 'main!'，因为模拟环境满足声明的 Bindings 形状",
      "空字符串，因为模拟 env 值被丢弃"
    ],
    "correctIndex": 2,
    "explanation": "app.request 第三个参数是模拟 bindings 对象。提供 DB: 'main' 满足声明形状，处理函数在该值上计算。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "给定 /v2/* 上 bearerAuth({ verifyToken: async (t) => t.startsWith('live_') }) 和对 /v2/me 带 Authorization: Bearer live_abc 的请求，处理函数看到？",
    "options": [
      "401，因为 bearerAuth 只接受 Cookie 中的令牌",
      "403，因为令牌前缀被当作角色",
      "500，因为 verifyToken 必须是同步的",
      "/v2/me 处理函数响应，因为令牌通过了 verifyToken 中的前缀检查"
    ],
    "correctIndex": 3,
    "explanation": "bearerAuth 把决定委派给 verifyToken。'live_abc' 满足前缀谓词，请求继续下游。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "给定 jwt({ secret: 'k', alg: 'HS256' }) 和 exp 声明已过期的令牌发到受保护路由，响应是？",
    "options": [
      "200，过期载荷被信任一次宽限请求",
      "500，因为过期令牌是服务器错误",
      "jwt 中间件返回 401，因为过期是验证的一部分",
      "302 重定向到中间件虚构的刷新端点"
    ],
    "correctIndex": 2,
    "explanation": "验证包括 exp。过期令牌在处理函数信任其声明之前以 401 被拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "给定 cors({ origin: ['https://one.example', 'https://two.example'] }) 和来自 https://two.example 的简单跨源 GET，响应携带？",
    "options": [
      "Access-Control-Allow-Origin: https://two.example，回显匹配的已配置来源",
      "Access-Control-Allow-Origin: *，因为列表塌缩为通配符",
      "没有 CORS 头，因为简单请求跳过 CORS 中间件",
      "Access-Control-Allow-Origin: https://one.example，始终列表第一项"
    ],
    "correctIndex": 0,
    "explanation": "来源为列表时，中间件把请求 Origin 与列表匹配并回显匹配项，此处是 two.example。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "给定处理函数：const pref = getCookie(c, 'theme') ?? 'light'；return c.text(pref)，请求没有 theme Cookie，响应体是？",
    "options": [
      "字面文本 'undefined'",
      "500，因为 getCookie 在缺失时抛错",
      "'light'，因为 Cookie 缺失时空值合并回退供给默认值",
      "空响应体，因为 text() 丢弃 undefined 偏好"
    ],
    "correctIndex": 2,
    "explanation": "getCookie 对缺失的 Cookie 返回 undefined。?? 运算符代入 'light'，给处理函数其默认偏好。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "给定 streamSSE 在慢定时器上写入、客户端断开，处理函数的 onAbort 触发，以便它能？",
    "options": [
      "自动为同一客户端重启流",
      "取消定时器并退订其生产者，而不是写入死套接字",
      "为重连压缩剩余数据块",
      "把最后一个事件 id 作为 Cookie 重发"
    ],
    "correctIndex": 1,
    "explanation": "onAbort 通知生产者消费者已消失。处理函数应停止定时器和订阅，而不是继续生成无人接收的事件。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "给定 Deno.serve({ port: 8000, handler: app.fetch }) 和对 8000 端口的请求，Deno 如何投递？",
    "options": [
      "用标准 Request 调用 app.fetch，并使用返回的 Response",
      "在后台启动 Node adapter 服务器",
      "自动把处理函数转译为 Deno.serveHttp 路由",
      "对每个传入套接字调用 RPC 客户端"
    ],
    "correctIndex": 0,
    "explanation": "Deno 原生使用 Fetch，因此 app.fetch 就是 serve 处理函数。Deno 与应用之间不需要 adapter 转换层。",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "给定处理函数调用 ORM 查询（普通异步函数）然后返回 c.json(rows)，需要的 Hono 专属集成是？",
    "options": [
      "把 ORM 注册为路由器",
      "用 ORM 客户端替换 app.fetch",
      "什么框架专属的都不需要：await 后的 rows 只是异步处理函数中 c.json 的数据",
      "每个模型挂载一个子应用"
    ],
    "correctIndex": 2,
    "explanation": "生态库是处理函数内部的普通异步代码。Hono 负责路由；ORM 调用只是响应前 await 的工作。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "给定 const api = new Hono().get('/items', h)；const app = new Hono().route('/v1', api)；GET /v1/items 到达 h，GET /items 到达？",
    "options": [
      "也到达 h，因为挂载同时注册裸子路径",
      "api 子应用的 notFound 处理函数",
      "route() 发出的到 /v1/items 的重定向",
      "根应用的 404，因为子路由只在其 /v1 挂载下存在"
    ],
    "correctIndex": 3,
    "explanation": "挂载只在前缀下组合路径。根应用上从未注册裸 /items 路径，因此落入 notFound。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "给定 etag() 与 compress() 都已注册，压缩表示未变的重复 GET 应返回？",
    "options": [
      "200 带完整压缩响应体，因为 etag 只适用于 identity 编码",
      "If-None-Match 匹配当前表示标签时 304 无响应体",
      "带完整响应体的压缩 304",
      "412，因为两个缓存中间件冲突"
    ],
    "correctIndex": 1,
    "explanation": "匹配的验证器为正在服务的表示换得无响应体 304。压缩按协商改变字节，但匹配标签仍使响应体短路。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "给定 JSX 组件 const Item = ({ label }) => <li>{label}</li> 和通过 c.html 的 <ul><Item label=\"Pen\" /></ul>，输出包含？",
    "options": [
      "<ul><li>Pen</li></ul>",
      "<ul>Pen</ul>，没有组件返回的 li",
      "<ul><Item label=\"Pen\" /></ul> 字面文本",
      "什么都没有，因为组件需要先在客户端水合"
    ],
    "correctIndex": 0,
    "explanation": "服务器 JSX 调用组件函数，并发出其返回的 <li> 到 <ul> 内。label prop 成为元素文本。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "给定 const res = await app.request('/boom')；处理函数抛 new HTTPException(418, { message: 'teapot' }) 且未设置 onError，res.status 是？",
    "options": [
      "500，因为 HTTPException 默认是服务器错误",
      "418，异常消息由默认错误处理处理",
      "200，'teapot' 作为成功响应体",
      "404，因为抛出的错误变成未找到"
    ],
    "correctIndex": 1,
    "explanation": "默认处理尊重 HTTPException 选定的状态和消息。只有意外的非 HTTP 错误才塌缩为通用 500。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "给定 app.get('/dup/:a', h1) 和 app.get('/dup/:b', h2)，h1 调用 await next() 且什么都不返回，GET /dup/x 由谁服务？",
    "options": [
      "h1，因为即使 next() 后第一个注册始终获胜",
      "都不服务，因为重复形状是启动错误",
      "下游的 h2，因为 next() 委派给第二个匹配处理函数",
      "两个处理函数并行，响应体合并"
    ],
    "correctIndex": 2,
    "explanation": "同形状路由像中间件一样成链。h1 的 next() 运行 h2，h1 之后未添加时 h2 响应成为最终响应。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "给定中间件：await next()；c.res.headers.append('X-Seen', 'yes') 和处理函数返回 c.json({ ok: true })，GET 响应包含？",
    "options": [
      "没有 X-Seen 头，因为 next() 后代码无法触碰响应",
      "X-Seen 只出现在错误响应上",
      "名为 X-Seen 的重复 JSON 响应体字段而非响应头",
      "返回路上追加到处理函数响应上的 X-Seen: yes"
    ],
    "correctIndex": 3,
    "explanation": "await next() 后 c.res 是下游响应，响应头仍可变。在此处追加可修饰最终给客户端的响应。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "给定 app.post('/echo', async (c) => c.json(await c.req.json())) 及其已验证变体：zValidator('json', schema) 在读取 c.req.valid('json') 的同一处理函数之前，已验证处理函数收到？",
    "options": [
      "再次收到原始未解析响应体，因为验证器不存储结果",
      "空对象，因为 valid() 只在中间件中有效",
      "模式已解析（可能已强制转换）的 JSON 值，可直接回显",
      "FormData 对象，因为 json 验证器规范化为表单数据"
    ],
    "correctIndex": 2,
    "explanation": "验证器把已解析输出存放在 valid('json') 读取之处。处理函数使用该带类型的值，而不是重解析一次性响应体流。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "在 `new Hono({ router })` 中传入自定义路由器时，可以选择什么？",
    "options": [
      "为这个应用匹配模式的路由器实现，而不是总是使用默认的路由器选择",
      "应用的静态文件夹",
      "JSON 主体编码",
      "会话 Cookie 名称"
    ],
    "correctIndex": 0,
    "explanation": "new Hono({router}) 为应用选择匹配器，而不是依赖默认的路由器选择。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Hono 路由器家族中 RegExpRouter 与 TrieRouter 的思路有什么区别？",
    "options": [
      "TrieRouter 把每条路由编译为一个正则式，而 RegExpRouter 把路由存储在 trie 中",
      "RegExpRouter 把路由编译为正则表达式以便快速匹配，而 TrieRouter 沿段树遍历",
      "RegExpRouter 只处理查询字符串",
      "TrieRouter 每请求都要求查数据库"
    ],
    "correctIndex": 1,
    "explanation": "RegExpRouter 预编译模式为正则式以求速度；TrieRouter 沿段遍历，有助于处理正则式难以应付的模式。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "SmartRouter 如何选择处理请求的方式？",
    "options": [
      "每个请求随机选择一个路由器",
      "把路由合并为一个静态文件",
      "先尝试 RegExpRouter，当模式不被 RegExpRouter 支持时回退到其他路由器",
      "把匹配委托给浏览器"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter 按顺序尝试 RegExpRouter 和其他后端，当首个路由器处理不了某个模式时回退。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Hono 路由路径中的字面片段区分大小写吗？",
    "options": [
      "不，匹配前所有字面段都转成小写",
      "只有大写片段能匹配",
      "大小写只对查询值重要",
      "是，/Users 和 /users 这样的字面片段是不同的路径"
    ],
    "correctIndex": 3,
    "explanation": "路径按字面匹配，因此大小写不同的字面片段是不同的路由。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "查询字符串参与路由匹配吗？",
    "options": [
      "不，路由匹配 pathname，查询字符串通过 c.req.query() 单独读取",
      "参与，/items?x=1 需要在模式中有 ?x=1 后缀",
      "查询字符串变成 '*' 参数",
      "查询值必须与字面片段恰好匹配"
    ],
    "correctIndex": 0,
    "explanation": "匹配只使用 pathname；查询值通过 c.req.query() 单独获取。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "哪种模式形式用正则表达式约束一个参数？",
    "options": [
      "附加到字面路径的方括号",
      "在支持正则参数的路由器上采用 /posts/:slug{[a-z-]+} 这样的花括号模式",
      "名为 regex 的查询标志",
      "每个模式在 routes.json 中单独一条记录"
    ],
    "correctIndex": 1,
    "explanation": "受正则约束的参数在支持正则参数的路由器上使用 :name{pattern} 语法。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "当 /static/logo.png 与 /static/* 都可能匹配对 /static/logo.png 的请求时，哪种模式更具体？",
    "options": [
      "通配符，因为 * 先被检查",
      "后注册的那一个，与模式无关",
      "字面模式 /static/logo.png，因为具体片段胜过通配符",
      "两者都不是，Hono 报告路由冲突"
    ],
    "correctIndex": 2,
    "explanation": "字面片段比通配符更具体，因此无论注册顺序如何，它都胜出。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "通过在多个路径上注册同一个处理函数，能复用于多条路由吗？",
    "options": [
      "不能，每个处理函数在一个应用中只能注册一次",
      "只有 app.all 允许复用",
      "复用要求复制函数源码",
      "能，同一个处理函数可传给多个 app.get/app.post 注册"
    ],
    "correctIndex": 3,
    "explanation": "同一个处理函数可为许多“方法加路径”组合注册。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "注册兜底模式如 app.all('*', handler) 能实现什么？",
    "options": [
      "匹配任意路径的处理函数，常作单页应用入口或最终回退",
      "仅匹配根路径的处理函数",
      "仅匹配数字 ID 的路由",
      "禁用其他所有路由的模式"
    ],
    "correctIndex": 0,
    "explanation": "app.all('*', handler) 匹配每个路径，可用于服务单页应用或作最后回退。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "路径片段内的编码斜杠 (%2F) 如何被处理？",
    "options": [
      "总是把路径拆成两段",
      "使路由无法匹配",
      "追加到查询字符串",
      "匹配时仍留在一段内，捕获的参数中解码为 /"
    ],
    "correctIndex": 3,
    "explanation": "%2F 在匹配时不拆分片段；捕获值之后再做百分比解码。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "`c.json(data, status)` 返回什么样的值？",
    "options": [
      "带 JSON 主体、JSON 内容类型和给定状态的 Web 标准 Response",
      "运行时之后才序列化的普通 JavaScript 对象",
      "Cookie 值",
      "中间件须手动解析的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "c.json 以所要求状态构建带 application/json 内容类型的 JSON Response。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "`c.text(body, status)` 在其构建的响应上设置什么？",
    "options": [
      "application/json 内容类型",
      "主体文本、text/plain 内容类型和所选状态",
      "重定向 Location 头",
      "完全不设置内容类型"
    ],
    "correctIndex": 1,
    "explanation": "c.text 以所要求状态构建 text/plain Response。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "中间件如何添加一个头，使其在处理函数之后返回自身响应时仍应出现？",
    "options": [
      "把头写进请求体",
      "从中间件返回字符串",
      "在 next() 之前用 c.header() 设置，使预置头合并到处理函数的响应中",
      "只有处理函数能设置响应头"
    ],
    "correctIndex": 2,
    "explanation": "在 next() 之前用 c.header() 预置的头会合并进下游处理函数的响应。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Context 上的 `c.res` 有何用途？",
    "options": [
      "存储请求查询值",
      "是数据库连接",
      "列出已注册路由",
      "暴露当前响应，使中间件可在 next() 后检查或替换它"
    ],
    "correctIndex": 3,
    "explanation": "c.res 暴露在途响应，使中间件可检查状态/头或替换它。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "在 next() 之前赋值 `c.res = newResponse` 对之后返回自身响应的下游处理函数有什么影响？",
    "options": [
      "处理函数返回的响应会替换预置响应，除非中间件之后重新赋值 c.res",
      "预置响应总是胜出，处理函数被跳过",
      "它把预置主体追加到处理函数主体后",
      "它抛错，因为 c.res 只读"
    ],
    "correctIndex": 0,
    "explanation": "处理函数返回的响应会取代先前预置的 c.res，除非中间件在 next() 后重新赋值它。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "`c.status(code)` 与之后未传状态的 `c.json(...)` 如何相互配合？",
    "options": [
      "c.json() 总把状态重置为 200",
      "先设置的状态被用于 c.json() 构建的响应",
      "c.status() 只在中间件中有用",
      "状态被存为 Cookie"
    ],
    "correctIndex": 1,
    "explanation": "c.status() 记录下一个未传状态的响应辅助函数所用的状态。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "handlers"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "在 Cloudflare Workers 运行时之外访问 `c.executionCtx` 时会抛出什么或做怎样处理？",
    "options": [
      "返回 process.env",
      "创建假定时器",
      "因该运行时没有执行上下文而抛出",
      "返回请求体"
    ],
    "correctIndex": 2,
    "explanation": "executionCtx 仅限 Workers；在其他地方读取会因不存在执行上下文而抛出。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Context 上供 c.set 与 c.get 使用的带类型变量通常如何声明？",
    "options": [
      "向 topics.json 添加字段",
      "标注处理函数返回类型",
      "变量总是 `any`，没有类型选项",
      "通过应用或工厂的 Variables 泛型，例如 new Hono<{ Variables: { userId: string } }>()"
    ],
    "correctIndex": 3,
    "explanation": "Variables 泛型使 c.set/c.get 的键与值类型在编译时被检查。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "`c.newResponse(body, init)` 给处理函数带来 c.json() 本身无法表达的什么？",
    "options": [
      "由主体加状态与头 init 对象构建的完全定制 Response",
      "数据库事务",
      "自动内容协商",
      "WebSocket 升级"
    ],
    "correctIndex": 0,
    "explanation": "c.newResponse 让调用方提供任意主体/状态/头，而不是辅助函数固定形态。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "中间件如何向响应头追加第二个值而不是替换它？",
    "options": [
      "用相同值调用 c.header 两次，这样总是追加",
      "改为设置 c.req 上的头",
      "追加模式只在处理函数可用",
      "向 c.header(name, value, { append: true }) 传 { append: true } 选项参数"
    ],
    "correctIndex": 3,
    "explanation": "c.header 的 append 选项会添加值而不是覆盖已有的头。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "logger() 这样的中间件工厂返回什么？",
    "options": [
      "以那些选项配置好的中间件函数，可用 app.use() 注册",
      "HTTP 服务器实例",
      "结束每个请求的路由处理函数",
      "JSON schema"
    ],
    "correctIndex": 0,
    "explanation": "logger() 等工厂返回可供 app.use() 使用的已配置中间件函数。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "ecosystem"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "在洋葱模型中，next() 后的代码相对处理函数在什么顺序运行？",
    "options": [
      "总是处理函数之前",
      "next() 后代码在处理函数之后运行，从最内层中间件向外",
      "仅当处理函数抛错时",
      "只在进入时按注册顺序"
    ],
    "correctIndex": 1,
    "explanation": "next() 后代码在返回途中运行，先最内层，在下游完成后。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "中间件想短路一个响应时应怎么做？",
    "options": [
      "调用 next() 两次",
      "抛通用 Error",
      "不调用 next()，直接返回 Response（例如 c.text('blocked', 401)）",
      "设置 Cookie 并返回 undefined"
    ],
    "correctIndex": 2,
    "explanation": "不调用 next() 而返回 Response 即短路：下游处理函数永不运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "来自 hono/factory 的 createMiddleware 与普通内联函数相比通常如何使用不同？",
    "options": [
      "它把中间件编译为 WebAssembly",
      "它自动全局注册中间件",
      "它完全取代 next() 的需要",
      "它创建可复用中间件，其 Context 与环境类型由所供泛型决定"
    ],
    "correctIndex": 3,
    "explanation": "createMiddleware<E>() 构建 Context/env 由 E 定型的可复用中间件。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "认证中间件通常为何应在从 c.get() 读取已认证用户的处理函数之前运行？",
    "options": [
      "因为在 Context 上设置用户值的中间件须在处理函数读取前执行",
      "处理函数根本读不到 Context 变量",
      "认证中间件须最后才有效",
      "Hono 中顺序从不重要"
    ],
    "correctIndex": 0,
    "explanation": "中间件按注册顺序运行，故设置者须在处理函数/读取者之前运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "若中间件调用 `await next()` 后返回全新 Response，而不是动 c.res，会发生什么？",
    "options": [
      "两个响应拼接后发出",
      "返回的响应取代下游响应发给客户端",
      "下游响应总是胜出",
      "Hono 自动合并两者主体"
    ],
    "correctIndex": 1,
    "explanation": "在 await next() 后返回的 Response 完全取代下游响应。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "带路径作用域的 app.use('/api/*', mw) 注册与 app.use(mw) 有何不同？",
    "options": [
      "带作用域的中间件只在处理函数后运行",
      "无作用域的中间件只对 POST 运行",
      "带作用域形式只对 /api/ 下请求运行，无作用域形式对每个请求运行",
      "限定作用域改变 URL 路径"
    ],
    "correctIndex": 2,
    "explanation": "app.use('/api/*', mw) 把 mw 限定到该前缀；app.use(mw) 对所有请求运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "修改响应的代码何时应放在 `await next()` 之后而不是之前？",
    "options": [
      "仅记录用户名时",
      "处理函数尚注册时",
      "从不，next() 后代码被忽略",
      "需要检查或改变下游产生的最终状态、头或主体时"
    ],
    "correctIndex": 3,
    "explanation": "next() 后 c.res 持有最终响应，故状态/头可在那处调整。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "一次调用中用 app.use(a, b, c) 注册中间件有什么效果？",
    "options": [
      "这些中间件按所列顺序作为一条组合链运行",
      "它们并行运行并竞速",
      "只注册第一个",
      "它们按字母排序"
    ],
    "correctIndex": 0,
    "explanation": "app.use(a, b, c) 按该顺序把它们组合为一条中间件链。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "中间件不等待任何东西时可以是同步函数吗？",
    "options": [
      "不能，中间件必须总是 async 函数",
      "同步中间件不能设置 Context 变量",
      "同步中间件只在测试中可用",
      "能，调用 next() 或返回 Response 的普通同步中间件是有效的"
    ],
    "correctIndex": 3,
    "explanation": "中间件可以同步；仅当需要等待时才需 async。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "终止处理函数须做而中间件不必做的事情是什么？",
    "options": [
      "返回结束请求的 Response；中间件可改为调用 next() 并什么都不返回",
      "必须调用 next() 才能到达处理函数",
      "返回普通对象让 Hono 序列化",
      "终止处理函数不能是 async"
    ],
    "correctIndex": 0,
    "explanation": "终止处理函数产生最终 Response；中间件可用 next() 交出控制并以 void 结束。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "哪个注册辅助函数为某路径上每种 HTTP 方法注册处理函数？",
    "options": [
      "app.any(path, handler)",
      "app.all(path, handler)",
      "用于终止处理的 app.use(path, handler)",
      "app.on('*', path, handler)"
    ],
    "correctIndex": 1,
    "explanation": "app.all 为该路径上每种 HTTP 方法注册处理函数。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "为何通过 app.on 为 PUT 与 PATCH 注册一个处理函数？",
    "options": [
      "PUT 与 PATCH 必须总用独立处理函数",
      "app.on 合并两者的请求体",
      "两种方法通常替换/更新同一资源，故一个处理函数可实现共同更新逻辑",
      "一种方法会遮蔽另一种"
    ],
    "correctIndex": 2,
    "explanation": "PUT 与 PATCH 常共享更新语义，故一个 app.on 处理函数可免重复。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "单个路由注册可以取多个用 next() 串联的处理函数吗？",
    "options": [
      "不能，多余处理函数抛注册错误",
      "只有中间件可串联",
      "串联处理函数自动共享同一响应体",
      "能，一起传入的处理函数按序运行，各自可调用 next()"
    ],
    "correctIndex": 3,
    "explanation": "同一路由上多个处理函数按序运行；各自可 await next() 继续。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "当无中间件预置 c.res 时，处理函数返回值 undefined 意味着什么？",
    "options": [
      "该处理函数没有终止响应，不同于返回 Response",
      "Hono 合成 JSON {ok:true} 主体",
      "自动当作状态 204",
      "总重试下一路由"
    ],
    "correctIndex": 0,
    "explanation": "返回 undefined 使该处理函数没有终止响应（不同于 Response）。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Hono 中 GET 路由为何通常也应答 HEAD 请求？",
    "options": [
      "路由器把 HEAD 改写为 POST",
      "HTTP 期望 HEAD 像 GET 但无主体，且 Hono 默认用 GET 处理函数服务 HEAD",
      "浏览器从不向 API 发 HEAD",
      "app.get 在代码中显式注册 HEAD"
    ],
    "correctIndex": 1,
    "explanation": "HEAD 像无主体的 GET；Hono 默认用 GET 路由服务 HEAD。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "处理函数可返回普通 Web Response 而不是 c.json()/c.text() 结果吗？",
    "options": [
      "不能，处理函数须用 Context 响应辅助函数",
      "普通 Response 仅允许在中间件中",
      "能，直接返回 new Response(body, init) 是有效处理结果",
      "返回 Response 除非 async 否则抛错"
    ],
    "correctIndex": 2,
    "explanation": "处理函数可返回任何 Response，包括直接用 new Response() 构建的。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "以 app.fetch 暴露的 fetch 处理函数接受什么并返回什么？",
    "options": [
      "仅 Node IncomingMessage",
      "端口号与回调",
      "什么都不接受，它自启动监听",
      "标准 Request 与标准 Response 的 Promise"
    ],
    "correctIndex": 3,
    "explanation": "app.fetch 是标准 fetch 处理函数：输入 Request，输出 Promise<Response>。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "何时用自定义方法字符串的 app.on 而非 app.all 有用？",
    "options": [
      "仅特定非标准或单一方法应到达处理函数时",
      "每种方法都应匹配时",
      "注册全局中间件时",
      "路径只是兜底通配符时"
    ],
    "correctIndex": 0,
    "explanation": "app.on('<METHOD>', ...) 针对一种（可能自定义的）方法，不同于 app.all。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "处理函数可通过返回调用另一处理函数产生的 Response 来委托吗？",
    "options": [
      "不能，处理函数只能返回 c.json() 结果",
      "委托只能用 app.route",
      "返回的响应被丢弃",
      "能，返回该处理函数的 Response 即使其成为本路由响应"
    ],
    "correctIndex": 3,
    "explanation": "返回另一处理函数的 Response 即把响应产生委托给它。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "c.req 在原始 Request 之外暴露什么？",
    "options": [
      "HonoRequest 辅助函数如 param()、query()、header() 与 valid()，与标准 API 并存",
      "仅 Node.js 流方法",
      "SQL 查询构造器",
      "路由表"
    ],
    "correctIndex": 0,
    "explanation": "HonoRequest 在标准 Request API 之上添加 param/query/header/valid 辅助函数。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "客户端同头发送两次时，c.req.header(name) 返回什么？",
    "options": [
      "仅最后一个值",
      "按 Fetch Headers 语义合并为单个字符串的头值",
      "值数组",
      "undefined，重复头无效"
    ],
    "correctIndex": 1,
    "explanation": "Fetch Headers.get() 把重复头合并为以逗号连接的单个字符串。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "需要时处理函数如何直接从完整 URL 解析查询值？",
    "options": [
      "仅 c.req.raw.query() 可用",
      "查询字符串从 c.req.url 中被删掉",
      "用 new URL(c.req.url).searchParams，与 c.req.query() 辅助函数并用",
      "URL 解析需要路由器"
    ],
    "correctIndex": 2,
    "explanation": "c.req.url 是完整请求 URL，故 URLSearchParams 可直接读取其查询。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "处理函数如何为未验证的 JSON 主体读取定型？",
    "options": [
      "验证器是给主体定型的唯一方法",
      "须经 unknown 强转",
      "json() 接受 schema 参数",
      "调用 c.req.json<YourType>() 使解析值带类型"
    ],
    "correctIndex": 3,
    "explanation": "c.req.json<T>() 提供无验证器带类型主体的泛型逃逸口。",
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
    "question": "处理函数对空主体 await c.req.json() 会怎样？",
    "options": [
      "JSON 解析抛错，流入 onError（通常 400/500），除非处理函数自行防护",
      "自动解析为 {}",
      "解析为 null",
      "路由器在处理函数之前返回 411"
    ],
    "correctIndex": 0,
    "explanation": "空主体不是有效 JSON，故 c.req.json() 抛错流入错误处理。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "error-handling"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "c.req.parseBody() 处理什么而 c.req.json() 不处理什么？",
    "options": [
      "带数字 ID 的 JSON 数组",
      "多部分与 urlencoded 表单主体，解析为表单字段",
      "响应头",
      "路径参数"
    ],
    "correctIndex": 1,
    "explanation": "parseBody 解析 multipart/urlencoded 表单字段，json() 无法处理。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "标准 Request 流为何只能读取一次主体？",
    "options": [
      "Hono 路由后删除主体",
      "验证器永久缓存每个主体",
      "Fetch 主体是一次性流，除非消费前克隆",
      "路由器设计主体一个处理函数后过期"
    ],
    "correctIndex": 2,
    "explanation": "Fetch 主体流只消费一次；要读两次须先克隆。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "处理函数能对同一未克隆请求先调 c.req.text() 再调 c.req.json() 吗？",
    "options": [
      "能，Hono 自动缓存已解析主体",
      "仅当其间运行验证器",
      "文本读取设计为可重放",
      "不能，一次性主体流已消费，除非事先克隆请求否则第二次读取失败"
    ],
    "correctIndex": 3,
    "explanation": "主体是一次性流；第二次读取需要消费前取得的克隆。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "客户端未发某头时，c.req.header(name) 如何表现？",
    "options": [
      "返回 undefined",
      "总是返回空字符串",
      "抛 TypeError",
      "返回头名称本身"
    ],
    "correctIndex": 0,
    "explanation": "缺失头读为 undefined，故调用方须显式处理缺席。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "与 c.req.url 相比，c.req.path 返回什么？",
    "options": [
      "带查询的完整 URL",
      "仅查询字符串",
      "请求方法",
      "仅 pathname 部分，而 url 是完整请求 URL"
    ],
    "correctIndex": 3,
    "explanation": "c.req.path 只取 pathname；c.req.url 含方案、主机与查询。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "除 JSON 主体外，Hono 验证器辅助函数还能验证哪些请求目标？",
    "options": [
      "查询、路径参数、头、Cookie、表单数据与 JSON",
      "仅 JSON 与查询",
      "仅 Authorization 头",
      "仅 multipart 文件"
    ],
    "correctIndex": 0,
    "explanation": "验证器辅助函数覆盖 json、query、param、header、cookie 与 form 目标，不只是 JSON。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "传给验证器检查函数的 `valid()` 参数对 json 目标包含什么？",
    "options": [
      "最终 Response",
      "模式检查或手动检查之前的已解析 JSON 主体值",
      "路由参数对象",
      "原始请求头"
    ],
    "correctIndex": 1,
    "explanation": "json 验证器的检查函数收到待检查或转换的已解析主体值。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "在处理函数中用 c.req.valid('json') 读已验证值为何胜过用 await c.req.json() 重解析？",
    "options": [
      "valid() 第二次重读流",
      "json() 不能在处理函数中调用",
      "验证器已消费并转换主体流，valid() 返回那已存储的带类型结果",
      "验证器把主体缓存到全局"
    ],
    "correctIndex": 2,
    "explanation": "valid() 返回验证器存储的输出；重读流会扰动或失败。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "在已验证的 'header' 目标对象中，头名称如何表示？",
    "options": [
      "头名称保持客户端所发确切大小写",
      "头从 JSON 主体验证",
      "头验证须访问 c.req.raw",
      "头键规范化为小写，故 schema 字段 x-token 读取 X-Token 请求头"
    ],
    "correctIndex": 3,
    "explanation": "头验证读取规范化小写键，匹配 Fetch 大小写不敏感的头名称。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Zod 默认对象解析如何处理不在 schema 中的未知 JSON 键？",
    "options": [
      "从 valid() 返回的解析结果中删去",
      "自动引起 400",
      "原样复制通过",
      "变成路径参数"
    ],
    "correctIndex": 0,
    "explanation": "Zod 对象默认删去未知键，故 valid() 输出不含它们。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "z.coerce.number() 对 ?page=2 的查询值改变了什么？",
    "options": [
      "拒绝数字字符串",
      "查询字符串 '2' 在验证完成前强制转换为数字 2",
      "值保持字符串",
      "仅对 JSON 主体有效"
    ],
    "correctIndex": 1,
    "explanation": "z.coerce.number() 在验证中把查询字符串 '2' 转为数字 2。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "rpc-client"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "与默认相比，zValidator 钩子还能返回哪种额外失败响应？",
    "options": [
      "WebSocket 升级",
      "重定向到登录页",
      "自定义 Response，如列出字段错误的 422 JSON 主体",
      "什么都不能，默认不可改"
    ],
    "correctIndex": 2,
    "explanation": "钩子可返回任何 Response（如带字段错误的 422）代替默认。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "同一验证器 schema 为何可复用于服务端验证与 RPC 客户端定型？",
    "options": [
      "schema 被转为 routes.json",
      "客户端重跑服务端验证代码",
      "TypeScript 在编译时完全擦除 schema 类型",
      "推断出的输入/输出类型从一份 schema 定义流入 Hono 处理函数与 hc 客户端类型"
    ],
    "correctIndex": 3,
    "explanation": "一份 schema 同时驱动运行时验证与处理函数及 hc 使用的推断类型。",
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
    "question": "Standard Schema 适配器让验证器除 Zod schema 外还能接受什么？",
    "options": [
      "来自 Valibot 或 ArkType 等实现了 Standard Schema 规范的库的 schema",
      "仅手写函数",
      "SQL 表定义",
      "OpenAPI 文档"
    ],
    "correctIndex": 0,
    "explanation": "Standard Schema 适配器让 Valibot/ArkType schema 像 Zod 一样接入 Hono 验证器。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "表单验证器运行后，c.req.valid('form') 返回什么？",
    "options": [
      "标准 FormData 实例",
      "原始 multipart 字节流",
      "仅文件字段",
      "作为对象的已解析表单字段（文件按所供保留），不是原始 FormData"
    ],
    "correctIndex": 3,
    "explanation": "valid('form') 以对象返回已解析表单字段，文件按所供保留。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "服务端根路由 `GET /` 通过 hc 客户端如何调用？",
    "options": [
      "直接在客户端上用 client.$get()，因为根路由没有路径段属性",
      "用 client.root.$get()",
      "根路由不能通过 hc 调用",
      "用 client.index.$post()"
    ],
    "correctIndex": 0,
    "explanation": "根路由没有段属性，故 hc 将其暴露为 client.$get() 本身。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "client.posts[':id'].$get({ param: { id: '7' } }) 如何映射到 HTTP 请求？",
    "options": [
      "发送 POST /posts，id 在主体中",
      "在客户端基 URL 上构建 GET /posts/7 并发送",
      "当使用 $get 时仅构造 URL 不发送",
      "把 :id 代入查询字符串"
    ],
    "correctIndex": 1,
    "explanation": "hc 从路由树构建路径并代入括号 param 片段。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "hc 基 URL 中的路径如何影响调用？",
    "options": [
      "基路径被忽略，只使用主机",
      "基路径取代路由路径段",
      "基路径被加到每条路由路径之前，例如 hc<...>('http://h/api').items.$get() 请求 /api/items",
      "基路径仅对 $url() 调用有效"
    ],
    "correctIndex": 2,
    "explanation": "hc 在形成请求 URL 时把基 URL 路径加到每条路由路径之前。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "为何必须链式调用路由（或导出应用类型），hc<AppType> 推断才能看到全部路由？",
    "options": [
      "hc 遍历服务端文件系统",
      "链式调用只改变运行时路由",
      "TypeScript 改读 routes.json",
      "hc 从应用类型推断；裸 new Hono() 上未链式注册不在导出路由类型中，除非捕获链式类型"
    ],
    "correctIndex": 3,
    "explanation": "路由通过链式调用进入 AppType；导出的 typeof 捕获完整路由树。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "哪个 hc 方法后缀发送带路径参数的 HTTP DELETE？",
    "options": [
      "client.items[':id'].$delete({ param: { id: '9' } }) 发送 DELETE /items/9",
      "client.items.$remove({ param: { id: '9' } })",
      "client.items[':id'].$get({ param: { id: '9' } })",
      "client.items[':id'].$post({ param: { id: '9' } })"
    ],
    "correctIndex": 0,
    "explanation": "DELETE/PATCH 后缀发送那些动词；属性链镜像路径段。",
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
    "question": "hc 如何发送 { tag: ['a', 'b'] } 这样的数组查询值？",
    "options": [
      "发送为单个逗号连接值 tag=a,b",
      "重复追加键名，在线上产生 ?tag=a&tag=b",
      "拒绝查询中的数组",
      "把数组 JSON 字符串化为一个值"
    ],
    "correctIndex": 1,
    "explanation": "数组查询值序列化为重复键，符合 URLSearchParams 约定。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "一次 hc 调用能同时组合 param、query 与 json 输入吗？",
    "options": [
      "不能，每次调用恰好接受一类输入",
      "只有 fetch() 能组合它们",
      "能，一个参数对象可同时带 param、query、json 键，供接受全部的路由使用",
      "组合输入须改用原生 fetch"
    ],
    "correctIndex": 2,
    "explanation": "一个 hc 参数可同时带 param、query、json 键。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "POST hc 调用对 JSON 主体使用何种输入形态？",
    "options": [
      "总是 { body: 'raw string' }",
      "JSON 主体用 { query: {...} }",
      "不接受任何输入对象",
      "{ json: {...} }，匹配服务端已验证 JSON 输入"
    ],
    "correctIndex": 3,
    "explanation": "POST hc 调用在 json 键下传 JSON 主体，匹配已验证服务端输入。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "hc 调用解析完成后客户端代码必须自己做什么？",
    "options": [
      "检查 res.ok/status 并解析主体（例如 await res.json()），因为 hc 返回 Response",
      "什么都不做，hc 自动解析并验证主体",
      "hc 对每个非 2xx 状态抛错",
      "hc 直接返回处理函数的普通对象"
    ],
    "correctIndex": 0,
    "explanation": "hc 解析为 Response；主体解析与错误分支仍由调用方负责。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "hc 调用底层 fetch 被拒绝时（如无法连到服务端）会怎样？",
    "options": [
      "解析为合成 404 Response",
      "解析为 Hono 的 500 Response",
      "静默无限重试",
      "hc 调用 Promise 以该网络错误被拒绝，而不解析为 Response"
    ],
    "correctIndex": 3,
    "explanation": "被拒的 fetch（网络失败）使 hc Promise 被拒绝，而不是产生 Response。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "new Hono<E>() 的 Env 泛型通常声明哪两种形态？",
    "options": [
      "环境值的 Bindings 与每请求 Context 值的 Variables",
      "仅路由与中间件",
      "头与查询字符串",
      "模式与子应用"
    ],
    "correctIndex": 0,
    "explanation": "Env<E> 分为 Bindings（环境）与 Variables（每请求 Context 值）。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "KV 命名空间这样的可选绑定在 Env 中应如何声明？",
    "options": [
      "Bindings 编译时总是必需的",
      "作为可选 Bindings 属性，例如 Bindings: { KV?: KVNamespace }，故处理函数使用前须收窄",
      "可选绑定无法声明",
      "Env 属性隐式为可选数字"
    ],
    "correctIndex": 1,
    "explanation": "可选 Bindings 属性为可能缺席的绑定建模，迫使使用前收窄。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "c.req.param('id') 允许的名称如何获得类型？",
    "options": [
      "仅来自手声明接口",
      "来自 JSON schema",
      "来自路由模式字符串字面量，故参数名按路由推断",
      "参数名总为 `string` 键，无推断"
    ],
    "correctIndex": 2,
    "explanation": "路由模式字面量为 c.req.param() 可用参数名定型。",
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
    "question": "路由 Context 的路径模式泛型参数表示什么？",
    "options": [
      "服务端端口类型",
      "JSON schema 类型",
      "中间件顺序索引",
      "路由路径字面量（如 '/users/:id'），约束该处理函数的 param() 名称"
    ],
    "correctIndex": 3,
    "explanation": "Context 的模式泛型把 param() 定型绑定到具体路由路径字面量。",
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
    "question": "独立处理函数没有应用实例时，如何获得带类型 Context？",
    "options": [
      "用应用 Env 泛型的 Context 类型标注其参数",
      "独立处理函数总是 any 类型",
      "Context 须从路由器导入",
      "只有中间件可如此定型"
    ],
    "correctIndex": 0,
    "explanation": "标注独立处理函数的 Context<E> 参数即获得完整定型的 c.env/c.var。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "验证器查询数据的处理函数 Input 如何定型？",
    "options": [
      "把 c.req.query() 强转 any",
      "通过流入 c.req.valid('query') 的验证器/schema 定型",
      "Input 类型仅运行时存在",
      "只有 JSON 主体可定型"
    ],
    "correctIndex": 1,
    "explanation": "valid() 由 schema 定型，故处理函数直接收到已解析输出类型。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "validators"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Env 泛型中为何避免把 Bindings 声明为 Record<string, any>？",
    "options": [
      "Record<string, any> 对 Workers 绑定是必需的",
      "具体 Env 类型不能含密钥",
      "它丢弃已检查的 c.env 属性名称/类型，让处理函数静默读取拼错或不安全绑定",
      "any 绑定运行时更快"
    ],
    "correctIndex": 2,
    "explanation": "具体 Bindings 类型使 c.env 访问保持检查，而不是静默 any 类型。",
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
    "question": "从链式应用导出 `type AppType = typeof route` 捕获了什么？",
    "options": [
      "仅最后注册的路由",
      "服务端端口配置",
      "运行时处理函数",
      "hc<AppType> 用以全定型调用的完整推断路由树类型"
    ],
    "correctIndex": 3,
    "explanation": "链式路由的 typeof 在导出的客户端类型中捕获每次链式注册。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Env 泛型上的 Bindings 如何影响处理函数中 c.env 访问？",
    "options": [
      "已声明绑定名称与类型成为带检查的 c.env 属性",
      "Bindings 自动从 process.env 读取",
      "c.env 编译时忽略已声明类型",
      "Bindings 仅适用于测试"
    ],
    "correctIndex": 0,
    "explanation": "已声明 Bindings 成为带类型的 c.env 属性，编译时检查。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "验证器 schema 推断的输入类型给 hc 客户端调用带来什么？",
    "options": [
      "hc 无视 schema 接受任何 JSON 对象",
      "输入类型仅服务端可用",
      "客户端须手工镜像类型",
      "$post/$get 参数形态编译时按 schema 输入检查"
    ],
    "correctIndex": 3,
    "explanation": "schema 推断输入流入 hc 调用参数，故类型错误载荷编译失败。",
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
    "question": "认证中间件为何限于受保护前缀而不是全局注册？",
    "options": [
      "限定作用域只保护需要身份的路由，公开路由无凭据可达",
      "Bearer 令牌须全局认证才行",
      "带作用域中间件从不对子路径运行",
      "公开路由不能与认证中间件共存"
    ],
    "correctIndex": 0,
    "explanation": "前缀限定的认证守卫受保护路由，同时公开路由免凭据。",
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
    "question": "bearerAuth 期望 Authorization 头使用什么方案？",
    "options": [
      "Basic base64 凭据",
      "Bearer 令牌，以 `Authorization: Bearer <token>` 发送",
      "默认自定义头中的 API 密钥",
      "仅会话 Cookie"
    ],
    "correctIndex": 1,
    "explanation": "bearerAuth 期望 Bearer 方案：Authorization: Bearer <token>。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "受保护 Hono 路由何时用 401 而何时用 403？",
    "options": [
      "401 用于权限失败，403 用于令牌错误",
      "两状态同义",
      "身份缺失或无效时 401，已认证身份缺权限时 403",
      "403 用于缺失 Authorization 头"
    ],
    "correctIndex": 2,
    "explanation": "未认证请求得 401；已认证但被禁请求得 403。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "bearerAuth 的 verifyToken 作决定前能做何种工作？",
    "options": [
      "只能按规则同步比较令牌字符串",
      "须解码 JWT 载荷",
      "可直接设置响应体",
      "可异步查找令牌（数据库、会话存储或远程检查）并返回接受"
    ],
    "correctIndex": 3,
    "explanation": "verifyToken 可在返回接受前异步查找令牌（数据库/会话）。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "basicAuth verify 回调应把所供密码与什么比较？",
    "options": [
      "该用户的已存密码哈希/摘要，而不是代码中保留的明文密码",
      "用户名串本身",
      "Authorization 头原文",
      "JWT 签名"
    ],
    "correctIndex": 0,
    "explanation": "凭据检查应与已存哈希比较，永不比较代码中明文密码。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "verifyToken 对坏令牌抛错而不返回 false 时会怎样？",
    "options": [
      "与返回 false 完全一致（401）",
      "抛错传播至错误处理（通常 500），而不是干净的 401 拒绝",
      "Hono 自动转为 403",
      "处理函数仍运行"
    ],
    "correctIndex": 1,
    "explanation": "verify 回调中抛错表现为 500，绕过预期 401 拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Cookie 中为何只存随机会话 ID 而不是会话数据本身？",
    "options": [
      "Cookie 中会话数据默认加密",
      "Cookie 内容客户端读不到",
      "服务端会话状态可被失效，且不可通过编辑 Cookie 内容篡改",
      "会话 ID 自动过期"
    ],
    "correctIndex": 2,
    "explanation": "不透明服务端会话 ID 允许吊销并抵抗客户端篡改会话数据。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "已验证用户 ID 通常如何从认证中间件传到处理函数？",
    "options": [
      "通过全局 currentUser 变量",
      "每个处理函数重读 Authorization 原文头",
      "通过路由模式参数",
      "通过中间件设置、处理函数用 c.get/c.var 读取的带类型 Context 变量"
    ],
    "correctIndex": 3,
    "explanation": "带类型 Context 变量按请求把已验证身份从中间件传到处理函数。",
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
    "question": "密码本身含冒号时 Basic 凭据如何拆分？",
    "options": [
      "仅首个冒号处，故密码可含冒号而用户名不可含",
      "最后一个冒号处，故用户名可含冒号",
      "Basic 凭据按点拆分",
      "密码含冒号使 Basic 无效"
    ],
    "correctIndex": 0,
    "explanation": "Basic 在首个冒号处拆分凭据，故密码本身可含冒号。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "无状态 Bearer 令牌为何需有过期或吊销方案？",
    "options": [
      "Bearer 令牌一次请求自动过期",
      "吊销由路由器处理",
      "令牌默认绑定一个 IP",
      "被复制的令牌在过期或被吊销前一直有效，故寿命须有界"
    ],
    "correctIndex": 3,
    "explanation": "无状态令牌需有界寿命，因为被复制令牌在过期/吊销前有效。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "JWT 头的 alg、typ 与 kid 字段向验证者说明什么？",
    "options": [
      "alg 指明签名算法，typ 指明令牌类型，kid 可选定应验证验证的密钥",
      "kid 携带载荷签名",
      "typ 加密载荷",
      "alg 在验证之后由服务端挑选"
    ],
    "correctIndex": 0,
    "explanation": "头字段声明算法/令牌类型并可指明验证密钥。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Hono JWT 载荷中通常出现哪些声明？",
    "options": [
      "仅用户名",
      "sub、exp、iat、iss 等标准声明，加应用声明",
      "原始请求体",
      "路由模式"
    ],
    "correctIndex": 1,
    "explanation": "载荷通常带标准声明（sub/exp/iat/iss）加应用声明。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "HS256 与 RS256 签名配置实际差异是什么？",
    "options": [
      "HS256 非对称，RS256 对称",
      "两者只用共享密钥",
      "HS256 用一个共享密钥签名与验证，RS256 用私钥签名、公钥验证",
      "算法从不影响密钥处理"
    ],
    "correctIndex": 2,
    "explanation": "HS256 签名加验证共用一个密钥；RS256 私钥签名、公钥验证。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "对 JWT 的 decode() 不提供哪种安全保证？",
    "options": [
      "它完整验证算法",
      "它检查密钥",
      "它拒绝过期令牌",
      "它不验证签名或过期，只解析令牌"
    ],
    "correctIndex": 3,
    "explanation": "decode() 只解析声明；不做签名或过期验证。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "验证为何须固定预期算法而非信任令牌头中的 alg？",
    "options": [
      "攻击者可在未签名/伪造头中选 alg，故服务端须要求其配置算法与密钥",
      "头中 alg 总可信",
      "算法不影响安全",
      "Hono 从令牌读密钥"
    ],
    "correctIndex": 0,
    "explanation": "服务端固定 alg 加密钥可防 alg 混淆与伪造头攻击。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "如何让 jwt 中间件从 Cookie 而非头中读取令牌？",
    "options": [
      "设置任何 Cookie",
      "以 Cookie 名配置其 cookie 选项",
      "通过 CORS 凭据标志",
      "Cookie 总自动先被读取"
    ],
    "correctIndex": 1,
    "explanation": "jwt 的 cookie 选项指明从哪个 Cookie 读取令牌而非头。",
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
    "question": "密钥为何绝不可放入 JWT 载荷？",
    "options": [
      "载荷用签名密钥加密",
      "载荷中密钥被中间件删去",
      "载荷是 base64url 编码而非加密，故持牌者可读其声明",
      "仅服务端可解码载荷"
    ],
    "correctIndex": 2,
    "explanation": "JWT 载荷是 base64url 编码而非加密，密钥绝不可放入。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "exp 声明在过去的令牌在受保护路由会怎样？",
    "options": [
      "Hono 自动刷新令牌",
      "载荷仍被信任",
      "仅下游记录警告",
      "验证失败且请求被拒，通常 401"
    ],
    "correctIndex": 3,
    "explanation": "exp 过期使验证失败，故受保护路由拒绝请求（通常 401）。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "JWT 中签名的是单独载荷还是更多内容？",
    "options": [
      "编码后的头与载荷，故篡改任一都会破坏签名",
      "仅密钥本身",
      "仅载荷的 exp 声明",
      "整个 HTTP 请求"
    ],
    "correctIndex": 0,
    "explanation": "签名涵盖编码头与载荷，故篡改任一都会被察觉。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "JWT 验证为何在中间件集中做，而非每个处理函数都验证？",
    "options": [
      "处理函数根本不能调用 verify",
      "中间件让令牌有效更久",
      "逐处理函数检查跳过过期",
      "一次配置检查一致保护所有挂载路由，并一次填充 jwtPayload"
    ],
    "correctIndex": 3,
    "explanation": "集中中间件验证一次并一致填充 jwtPayload 到所有挂载路由。",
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
    "question": "哪种跨源请求触发浏览器 CORS 预检？",
    "options": [
      "非简单请求，如带自定义头、非简单方法或 JSON 内容类型",
      "每个跨源 GET 请求",
      "任何无 Cookie 请求",
      "来自 curl 或服务端 fetch 的请求"
    ],
    "correctIndex": 0,
    "explanation": "预检由非简单请求触发：自定义头、非简单方法或内容类型。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "CORS 由谁执行：浏览器还是接收请求的服务端？",
    "options": [
      "Hono 路由器在处理函数前拒绝不允许来源",
      "浏览器在向页面 JavaScript 暴露响应时执行，服务器仅发送策略头",
      "CORS 中间件阻断非浏览器客户端",
      "CORS 在服务端取代认证"
    ],
    "correctIndex": 1,
    "explanation": "CORS 由读取策略头的浏览器执行；服务器仅发出那些头。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "CORS 适用于应用自身页面发出的同源请求吗？",
    "options": [
      "适用，每个请求都需要 Origin 允许清单项",
      "同源 POST 总预检",
      "同源请求无需预检或 CORS 检查，但中间件仍可加头",
      "CORS 中间件阻断同源调用"
    ],
    "correctIndex": 2,
    "explanation": "同源请求不是跨源，故浏览器无需预检即发送。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "routing"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "cors 源回调可依赖 Origin 头的何种事实？",
    "options": [
      "客户端可通过 fetch 选项发送任意 Origin 头",
      "Origin 仅由 Hono 中间件设置",
      "curl 总发送浏览器 Origin",
      "浏览器在 CORS 请求（及许多 POST）上设置 Origin，页面脚本无法伪造另一 Origin 值"
    ],
    "correctIndex": 3,
    "explanation": "浏览器自设 Origin，页面脚本无法伪造不同 Origin 值。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "响应上的 Access-Control-Allow-Credentials: true 对 cors() 配置要求什么？",
    "options": [
      "配置 credentials: true 时发出，且此时允许来源须是具体来源而非 *",
      "任何有 Origin 头时发出",
      "凭据模式在浏览器中与通配符来源可用",
      "由 secureHeaders() 设置"
    ],
    "correctIndex": 0,
    "explanation": "credentials:true 发出 Allow-Credentials，浏览器此时要求具体（非 *）来源。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "cookies"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "浏览器脚本为何在一个应用可读自定义响应头而另一个不可？",
    "options": [
      "自定义头被路由器删去",
      "跨源脚本只能读 CORS 安全清单头，除非 exposeHeaders 暴露自定义头",
      "跨源时所有响应头总可读",
      "可读头由客户端 fetch 选项决定"
    ],
    "correctIndex": 1,
    "explanation": "跨源脚本只能读安全清单头，除非 exposeHeaders 暴露自定义头。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "通配符 cors 源配置返回什么？",
    "options": [
      "总反射确切请求 Origin",
      "完全无 CORS 头",
      "当源选项允许任何来源且凭据关闭时回 Access-Control-Allow-Origin: *",
      "401 响应"
    ],
    "correctIndex": 2,
    "explanation": "通配符源配置在凭据关闭时回答 Access-Control-Allow-Origin: *。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "cors 中间件如何处理成功的 OPTIONS 预检？",
    "options": [
      "把预检传给匹配的 app.get 处理函数",
      "须显式 app.options 路由才能工作",
      "以无 CORS 头返回 204",
      "以已配置允许头/方法自答预检，而非调用下游处理函数"
    ],
    "correctIndex": 3,
    "explanation": "Cors 中间件以已配置策略头自答预检 OPTIONS。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "handlers"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "反复预检时 Access-Control-Max-Age 有何作用？",
    "options": [
      "告诉浏览器可在再询问前缓存预检结果多久",
      "设置 CORS 请求的 JWT 过期",
      "其是转为 Cookie 的 maxAge 选项",
      "限制请求体大小"
    ],
    "correctIndex": 0,
    "explanation": "Max-Age 限定浏览器可复用缓存预检结果的时长。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "cookies"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "CORS 为何不能替代认证或授权？",
    "options": [
      "CORS 在服务端验证令牌",
      "不允许来源根本到不了处理函数",
      "CORS 加密请求体",
      "CORS 只控制浏览器对响应的暴露；非浏览器客户端忽略它，凭据仍需认证检查"
    ],
    "correctIndex": 3,
    "explanation": "CORS 只控制浏览器暴露；服务端仍需认证/授权。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "来自 hono/cookie 的 getCookies(c) 返回什么？",
    "options": [
      "把客户端发出的每个 Cookie 名映射到其值的对象",
      "仅会话 Cookie",
      "单个原始 Cookie 头字符串",
      "Set-Cookie 响应头"
    ],
    "correctIndex": 0,
    "explanation": "getCookies 返回请求中所有 Cookie 名/值对的对象。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "调用 setCookie 未带 maxAge/expires 时会话 Cookie 意味着什么？",
    "options": [
      "默认 24 小时后过期",
      "没有持久过期，浏览器在浏览会话结束时丢弃它",
      "服务端永久存储",
      "自动变为 httpOnly Cookie"
    ],
    "correctIndex": 1,
    "explanation": "无 maxAge/expires 的 Cookie 是会话 Cookie，浏览器会话结束时丢弃。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "setCookie 的 Path 属性如何影响后续请求？",
    "options": [
      "Path 仅装饰性响应元数据",
      "Path 须与设置它的路由匹配才被存储",
      "浏览器只把该 Cookie 发往所配置路径下的请求路径",
      "Cookie 在 POST 时忽略路径"
    ],
    "correctIndex": 2,
    "explanation": "浏览器只把 Cookie 发往其 Path 属性下路径。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "deleteCookie(c, name, options) 发出什么？",
    "options": [
      "请求浏览器删除其 Cookie 罐",
      "远期过期的同名 Cookie",
      "让客户端退出的 JSON 主体",
      "清除值且立即过期 Cookie 的 Set-Cookie，按所给选项如 path 限定作用域"
    ],
    "correctIndex": 3,
    "explanation": "deleteCookie 按所供选项限定作用域发出已过期已清空的 Set-Cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "SameSite=None 何时可用于 Cookie？",
    "options": [
      "仅与 Secure 一起，故 Cookie 只通过 HTTPS 传输",
      "无其他属性的任意 HTTP Cookie",
      "SameSite=None 禁用 Cookie 存储",
      "未指定时 None 是默认"
    ],
    "correctIndex": 0,
    "explanation": "SameSite=None Cookie 还须是 Secure，故只通过 HTTPS 传输。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "浏览器如何组合一个 Hono 响应设置的多个 Cookie？",
    "options": [
      "所有 Cookie 合并为单个 Cookie 响应头",
      "每次 setCookie 调用追加自有 Set-Cookie 头，而非合并为一行",
      "只有最后一次 setCookie 调用保留",
      "Cookie 以逗号连成一头"
    ],
    "correctIndex": 1,
    "explanation": "每次 setCookie 调用追加自有 Set-Cookie 头，而非合并头行。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "setCookie 发出的 Cookie 上 Secure 属性对投递要求什么？",
    "options": [
      "Secure Cookie 由 Hono 端到端加密",
      "Secure 只影响 SameSite=Lax Cookie",
      "浏览器只通过安全（HTTPS）连接发送它，浏览器中 localhost 视为安全",
      "无 Secure 时 Cookie 不能是 httpOnly"
    ],
    "correctIndex": 2,
    "explanation": "Secure Cookie 只通过 HTTPS 发送（localhost 在浏览器中算安全）。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "getCookie 对缺失 Cookie 为何返回 undefined 而不抛错？",
    "options": [
      "缺失 Cookie 总意味着客户端错误",
      "getCookie 仅严格模式下抛错",
      "Undefined 专指格式错误的 Cookie 头",
      "Cookie 缺席是正常情况，故处理函数可用 ?? 回退默认值"
    ],
    "correctIndex": 3,
    "explanation": "缺失 Cookie 返回 undefined，使处理函数可用 ?? 默认而不抛错。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "在处理函数中读 Cookie 与手动读 Cookie 头有何区别？",
    "options": [
      "getCookie 解析值（包括处理周围 Cookie），而非易错手动拆分",
      "Hono 辅助函数要求手动拆分",
      "getCookie 读取 Set-Cookie 响应头",
      "Cookie 头仅存在于响应上"
    ],
    "correctIndex": 0,
    "explanation": "getCookie 可靠解析 Cookie 头，而非脆弱手动拆分。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "注销处理函数除 deleteCookie 外通常还应做什么？",
    "options": [
      "除此之外永不需要其他",
      "仅重定向到 /login",
      "把同一 Cookie 设为随机值",
      "还使服务端会话/令牌状态失效，因为仅删浏览器 Cookie 不能吊销被复制令牌"
    ],
    "correctIndex": 3,
    "explanation": "注销应还使服务端会话/令牌状态失效，不只是删 Cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Hono 流式辅助执行器收到什么资源？",
    "options": [
      "带 write/writeln 式方法的流对象，用于向客户端推数据块",
      "Node 响应套接字",
      "数据库游标",
      "WebSocket 对"
    ],
    "correctIndex": 0,
    "explanation": "流式执行器收到流写入器，用于向客户端推编码数据块。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "streamSSE 的 SSE 响应带什么内容类型？",
    "options": [
      "application/json",
      "text/event-stream，向客户端表明 EventSource 流",
      "仅带字符集的 text/plain",
      "application/octet-stream"
    ],
    "correctIndex": 1,
    "explanation": "SSE 响应使用 text/event-stream，使 EventSource 将其视为事件流。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "浏览器 EventSource 为何不能发送自定义 Authorization 头？",
    "options": [
      "EventSource 自动添加 Bearer 令牌",
      "Hono 从 SSE 请求删去自定义头",
      "EventSource 遵循浏览器 EventSource API：仅 GET，无自定义请求头，故认证依赖 Cookie 或查询处理",
      "EventSource 只支持带头的 POST"
    ],
    "correctIndex": 2,
    "explanation": "浏览器 EventSource 仅 GET 且无自定义头，约束 SSE 认证。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "authentication"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "管道 fetch 结果返回 `new Response(upstream.body)` 时丢了什么？",
    "options": [
      "什么都不丢，Response 自动复制上游元数据",
      "上游连接保持向客户端开着",
      "管道把主体转 JSON",
      "上游状态与头不被复制；新 Response 用自有默认值，除非供给"
    ],
    "correctIndex": 3,
    "explanation": "new Response(upstream.body) 不复制上游状态/头，除非显式供给。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "长时间流式生产者如何察觉客户端已断开？",
    "options": [
      "检查 abort 状态/处理辅助函数的 onAbort 回调，然后停止工作",
      "客户端发送告别数据块",
      "Hono 无信号无限写入",
      "只有负载均衡器能察觉"
    ],
    "correctIndex": 0,
    "explanation": "onAbort/abort 检查让生产者在客户端断开时停止工作。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "为何 await stream.write() 而不是不等待地发出许多写入？",
    "options": [
      "写入是同步的不能 await",
      "await 施加背压，使快速生产者不为慢客户端无限缓冲数据块",
      "未等待写入总被丢弃",
      "背压只对文件重要"
    ],
    "correctIndex": 1,
    "explanation": "await write() 施加背压，而非为慢客户端无限缓冲。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "streamText 在底层 stream 辅助之上添加什么？",
    "options": [
      "转换 JSON",
      "设置 SSE 事件字段",
      "把每个写入字符串编码为纯文本流式响应的文本数据块",
      "缓冲到处理函数返回"
    ],
    "correctIndex": 2,
    "explanation": "streamText 把写入字符串编码为纯文本流式的文本数据块。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "EventSource 流中以 ':' 开头的 SSE 注释行如何表现？",
    "options": [
      "被投递为无数据的事件",
      "关闭流",
      "设置事件 id",
      "被客户端忽略，常作保活心跳"
    ],
    "correctIndex": 3,
    "explanation": "冒号前缀 SSE 注释被 EventSource 忽略并作心跳。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "流式处理函数何时应清理订阅与计时器？",
    "options": [
      "执行器结束或客户端中断时，最好经 onAbort，使工作随连接停止",
      "仅进程关停时",
      "下请求到达后",
      "从不，流会自清理"
    ],
    "correctIndex": 0,
    "explanation": "结束/中断时清理（经 onAbort）使计时器与订阅随连接停止。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "流式响应后 next() 再追加头的中间件会怎样？",
    "options": [
      "中间件不能对流式响应运行",
      "next 后头追加到最后一个数据块",
      "流式忽略所有中间件",
      "流开始前作的头编辑仍适用，因为响应头在主体数据块前发送"
    ],
    "correctIndex": 3,
    "explanation": "头在主体数据块前发送，故流前中间件头编辑仍适用。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Hono 应用中环境访问在 Node.js 与 Cloudflare Workers 之间有何不同？",
    "options": [
      "Workers 式绑定来自 c.env，Node 代码通常在 Context 之外读 process.env",
      "两者处理函数中总用 process.env",
      "c.env 仅用于测试",
      "Workers 用绑定填充 process.env"
    ],
    "correctIndex": 0,
    "explanation": "Workers 绑定经 c.env 呈现；Node 代码在 Context 之外读 process.env。",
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
    "question": "边缘运行时为何限制 Hono 应用可用哪些 Node.js API？",
    "options": [
      "Hono 同等禁止所有运行时 API",
      "Workers 式运行时实现 Web 标准 API，并省略许多 Node 内置如 fs 与 net 服务器",
      "边缘运行时运行未修改的 Node 服务器",
      "仅路由器受限制"
    ],
    "correctIndex": 1,
    "explanation": "边缘运行时提供 Web 标准 API 并省略 fs/net 等许多 Node 内置。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Lambda 式适配器对 API Gateway 事件做什么？",
    "options": [
      "每事件启动一个长寿命 HTTP 服务器",
      "把路由写入 routes.json 文件",
      "把事件转为标准 Request，调用 app.fetch，再把 Response 转回",
      "要求处理函数直接读 S3"
    ],
    "correctIndex": 2,
    "explanation": "Lambda 适配器把 API Gateway 事件转为 Request，并把 Response 转回事件。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "适配器交给 Hono 请求处理的值须总是什么？",
    "options": [
      "须自开 TCP 监听器",
      "须在应用上注册路由",
      "须先把主体解析为对象",
      "须最终以 Request 调用标准 fetch 处理函数（app.fetch）并等待 Response"
    ],
    "correctIndex": 3,
    "explanation": "适配器须最终调用 app.fetch(Request) 并等待其 Response。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "适配器 serveStatic 按运行时有何不同？",
    "options": [
      "每运行时适配器供自有静态文件服务，由该运行时文件或资产存储支持",
      "一个共享实现处处读本地磁盘",
      "静态文件由路由器自动服务",
      "无需适配器导入 serveStatic 也可用"
    ],
    "correctIndex": 0,
    "explanation": "静态服务由各运行时适配器按该运行时存储供给。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Cloudflare Workers Hono 入口中为何没有 `app.listen()` 调用？",
    "options": [
      "Workers 应用须在中间件中调用 listen",
      "平台按请求调用导出的 fetch 处理函数，而非保持用户管理的监听服务器",
      "注册路由时 Hono 开始监听",
      "listen 在 Workers 上仅是定型辅助"
    ],
    "correctIndex": 1,
    "explanation": "Workers 平台按请求调用导出的 fetch；没有用户监听的服务器。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "@hono/node-server 的 serve() 在 Node.js 上围绕 app.fetch 添加什么？",
    "options": [
      "启动时编译 TypeScript 路由",
      "取代 app.fetch 的需要",
      "创建并用 Node HTTP 服务器监听，在 fetch 与请求/响应间转换",
      "在浏览器中运行应用"
    ],
    "correctIndex": 2,
    "explanation": "@hono/node-server 的 serve() 把 Node HTTP 服务器桥接到标准 fetch 处理函数。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Workers 入口除 `export default app` 外可用哪种导出形状？",
    "options": [
      "仅命名 listen 函数",
      "路由数组导出",
      "ESM 中总用 module.exports",
      "带 fetch 属性的对象，如 export default { fetch: app.fetch }"
    ],
    "correctIndex": 3,
    "explanation": "Workers 入口可导出带 fetch 的对象，不只是默认导出应用。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "同一处理函数代码为何无需 Node 适配器也能在 Bun 与 Deno 运行？",
    "options": [
      "两者原生服务标准 fetch 处理函数，故 app.fetch 可直接传给其服务 API",
      "Bun 与 Deno 都为 Hono 内部模拟 Node http 服务器",
      "Hono 按运行时转译处理函数",
      "处理函数须按运行时重写"
    ],
    "correctIndex": 0,
    "explanation": "Bun 与 Deno 原生服务标准 fetch 处理函数，故 app.fetch 直接接入。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "来自 @hono/node-server 的 getRequestListener(app) 有何用途？",
    "options": [
      "立即在 8000 端口启动服务器",
      "把响应转 WebSocket",
      "注册无处理函数的路由",
      "把 app.fetch 适配为 Node http 请求监听器，供你自创自配的服务器使用"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener 把 app.fetch 适配为自管 http 服务器的 Node 监听器。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "生态中 CSRF 中间件对不安全请求检查什么？",
    "options": [
      "状态改变方法上，把 Origin（或 Referer 回退）与 Host 比较",
      "验证 JWT 签名",
      "存储前对密码哈希",
      "设置 CORS 允许头"
    ],
    "correctIndex": 0,
    "explanation": "CSRF 中间件在不安全、状态改变方法上把 Origin/Referer 与 Host 比较。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "cors"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "内置中间件为何从独立 hono/* 入口导入？",
    "options": [
      "独立入口仅作文档示例",
      "使应用只引入所用中间件（logger、cors、etag 等），而非一整块框架包",
      "每个入口启动自有服务器",
      "hono/* 导入运行时被插件替换"
    ],
    "correctIndex": 1,
    "explanation": "独立 hono/* 入口让应用仅导入实际使用的中间件。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "timing 中间件向调试客户端暴露什么？",
    "options": [
      "带堆栈跟踪的 JSON 主体",
      "Set-Cookie 计时 Cookie",
      "描述请求各部分耗时长短的 Server-Timing 项",
      "名为 timing 的查询参数"
    ],
    "correctIndex": 2,
    "explanation": "timing() 添加描述请求处理时长的 Server-Timing 项。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "testing"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "开发中 prettyJSON 如何改变 c.json 响应？",
    "options": [
      "按 schema 验证 JSON",
      "用 gzip 压缩主体",
      "添加计时头",
      "以缩进美化打印 JSON 主体，而非紧凑 JSON"
    ],
    "correctIndex": 3,
    "explanation": "prettyJSON 缩进 JSON 主体便于开发中可读响应。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "语言检测辅助可考虑哪些语言来源？",
    "options": [
      "Accept-Language 头之类信号，以及配置时的应用选定 Cookie 或查询值",
      "仅服务端 OS 区域",
      "JWT iss 声明",
      "仅路由模式语言段"
    ],
    "correctIndex": 0,
    "explanation": "语言辅助考虑 Accept-Language 与应用配置的 Cookie/查询信号。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "request-and-response"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "转发请求时代理辅助须注意什么？",
    "options": [
      "代理辅助自动向上游认证",
      "须审慎转发方法、头与主体，因为代理改变目标与信任边界",
      "转发无需作头决策",
      "代理与 app.route 挂载相同"
    ],
    "correctIndex": 1,
    "explanation": "代理把方法/头/主体转发到另一来源，跨越信任边界。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "生成 OpenAPI 的辅助为何需要运行时 schema 定义，而不只是 TypeScript 类型？",
    "options": [
      "TypeScript 类型运行时发给客户端",
      "OpenAPI 规范由 routes.json 文件构建",
      "OpenAPI 文档运行时发出，故 schema 须以服务端生成规范时可检查的值存在",
      "运行时 schema 改变路由匹配"
    ],
    "correctIndex": 2,
    "explanation": "须用运行时 schema，因为 OpenAPI 文档运行时生成。",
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
    "question": "ORM 或队列库无需改核心即与 Hono 集成意味着什么？",
    "options": [
      "库修补路由器内部",
      "Hono 核心自带 ORM 专属中间件",
      "集成须fork Hono",
      "处理函数调用其普通 async 函数并返回响应，因为 Hono 只需要结果数据"
    ],
    "correctIndex": 3,
    "explanation": "外部库经处理函数普通 async 调用集成，无须改 Hono 核心。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Node Hono 处理函数如何读取客户端远程地址？",
    "options": [
      "经 @hono/node-server/conninfo 的 getConnInfo(c)，返回连接信息",
      "经 Hono 设置的 c.req.header('X-Remote-Addr')",
      "适配器填充 c.env.REMOTE_ADDR",
      "Node 上远程地址不可用"
    ],
    "correctIndex": 0,
    "explanation": "适配器经 getConnInfo 等辅助暴露平台连接详情，而非 c.env。",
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
    "question": "Web 标准可移植性对生态中间件为何重要？",
    "options": [
      "中间件须按运行时重写",
      "标准 API 仅供浏览器",
      "适配器翻译每中间件调用",
      "对 Request/Response/fetch 编写的中间件跨运行时与适配器运行，无需逐运行时重写"
    ],
    "correctIndex": 3,
    "explanation": "Web 标准中间件跨运行时及其适配器不变运行。",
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
    "question": "同一子应用模块如何在测试与生产中挂到不同前缀下？",
    "options": [
      "根应用挂载时供前缀，故同一模块在测试中服务于 /test-api、在生产服务于 /api",
      "前缀硬编码在每个子应用路由内部",
      "挂载须每前缀复制模块",
      "仅能用一个前缀"
    ],
    "correctIndex": 0,
    "explanation": "挂载前缀由根应用供，故一模块可服务于不同前缀。",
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
    "question": "子应用挂载前能单独演练吗？",
    "options": [
      "不能，挂载前任何路由都不工作",
      "能，子应用是普通 Hono 应用，路由可由 app.request 直接调用",
      "子应用仅在父级内部运行",
      "仅根应用支持 app.request"
    ],
    "correctIndex": 1,
    "explanation": "子应用是完整 Hono 应用，故挂载前可用 app.request 演练它。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "testing"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "同一子应用实例挂到两个前缀下会怎样？",
    "options": [
      "第二次挂载被拒",
      "路由被复制后冻结",
      "两个前缀都服务其路由，因为挂载把其处理函数注册到每个前缀",
      "只有第一个前缀仍可达"
    ],
    "correctIndex": 2,
    "explanation": "挂载把子应用处理函数注册到每个前缀，在两个前缀下别名之。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "根应用中间件与挂载子应用路由如何相互作用？",
    "options": [
      "挂载路由绕过所有根中间件",
      "根中间件仅适用根定义路由",
      "子应用路由在独立请求管线运行",
      "根上注册中间件也适用挂载路由，按根注册顺序"
    ],
    "correctIndex": 3,
    "explanation": "根注册中间件包裹挂载路由，因为它们成为根应用一部分。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "子应用模块为何导出自有路由类型？",
    "options": [
      "使客户端与测试可对该模块路由定型，并组合进根 AppType",
      "单独启动子应用服务器",
      "两次注册其路由",
      "运行时挂载须类型"
    ],
    "correctIndex": 0,
    "explanation": "导出子应用类型让客户端/测试将其组合进根 AppType。",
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
    "question": "嵌套挂载路径如何组合？",
    "options": [
      "仅最内层前缀适用",
      "前缀由外向内拼接，故 root.route('/api', sub)，其中 sub 在 '/v1' 挂载 inner，inner 路由服务于 /api/v1/...",
      "挂载前缀互相取代",
      "嵌套挂载须共用一前缀"
    ],
    "correctIndex": 1,
    "explanation": "挂载前缀在嵌套 route() 调用中由外向内组合。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "两 API 版本如何用 app.route 复用类似模块？",
    "options": [
      "仅每版本克隆根应用",
      "版本须独立部署",
      "在一根应用上把版本专属子应用（或实例）挂到 /v1 与 /v2 前缀下",
      "前缀须加到每处理函数内部"
    ],
    "correctIndex": 2,
    "explanation": "挂到 /v1 与 /v2 的版本子应用/实例服务并行 API 版本。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "两挂载子应用路径重叠时团队应检查什么？",
    "options": [
      "什么也不查，重叠总合并主体",
      "Hono 随机挑一个挂载",
      "重叠须重复注册根应用",
      "哪个挂载模式更具体，两套作用域中间件是否都对重叠运行"
    ],
    "correctIndex": 3,
    "explanation": "重叠挂载路径按模式具体性解析，各挂载带限定中间件。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "app.route 会把处理函数代码复制到根应用吗？",
    "options": [
      "不会，它在根应用上把子应用处理函数注册到前缀下",
      "会，每挂载重复源码",
      "它把处理函数序列化到 routes.json",
      "挂载仅转发到独立进程"
    ],
    "correctIndex": 0,
    "explanation": "app.route 在前缀下注册处理函数，而非复制处理函数源码。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "handlers"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "根 basePath 如何与 app.route 前缀组合？",
    "options": [
      "basePath 取代挂载前缀",
      "挂载前缀忽略 basePath",
      "两者是互斥选项",
      "两段按序组合：先根 basePath，再挂载前缀，再子应用路径"
    ],
    "correctIndex": 3,
    "explanation": "根 basePath 与挂载前缀在子应用路径前按序组合。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "弱 ETag (W/\"...\") 与强 ETag 相比意味着什么？",
    "options": [
      "表示在语义上等价但可能逐字节不同，不同于强验证器",
      "弱标签缓存忽略",
      "弱标签仅用于 POST 主体",
      "强标签须先压缩"
    ],
    "correctIndex": 0,
    "explanation": "弱验证器表示语义等价，无要求表示逐字节相同。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "压缩变体响应为何需 Vary: Accept-Encoding？",
    "options": [
      "Vary 仅用于 Cookie",
      "共享缓存须按客户端接受编码为已存响应建键",
      "压缩去掉 Vary 的需要",
      "Vary 决定 ETag 值"
    ],
    "correctIndex": 1,
    "explanation": "Vary: Accept-Encoding 告诉共享缓存按接受编码对变体建键。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "compress() 中间件哪些响应不适合压缩？",
    "options": [
      "仅 JSON 响应可压缩",
      "压缩对每状态同等适用",
      "已压缩主体与微小或二进制载荷，此时 CPU 成本与体积收益交易不佳",
      "文本响应永不应压缩"
    ],
    "correctIndex": 2,
    "explanation": "压缩已压缩或微小/二进制主体以小甚至负收益浪费 CPU。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "ecosystem"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "内置 cache 中间件在 Workers 式运行时使用何种存储？",
    "options": [
      "模块级 JavaScript Map 为所有请求共享",
      "自动 Redis",
      "客户端 Cookie 罐",
      "按请求建键的运行时 Cache API（caches 存储），而非进程全局映射"
    ],
    "correctIndex": 3,
    "explanation": "内置 cache 中间件使用按请求建键的运行时 Cache API。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "已缓存 GET 上的 Cache-Control 指令向下游缓存与浏览器说明什么？",
    "options": [
      "再验证前可存储复用响应多久（例如 max-age）",
      "使响应中 JWT 过期",
      "设置压缩级别",
      "只影响错误响应"
    ],
    "correctIndex": 0,
    "explanation": "Cache-Control max-age 指示浏览器/共享缓存响应可复用多久。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "再验证时 ETag 与 cache max-age 有何不同？",
    "options": [
      "max-age 自动发 If-None-Match",
      "ETag 使客户端可用 If-None-Match 低成本再验证，而 max-age 允许不联系服务端复用",
      "ETag 永远取代任何源接触需要",
      "两者是同一头"
    ],
    "correctIndex": 1,
    "explanation": "ETag 再验证（If-None-Match）省带宽，而 max-age 免联系源站。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "逐用户认证 GET 为何不应使用笼统共享缓存？",
    "options": [
      "认证响应永不可客户端缓存",
      "Hono cache 中间件总按用户变化",
      "共享缓存可能把一用户的授权响应给另一用户",
      "ETag 加密逐用户主体"
    ],
    "correctIndex": 2,
    "explanation": "逐用户响应共享缓存有把一用户数据给另一用户之风险。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "authentication"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "cache 中间件的 cacheControl 选项有何用途？",
    "options": [
      "选压缩算法",
      "设 ETag 哈希函数",
      "启用 CORS 凭据",
      "控制已缓存响应上写出的 Cache-Control 头值，如其 max-age"
    ],
    "correctIndex": 3,
    "explanation": "cacheControl 设置已缓存响应上写出的 Cache-Control 头。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "compress() 如何决定是否编码响应？",
    "options": [
      "与请求 Accept-Encoding 头协商，仅当客户端接受某可用编码时编码",
      "总 gzip 每响应体",
      "编码由路由模式挑选",
      "客户端不能拒绝压缩"
    ],
    "correctIndex": 0,
    "explanation": "compress() 仅当客户端 Accept-Encoding 接受某可用编码时编码。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Cache-Control: no-store 指示缓存做什么？",
    "options": [
      "存储但总再验证",
      "存储前压缩主体",
      "拒绝带该头的请求",
      "完全不存储响应，不同于仍允许存储规则的 max-age=0 或 ETag"
    ],
    "correctIndex": 3,
    "explanation": "no-store 禁止完全存储响应，不同于基于再验证的指令。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "hono/html 的 raw() 在 html 模板或 JSX 子级中做什么？",
    "options": [
      "无转义插入受信标记，供作者有意当 HTML 的片段",
      "更严格转义标记",
      "取 URL 内容内联",
      "自动净化不可信输入"
    ],
    "correctIndex": 0,
    "explanation": "raw() 标记受信标记作未转义插入，绕过普通子级转义。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "TypeScript 项目中 Hono JSX 运行时通常如何选定？",
    "options": [
      "每组件导入 React",
      "把 jsxImportSource 配为 'hono/jsx'（带 react-jsx 运行时设置），使 JSX 编译为 Hono 的 jsx 函数",
      "添加 routes.json JSX 项",
      "JSX 总需要 Vite React 插件"
    ],
    "correctIndex": 1,
    "explanation": "把 jsxImportSource 设为 hono/jsx，使 TypeScript 把 JSX 编译为 Hono jsx 函数。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "typescript"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "首字母大写 JSX 标识符与小写标签相比表示什么？",
    "options": [
      "大写标签须改小写",
      "小写标识符调用组件",
      "大写名是组件函数/变量，小写名是内禀 HTML 元素",
      "Hono JSX 中大小写无意义"
    ],
    "correctIndex": 2,
    "explanation": "大写 JSX 名是组件；小写名是内禀 HTML 元素。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "ecosystem"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Hono JSX 服务端如何渲染数字子级？",
    "options": [
      "数字变注释",
      "数字除非包裹否则抛错",
      "仅字符串可为子级",
      "它们像其他文本子级一样字符串化入输出"
    ],
    "correctIndex": 3,
    "explanation": "数字子级被字符串化入渲染输出。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "普通 JSX 渲染中像 '<b>x</b>' 的字符串子级会怎样？",
    "options": [
      "被转义为文本，标记字面显示而非解析为元素",
      "总注入为原始 HTML",
      "被静默删去",
      "变成属性"
    ],
    "correctIndex": 0,
    "explanation": "字符串子级转义为文本，嵌入标记字面显示。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "props.children 如何到达 Hono JSX 布局组件？",
    "options": [
      "经按组件名全局注册表",
      "作 children prop，含其标签间传入嵌套 JSX/内容",
      "仅经 c.get('children')",
      "props 存在之前子级就渲染"
    ],
    "correctIndex": 1,
    "explanation": "嵌套 JSX 作 children prop 进入布局组件。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "除 JSX 元素外 c.html() 还接受什么？",
    "options": [
      "仅 JSX 元素，永不字符串",
      "待解包 Response 对象",
      "来自 hono/html 辅助的 HtmlEscaped/字符串值，以 HTML 内容类型发送",
      "模板文件路径"
    ],
    "correctIndex": 2,
    "explanation": "c.html 以 HTML 内容类型发送字符串/HtmlEscaped 值。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "disabled 等布尔属性在 Hono JSX 内禀元素中如何表现？",
    "options": [
      "布尔属性总渲染 disabled=\"true\"",
      "布尔从内禀元素丢弃",
      "仅 class 接受布尔",
      "真值布尔渲染属性出现，假值省略，遵循 HTML 布尔属性语义"
    ],
    "correctIndex": 3,
    "explanation": "真值布尔使布尔属性出现；假值省略之。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Hono JSX 中数组子级如何渲染？",
    "options": [
      "数组每元素按序渲染，如此映射列表产生重复元素",
      "数组除非带 key 否则抛错",
      "仅第一元素渲染",
      "数组变为逗号连接文本"
    ],
    "correctIndex": 0,
    "explanation": "数组子级按序渲染每元素，如此产生映射列表。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Hono JSX 组件函数收到什么参数？",
    "options": [
      "总 Context 作第一参数",
      "无参数；props 是全局",
      "待修改的 Response",
      "含其属性与子级的 props 对象"
    ],
    "correctIndex": 3,
    "explanation": "组件函数收到含属性与子级的 props 对象。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "基于 app.request 的测试中谁提供断言？",
    "options": [
      "测试框架（如 Vitest/Jest expect）对返回 Response 状态、头与主体断言",
      "app.request 内置 Hono 断言",
      "路由器经 expect() 辅助",
      "testClient 自动断言"
    ],
    "correctIndex": 0,
    "explanation": "断言来自测试框架（expect），作用于返回的 Response。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "ecosystem"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "把假绑定对象作 app.request 第三参数传有何作用？",
    "options": [
      "设置请求头",
      "处理函数经 c.env 读取，故测试可在无真基建下桩 KV/密钥绑定",
      "成为请求体",
      "注册额外路由"
    ],
    "correctIndex": 1,
    "explanation": "app.request 第三参数成为 c.env，为处理函数桩绑定。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "状态可变时为何每测试文件/测试建新应用（或新状态）？",
    "options": [
      "Hono 应用跨请求不能复用",
      "app.request 改变路由表",
      "共享模块状态可在测试间泄漏并致顺序依赖失败",
      "新应用仅生产需"
    ],
    "correctIndex": 2,
    "explanation": "每测试用新应用/状态防可变模块状态在测试间泄漏。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "ecosystem"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "测试如何为调用 c.env.KV.get(key) 的处理函数桩 KV 绑定？",
    "options": [
      "模拟路由器模式",
      "设名为 KV 的 Cookie 头",
      "testClient 自动创建 KV",
      "经 app.request 第三参数传假 env 对象，其 KV.get 返回预设值"
    ],
    "correctIndex": 3,
    "explanation": "假 env 对象 KV.get 为受测处理函数供预设值。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "用 app.request 的测试如何断言处理函数设置的 Cookie？",
    "options": [
      "读返回 Response 的 Set-Cookie 响应头",
      "在测试 Context 上调 getCookie",
      "Cookie 经真浏览器罐断言",
      "app.request 自动存 Cookie"
    ],
    "correctIndex": 0,
    "explanation": "测试通过读返回 Response 的 Set-Cookie 头断言 Cookie。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "cookies"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "testClient(app) 与手写 app.request 调用对带类型路由有何不同？",
    "options": [
      "在端口启动真 HTTP 服务器",
      "暴露源自链式应用类型的带类型客户端式方法",
      "测试中跳过验证器",
      "仅对 GET 路由可用"
    ],
    "correctIndex": 1,
    "explanation": "testClient 复用 RPC 式带类型调用对应用，无网络服务器。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "流式处理函数的 app.request 测试为何避真计时器长睡？",
    "options": [
      "流式处理函数在 app.request 下不能运行",
      "Hono 测试中暂停计时器",
      "睡眠驱动生产者使测试又慢又不稳；短确定写入或假计时器控制保持可靠",
      "睡眠时长改变响应体"
    ],
    "correctIndex": 2,
    "explanation": "相比确定短写入，真计时器睡眠拖慢并使流式测试不稳定。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "app.request 测试为何不需空闲 TCP 端口？",
    "options": [
      "端口仅测试中 10000 以上分配",
      "app.request 自绑临时端口",
      "测试中任何形式都不涉及网络栈",
      "app.request 以构造的 Request 在进程内调 fetch 处理函数，故不创监听器"
    ],
    "correctIndex": 3,
    "explanation": "app.request 由 path/init/env 在进程内构建 Request，再调 fetch 处理函数。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "测试如何用 app.request 传自定义头？",
    "options": [
      "经 init 参数的 headers，如普通 fetch RequestInit",
      "经第三 env 参数",
      "在应用实例上设置",
      "仅 testClient 支持头"
    ],
    "correctIndex": 0,
    "explanation": "自定义头放在 app.request 的 init 头中，与 fetch RequestInit 完全一致。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "testClient 调用已删路由运行时产生什么？",
    "options": [
      "仅编译失败，无运行时响应",
      "代理抛 TypeError",
      "另一路由上自动重试",
      "来自应用的 404 Response，因为 testClient 运行时仍经 fetch 处理函数"
    ],
    "correctIndex": 3,
    "explanation": "testClient 仍经 fetch 处理函数执行，故缺失路由返回 404 Response。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "为何在格式化错误响应前先在 onError 中记录？",
    "options": [
      "先记录即便格式化代码本身抛错也保留诊断",
      "日志仅成功响应后发出",
      "onError 不能记录",
      "格式化会覆盖原错误对象"
    ],
    "correctIndex": 0,
    "explanation": "先记录确保即便响应格式化失败也记录原错误。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "中间件如何把下游 HTTPException 改成其他状态？",
    "options": [
      "next() 前返回 c.status()",
      "用 try/catch 包 await next()，检查 HTTPException，以替换状态返回新响应",
      "HTTPException 不能在中间件捕获",
      "仅 onError 可改状态"
    ],
    "correctIndex": 1,
    "explanation": "中间件可在 next() 周围捕获下游 HTTPException 并代以自有响应。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "抛出的 HTTPException 默认用何种客户端可见主体？",
    "options": [
      "总 JSON {error} 信封",
      "原堆栈跟踪",
      "其消息（或默认状态文本）作响应主体，带异常状态",
      "除非设 res，否则空主体"
    ],
    "correctIndex": 2,
    "explanation": "抛出 HTTPException 默认主体以其状态用其消息。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "已匹配处理函数内抛 HTTPException(404) 会经 notFound 吗？",
    "options": [
      "会，notFound 格式化所有 404",
      "两者运行，notFound 胜",
      "完全绕过错误处理",
      "不会，抛错走 onError（或默认处理）；notFound 仅用于未匹配路由"
    ],
    "correctIndex": 3,
    "explanation": "抛出 404 流经 onError/默认处理；notFound 仅未匹配路由。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "自定义 onError 首先应做什么有用特判？",
    "options": [
      "若 err 是 HTTPException，返回其 getResponse()，使预期状态/主体免于变通用 500",
      "每错误都用 err.message 格式化为 500",
      "把 HTTPException 重抛给路由器",
      "记录并返回 c.text('ok')"
    ],
    "correctIndex": 0,
    "explanation": "特判 HTTPException 保留预期状态/主体，而非拍平为 500。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "何时抛 HTTPException 胜于直接返回错误响应？",
    "options": [
      "总胜，处理函数永不得返回错误响应",
      "错误应经集中 onError 格式化/记录，而非逐处理函数定制主体时",
      "仅 500 错误",
      "404 须 HTTPException"
    ],
    "correctIndex": 1,
    "explanation": "抛错使一 onError 一致格式化并记录所有此类错误。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "错误响应如何包含当前请求 id？",
    "options": [
      "仅以 id 作错误消息抛错",
      "请求 id 须 Cookie",
      "早在 Context 存 id，再让 onError 读取入错误响应",
      "onError 不能访问 Context 变量"
    ],
    "correctIndex": 2,
    "explanation": "Context 存请求 id 使 onError 可把错误响应与请求日志关联。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "自定义 onError 处理函数本身抛错时会怎样？",
    "options": [
      "总重抛原错误",
      "客户端收空 200",
      "进程崩溃",
      "Hono 回退默认 500 响应，而非传播格式化程序失败"
    ],
    "correctIndex": 3,
    "explanation": "若 onError 本身抛错，Hono 回退默认 500 响应。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "自定义 notFound 处理函数对状态码须做何处理？",
    "options": [
      "显式设 404（例如 c.json({...}, 404)），因为 Context 辅助默认 200",
      "Hono 强制 notFound 响应为 404",
      "任意状态辅助那里默认 404",
      "notFound 不能改状态"
    ],
    "correctIndex": 0,
    "explanation": "Context 辅助默认 200，故自定义 notFound 须显式设 404。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "处理函数中返回 c.json({...}, 404) 与抛 HTTPException(404) 实际差异是什么？",
    "options": [
      "任何应用设置中完全相同",
      "抛错完全绕过 onError",
      "返回响应仍触发 onError",
      "返回直接从该处理函数应答，抛错把错误送经集中 onError 格式化与记录"
    ],
    "correctIndex": 3,
    "explanation": "直接返回是局部的，抛出 HTTPException 在 onError 集中格式化/记录。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```\napp.get('/blog/:slug{[a-z-]+}', (c) => c.text(c.req.param('slug')))\n```\nGET /blog/hello-world 返回什么主体？",
    "options": [
      "hello",
      "hello-world",
      "404，因为连字符在参数中不允许",
      "{\"slug\":\"hello-world\"}"
    ],
    "correctIndex": 1,
    "explanation": "小写字母与连字符满足 [a-z-]+，故 slug 参数捕获 hello-world。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```\napp.get('/n/:id{[0-9]+}', (c) => c.json({ id: c.req.param('id') }))\n```\nGET /n/0042 返回什么 JSON？",
    "options": [
      "{\"id\":42}",
      "{\"id\":\"42\"}",
      "{\"id\":\"0042\"}（前导零以字符串保留）",
      "404，前导零使正则被拒"
    ],
    "correctIndex": 2,
    "explanation": "正则参数以字符串捕获匹配段，保留前导零。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```\napp.get('/posts/:id?', (c) => c.text(String(c.req.param('id'))))\n```\nGET /posts/9 返回什么主体？",
    "options": [
      "undefined",
      "404",
      "posts/9 newline",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "可选 :id? 参数在此出现，以字符串捕获 9。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```\napp.get('/files/*', (c) => c.text(c.req.param('*')))\n```\nGET /files/a/b/c.txt 返回什么主体？",
    "options": [
      "a/b/c.txt",
      "仅 c.txt",
      "files/a/b/c.txt",
      "带引号的 \"a/b/c.txt\""
    ],
    "correctIndex": 0,
    "explanation": "末尾通配符捕获整个剩余后缀（含斜杠）。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```\napp.get('/users/:id', byId)\napp.get('/users/new', fresh)\n```\nGET /users/new 由哪个处理函数服务？",
    "options": [
      "byId，因为先注册",
      "fresh，字面片段更具体",
      "byId，因为参数胜字面",
      "两者都不是，路由器冲突"
    ],
    "correctIndex": 1,
    "explanation": "字面片段胜参数片段，与注册顺序无关。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```\nconst app = new Hono().basePath('/api')\napp.get('/items', (c) => c.text('listed'))\n```\nGET /api/items 返回什么主体？",
    "options": [
      "404，items 在根下",
      "items",
      "listed",
      "仅 /api/items/ 下的 listed"
    ],
    "correctIndex": 2,
    "explanation": "basePath 前缀每条路由，故 /api/items 是注册路径。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```\napp.get('/files/:name', (c) => c.text(c.req.param('name')))\n```\nGET /files/a%2Fb 返回什么主体？",
    "options": [
      "a%2Fb 原文",
      "a，再加第二段 b",
      "404，编码斜杠永不匹配",
      "a/b"
    ],
    "correctIndex": 3,
    "explanation": "%2F 匹配时留一段内，参数中解码为 /。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```\napp.get('/n/:id{[0-9]+}', (c) => c.text('ok'))\n```\nGET /n/12a 返回什么状态？",
    "options": [
      "404，正则须匹配整段",
      "带 id '12a' 的 200",
      "带 id '12'、后缀忽略的 200",
      "路由器 400"
    ],
    "correctIndex": 0,
    "explanation": "正则须匹配整段，故 12a 失败且无路由匹配。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```\napp.get('/posts/:id?', (c) => c.json({ id: c.req.param('id') }))\n```\nGET /posts 返回什么 JSON 主体？",
    "options": [
      "{\"id\":null}",
      "{}（未定义属性 JSON 序列化时丢弃）",
      "{\"id\":\"undefined\"}",
      "{\"id\":\"\"}"
    ],
    "correctIndex": 1,
    "explanation": "无 id 段时可选参数为 undefined，JSON 省略之。",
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
    "question": "```\nconst app = new Hono({ router: new SmartRouter({ routers: [new RegExpRouter(), new TrieRouter()] }) })\napp.get('/only-regex/:id{[0-9]+}', (c) => c.text(c.req.param('id')))\n```\nSmartRouter 上 GET /only-regex/77 返回什么主体？",
    "options": [
      "404，SmartRouter 做不了正则参数",
      "only-regex",
      "77",
      "启动时错误"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter 用其 RegExpRouter 后端支持的正则参数服务之。",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.body('created', 201, { 'X-Made': 'yes' }))\n```\nGET / 返回哪个状态与头？",
    "options": [
      "带 X-Made: yes 的 200",
      "带 X-Made: yes 的 201",
      "无自定义头的 201",
      "200 且主体 'created' 作头"
    ],
    "correctIndex": 1,
    "explanation": "c.body(body, status, headers) 以恰那些值构建响应。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```\napp.get('/old', (c) => c.redirect('/new', 301))\n```\nGET /old 返回什么状态与 Location？",
    "options": [
      "带 Location: /new 的 302",
      "带主体 /new 的 200",
      "带 Location: /new 的 301",
      "无 Location 头的 301"
    ],
    "correctIndex": 2,
    "explanation": "c.redirect(url, 301) 产生到给定 Location 的永久重定向。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Tag', 'one'); c.header('X-Tag', 'two', { append: true }); await next() })\napp.get('/', (c) => c.text('ok'))\n```\n响应 X-Tag 头包含什么？",
    "options": [
      "仅 two，第一被替换",
      "仅 one，append 被忽略",
      "错误，重复头抛错",
      "one, two（两追加值）"
    ],
    "correctIndex": 3,
    "explanation": "append:true 添加第二头值，而非替换第一。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { c.status(202); return c.body('accepted') })\n```\nGET / 返回什么状态与主体？",
    "options": [
      "带主体 accepted 的 202",
      "带主体 accepted 的 200",
      "空主体的 202",
      "带主体 accepted 的 204"
    ],
    "correctIndex": 0,
    "explanation": "c.status() 预置随后 c.body() 调用所用状态。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "handlers"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json({ v: c.get('missing') }))\n```\nGET / 返回什么 JSON 主体？",
    "options": [
      "{\"v\":undefined}",
      "{}（undefined 值被省略）",
      "{\"v\":null}",
      "{\"v\":\"missing\"}"
    ],
    "correctIndex": 1,
    "explanation": "JSON 序列化省略值为 undefined 的属性。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json(null))\n```\nGET / 返回什么主体与内容类型？",
    "options": [
      "空主体",
      "400，null 不是有效 JSON 数据",
      "带 application/json 内容类型的 JSON 主体 null",
      "text/plain null"
    ],
    "correctIndex": 2,
    "explanation": "null 是有效 JSON 数据，序列化为主体 null。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Request-Id', 'r-1'); await next() })\napp.get('/', (c) => c.json({ ok: true }, 201))\n```\nGET / 响应包含哪个头？",
    "options": [
      "仅 Content-Type，预置头被丢弃",
      "仅 X-Request-Id，c.json 替换所有头",
      "状态 200，预置头重置之",
      "X-Request-Id: r-1 与状态 201 的 JSON 内容类型"
    ],
    "correctIndex": 3,
    "explanation": "预置头合并入处理函数响应，与 c.json 自有内容类型/状态并存。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text('hi', 200, { 'X-A': '1' }))\n```\n除主体 hi 外 GET / 还返回什么头？",
    "options": [
      "X-A: 1",
      "无自定义头，text() 忽略第三参数",
      "Content-Type: application/json",
      "Location: hi"
    ],
    "correctIndex": 0,
    "explanation": "c.text 第三参数是合入响应的头对象。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { await next(); c.res = c.text('wrapped', 201) })\napp.get('/', (c) => c.text('inner'))\n```\nGET / 最终返回什么主体与状态？",
    "options": [
      "状态 201 的 inner",
      "状态 201 的 wrapped",
      "拼接的 wrappedinner",
      "状态 200 的 inner，重新赋值被忽略"
    ],
    "correctIndex": 1,
    "explanation": "next() 后重新赋值 c.res 完全取代下游响应。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.newResponse(null, 204))\n```\nGET / 返回什么状态与主体？",
    "options": [
      "带主体 null 的 200",
      "带主体 'null' 的 204",
      "空主体的 204",
      "500，newResponse 需要主体"
    ],
    "correctIndex": 2,
    "explanation": "newResponse(null, 204) 产生空 204 响应。",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```\napp.use('/api/*', counter)\napp.get('/api/x', h)\napp.get('/apix', h)\n```\nGET /apix 请求会增加计数器吗？",
    "options": [
      "会，任何以字符 /api 开始的路径都匹配",
      "不会，/api/* 限定于 /api/ 下路径，非 /apix",
      "会，通配符匹配是子串式的",
      "仅 POST /apix 增加"
    ],
    "correctIndex": 1,
    "explanation": "限定 /api/* 中间件仅在 /api/ 下运行，非 /apix 路径。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```\nconst limit = bodyLimit({ maxSize: 1024 })\napp.post('/up', limit, (c) => c.text('stored'))\n```\n主体恰 1024 字节的 POST 得到什么？",
    "options": [
      "413，上限不含等号",
      "bodyLimit 的 401",
      "处理函数运行并返回 stored",
      "主体截断以适合"
    ],
    "correctIndex": 2,
    "explanation": "恰到 maxSize 的主体在上限内，故处理函数运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { await next(); c.res.headers.append('X-Order', c.res.status === 404 ? 'missing' : 'found') })\napp.get('/here', (c) => c.text('ok'))\n```\nGET /here 得到 X-Order 何值？",
    "options": [
      "missing",
      "无 X-Order 头",
      "404",
      "found"
    ],
    "correctIndex": 3,
    "explanation": "next() 后代码看见下游 200 状态并标为 found。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```\napp.use(a, b)\n// a appends 'a' to X-Chain after next(); b appends 'b' after next()\napp.get('/', h)\n```\nGET / 最终 X-Chain 追加顺序是什么？",
    "options": [
      "返回途中先 b 再 a（最内层 next 后代码先运行）",
      "返回途中先 a 再 b",
      "仅注册顺序先 a 再 b",
      "仅追加 b"
    ],
    "correctIndex": 0,
    "explanation": "返回途中，内层中间件 next 后代码在外层代码前运行。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { try { await next() } catch { return c.json({ error: 'upstream broke' }, 502) } })\napp.get('/', () => { throw new Error('db') })\n```\nGET / 返回什么响应？",
    "options": [
      "默认 onError 的 500",
      "带 upstream broke JSON 主体的 502",
      "空主体的 200",
      "Error 对象序列化为 JSON"
    ],
    "correctIndex": 1,
    "explanation": "捕获下游抛错让中间件以自有 502 响应。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```\napp.use((c, next) => next())\napp.get('/', (c) => c.text('plain'))\n```\nGET / 返回什么主体？",
    "options": [
      "500，中间件须 async",
      "401，未 await 的 next() 阻断",
      "plain（同步透传中间件有效）",
      "空主体"
    ],
    "correctIndex": 2,
    "explanation": "调用 next() 的普通同步中间件有效并透传。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```\nconst tag = createMiddleware<{ Variables: { role: string } }>(async (c, next) => { c.set('role', 'editor'); await next() })\napp.use(tag)\napp.get('/', (c) => c.text(c.var.role))\n```\nGET / 返回什么主体（定型来自何处）？",
    "options": [
      "undefined，工厂不给 Variables 定型",
      "编译时 500",
      "role 作头值",
      "editor，经 createMiddleware 的 Variables 泛型定型"
    ],
    "correctIndex": 3,
    "explanation": "createMiddleware 的 Variables 泛型跨中间件与处理函数为 c.set/c.var 定型。",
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
    "question": "```\napp.use(async (c, next) => { const res = await next(); return c.text('replaced', 200) })\napp.get('/', (c) => c.text('original'))\n```\nGET / 客户端收到什么主体？",
    "options": [
      "replaced",
      "original",
      "replacedoriginal",
      "空主体，返回响应被忽略"
    ],
    "correctIndex": 0,
    "explanation": "next() 后返回的 Response 取代下游响应体。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```\napp.use('/admin/*', guard)\napp.get('/admin/panel', (c) => c.text('panel'))\napp.get('/admin', (c) => c.text('admin home'))\n```\n若 guard 计数请求，GET /admin（无尾段）会运行它吗？",
    "options": [
      "会，/admin/* 也匹配裸 /admin",
      "不会，'/admin/*' 把中间件限定到 /admin/ 下路径，非 /admin 本身",
      "仅 guard 自调 next() 时",
      "中间件作用域对裸路径无影响"
    ],
    "correctIndex": 1,
    "explanation": "/admin/* 需要斜杠加更多路径，故裸 /admin 不在作用域。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Outer', 'set'); await next() })\napp.use(async (c, next) => c.text('halt', 403))\napp.get('/', (c) => c.text('never'))\n```\nGET / 返回什么状态/主体与 X-Outer？",
    "options": [
      "200 never",
      "无 X-Outer 的 403 halt",
      "带 X-Outer: set（next 前预置）的 403 halt",
      "500，内层中间件须调 next()"
    ],
    "correctIndex": 2,
    "explanation": "next() 前预置的头在内层中间件短路响应中保留。",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```\napp.options('/res', (c) => c.text('options-ok'))\n```\nOPTIONS /res 返回什么主体？",
    "options": [
      "404，OPTIONS 路由不能注册",
      "options-ok",
      "默认处理函数的 pong",
      "无主体的 405"
    ],
    "correctIndex": 1,
    "explanation": "app.options 注册专供 OPTIONS 请求的处理函数。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```\napp.get('/multi', first, second)\n// first: c.set('who', 'first'); await next()\n// second: return c.text(c.get('who'))\n```\nGET /multi 返回什么主体？",
    "options": [
      "second",
      "firstsecond",
      "first",
      "500，处理函数不能串联"
    ],
    "correctIndex": 2,
    "explanation": "串联路由处理函数按序运行，经 next() 共享 Context 变量。",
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
    "question": "```\napp.all('/ping2', (c) => c.text(c.req.method))\n```\nDELETE /ping2 返回什么主体？",
    "options": [
      "ping2",
      "404",
      "方法不允许错误",
      "DELETE"
    ],
    "correctIndex": 3,
    "explanation": "app.all 匹配每方法，故 DELETE 到达处理函数并回显 DELETE。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```\napp.on('PURGE', '/cache', (c) => c.text('purged'))\n```\nPURGE /cache 请求返回什么？",
    "options": [
      "purged",
      "404，自定义方法不能匹配",
      "仅 GET 时 purged",
      "405 方法不允许"
    ],
    "correctIndex": 0,
    "explanation": "app.on 接受 PURGE 等自定义方法串。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```\napp.post('/make', (c) => new Response('made', { status: 202, headers: { 'X-M': '1' } }))\n```\nPOST /make 返回什么状态与头？",
    "options": [
      "无自定义头的 200",
      "带 X-M: 1 的 202",
      "无 X-M 的 202，因为普通 Response 丢头",
      "500，处理函数须返回 c.* 辅助"
    ],
    "correctIndex": 1,
    "explanation": "处理函数可返回自构建带所选状态/头的 Response。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```\nconst inner = (c) => c.json({ via: 'inner' }, 201)\napp.get('/outer', (c) => inner(c))\n```\nGET /outer 返回什么主体与状态？",
    "options": [
      "空主体的 200",
      "500，委托不允许",
      "带状态 201 的 {\"via\":\"inner\"}",
      "{\"via\":\"outer\"}"
    ],
    "correctIndex": 2,
    "explanation": "委托另一处理函数把其 Response 作结果返回。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```\napp.get('/calc', async (c) => { const v = await Promise.resolve(20 + 1); return c.json({ v }) })\n```\nGET /calc 返回什么 JSON？",
    "options": [
      "{\"v\":20}",
      "字符串 {\"v\":\"21\"}",
      "[object Promise]",
      "{\"v\":21}"
    ],
    "correctIndex": 3,
    "explanation": "async 处理函数在构建 JSON 响应前等待值 21。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```\napp.head('/thing', (c) => c.text('should-not-show'))\napp.get('/thing', (c) => c.text('get-body'))\n```\nHEAD /thing 由哪注册处理？",
    "options": [
      "显式 HEAD 处理函数（其主体被 HTTP 语义剥离）",
      "GET 处理函数，HEAD 注册被忽略",
      "404，HEAD 不能注册",
      "两处理函数运行，主体拼接"
    ],
    "correctIndex": 0,
    "explanation": "显式 HEAD 注册对 HEAD 请求胜 GET 路由。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```\napp.patch('/items/:id', (c) => c.json({ id: c.req.param('id'), patched: true }))\n```\nPATCH /items/p9 返回什么 JSON？",
    "options": [
      "{\"id\":9,\"patched\":true}",
      "{\"id\":\"p9\",\"patched\":true}",
      "仅 {\"patched\":true}",
      "404，PATCH 需 app.on"
    ],
    "correctIndex": 1,
    "explanation": "app.patch 注册 PATCH 处理函数，参数以字符串 p9 到达。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```\napp.put('/doc2', (c) => c.text('put-saved'))\n```\nPUT /doc2 返回什么主体？",
    "options": [
      "404，PUT 需 app.on",
      "405 方法不允许",
      "put-saved",
      "仅 PATCH 时 put-saved"
    ],
    "correctIndex": 2,
    "explanation": "app.put 直接注册 PUT 处理函数，无需 app.on。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```\napp.post('/join', async (c) => { const b = await c.req.parseBody({ all: true }); return c.json({ tags: b.tags }) })\n// Content-Type: application/x-www-form-urlencoded, body: tags=a&tags=b\n```\n处理函数返回什么 JSON？",
    "options": [
      "{\"tags\":\"a\"}",
      "{\"tags\":[\"a\",\"b\"]}",
      "{\"tags\":\"a,b\"}",
      "{\"tags\":[\"tags=a\",\"tags=b\"]}"
    ],
    "correctIndex": 1,
    "explanation": "parseBody({all:true}) 按名把重复字段收集为数组。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```\napp.get('/q2', (c) => c.json({ q: c.req.query('q') }))\n```\nGET /q2（无查询字符串）返回什么 JSON？",
    "options": [
      "{\"q\":null}",
      "{\"q\":\"\"}",
      "{}（undefined 被省略）",
      "{\"q\":\"undefined\"}"
    ],
    "correctIndex": 2,
    "explanation": "缺失查询值为 undefined，JSON 序列化省略之。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```\napp.get('/t', (c) => c.text(c.req.query('tag')))\n```\nGET /t?tag=a&tag=b 返回什么主体？",
    "options": [
      "a,b",
      "b",
      "带括号打印的数组 a,b",
      "a（query() 返回第一值；queries() 返回全部）"
    ],
    "correctIndex": 3,
    "explanation": "query(name) 返回第一重复值；queries(name) 返回全部值。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```\napp.post('/rev', async (c) => { const t = await c.req.text(); return c.text([...t].reverse().join('')) })\n// body: hono\n```\n响应主体是什么？",
    "options": [
      "onoh",
      "hono",
      "Error: body already used",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "以文本读主体得原始串，处理函数反转之。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```\napp.post('/arr', async (c) => { const b = await c.req.json(); return c.json({ len: b.length }) })\n// Content-Type: application/json, body: [1,2,3]\n```\n响应 JSON 是什么？",
    "options": [
      "{\"len\":1}",
      "{\"len\":3}",
      "500，数组不是有效 JSON 主体",
      "[1,2,3] 回显"
    ],
    "correctIndex": 1,
    "explanation": "JSON 数组主体经 c.req.json() 解析，如对象一样。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```\napp.get('/where', (c) => c.json({ path: c.req.path, method: c.req.method }))\n```\nGET /where?x=1 返回什么 JSON？",
    "options": [
      "{\"path\":\"/where?x=1\",\"method\":\"GET\"}",
      "{\"path\":\"where\",\"method\":\"get\"}",
      "{\"path\":\"/where\",\"method\":\"GET\"}",
      "{\"url\":\"/where\",\"method\":\"GET\"}"
    ],
    "correctIndex": 2,
    "explanation": "path 不含查询字符串，method 为大写请求方法。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```\napp.get('/r/:region/c/:city', (c) => c.json(c.req.param()))\n```\nGET /r/eu/c/oslo 返回什么 JSON？",
    "options": [
      "仅 {\"region\":\"eu\"}",
      "[\"eu\",\"oslo\"]",
      "{\"0\":\"eu\",\"1\":\"oslo\"}",
      "{\"region\":\"eu\",\"city\":\"oslo\"}"
    ],
    "correctIndex": 3,
    "explanation": "无参数 param() 按名返回全部捕获参数。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```\napp.post('/clone2', async (c) => { const raw = c.req.raw.clone(); const text = await raw.text(); const parsed = await c.req.json(); return c.json({ same: text === JSON.stringify(parsed), n: parsed.n }) })\n// body: {\"n\":8} as application/json\n```\n响应 JSON 是什么？",
    "options": [
      "{\"same\":true,\"n\":8}",
      "{\"same\":false,\"n\":8}",
      "错误：body already used",
      "无 n 的 {\"same\":true}"
    ],
    "correctIndex": 0,
    "explanation": "克隆使同一主体既可读原始文本也可读已解析 JSON。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```\napp.get('/auth-echo', (c) => c.text(c.req.header('authorization')))\n```\n带头 `Authorization: Bearer tok` 的请求返回什么主体？",
    "options": [
      "undefined，头名区分大小写",
      "Bearer tok",
      "Authorization",
      "仅 tok，方案被剥离"
    ],
    "correctIndex": 1,
    "explanation": "头查找大小写不敏感，故 authorization 读到 Authorization 值。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "authentication"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```\napp.post('/form2', async (c) => { const b = await c.req.parseBody(); return c.json({ name: b.name }) })\n// multipart form with field name=kiwi\n```\n响应 JSON 是什么？",
    "options": [
      "{\"name\":\"multipart/form-data\"}",
      "500，parseBody 需要验证器",
      "{\"name\":\"kiwi\"}",
      "{\"name\":null}"
    ],
    "correctIndex": 2,
    "explanation": "parseBody 把 multipart 字段解析为处理函数可用对象。",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```\napp.post('/u', zValidator('json', z.object({ name: z.string() })), (c) => c.json(c.req.valid('json')))\n// body: {\"name\":\"ada\",\"admin\":true}\n```\n处理函数回显什么 JSON？",
    "options": [
      "{\"name\":\"ada\",\"admin\":true}",
      "{\"name\":\"ada\"}（未知键被删去）",
      "400，未知键被拒",
      "{\"admin\":true}"
    ],
    "correctIndex": 1,
    "explanation": "Zod 默认删未知键，故仅 schema 字段到达 valid('json')。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```\napp.get('/s', zValidator('query', z.object({ q: z.string().trim().toLowerCase() })), (c) => c.json(c.req.valid('query')))\n```\nGET /s?q=%20Hi%20 返回什么 JSON？",
    "options": [
      "{\"q\":\" Hi \"}",
      "{\"q\":\"Hi\"}",
      "{\"q\":\"hi\"}",
      "400，trim 是查询语法非去空格"
    ],
    "correctIndex": 2,
    "explanation": "trim().toLowerCase() 验证中转换查询串，得 hi。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```\nconst hook = (result, c) => !result.success ? c.json({ errors: result.error.issues.map(i => i.path.join('.')) }, 422) : undefined\napp.post('/pw', zValidator('json', z.object({ a: z.string(), b: z.string() }).refine(v => v.a === v.b), hook), (c) => c.text('ok'))\n// body: {\"a\":\"x\",\"b\":\"y\"}\n```\nPOST /pw 返回什么状态与主体？",
    "options": [
      "带默认 Zod 主体的 400",
      "200 ok，refine 仅在处理函数中运行",
      "钩子的 500",
      "带点名失败字段的 errors 数组的 422"
    ],
    "correctIndex": 3,
    "explanation": "refine 钩子把跨字段失败映射为自定义 422 errors 响应。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```\napp.get('/hdr', validator('header', (v, c) => v['x-token'] ? v : c.json({ error: 'no token' }, 401)), (c) => c.text('in'))\n```\n带头 `X-Token: abc` 的 GET /hdr 返回什么？",
    "options": [
      "in（头键大小写不敏感读取）",
      "401 no token",
      "400 missing id",
      "500，X-Token 不是有效头键"
    ],
    "correctIndex": 0,
    "explanation": "头目标大小写不敏感读取，故 X-Token 满足 x-token 模式字段。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```\napp.post('/opt', zValidator('json', z.object({ nick: z.string().optional() })), (c) => c.json(c.req.valid('json')))\n// body: {}\n```\n处理函数回显什么 JSON？",
    "options": [
      "{\"nick\":null}",
      "{}",
      "400，nick 必需",
      "{\"nick\":\"undefined\"}"
    ],
    "correctIndex": 1,
    "explanation": "可选字段可缺席；已解析对象简单省略之。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```\napp.get('/col', zValidator('cookie', z.object({ theme: z.enum(['light','dark']).catch('light') })), (c) => c.text(c.req.valid('cookie').theme))\n```\n带 Cookie: theme=neon 的请求返回什么主体？",
    "options": [
      "neon",
      "400 验证错误",
      "light（catch 回退取代无效枚举值）",
      "dark"
    ],
    "correctIndex": 2,
    "explanation": "Catch() 以回退 light 取代无效枚举 Cookie 值。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```\napp.get('/item/:id', zValidator('param', z.object({ id: z.string().uuid() })), (c) => c.text(c.req.valid('param').id))\n```\nGET /item/not-a-uuid 返回什么状态？",
    "options": [
      "带 not-a-uuid 的 200",
      "路由器 404",
      "500",
      "400（默认验证器失败）"
    ],
    "correctIndex": 3,
    "explanation": "uuid 参数 schema 以默认 400 失败拒 not-a-uuid。",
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
    "question": "```\napp.post('/up2', zValidator('form', z.object({ title: z.string(), file: z.instanceof(File) })), (c) => c.text(c.req.valid('form').title))\n// multipart with title=t and a file part\n```\n处理函数返回什么主体？",
    "options": [
      "t",
      "multipart",
      "400，form 验证器不能用文件",
      "字符串化 File 对象"
    ],
    "correctIndex": 0,
    "explanation": "form schema 验证 title 与 File 部分，valid('form') 暴露 title。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```\napp.get('/tags', zValidator('query', z.object({ tag: z.array(z.string()) })), (c) => c.json(c.req.valid('query')))\n```\nGET /tags?tag=a&tag=b 返回什么 JSON？",
    "options": [
      "{\"tag\":\"a\"}",
      "{\"tag\":[\"a\",\"b\"]}",
      "400，重复键无效",
      "{\"tag\":\"a,b\"}"
    ],
    "correctIndex": 1,
    "explanation": "重复查询键对数组 schema 验证为 [a, b]。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```\napp.post('/num', zValidator('json', z.object({ code: z.string().transform(s => s.length) })), (c) => c.json(c.req.valid('json')))\n// body: {\"code\":\"abcd\"}\n```\n处理函数回显什么 JSON？",
    "options": [
      "{\"code\":\"abcd\"}",
      "{\"code\":\"4\"}",
      "{\"code\":4}",
      "400，schema 不允 transform"
    ],
    "correctIndex": 2,
    "explanation": "transform() 转换 schema 输出中的串，故 code 以长度 4 到达。",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://api.test')\nawait client.items[':id'].$patch({ param: { id: '8' }, json: { name: 'new' } })\n```\n发送哪个请求？",
    "options": [
      "POST /items/8，查询 name=new",
      "PATCH /items/8，带 JSON 主体 {name:'new'}",
      "PATCH /items，id 在主体中",
      "GET /items/8"
    ],
    "correctIndex": 1,
    "explanation": "$patch 发送 PATCH 向 /items/8，含路径参数替换与 json 主体。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```\nconst url = client.search.$url({ query: { q: 'a b', page: 2 } })\n```\nurl 是什么，有发送任何东西吗？",
    "options": [
      "/search 的已取 Response",
      "仅基 URL，$url() 忽略查询",
      "/search 的 URL，q 与 page 在查询串中，且未执行 fetch",
      "无查询编码的路径"
    ],
    "correctIndex": 2,
    "explanation": "$url 仅构造 URL（含查询编码），不执行 fetch。",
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
    "question": "```\nconst fetch = async () => { throw new TypeError('down') }\nconst client = hc<AppType>('http://h', { fetch })\nawait client.ping.$get()\n```\n等待的调用做了什么？",
    "options": [
      "解析为 503 Response",
      "解析为 {ok:false}",
      "用全局 fetch 重试",
      "以 TypeError: down 被拒绝"
    ],
    "correctIndex": 3,
    "explanation": "抛错的自定义 fetch 使底层请求被拒绝，hc Promise 失败。",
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
    "question": "```\nconst client = hc<AppType>('http://h/api')\nawait client.$get()\n```\n服务端根路由 GET / 时请求哪个 URL？",
    "options": [
      "http://h/api/（基 URL 本身，挂载客户端根）",
      "http://h/api/$get",
      "无路径的 http://h/",
      "它抛错，根路由需要段"
    ],
    "correctIndex": 0,
    "explanation": "根路由在客户端基 URL 以 client.$get() 调用。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```\nconst res = await client.audit[':id'].events.$get({ param: { id: '42' } })\n```\n请求哪个 URL？",
    "options": [
      "/audit/events/42",
      "客户端基上的 /audit/42/events",
      "/42/audit/events",
      "字面 /audit/:id/events"
    ],
    "correctIndex": 1,
    "explanation": "嵌套客户端属性镜像路径段：/audit/42/events。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```\nawait client.list.$get({ query: { tag: ['a', 'b'] } })\n```\n发送的查询串是什么？",
    "options": [
      "?tag=a,b",
      "?tag=%5B%22a%22%2C%22b%22%5D",
      "?tag=a&tag=b",
      "?tag=a&tag=b&tag="
    ],
    "correctIndex": 2,
    "explanation": "数组查询值序列化为重复键 ?tag=a&tag=b。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```\nconst res = await client.me.$get()\n// server responds 401 { error: 'expired' }\nif (!res.ok) { const e = await res.json(); return e.error }\n```\n分支值是什么？",
    "options": [
      "me",
      "401",
      "什么都不：hc 对非 2xx 抛错",
      "expired"
    ],
    "correctIndex": 3,
    "explanation": "param、query 与 json 输入在一个 hc 调用参数中组合。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://h', { headers: { 'X-App': 'billing' } })\nawait client.invoices.$get()\n```\n请求发往 /invoices 时带哪个头？",
    "options": [
      "X-App: billing",
      "Authorization: billing",
      "X-App: invoices",
      "无头，hc 选项仅定型"
    ],
    "correctIndex": 0,
    "explanation": "构造头在该客户端每请求上发送。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```\nexport const route = new Hono().post('/profile', zValidator('json', schema), h).get('/profile', h2)\nexport type Route = typeof route\nconst res = await hc<Route>('http://h').profile.$post({ json: { name: 'x' } })\n```\nres 是何种值？",
    "options": [
      "直接就是处理函数返回对象",
      "POST 的标准 Response，res.ok 反映其状态",
      "字符串 URL",
      "待服务端给 res.json() 定型才有的 undefined"
    ],
    "correctIndex": 1,
    "explanation": "hc 返回标准 Response，其 ok/status 反映 POST 结果。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://h', { fetch: async (input, init) => app.request(input, init) })\nconst res = await client.ping.$get()\n```\nping 请求最终到哪里？",
    "options": [
      "到 h 的真 TCP 连接",
      "无处：自定义 fetch 禁用路由",
      "进程内应用的 fetch 处理，无真网络",
      "全局 fetch 的 404"
    ],
    "correctIndex": 2,
    "explanation": "委托 app.request 的自定义 fetch 使调用保持进程内无网络。",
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
    "question": "```\nconst app = new Hono<{ Variables: { userId: string } }>()\napp.get('/', (c) => c.text(c.var.userName))\n```\n该文件类型检查时怎样？",
    "options": [
      "编译通过，运行时返回 'undefined'",
      "编译错误：userName 不是已声明 Variables",
      "Variables 允许任意属性访问",
      "c.var 回退到 c.get('userName') 定型"
    ],
    "correctIndex": 1,
    "explanation": "访问未声明 Variables 属性在带类型处理函数中是编译错误。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```\nconst app = new Hono<{ Bindings: { KV?: KVNamespace } }>()\napp.get('/', async (c) => { const v = await c.env.KV?.get('k'); return c.text(v ?? 'none') })\n```\n未传 KV 绑定时 GET / 返回什么主体？",
    "options": [
      "k",
      "500，可选绑定不能访问",
      "none",
      "主体文本 undefined"
    ],
    "correctIndex": 2,
    "explanation": "可选 Bindings 须收窄；KV 缺席时 ?? 回退得 none。",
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
    "question": "```\nimport type { Context } from 'hono'\ntype E = { Variables: { traceId: string } }\nconst handler = (c: Context<E>) => c.text(c.var.traceId)\napp.get('/t', handler)\n```\nContext<E> 标注提供什么？",
    "options": [
      "运行时 Context 实例",
      "路由注册",
      "自动中间件排序",
      "应用实例外定义处理函数的带类型 c.var.traceId"
    ],
    "correctIndex": 3,
    "explanation": "Context<E> 标注独立处理函数，使 c.var 由 E 定型。",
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
    "question": "```\napp.get('/list', zValidator('query', z.object({ page: z.coerce.number() })), (c) => c.json({ page: c.req.valid('query').page, type: typeof c.req.valid('query').page }))\n```\nGET /list?page=3 返回什么 JSON？",
    "options": [
      "{\"page\":3,\"type\":\"number\"}",
      "{\"page\":\"3\",\"type\":\"string\"}",
      "{\"page\":3,\"type\":\"string\"}",
      "400，查询数字须手动解析"
    ],
    "correctIndex": 0,
    "explanation": "z.coerce.number() 使 valid('query').page 运行时与类型都是数字。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "validators"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```\napp.get('/shops/:shopId', (c) => c.text(c.req.param('shopName')))\n```\n类型检查时怎样？",
    "options": [
      "编译通过；未知参数返回定型字符串 undefined",
      "编译错误：shopName 不是本路由模式参数",
      "运行时返回 shopId 值",
      "运行时 500 而非类型错误"
    ],
    "correctIndex": 1,
    "explanation": "参数名由路由模式字面量推断，故 shopName 报错。",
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
    "question": "```\nconst mw = createMiddleware<{ Variables: { n: number } }>(async (c, next) => { c.set('n', 41); await next() })\napp.use(mw)\napp.get('/', (c) => c.json({ n: c.var.n + 1 }))\n```\nGET / 返回什么 JSON（为何能类型检查）？",
    "options": [
      "{\"n\":42} 但仅 any 强转时",
      "c.var.n 编译错误",
      "{\"n\":42}，因为工厂的 Variables 泛型为 set 与 var 访问都定型",
      "{\"n\":NaN}，n 无类型"
    ],
    "correctIndex": 2,
    "explanation": "createMiddleware<E> 为中间件 c.set 与下游处理函数 c.var 定型。",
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
    "question": "```\nconst app = new Hono<{ Bindings: { SECRET: string } }>()\napp.get('/', (c) => c.text(String(c.env.SECRET.length)))\nconst res = await app.request('/', {}, { SECRET: 'abcd' })\n```\n响应主体是什么？",
    "options": [
      "abcd",
      "undefined",
      "编译错误：app.request 不能传 Bindings",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "app.request 第三参数供 Bindings，此处 SECRET 长 4。",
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
    "question": "```\nconst route = new Hono().get('/healthz', (c) => c.json({ ok: true }, 200))\nexport type Route = typeof route\nconst call = hc<Route>('http://h').healthz.$get()\n```\n$get 调用对什么定型？",
    "options": [
      "GET /healthz 在客户端类型中返回 200 {ok:true} 输出",
      "任何应用上任何路由",
      "仅导出后加入路由",
      "404 类型，healthz 未链式"
    ],
    "correctIndex": 0,
    "explanation": "链式路由 typeof 为 hc 调用定型，含 GET /healthz 200 输出。",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```\nconst { createHandlers } = createFactory<{ Variables: { user: string } }>()\nconst handlers = createHandlers((c) => c.text(c.var.user))\napp.get('/who', ...handlers)\n```\n处理函数 c.var.user 如何定型？",
    "options": [
      "定型 any",
      "定型 string，来自工厂 Env 泛型",
      "定型为必需编译错误",
      "仅运行时"
    ],
    "correctIndex": 1,
    "explanation": "createFactory<E> 处理函数得由 E 定型的 Context（含 Variables）。",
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
    "question": "```\napp.post('/x', zValidator('json', z.object({ n: z.number() })), (c) => c.json({ n: c.req.valid('json').n }))\n```\n用 { json: { n: 's' } } 调 hc 客户端如何被捕获？",
    "options": [
      "仅服务端运行时 400",
      "根本不捕获，hc 发送任何 JSON",
      "客户端编译时，因为 AppType 带已验证 JSON 输入类型",
      "路由器拒绝主体"
    ],
    "correctIndex": 2,
    "explanation": "AppType 把已验证 JSON 输入类型带入 hc 调用参数。",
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
    "question": "```\napp.use('/vault/*', basicAuth({ verify: (u, p) => u === 'root' && p === 'p:a:ss' }))\napp.get('/vault/item', (c) => c.text('opened'))\n```\n带 Basic base64('root:p:a:ss') 的 GET /vault/item 返回什么？",
    "options": [
      "401，密码不能含冒号",
      "opened（密码保留其冒号；首个冒号处拆分）",
      "401，用户名会是 root:p",
      "400 凭据格式错误"
    ],
    "correctIndex": 1,
    "explanation": "Basic 在首个冒号处拆分，p:a:ss 完整留作密码。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: async (t) => { await sleep(1); return t === 'tok-1' } }))\napp.get('/', (c) => c.text('secret'))\n```\n带 Authorization: Bearer tok-1 的 GET / 返回什么？",
    "options": [
      "401，verifyToken 须同步",
      "500，Promise 不被接受",
      "secret（async verifyToken 结果被等待）",
      "第二次请求后才 secret"
    ],
    "correctIndex": 2,
    "explanation": "verifyToken 可 async；bearerAuth 等待其布尔结果。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```\napp.use('/admin/*', bearerAuth({ verifyToken: (t) => t === 'adm' }))\napp.get('/admin/home', (c) => c.text('admin'))\napp.get('/home', (c) => c.text('public'))\n```\n无 Authorization 头的 GET /home 返回什么？",
    "options": [
      "401，bearerAuth 一注册即全局",
      "403 forbidden",
      "仅带令牌 public",
      "public（认证中间件限定于 /admin/*）"
    ],
    "correctIndex": 3,
    "explanation": "限定 bearerAuth 仅守 /admin/*，/home 公开。",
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
    "question": "```\napp.use(bearerAuth({ verifyToken: (t) => t === 'good' }))\napp.get('/', (c) => c.text('secret'))\n```\n无 Authorization 头的 GET / 返回什么状态与挑战？",
    "options": [
      "带 WWW-Authenticate: Bearer 挑战的 401",
      "无挑战头的 403",
      "200 secret",
      "302 到 /login"
    ],
    "correctIndex": 0,
    "explanation": "缺失 Authorization 使 bearerAuth 以 401 与 Bearer 挑战失败。",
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
    "question": "```\napp.use(basicAuth({ verify: (u, p) => u === 'ada' && p === 'pw' }))\napp.get('/', (c) => c.text('in'))\n```\n带头 Authorization: Basic !!!not-base64!!! 的 GET / 返回什么？",
    "options": [
      "in，不可解码凭据被忽略",
      "401（格式错误 Basic 凭据不能通过验证）",
      "base64 解码 500",
      "路由器 400"
    ],
    "correctIndex": 1,
    "explanation": "不可解码 Basic 凭据无法验证，故请求以 401 被拒绝。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: (t) => t === 'u1' }))\napp.use('/edit/*', (c, next) => c.get('userRole') === 'editor' ? next() : c.text('forbidden', 403))\n```\n本草图角色中间件读无人设置的 userRole。带有效令牌命中 /edit/x 从角色检查得什么？",
    "options": [
      "200，bearerAuth 自动设 userRole",
      "401，令牌检查失败",
      "403 forbidden，因为 userRole 从未填充且不等于 'editor'",
      "500，c.get 对未设键抛错"
    ],
    "correctIndex": 2,
    "explanation": "未设 role 变量读 undefined，使编辑检查以 403 失败。",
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
    "question": "```\napp.use('/me', bearerAuth({ verifyToken: (t) => t.startsWith('live_') }))\napp.get('/me', (c) => c.text('me'))\n```\nGET /me?token=live_abc（令牌仅在查询中）返回什么？",
    "options": [
      "200 me，任何令牌位置都接受",
      "200 me，查询令牌优先",
      "400 bad token parameter",
      "401，bearerAuth 默认读 Authorization 头而非查询"
    ],
    "correctIndex": 3,
    "explanation": "bearerAuth 默认读 Authorization，故仅查询令牌被忽略（401）。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "request-and-response"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: async (t) => t === 'fresh' }))\napp.get('/', (c) => c.text('ok'))\n```\n带 Authorization: Bearer stale 的 GET / 返回什么？",
    "options": [
      "401，且处理函数不运行",
      "带错误标志的 200 ok",
      "bearerAuth 的 403",
      "500，async verify 错误未处理"
    ],
    "correctIndex": 0,
    "explanation": "async verifyToken 假结果以 401 拒绝请求。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```\napp.use('/staff/*', basicAuth({ verify: async (u, p) => u === 'sam' && p === 'pw1' }))\napp.get('/staff/desk', (c) => c.text('desk'))\n```\n带 Basic sam:pw1 的 GET /staff/desk 返回什么？",
    "options": [
      "401，密码检查须同步",
      "desk（async basicAuth verify 被等待）",
      "重试后才 desk",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "作决定前等待 async basicAuth verify 回调。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```\nconst requireEditor = async (c, next) => { if (c.get('role') !== 'editor') return c.text('no', 403); await next() }\napp.use(setRoleFromToken) // sets role='editor' for token 'tok-e'\napp.use('/docs/*', requireEditor)\napp.get('/docs/a', (c) => c.text('doc'))\n```\n带令牌 tok-e 的 GET /docs/a 返回什么？",
    "options": [
      "403 no，角色检查在认证前运行",
      "401 invalid token",
      "doc（role 已被前中间件填充，然后检查通过）",
      "500，c.get('role') 运行时无类型"
    ],
    "correctIndex": 2,
    "explanation": "前中间件填充 role='editor'，故后角色检查通过。",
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
    "question": "```\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n// token sub='user-9', exp in the future, signed HS256 with s1\n```\n带该令牌的 GET / 返回什么主体？",
    "options": [
      "401，sub 不是标准声明",
      "user-9",
      "{\"sub\":\"user-9\"}",
      "true"
    ],
    "correctIndex": 1,
    "explanation": "正确签名未过期令牌通过并暴露 jwtPayload 的 sub。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\napp.get('/', (c) => c.text('ok'))\n```\n带 Authorization: Bearer abc.def（仅两段）的 GET / 返回什么？",
    "options": [
      "200 ok，段数宽松计数",
      "解码器 500",
      "401，格式错误 JWT 验证失败",
      "路由器 400"
    ],
    "correctIndex": 2,
    "explanation": "令牌须三段；两段输入验证失败（401）。",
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
    "question": "```\n// header {\"alg\":\"none\"}, payload {\"sub\":\"root\"}, empty signature segment\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\n```\n带该令牌的请求得什么？",
    "options": [
      "带 sub root 的 200",
      "403 forbidden",
      "若载荷可解析则有效",
      "401，未签名 alg=none 令牌永不满足 HS256 验证"
    ],
    "correctIndex": 3,
    "explanation": "alg=none 令牌不能以服务端密钥满足 HS256 验证。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```\nconst token = await sign({ sub: '7', roles: ['a', 'b'] }, 'k', 'HS384')\napp.use(jwt({ secret: 'k', alg: 'HS384' }))\napp.get('/', (c) => c.json({ roles: c.get('jwtPayload').roles }))\n```\n带该令牌的 GET / 返回什么 JSON？",
    "options": [
      "{\"roles\":[\"a\",\"b\"]}",
      "{\"roles\":\"a,b\"}",
      "401，HS384 需要 RS256 密钥",
      "{\"roles\":\"ab\"}"
    ],
    "correctIndex": 0,
    "explanation": "密钥加 alg 匹配时 HS384 签名/验证成功，保留数组声明。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', cookie: 'session_token' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n```\n带 Cookie: session_token=<有效 HS256 令牌，sub=42> 的请求返回什么？",
    "options": [
      "401，Cookie 令牌还需 bearerAuth",
      "42",
      "{\"sub\":42}",
      "session_token"
    ],
    "correctIndex": 1,
    "explanation": "cookie 选项从该 Cookie 读令牌，暴露 sub=42。",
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
    "question": "```\nimport { decode } from 'hono/jwt'\nconst payload = decode(validToken)\n```\ndecode 在这里保证了什么？",
    "options": [
      "令牌签名有效",
      "令牌未过期",
      "仅令牌可解析为头/载荷声明，签名与过期未验证",
      "密钥与服务端匹配"
    ],
    "correctIndex": 2,
    "explanation": "decode() 解析声明，不验证签名或过期。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'real-secret', alg: 'HS256' }))\napp.get('/p', (c) => c.text('p'))\n```\n以密钥 'wrong-secret' HS256 签名令牌得什么？",
    "options": [
      "200 p，任何格式良好令牌通过",
      "403 forbidden",
      "带警告头的 p",
      "401"
    ],
    "correctIndex": 3,
    "explanation": "错误密钥签名令牌签名验证失败（401）。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', alg: 'HS256' }))\n// token: sub=5, nbf five minutes in the future, correctly signed\n```\n带该令牌的请求得什么？",
    "options": [
      "401，令牌尚无效（nbf 验证失败）",
      "带 sub 5 的 200",
      "403 forbidden",
      "第一次重试后自动有效"
    ],
    "correctIndex": 0,
    "explanation": "未来 nbf 意味着令牌尚无效，故验证失败。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', alg: 'HS256' }))\napp.get('/', (c) => c.text('ok'))\n```\n带完全无 sub 声明的正确签名令牌的请求得什么？",
    "options": [
      "401，sub 必需",
      "200 ok，验证检查签名/过期，不查必需自定义声明",
      "500，处理函数载荷访问抛错",
      "400 missing sub"
    ],
    "correctIndex": 1,
    "explanation": "验证检查签名/过期，不查任一具体声明存在。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```\nconst t = await sign({ sub: 'u2', exp: Math.floor(Date.now()/1000) + 3600 }, 'server-key', 'HS256')\napp.use(jwt({ secret: 'server-key', alg: 'HS256' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n```\n带 Bearer t 的 GET / 返回什么主体？",
    "options": [
      "401，exp 须是 Date 对象",
      "{\"sub\":\"u2\"}",
      "u2",
      "t 本身"
    ],
    "correctIndex": 2,
    "explanation": "带未来 exp 的签名令牌验证通过并暴露 sub u2。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: (o) => o?.endsWith('.example.com') ? o : undefined }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\n来自 https://shop.example.com 的跨源 GET 得到 Access-Control-Allow-Origin 为何？",
    "options": [
      "undefined，函数来源从不反射",
      "https://shop.example.com（由来源回调反射）",
      "*",
      "裸域 https://example.com"
    ],
    "correctIndex": 1,
    "explanation": "来源回调返回请求来源时将其反射到 Allow-Origin。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: '*', credentials: false }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\n来自任意来源的跨源 GET 得到 Access-Control-Allow-Origin 为何？",
    "options": [
      "反射确切请求 Origin",
      "无允许来源头",
      "*",
      "401"
    ],
    "correctIndex": 2,
    "explanation": "通配符来源配置（凭据关）回答 Access-Control-Allow-Origin: *。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```\napp.use(cors({ maxAge: 600 }))\n```\n成功预检响应含 Access-Control-Max-Age 为何？",
    "options": [
      "60",
      "0，maxAge 仅 TS 选项",
      "转换后 86400",
      "600"
    ],
    "correctIndex": 3,
    "explanation": "maxAge 选项原样发为预检的 Access-Control-Max-Age。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: 'https://app.example', credentials: true }))\napp.get('/me', (c) => c.json({ name: 'ada' }))\n```\n来自 https://app.example 的带凭据跨源 GET 得哪两头？",
    "options": [
      "Allow-Origin: https://app.example 与 Allow-Credentials: true",
      "Allow-Origin: * 与 Allow-Credentials: true",
      "Allow-Origin: https://app.example 且无凭据头",
      "仅 Vary"
    ],
    "correctIndex": 0,
    "explanation": "credentials:true 在具体允许来源旁添加 Allow-Credentials: true。",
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
    "question": "```\napp.use(cors({ allowMethods: ['GET', 'PUT'] }))\n```\n允许来源的 PUT 预检得到 Access-Control-Allow-Methods 含何？",
    "options": [
      "仅 GET，PUT 预检需 app.put 路由",
      "PUT",
      "DELETE",
      "空允许方法值"
    ],
    "correctIndex": 1,
    "explanation": "allowMethods 列出许可方法，故 PUT 预检获允 PUT 应答。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "handlers"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```\napp.use(cors({ exposeHeaders: ['X-Page-Count'] }))\napp.get('/list', (c) => { c.header('X-Page-Count', '3'); return c.json([]) })\n```\n浏览器跨源脚本可读哪个头？",
    "options": [
      "仅 Content-Type",
      "自定义头永不可读",
      "X-Page-Count",
      "仅无凭据时 X-Page-Count"
    ],
    "correctIndex": 2,
    "explanation": "exposeHeaders 使 X-Page-Count 为跨源浏览器脚本可读。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: ['https://one.example', 'https://two.example'] }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\n来自 https://one.example 的简单跨源 GET 得 Allow-Origin 为何？",
    "options": [
      "https://two.example",
      "*",
      "https://one.example, https://two.example 连在一起",
      "https://one.example"
    ],
    "correctIndex": 3,
    "explanation": "请求 Origin 匹配列表来源之一时，逐一回显之。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```\napp.use(cors())\napp.get('/d', (c) => c.json({ ok: true }))\n```\n无 Origin 头的服务端 curl 请求到 /d 得什么？",
    "options": [
      "处理函数响应，CORS 不阻非浏览器客户端",
      "cors 中间件 401",
      "403 forbidden origin",
      "预检重定向"
    ],
    "correctIndex": 0,
    "explanation": "CORS 头不阻非浏览器客户端，curl 忽略策略。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: 'https://good.example' }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\n来自 https://evil.example 的预检收到匹配 evil.example 的 Allow-Origin 吗？",
    "options": [
      "会，cors 反射任何预检来源",
      "不会，响应不允许该来源，故浏览器阻后续请求",
      "会，但仅 GET",
      "预检总成功"
    ],
    "correctIndex": 1,
    "explanation": "不允许的预检来源得不到匹配 Allow-Origin，故浏览器阻之。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```\napp.use(secureHeaders())\napp.get('/', (c) => c.text('ok'))\n```\nGET / 响应含哪组保护头？",
    "options": [
      "仅 CORS 允许头",
      "Set-Cookie 会话头",
      "如 X-Content-Type-Options: nosniff 等头（及相关默认）",
      "无额外头，secureHeaders 设 Cookie"
    ],
    "correctIndex": 2,
    "explanation": "secureHeaders 添加如 X-Content-Type-Options: nosniff 的保护默认。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json(getCookies(c)))\n```\n带 Cookie: a=1; b=2 的请求返回什么 JSON？",
    "options": [
      "仅 {\"a\":\"1\"}",
      "{\"a\":\"1\",\"b\":\"2\"}",
      "字符串 a=1; b=2",
      "500，getCookies 需要验证器"
    ],
    "correctIndex": 1,
    "explanation": "getCookies(c) 以名/值对象返回每个已解析 Cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'a', '1', { path: '/' }); setCookie(c, 'b', '2', { path: '/' }); return c.text('set') })\n```\n响应带多少 Set-Cookie 头？",
    "options": [
      "一个合并 Set-Cookie 头",
      "仅第二个 Cookie",
      "两个，每 setCookie 调用一个",
      "零，text() 丢 Cookie"
    ],
    "correctIndex": 2,
    "explanation": "每次 setCookie 调用向响应追加自有 Set-Cookie 头。",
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
    "question": "```\napp.get('/', (c) => { setCookie(c, 'tok', 'v9', { secure: true, httpOnly: true, path: '/' }); return c.text('ok') })\n```\n该处理函数的 HTTPS 响应含带何属性的 Set-Cookie？",
    "options": [
      "强制 SameSite=Strict 的 tok=v9",
      "无属性会话 Cookie",
      "以应用密钥加密的 tok=v9",
      "带 Secure 与 HttpOnly 属性的 tok=v9"
    ],
    "correctIndex": 3,
    "explanation": "secure+httpOnly 选项发为 Secure 与 HttpOnly Set-Cookie 属性。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'ext', '1', { sameSite: 'None', secure: true }); return c.text('ok') })\n```\nSet-Cookie 头包含哪对？",
    "options": [
      "SameSite=None 与 Secure 一起",
      "SameSite=None 单独原样发出",
      "自动替换 SameSite=Lax",
      "SameSite=None 强制 HttpOnly"
    ],
    "correctIndex": 0,
    "explanation": "SameSite=None 与 Secure 一起发出，如浏览器对 None 所要求。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```\n// cookie set with { path: '/admin' }\n// browser then requests GET /public/data\n```\n浏览器会把该 Cookie 发往 /public/data 吗？",
    "options": [
      "会，Path 只影响设置不影响发送",
      "不会，它限定于 /admin 下路径",
      "仅 POST",
      "仅 SameSite 放行时"
    ],
    "correctIndex": 1,
    "explanation": "浏览器只把 Cookie 发往其 Path 属性下路径。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "routing"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```\napp.get('/out', (c) => { deleteCookie(c, 'sid', { path: '/app' }); return c.text('bye') })\n// the sid cookie was originally set with path: '/app'\n```\n响应 sid 的 Set-Cookie 做什么？",
    "options": [
      "把 sid 设为 'bye'",
      "删除浏览器每个 Cookie",
      "在 path /app 过期 sid，匹配原作用域",
      "默认在 path / 过期 sid"
    ],
    "correctIndex": 2,
    "explanation": "带原 path 的 deleteCookie 在该作用域过期该 Cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'flash', 'hi', { maxAge: 0 }); return c.text('ok') })\n```\n发出 Cookie 寿命为何？",
    "options": [
      "默认一天",
      "无视 maxAge 的会话长度",
      "被浏览器完全拒绝",
      "立即过期（Max-Age=0）"
    ],
    "correctIndex": 3,
    "explanation": "maxAge:0 发出立即过期 Cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'data') ?? 'none'))\n```\n带 Cookie: data=abc== 的请求返回什么主体？",
    "options": [
      "abc==（值可含 = 填充）",
      "abc",
      "none，'=' 值被截断",
      "abc%3D%3D"
    ],
    "correctIndex": 0,
    "explanation": "Cookie 值可含 '=' 字符（如 base64 填充），getCookie 保留之。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'session') ?? 'anon'))\n```\n带 Cookie: theme=dark; session=s-77; cart=2 的请求返回什么？",
    "options": [
      "theme=dark",
      "s-77",
      "anon",
      "cart"
    ],
    "correctIndex": 1,
    "explanation": "getCookie 从客户端发出的多个 Cookie 中选命名 Cookie。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'theme') ?? 'light'))\n```\n带 Cookie: theme=dark 的请求返回什么主体？",
    "options": [
      "light",
      "none",
      "dark",
      "theme=dark"
    ],
    "correctIndex": 2,
    "explanation": "theme Cookie 存在时 getCookie 返回其值 dark。",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```\napp.get('/t', (c) => streamText(c, async (s) => { await s.write('one-'); await s.write('two') }))\n```\nGET /t 读到什么主体？",
    "options": [
      "仅 one-，第一写入胜出",
      "one-two",
      "带引号的 \"one-two\"",
      "500：streamText 需要 SSE"
    ],
    "correctIndex": 1,
    "explanation": "streamText 按序把字符串块写入一个文本主体。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```\napp.get('/sse', (c) => streamSSE(c, async (s) => { await s.writeSSE({ id: '7', event: 'tick', data: 'boom' }) }))\n```\n客户端收到行含何的事件？",
    "options": [
      "仅无 id/event 的 data: boom",
      "JSON 对象 {id:7,...}",
      "id: 7、event: tick 与 data: boom 字段",
      "id=7&event=tick 查询式"
    ],
    "correctIndex": 2,
    "explanation": "writeSSE 以 SSE 线格式发出 id/event/data 行。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```\napp.get('/lines', (c) => stream(c, async (s) => { await s.writeln('a'); await s.writeln('b') }))\n```\nGET /lines 主体为何？",
    "options": [
      "无换行的 ab",
      "逗号连的 a,b",
      "400，stream 无 writeln 方法",
      "a\\nb\\n（每 writeln 加换行）"
    ],
    "correctIndex": 3,
    "explanation": "writeln 每写入块后追加换行。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```\nlet cleaned = false\napp.get('/sse2', (c) => streamSSE(c, async (s) => { s.onAbort(() => { cleaned = true }); await sleep(10000) }))\n```\n客户端流中途断开。cleaned 会怎样？",
    "options": [
      "经 onAbort 变 true，故处理函数可停工作",
      "进程退出前一直 false",
      "处理函数抛到 onError",
      "cleaned 发给客户端"
    ],
    "correctIndex": 0,
    "explanation": "客户端断开触发 onAbort，提示处理函数清理。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```\napp.get('/multi', (c) => streamSSE(c, async (s) => { await s.writeSSE({ data: 'line1\\nline2' }) }))\n```\n在线上 data 以何发送？",
    "options": [
      "含字面换行字节序的一行 data:",
      "两行 data:，载荷每行一行",
      "转义 \\\\n 的 JSON 串",
      "错误：多行 data 是无效 SSE"
    ],
    "correctIndex": 1,
    "explanation": "多行 SSE data 按载荷行每行一行 data: 发送。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```\nconst up = await fetch('https://files.example/report')\nreturn c.newResponse(up.body, { status: 201 })\n```\n下游客户端收到何状态与主体？",
    "options": [
      "自动复制的上游状态",
      "空主体的 201",
      "状态 201，上游主体流经",
      "缓冲为 JSON 的上游主体"
    ],
    "correctIndex": 2,
    "explanation": "newResponse(up.body, {status}) 以所选状态流主体。",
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
    "question": "```\napp.get('/up', async (c) => { const up = await fetch('https://x.example/big'); return new Response(up.body) })\n```\n客户端不自动得何上游元数据？",
    "options": [
      "总上游 Content-Type",
      "总上游状态",
      "管道时永不丢任何",
      "除非处理函数复制，否则上游状态与头"
    ],
    "correctIndex": 3,
    "explanation": "仅管道 fetch 主体不会把上游状态/头复制给客户端。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```\napp.get('/seq', (c) => stream(c, async (s) => { for (const part of ['a', 'b', 'c']) await s.write(part) }))\n```\n客户端主体按何序读？",
    "options": [
      "abc",
      "cba",
      "仅 a，等待写入覆盖",
      "交错错误"
    ],
    "correctIndex": 0,
    "explanation": "等待写入保留流主体中数据块序 a、b、c。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```\n// SSE producer replays events with ids 1..5; reconnect sends Last-Event-ID: 3\n```\n守 Last-Event-ID 的服务端应以发送哪些事件恢复？",
    "options": [
      "总再发全部事件 1..5",
      "id 3 后事件（id 4 与 5），避已见重复",
      "仅再发 id 3",
      "新事件出现前什么都不发"
    ],
    "correctIndex": 1,
    "explanation": "Last-Event-ID 在最后见 id 后恢复，只发新事件。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```\nconst sub = subscribe(topic)\napp.get('/feed', (c) => streamSSE(c, async (s) => { s.onAbort(() => sub.unsubscribe()); for await (const m of sub) await s.writeSSE({ data: m }) }))\n```\n客户端断开时此处 onAbort 做什么？",
    "options": [
      "发送告别 SSE 事件",
      "重启流",
      "取消主题订阅，使生产者循环源被释放",
      "为所有客户端删主题"
    ],
    "correctIndex": 2,
    "explanation": "客户端离开时 onAbort 取消生产者源订阅。",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```\nimport { serve } from '@hono/node-server'\nserve({ fetch: app.fetch, port: Number(process.env.PORT) })\n// PORT=4567 in the environment\n```\nNode 服务监听哪个端口？",
    "options": [
      "总 3000",
      "4567",
      "需 root 的 80",
      "随机临时端口"
    ],
    "correctIndex": 1,
    "explanation": "此环境 process.env.PORT 为 4567，serve() 监听所给端口。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```\nexport default { fetch: app.fetch }\n```\nCloudflare Workers 上谁对入请求调 fetch？",
    "options": [
      "模块内 app.listen",
      "路由器轮询套接字",
      "Workers 运行时按请求调导出的 fetch 处理函数",
      "Hono 创建的 Node http 服务器"
    ],
    "correctIndex": 2,
    "explanation": "Workers 每入请求调导出的 {fetch} 处理函数。",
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
    "question": "```\nDeno.serve({ hostname: '0.0.0.0', port: 9000, handler: app.fetch })\n```\n到该主机 9000 端口的请求投递到什么？",
    "options": [
      "Node 请求监听器",
      "仅 Deno 中间件链",
      "自动 serveStatic",
      "以标准 Request 的 app.fetch，以其 Response 答"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve 把匹配请求以标准 Request 投递 handler app.fetch。",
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
    "question": "```\nBun.serve({ fetch: app.fetch, port: 8080 })\n```\n8080 端口 HTTP 请求因 Bun 调用何物到达 Hono 应用？",
    "options": [
      "以入标准 Request 的 app.fetch",
      "getRequestListener(app)",
      "Deno 适配器垫片",
      "app.listen(8080)"
    ],
    "correctIndex": 0,
    "explanation": "Bun.serve 对入 HTTP 请求调所供 fetch（app.fetch）。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```\nimport { handle } from 'hono/vercel'\nexport default handle(app)\n```\nVercel 上入请求经何物投递到应用？",
    "options": [
      "handle() 启动的 Node http 服务器",
      "默认导出处理函数，把平台请求适配到 app.fetch",
      "适配器调的 app.listen(3000)",
      "仅 Workers 式 fetch 导出"
    ],
    "correctIndex": 1,
    "explanation": "Vercel 的 handle() 默认导出桥接平台请求到 app.fetch 的处理函数。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```\n// Workers handler reads a secret binding\napp.get('/', (c) => c.text(c.env.API_KEY))\n```\nWorkers 运行时 API_KEY 从何来？",
    "options": [
      "process.env.API_KEY",
      "客户端发的 Cookie",
      "以 c.env 呈现的 Worker 绑定/密钥配置",
      "routes.json"
    ],
    "correctIndex": 2,
    "explanation": "Workers 密钥/绑定经 c.env 呈现给处理函数。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```\nimport { serveStatic } from '@hono/node-server/serve-static'\napp.use('/static/*', serveStatic({ root: './public' }))\n```\nGET /static/logo.png 从哪个文件服务？",
    "options": [
      "./static/logo.png",
      "Hono 路由器内置磁盘表",
      "Cloudflare 资产绑定",
      "经 Node 适配器静态辅助的 ./public/logo.png"
    ],
    "correctIndex": 3,
    "explanation": "Node serveStatic 在 /static/* 挂载下服务 ./public/logo.png。",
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
    "question": "```\n// Lambda adapter wraps app.fetch for an API Gateway proxy event\nconst res = await handler(event, context)\n```\n适配器向 API Gateway 返回什么？",
    "options": [
      "由 Hono Response（状态、头、主体）构建的响应对象",
      "监听服务器句柄",
      "原始 Hono 应用",
      "总重定向 Response"
    ],
    "correctIndex": 0,
    "explanation": "Lambda 适配器在 API Gateway 事件与 fetch Request/Response 间转换。",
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
    "question": "```\napp.get('/hello', (c) => c.text('hi'))\nimport { serve } from '@hono/node-server'\nserve({ fetch: app.fetch, port: 3000 })\n```\nGET http://localhost:3000/hello 返回什么？",
    "options": [
      "404，serve() 忽略 GET 路由",
      "hi",
      "仅经 app.request 的 hi",
      "适配器的空 200"
    ],
    "correctIndex": 1,
    "explanation": "@hono/node-server serve() 在所选端口经 HTTP 暴露 app.fetch。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```\nconst app2 = new Hono()\napp2.get('/ping', (c) => c.text('pong'))\nexport default app2\n```\nWorkers 上 GET /ping 运行哪代码？",
    "options": [
      "调 listen() 前什么都不运行",
      "仅中间件，处理函数需要 serve()",
      "经默认导出应用 fetch 的 /ping 处理函数",
      "Deno 式 serve 调用"
    ],
    "correctIndex": 2,
    "explanation": "默认导出 Workers 应用经 fetch 处理函数服务其路由。",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```\napp.use(csrf())\napp.post('/transfer', (c) => c.text('done'))\n```\n带 Origin https://evil.example（Host 是 api.example）的 POST /transfer 得什么？",
    "options": [
      "200 done",
      "CSRF 中间件 403",
      "401 unauthorized",
      "CORS 预检响应"
    ],
    "correctIndex": 1,
    "explanation": "csrf() 以 403 拒绝跨源不安全请求，其 Origin 与 Host 不匹配。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "cors"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```\napp.use(prettyJSON({ space: 4 }))\napp.get('/', (c) => c.json({ a: 1 }))\n```\nGET / 主体以多少空格缩进？",
    "options": [
      "总 2 空格",
      "制表符",
      "每层 4 空格",
      "无缩进，prettyJSON 仅验证"
    ],
    "correctIndex": 2,
    "explanation": "prettyJSON({space:4}) 每层以四空格缩进 JSON 主体。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```\napp.use(logger())\napp.use(cors())\napp.get('/', (c) => c.text('ok'))\n```\nGET / 响应含 CORS 头，logger 做什么？",
    "options": [
      "Logger 取代 CORS 头",
      "logger 后跳过 CORS",
      "中间件排序 500",
      "把请求行记到控制台，CORS 头仍适用"
    ],
    "correctIndex": 3,
    "explanation": "Logger 记录请求，下游 cors() 仍添加其头。",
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
    "question": "```\napp.post('/relay', async (c) => proxy('https://upstream.example/echo', { method: 'POST', body: await c.req.text() }))\n```\nPOST /relay 返回什么？",
    "options": [
      "该 POST 主体的上游响应",
      "本地 'done' 文本",
      "重定向到上游 URL",
      "404，proxy 辅助不能转主体"
    ],
    "correctIndex": 0,
    "explanation": "proxy() 把方法/主体转上游并返回其响应。",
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
    "question": "```\napp.use(languageDetector())\napp.get('/', (c) => c.text(c.get('language') ?? 'en'))\n```\n带 Accept-Language: fr-FR 的请求得什么主体？",
    "options": [
      "总 en",
      "fr（或检测器规范化 fr-FR），非默认 en",
      "406 响应",
      "主体原文 fr-FR,en;q=0.9"
    ],
    "correctIndex": 1,
    "explanation": "语言检测读 Accept-Language，本请求得 fr。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "request-and-response"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```\nconst app = new OpenAPIHono()\n// routes registered with zod-openapi schemas\napp.doc('/spec', { openapi: '3.0.0', info: { title: 'API', version: '1' } })\n```\nGET /spec 返回什么？",
    "options": [
      "磁盘 routes.json 文件",
      "无规范 Swagger UI",
      "描述已注册路由的 OpenAPI JSON 文档",
      "schema 编译前 404"
    ],
    "correctIndex": 2,
    "explanation": "OpenAPI 辅助在所配 /spec 路由生成规范文档。",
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
    "question": "```\napp.use(cors())\napp.use(etag())\napp.get('/d', (c) => c.text('payload'))\n```\nGET /d 响应带何组合？",
    "options": [
      "仅 ETag，cors 取代之",
      "两者都无，皆仅开发",
      "改为 Server-Timing 头",
      "CORS 头加 ETag 头"
    ],
    "correctIndex": 3,
    "explanation": "cors() 与 etag() 组合：策略与验证头都在。",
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
    "question": "```\napp.post('/jobs', async (c) => { const job = await queue.publish(await c.req.json()); return c.json({ id: job.id }, 202) })\n```\n带有效 JSON 的 POST /jobs 返回什么？",
    "options": [
      "带普通 async 库调用队列 job id 的 202",
      "500，队列需要 Hono 核心支持",
      "带整个队列对象的 200",
      "重定向到 worker"
    ],
    "correctIndex": 0,
    "explanation": "处理函数调用普通 async 库函数（queue.publish）并答 202。",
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
    "question": "```\nimport { Hono } from 'hono/tiny'\nconst app = new Hono()\napp.get('/', (c) => c.text('tiny'))\n```\ntiny 预设应用上 GET / 返回什么？",
    "options": [
      "500，tiny 无处理函数",
      "tiny（路由同法工作，预设减小体积）",
      "前端包",
      "加中间件前 undefined"
    ],
    "correctIndex": 1,
    "explanation": "tiny 预设仍以更小体积正常服务路由。",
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
    "question": "```\napp.use(timing())\napp.get('/', (c) => c.text('timed'))\n```\nGET / 响应含什么调试头？",
    "options": [
      "X-Timing-Id Cookie",
      "Content-Timing JSON 主体",
      "带计时项的 Server-Timing 头",
      "什么都没有，timing 仅服务端日志"
    ],
    "correctIndex": 2,
    "explanation": "timing() 添加描述请求计时的 Server-Timing 头。",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "testing"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```\nconst leaf = new Hono().get('/leaf/node', (c) => c.text('leaf-node'))\nconst app = new Hono().route('/base', leaf)\n```\nGET /base/leaf/node 返回什么主体？",
    "options": [
      "404，嵌套子路径需自有挂载",
      "leaf-node",
      "仅 leaf",
      "base/leaf/node"
    ],
    "correctIndex": 1,
    "explanation": "挂载把根前缀加到子应用完整内部路径前。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```\nconst cart = new Hono().post('/add', (c) => c.text('added'))\nconst app = new Hono().route('/shop', cart)\n```\nPOST /shop/add 返回什么主体？",
    "options": [
      "404，cart 路由仍在 /add",
      "仅 GET /shop/add 时 added",
      "added",
      "shop/add"
    ],
    "correctIndex": 2,
    "explanation": "route('/shop', cart) 在 /shop/add 服务 cart 的 /add。",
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
    "question": "```\nconst sub = new Hono().basePath('/admin').get('/panel', (c) => c.text('panel-ok'))\nconst app = new Hono().route('/console', sub)\n```\nGET /console/admin/panel 返回什么主体？",
    "options": [
      "404，挂载前须删 basePath",
      "仅 /panel 时 panel-ok",
      "500 重复前缀错误",
      "panel-ok"
    ],
    "correctIndex": 3,
    "explanation": "挂载前缀、basePath 与路由路径按序组合：/console/admin/panel。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```\nconst only = new Hono().get('/x', (c) => c.text('x-here'))\nconst app = new Hono().route('/only', only)\n```\nGET /only/x 返回什么主体？",
    "options": [
      "x-here",
      "x",
      "404，链式 route() 需要两次挂载",
      "only/x"
    ],
    "correctIndex": 0,
    "explanation": "挂载子路由 /x 在 /only 前缀下服务。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```\nconst sub = new Hono()\nsub.use(async (c, next) => { c.header('X-Sub', 'yes'); await next() })\nsub.get('/a', (c) => c.text('a'))\nconst app = new Hono().route('/m', sub)\napp.get('/outside', (c) => c.text('out'))\n```\nGET /outside 包含 X-Sub？",
    "options": [
      "包含，子中间件成全局",
      "不包含，子应用中间件仅适用其挂载路由",
      "仅错误响应",
      "route() 前注册则包含"
    ],
    "correctIndex": 1,
    "explanation": "子应用中间件限于其挂载路由，非根定义路由。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.set('trace', 't-9'); await next() })\nconst sub = new Hono().get('/who', (c) => c.text(c.get('trace')))\napp.route('/s', sub)\n```\nGET /s/who 返回什么主体？",
    "options": [
      "undefined",
      "404，子应用得无根变量新 Context",
      "t-9（根 Context 变量到达挂载处理函数）",
      "s/who"
    ],
    "correctIndex": 2,
    "explanation": "根与子处理函数共享一 Context，故 c.set/c.get 跨挂载。",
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
    "question": "```\nconst sub = new Hono().get('/ping', (c) => c.text('pong'))\nconst res = await sub.request('/ping')\n```\n任何挂载前 res 主体为何？",
    "options": [
      "404，未挂载子应用不能调用",
      "无主体的 Response",
      "须先挂载",
      "pong"
    ],
    "correctIndex": 3,
    "explanation": "子应用是独立 Hono 应用，直接应答 app.request('/ping')。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "testing"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```\nconst v1 = new Hono().get('/items', (c) => c.text('v1-items'))\nconst v2 = new Hono().get('/items', (c) => c.text('v2-items'))\nconst app = new Hono().route('/v1', v1).route('/v2', v2)\n```\nGET /v2/items 返回什么主体？",
    "options": [
      "v2-items",
      "v1-items，挂载覆盖",
      "404，/items 已被占用",
      "items"
    ],
    "correctIndex": 0,
    "explanation": "每挂载实例在自有前缀下服务自有处理函数。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```\nconst api = new Hono().get('/known', (c) => c.text('known'))\nconst app = new Hono().route('/api', api)\napp.notFound((c) => c.json({ error: 'gone' }, 404))\n```\nGET /api/unknown 返回什么主体？",
    "options": [
      "known",
      "带状态 404 的 {\"error\":\"gone\"}",
      "404 Not Found 纯文本",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "未匹配子应用路径落到根 notFound 处理函数。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "error-handling"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```\nconst docs = new Hono().get('/', (c) => c.text('docs-home'))\nconst app = new Hono().route('/docs', docs)\n```\nGET /docs 返回什么主体？",
    "options": [
      "404，子应用中 '/' 需要尾段",
      "docs",
      "docs-home",
      "重定向到 /docs/"
    ],
    "correctIndex": 2,
    "explanation": "子应用 '/' 路由服务挂载前缀路径本身。",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```\napp.use(etag())\napp.get('/data2', (c) => c.text('version-two'))\n```\n带当前 ETag 的 If-None-Match 重复 GET 返回什么？",
    "options": [
      "总带 version-two 的 200",
      "空主体的 304",
      "空主体的 200",
      "206 分段内容"
    ],
    "correctIndex": 1,
    "explanation": "匹配 If-None-Match 使 etag() 得无主体 304。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```\nlet n = 0\napp.use(etag())\napp.get('/count', (c) => c.text('v' + (++n)))\n```\n带首响应 ETag 的 If-None-Match 第二 GET 返回什么？",
    "options": [
      "304，etag 仅按 URL 缓存",
      "带缓存主体 v1 的 200",
      "带主体 v2 与新 ETag 的 200",
      "带旧 ETag 的 v2"
    ],
    "correctIndex": 2,
    "explanation": "主体改变产生新 ETag，故条件请求得 200 v2。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```\napp.use(compress())\napp.get('/txt', (c) => c.text('compressible text body'))\n```\n带 Accept-Encoding: gzip 的 GET 得何 Content-Encoding？",
    "options": [
      "总 identity",
      "强制 br",
      "无 Content-Encoding，compress 不活动",
      "gzip（主体线上压缩）"
    ],
    "correctIndex": 3,
    "explanation": "compress() 从 Accept-Encoding 协商 gzip 并设 Content-Encoding: gzip。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```\nlet hits = 0\napp.use('/feed2/*', cache({ cacheControl: 'max-age=30' }))\napp.get('/feed2/news', (c) => { hits++; return c.text('news-' + hits) })\napp.get('/other', (c) => c.text('other'))\n```\n两次相同 GET /other 其处理函数运行几次？",
    "options": [
      "两次（缓存作用域仅覆盖 /feed2/*）",
      "一次，cache() 处处适用",
      "第一次后零次",
      "交替 hits"
    ],
    "correctIndex": 0,
    "explanation": "缓存限定 /feed2/*，故 /other 处理函数每请求运行。",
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
    "question": "```\nlet hits = 0\napp.use(cache({ cacheControl: 'max-age=0' }))\napp.get('/live', (c) => { hits++; return c.text('hit-' + hits) })\n```\n两次立即相同 GET 先后得 hit-1，然后何？",
    "options": [
      "再得缓存 hit-1",
      "hit-2（max-age=0 不存可复用内容）",
      "两次 live",
      "304 Not Modified"
    ],
    "correctIndex": 1,
    "explanation": "max-age=0 不允许复用，故处理函数立即再运行。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```\napp.use(etag({ weak: true }))\napp.get('/w', (c) => c.text('weak-body'))\n```\nETag 头值以何开头？",
    "options": [
      "\"strong-",
      "Wbody-",
      "W/\"（弱验证器前缀）",
      "无 ETag，weak 选项禁用 etag"
    ],
    "correctIndex": 2,
    "explanation": "etag({weak:true}) 以 W/ 给验证器值加前缀。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```\napp.use(cache({ cacheControl: 'public, max-age=60' }))\napp.get('/pub', (c) => c.text('public-data'))\n```\n已缓存响应的 Cache-Control 头为何？",
    "options": [
      "强制 private, no-store",
      "仅转换后 max-age=60",
      "已缓存响应无 Cache-Control",
      "public, max-age=60"
    ],
    "correctIndex": 3,
    "explanation": "cacheControl 选项写为响应 Cache-Control 头。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```\napp.use(compress())\napp.get('/big', (c) => c.text('x'.repeat(5000)))\n```\n带 Accept-Encoding: identity 的 GET 返回何编码？",
    "options": [
      "identity（未压缩主体）",
      "强制 gzip",
      "br",
      "406 Not Acceptable"
    ],
    "correctIndex": 0,
    "explanation": "无 gzip/br 接受时 compress() 使主体保持 identity 编码。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```\napp.use(etag())\napp.use(compress())\napp.get('/both', (c) => c.text('repeatable'))\n```\n带匹配 If-None-Match 的重复 GET 返回何状态？",
    "options": [
      "带完整压缩主体的 200",
      "304",
      "中间件冲突 500",
      "206"
    ],
    "correctIndex": 1,
    "explanation": "两者运行时，匹配条件请求仍短路至 304。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```\napp.get('/priv', (c) => { c.header('Cache-Control', 'no-store'); return c.text('secret') })\n```\n此响应上 no-store 指示缓存做什么？",
    "options": [
      "存 60 秒",
      "下次以 ETag 再验证",
      "完全不存",
      "存前压缩"
    ],
    "correctIndex": 2,
    "explanation": "no-store 指示缓存完全不存响应。",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```\nimport { raw } from 'hono/html'\nconst page = c.html(<div>{raw('<b>bold</b>')}</div>)\n```\n渲染输出含什么？",
    "options": [
      "<div>&lt;b&gt;bold&lt;/b&gt;</div>",
      "<div><b>bold</b></div>（原始标记不转义）",
      "标签剥离的 <div>bold</div>",
      "错误：raw() 仅客户端"
    ],
    "correctIndex": 1,
    "explanation": "raw() 无转义插入受信标记。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```\nconst Item = ({ label }) => <li>{label}</li>\nconst out = c.html(<ul><Item label=\"Pen\" /></ul>)\n```\n输出含何标记？",
    "options": [
      "<ul><Item label=\"Pen\"></Item></ul>",
      "无 li 的 <ul>Pen</ul>",
      "<ul><li>Pen</li></ul>",
      "错误：组件需要 class 语法"
    ],
    "correctIndex": 2,
    "explanation": "大写组件以 label prop 渲染其返回 <li>。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```\nconst out = c.html(<button disabled={true}>Save</button>)\n```\n渲染按钮标记含什么？",
    "options": [
      "disabled=\"false\"",
      "字面 disabled={true}",
      "无按钮，布尔抛错",
      "disabled 属性出现"
    ],
    "correctIndex": 3,
    "explanation": "disabled={true} 渲染布尔属性出现。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```\nconst out = c.html(<button disabled={false}>Save</button>)\n```\n渲染按钮标记含什么？",
    "options": [
      "无 disabled 属性",
      "disabled 出现",
      "disabled=\"false\"",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "disabled={false} 完全省略布尔属性。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```\nconst out = c.html(<p>{42}</p>)\n```\n输出主体为何？",
    "options": [
      "<p></p>，数字被丢",
      "<p>42</p>",
      "字面 <p>{42}</p>",
      "500，子级须字符串"
    ],
    "correctIndex": 1,
    "explanation": "数字子级字符串化入标记输出。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```\nconst Row = ({ children }) => <tr><td>{children}</td></tr>\nconst out = c.html(<table>{[<Row>a</Row>, <Row>b</Row>]}</table>)\n```\n输出含何单元格？",
    "options": [
      "一个文本节点的 a,b",
      "仅第一行，数组取元素 0",
      "表格行内 <td>a</td> 与 <td>b</td>",
      "错误：数组需 map()"
    ],
    "correctIndex": 2,
    "explanation": "数组子级在表格内按序渲染每元素。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```\nconst out = c.html(<a title={quote}>x</a>)\n// quote = 'say \"hi\"'\n```\ntitle 属性如何发出？",
    "options": [
      "原样，破坏属性",
      "完全丢弃",
      "总百分比编码 %22",
      "转义使嵌入双引号不能冲出属性"
    ],
    "correctIndex": 3,
    "explanation": "属性值转义使嵌入引号不能冲出。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```\nconst Badge = (props) => <span {...props}>hi</span>\nconst out = c.html(<Badge id=\"b1\" />)\n```\nspan 带哪个属性？",
    "options": [
      "展开 prop 的 id=\"b1\"",
      "无属性，组件上展开被忽略",
      "children=\"b1\"",
      "class=\"b1\""
    ],
    "correctIndex": 0,
    "explanation": "把 props 展开到内禀元素复制为属性。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```\nconst out = c.html(<><p>one</p><p>two</p></>)\n```\n输出为何？",
    "options": [
      "<><p>one</p><p>two</p></>",
      "无包裹元素的 <p>one</p><p>two</p>",
      "<div><p>one</p><p>two</p></div>",
      "仅文本 one,two"
    ],
    "correctIndex": 1,
    "explanation": "片段无包裹元素渲染其子级。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```\nimport { html } from 'hono/html'\nconst out = c.html(html`<p>${'<script>x</script>'}</p>`)\n```\n输出段落含什么？",
    "options": [
      "真元素的 <script>x</script>",
      "脚本被剥离的空段落",
      "转义文本 &lt;script&gt;x&lt;/script&gt;",
      "仅 x"
    ],
    "correctIndex": 2,
    "explanation": "html`` 转义插值，将脚本标记中和为文本。",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```\napp.get('/hdr2', (c) => c.text(c.req.header('x-mode') ?? 'unset'))\nconst req = new Request('http://test/hdr2', { headers: { 'x-mode': 'ci' } })\nconst res = await app.request(req)\n```\nawait res.text() 为何？",
    "options": [
      "unset",
      "ci",
      "http://test/hdr2",
      "500，Request 对象需要 URL 字符串"
    ],
    "correctIndex": 1,
    "explanation": "app.request 接受 Request 对象，其头到达处理函数。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```\napp.get('/kv', async (c) => c.text(await c.env.KV.get('color') ?? 'none'))\nconst fakeKV = { get: async () => 'blue' }\nconst res = await app.request('/kv', {}, { KV: fakeKV })\n```\n响应主体为何？",
    "options": [
      "none，env 参数不能带对象",
      "500，KV 须真命名空间",
      "blue",
      "color"
    ],
    "correctIndex": 2,
    "explanation": "第三参数供 c.env，假 KV.get 返回 blue。",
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
    "question": "```\napp.post('/f', zValidator('form', z.object({ a: z.string() })), (c) => c.text(c.req.valid('form').a))\nconst body = new URLSearchParams({ a: 'from-params' })\nconst res = await app.request('/f', { method: 'POST', body })\n```\n响应主体为何？",
    "options": [
      "400，URLSearchParams 不能作主体",
      "{}",
      "原始查询串",
      "from-params"
    ],
    "correctIndex": 3,
    "explanation": "URLSearchParams 主体作表单数据发送，form 验证器解析之。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```\nconst route = new Hono().get('/things', (c) => c.json({ q: c.req.query('q') }))\nconst client = testClient(route)\nconst res = await client.things.$get({ query: { q: 'zzz' } })\n```\n处理函数观察 q 为何？",
    "options": [
      "zzz",
      "undefined，testClient 丢查询参数",
      "\"[object Object]\"",
      "端口上真 HTTP 查询"
    ],
    "correctIndex": 0,
    "explanation": "testClient 把带类型 $get 查询参数映射到请求查询。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```\napp.post('/make2', (c) => c.json({ id: 5 }, 201))\nconst res = await app.request('/make2', { method: 'POST' })\nres.status === 201 && (await res.json()).id === 5\n```\n断言表达式求值为何？",
    "options": [
      "false，带 201 的 c.json 默认状态 200",
      "true",
      "抛错：status 不能读",
      "false，json() 需要测试所设 Content-Type"
    ],
    "correctIndex": 1,
    "explanation": "c.json(data, 201) 设状态 201，主体解析为 id 5。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "handlers"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```\napp.post('/needs-json', zValidator('json', z.object({ n: z.number() })), (c) => c.text('ok'))\nconst res = await app.request('/needs-json', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad json' })\n```\nres.status 为何？",
    "options": [
      "200 ok",
      "500 未处理",
      "400（格式错误 JSON 的验证器失败）",
      "201"
    ],
    "correctIndex": 2,
    "explanation": "格式错误 JSON 以默认 400 响应使 json 验证器失败。",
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
    "question": "```\nconst ctrl = new AbortController()\nconst res = await app.request('/fast', { signal: ctrl.signal })\nconst body = await res.text()\n```\n信号未中断时 fast 处理函数主体为何？",
    "options": [
      "空：任意信号取消请求",
      "同步抛 AbortError",
      "404",
      "正常处理函数主体（信号仅中断时重要）"
    ],
    "correctIndex": 3,
    "explanation": "未中断信号不影响正常完成的处理函数。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```\napp.get('/me2', (c) => c.json({ name: 'kim', age: 30 }))\nconst res = await app.request('/me2')\nconst data = await res.json()\nconst ok = data.name === 'kim' && data.age === 30\n```\nok 求值为何？",
    "options": [
      "true",
      "false：age 以字符串到达",
      "抛错：json() 已消费",
      "undefined：app.request 无主体返回"
    ],
    "correctIndex": 0,
    "explanation": "读一次 res.json() 得供断言的已解析对象。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```\napp.get('/env2', (c) => c.text(c.env.MODE))\nconst res = await app.request('/env2', {}, { MODE: 'staging' })\n```\n响应主体为何？",
    "options": [
      "test",
      "staging",
      "undefined",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "app.request 第三参数成为处理函数的 c.env.MODE。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```\napp.get('/streamed', (c) => streamText(c, async (s) => { await s.write('chunk') }))\nconst res = await app.request('/streamed')\nconst body = await res.text()\n```\nbody 为何？",
    "options": [
      "空：流需真服务器",
      "ReadableStream 对象",
      "chunk（app.request 收集流主体）",
      "测试中 streamText 的 500"
    ],
    "correctIndex": 2,
    "explanation": "app.request 收集流主体，故 res.text() 返回 chunk 文本。",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```\napp.onError((err, c) => err instanceof HTTPException ? err.getResponse() : c.text('boom', 500))\napp.get('/', () => { throw new HTTPException(401, { message: 'login first' }) })\n```\nGET / 返回何状态与主体？",
    "options": [
      "500 boom",
      "带主体 login first 的 401",
      "空主体的 401",
      "带 login first 的 200"
    ],
    "correctIndex": 1,
    "explanation": "onError 中 HTTPException.getResponse() 保留 401 状态与消息。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```\napp.notFound((c) => c.html('<h1>Missing page</h1>', 404))\n```\nGET /nope 返回何 Content-Type 与状态？",
    "options": [
      "状态 404 的 application/json",
      "text/plain 404",
      "状态 404 的 text/html",
      "状态 200 的 text/html"
    ],
    "correctIndex": 2,
    "explanation": "notFound 可返回 HTML，此处显式状态 404。",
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
    "question": "```\napp.get('/conflict', () => { throw new HTTPException(409, { message: 'already exists' }) })\n```\n无自定义 onError 时 GET /conflict 返回什么？",
    "options": [
      "500 Internal Server Error",
      "空主体的 409",
      "404 not found",
      "带主体 already exists 的 409"
    ],
    "correctIndex": 3,
    "explanation": "默认处理把 HTTPException(409) 变为带其消息主体的 409。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```\napp.onError((err, c) => c.json({ error: 'hidden detail' }, 500))\napp.get('/', () => { throw new Error('db password leaked') })\n```\n客户端主体含何关于抛出消息的内容？",
    "options": [
      "什么都没有：客户端仅见 hidden detail",
      "error 中 db password leaked",
      "堆栈跟踪",
      "error: db password leaked"
    ],
    "correctIndex": 0,
    "explanation": "自定义 onError 决定客户端主体，此处藏起抛出详情。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "request-and-response"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { throw new Error('middleware down') })\napp.onError((err, c) => c.text('caught: ' + err.message, 503))\napp.get('/', (c) => c.text('never'))\n```\nGET / 返回什么？",
    "options": [
      "never",
      "带主体 caught: middleware down 的 503",
      "500 默认文本",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "中间件抛错如处理函数抛错一样送 onError。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```\napp.get('/only-get2', (c) => c.text('got'))\n```\nPUT /only-get2（无 PUT 路由，无 notFound）返回何状态？",
    "options": [
      "405 Method Not Allowed",
      "501",
      "404",
      "200 got"
    ],
    "correctIndex": 2,
    "explanation": "无匹配方法路由时请求未匹配，得 404。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```\napp.onError((err, c) => err instanceof HTTPException ? err.getResponse() : c.text('generic', 500))\napp.get('/a', () => { throw new HTTPException(418, { message: 'teapot' }) })\napp.get('/b', () => { throw new Error('x') })\n```\nGET /a 与 GET /b 分别返回什么？",
    "options": [
      "两者 500 generic",
      "两者 418",
      "/a 作 200 主体 teapot",
      "418 teapot，然后 500 generic"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException 呈现其状态/消息，通用错误变 500。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```\napp.get('/custom', (c) => { throw new HTTPException(400, { res: c.json({ field: 'email' }, 400) }) })\n```\nGET /custom（默认处理）返回什么主体？",
    "options": [
      "带状态 400 的 {\"field\":\"email\"}",
      "空主体的 400",
      "仅经 onError 的 {\"field\":\"email\"}",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "HTTPException 的 res 选项供确切自定义 Response 主体。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```\napp.onError((err, c) => { console.error(err); return c.json({ error: 'oops' }, 500) })\napp.get('/', () => { throw new Error('secret cause') })\n```\n客户端 JSON 主体为何？",
    "options": [
      "{\"error\":\"secret cause\"}",
      "{\"error\":\"oops\"}（原因仅记录）",
      "{\"error\":\"oops\",\"cause\":\"secret cause\"}",
      "空 500 主体"
    ],
    "correctIndex": 1,
    "explanation": "onError 格式化客户端响应，同时服务端记录真错误。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```\napp.get('/gone', () => { throw new HTTPException(404, { message: 'user missing' }) })\napp.notFound((c) => c.text('custom missing', 404))\n```\nGET /gone 返回什么主体？",
    "options": [
      "custom missing",
      "默认 404 Not Found",
      "user missing（抛出错误用 onError/默认，非 notFound）",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "抛出 HTTPException 绕过 notFound，后者仅处理未匹配路由。",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  }
];
