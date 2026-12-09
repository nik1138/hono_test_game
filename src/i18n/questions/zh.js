// Hono questions (zh), from the standalone question bank.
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
      "带有 JSON 请求体和给定状态码的 Response",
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
      "发出响应的 Response 对象",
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
      "修改 c.req 响应头"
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
      "它返回已经解析、带类型、已验证的值，无需重新读取已消费的响应体流"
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
  }
];
