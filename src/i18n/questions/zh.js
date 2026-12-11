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
  }
];
