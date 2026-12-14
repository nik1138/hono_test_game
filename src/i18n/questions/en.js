// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What kind of framework is Hono primarily designed to be?",
    "options": [
      "A frontend UI library with a virtual DOM",
      "A database ORM with built-in migrations",
      "An ultrafast web framework built on Web Standards that runs on many JavaScript runtimes",
      "A desktop GUI toolkit"
    ],
    "correctIndex": 2,
    "explanation": "Hono is a small server-side web framework based on Web Standards such as Request and Response, so it can run on Workers, Bun, Deno, Node.js and more.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "How do you define a simple GET route in Hono?",
    "options": [
      "With app.route(path) and a SQL query string",
      "With app.get(path, handler), where the handler receives the Context",
      "Only inside a React component",
      "By editing a routes.json file"
    ],
    "correctIndex": 1,
    "explanation": "app.get registers a handler for a path; the handler receives the Context object as its first argument.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does a path parameter such as /users/:id declare?",
    "options": [
      "A named segment whose value is captured from the URL",
      "A query string key that must be sent by the client",
      "A regular-expression file name",
      "A static file to serve from disk"
    ],
    "correctIndex": 0,
    "explanation": "Segments prefixed with a colon are path parameters, readable in handlers via c.req.param('id').",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "How are optional route segments written in Hono?",
    "options": [
      "With square brackets copied from the filesystem",
      "By adding an optional flag to new Hono()",
      "They are not supported at all",
      "With a question mark after the parameter, for example /posts/:id?"
    ],
    "correctIndex": 3,
    "explanation": "Hono supports optional parameters using the ':param?' syntax in the route path.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "What are wildcard routes in Hono used for?",
    "options": [
      "Matching only numeric IDs",
      "Rejecting requests without a cookie",
      "Matching any remaining path suffix, for example /static/*",
      "Sorting routes alphabetically"
    ],
    "correctIndex": 2,
    "explanation": "A wildcard segment such as * captures the rest of the path and is commonly used for static assets or catch-all handlers.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What does app.route('/api', subApp) do?",
    "options": [
      "Starts a TCP server on port 80",
      "Mounts a sub-application's routes under the /api prefix",
      "Copies routes.json into the project",
      "Registers /api as a static folder"
    ],
    "correctIndex": 1,
    "explanation": "app.route mounts another Hono app (or routes) under a prefix, which helps split a large API into modules.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "What is the Context object in Hono?",
    "options": [
      "A per-request object giving access to the request, response helpers, variables and environment bindings",
      "A global singleton shared by all requests",
      "The database connection pool",
      "A React-like component tree"
    ],
    "correctIndex": 0,
    "explanation": "A new Context is created for each request and carries c.req, c.env, c.var helpers and response builders.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "How do you read a request header in a Hono handler?",
    "options": [
      "With c.env.header('Header-Name')",
      "With process.headers.get('Header-Name')",
      "With c.header.req('Header-Name')",
      "With c.req.header('Header-Name')"
    ],
    "correctIndex": 3,
    "explanation": "c.req.header(name) returns the named header from the incoming request, or undefined if absent.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "How do you read a query parameter in a Hono handler?",
    "options": [
      "With c.req.param('name') only",
      "With c.queryString.name",
      "With c.req.query('name')",
      "With c.env.query('name')"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query() reads query-string values, while c.req.param() reads path parameters.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What does c.json(object, status) return?",
    "options": [
      "A plain JavaScript object that the runtime serialises later",
      "A Response with a JSON body and the given status code",
      "A redirect to the object URL",
      "A streamed text chunk"
    ],
    "correctIndex": 1,
    "explanation": "c.json builds a proper Web Standards Response with Content-Type application/json.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What does c.text('hello') return?",
    "options": [
      "A text/plain Response containing the string",
      "An HTML page",
      "A JSON array of characters",
      "A 204 No Content response"
    ],
    "correctIndex": 0,
    "explanation": "c.text is a convenience helper that creates a plain-text Response.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "How can middleware pass data to a later handler for the same request?",
    "options": [
      "Through a module-level global variable",
      "By mutating the URL query string",
      "Through process.env only",
      "With c.set(key, value) and c.get(key), typically typed via Variables"
    ],
    "correctIndex": 3,
    "explanation": "c.set/c.get store request-scoped values, so middleware can share data such as the authenticated user with handlers.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What is Hono middleware?",
    "options": [
      "A database migration script",
      "A static asset compressor only",
      "A function that runs before (and optionally after) handlers and can inspect or modify the request and response",
      "A replacement for route handlers"
    ],
    "correctIndex": 2,
    "explanation": "Middleware receives (c, next); calling await next() continues the chain, and code after it runs on the way back.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What happens if a middleware never calls next() and returns a Response?",
    "options": [
      "Hono automatically calls the next handler anyway",
      "Its Response short-circuits the chain and later handlers do not run",
      "The request hangs until timeout",
      "An error is always thrown"
    ],
    "correctIndex": 1,
    "explanation": "Returning a Response without calling next() stops processing, which is how auth middleware rejects requests.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "In what order do multiple middlewares registered with app.use run?",
    "options": [
      "In registration order on the way in, and reverse order after await next()",
      "Alphabetically by function name",
      "In reverse registration order on the way in",
      "Randomly per request"
    ],
    "correctIndex": 0,
    "explanation": "Middleware form an onion: earlier registrations wrap later ones, so post-next() code runs in reverse.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "How do you scope middleware to a path prefix?",
    "options": [
      "Middleware always applies to every route and cannot be scoped",
      "By calling app.get with the middleware only",
      "With a separate Hono instance per route",
      "With app.use('/api/*', middleware) or a matching path pattern"
    ],
    "correctIndex": 3,
    "explanation": "app.use accepts an optional path pattern so middleware can guard only matching routes.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What is a handler in Hono?",
    "options": [
      "A middleware factory only",
      "A WebSocket server class",
      "The function that produces the Response for a matched route, receiving (c, next)",
      "A build plugin for Vite"
    ],
    "correctIndex": 2,
    "explanation": "Handlers are functions such as (c) => c.json(...) registered with app.get, app.post and similar methods.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Which HTTP methods have dedicated registration helpers on a Hono app?",
    "options": [
      "Only get and post",
      "get, post, put, patch, delete, options and head (plus app.on and all)",
      "Only REST methods defined in a config file",
      "Methods must be added via app.use only"
    ],
    "correctIndex": 1,
    "explanation": "Hono provides per-method helpers plus app.on([...methods], path, handler) and app.all for every method.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What does returning nothing (undefined) from a handler do?",
    "options": [
      "It is a mistake: handlers should return a Response (or call next), otherwise behaviour is undefined/error",
      "Hono sends an empty 200 automatically",
      "Hono re-runs the previous handler",
      "Hono returns the request body"
    ],
    "correctIndex": 0,
    "explanation": "A handler must return a Response; returning undefined usually surfaces as an error and should be avoided.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "error-handling"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "How does a handler access validated input after a validator?",
    "options": [
      "With c.req.json() always overwriting validation",
      "With c.validated.input",
      "Validation results are only logged",
      "With c.req.valid('json') (or 'query', 'param', 'header', 'form')"
    ],
    "correctIndex": 3,
    "explanation": "Validators store typed results that handlers read back with c.req.valid(target).",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "handlers"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What is c.req?",
    "options": [
      "The outgoing Response object",
      "The environment bindings object",
      "The HonoRequest wrapper around the incoming Request, with param/query/header/json helpers",
      "A database query builder"
    ],
    "correctIndex": 2,
    "explanation": "c.req extends the standard Request with Hono helpers such as param(), query() and valid().",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "How do you read a parsed JSON body without a validator?",
    "options": [
      "With c.req.query('body')",
      "With await c.req.json()",
      "With c.json(req.body) synchronously",
      "JSON bodies cannot be read in Hono"
    ],
    "correctIndex": 1,
    "explanation": "c.req.json() asynchronously parses the JSON body; note a body stream can usually be consumed only once.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "What does c.redirect(url) produce?",
    "options": [
      "A redirect Response with a Location header",
      "A JSON body with the URL",
      "A 404 response",
      "A middleware next() call"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect creates a Response that instructs the client to navigate to the given URL.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What does c.html(markup) produce?",
    "options": [
      "A JSON string containing markup",
      "A plain-text response",
      "A JSX element that must be rendered elsewhere",
      "An HTML Response with a text/html content type"
    ],
    "correctIndex": 3,
    "explanation": "c.html builds an HTML Response, commonly used with the html helper or JSX output.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "context",
      "jsx-and-html"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Why does Hono emphasise Web Standards Request/Response?",
    "options": [
      "To force use of Node.js http APIs everywhere",
      "To remove the need for TypeScript",
      "So the same app code can run on Workers, Bun, Deno, Node.js adapters and other runtimes",
      "To make every app a static site"
    ],
    "correctIndex": 2,
    "explanation": "Because Hono is built on fetch-API Request/Response objects, adapters translate platform specifics while app code stays portable.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What is the purpose of a validator middleware such as zValidator?",
    "options": [
      "It compresses the response body",
      "It validates request input against a schema and exposes typed values to the handler",
      "It starts the HTTP server",
      "It generates database migrations"
    ],
    "correctIndex": 1,
    "explanation": "zValidator (from @hono/zod-validator) checks json/query/param/etc. against a Zod schema before the handler runs.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Which validation targets does Hono's validator family support besides json?",
    "options": [
      "query, header, param, cookie and form",
      "Only cookies",
      "Only URL fragments",
      "Only response headers"
    ],
    "correctIndex": 0,
    "explanation": "Targets include 'json', 'query', 'form', 'header', 'param' and 'cookie', each readable via c.req.valid(target).",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What does the hand-written validator() helper from hono/validator do?",
    "options": [
      "It replaces Zod entirely",
      "It only validates cookies",
      "It starts TLS termination",
      "It lets you write custom validation logic for a target and return value or a Response"
    ],
    "correctIndex": 3,
    "explanation": "validator(target, fn) runs your function with the parsed value; return the value to continue or a Response to reject.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What must be true for RPC client inference to work well?",
    "options": [
      "Routes can be registered anywhere with no chaining",
      "The client must call the server functions directly",
      "Routes must be chained on the Hono instance and the app type exported (e.g. export type AppType = typeof app)",
      "RPC requires a separate OpenAPI file"
    ],
    "correctIndex": 2,
    "explanation": "Hono Client infers input/output types from chained route definitions and validators, so chained declarations matter.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does hc<AppType>(baseUrl) from hono/client give you?",
    "options": [
      "A direct in-process function call to handlers",
      "A type-safe client whose calls mirror the server routes and validators",
      "A database client",
      "An auto-generated React hook only"
    ],
    "correctIndex": 1,
    "explanation": "hc creates a fetch-based client typed from AppType, giving autocomplete and type checking for paths, inputs and outputs.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What is AppType in Hono RPC examples?",
    "options": [
      "The exported type of the app, usually written as export type AppType = typeof app",
      "A runtime class that starts the server",
      "A CSS utility type",
      "The name of the deployment target"
    ],
    "correctIndex": 0,
    "explanation": "typeof app captures the chained route types, which hc<AppType> then consumes.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "What is the main job of authentication middleware in Hono?",
    "options": [
      "Hash passwords for storage automatically",
      "Serve static files",
      "Generate JWTs from scratch for every route",
      "Verify credentials or tokens before protected handlers run, and reject unauthenticated requests"
    ],
    "correctIndex": 3,
    "explanation": "Auth middleware checks credentials/tokens and either calls next() or returns a 401-style Response.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What scheme does bearer-auth middleware expect?",
    "options": [
      "A cookie named token only",
      "Basic auth in the URL path",
      "An Authorization: Bearer <token> header compared against a verify function or token",
      "A query parameter automatically"
    ],
    "correctIndex": 2,
    "explanation": "bearerToken/bearerAuth read the Authorization header, strip the Bearer prefix and verify the token.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What does basic-auth middleware verify?",
    "options": [
      "A JWT signature",
      "HTTP Basic credentials (username/password) from the Authorization header",
      "An OAuth refresh token",
      "A CSRF token"
    ],
    "correctIndex": 1,
    "explanation": "basicAuth checks the decoded Basic credentials against the supplied verify callback.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "What is a JWT in the context of Hono's jwt middleware?",
    "options": [
      "A signed JSON Web Token whose claims (such as exp and sub) the middleware verifies",
      "An unsigned cookie value",
      "A hashed password",
      "A TLS certificate"
    ],
    "correctIndex": 0,
    "explanation": "The jwt middleware verifies signature and expiry with a secret/algorithm and stores the payload for handlers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Where can a handler read the verified JWT payload after jwt middleware?",
    "options": [
      "From c.req.param('jwtPayload')",
      "From c.env.jwtPayload always",
      "It is discarded after verification",
      "From c.get('jwtPayload')"
    ],
    "correctIndex": 3,
    "explanation": "Hono's jwt middleware sets jwtPayload on the Context, readable with c.get('jwtPayload').",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "What options does Hono's jwt middleware commonly require?",
    "options": [
      "A database URL",
      "A public folder path",
      "A secret (and optionally algorithm/algorithm options and cookie name)",
      "A port number"
    ],
    "correctIndex": 2,
    "explanation": "jwt({ secret, alg }) verifies tokens; tokens can come from the Authorization header or a configured cookie.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "How can you sign a JWT in Hono?",
    "options": [
      "With c.json({ token: ... })",
      "With the sign() helper from hono/jwt (async, using the chosen algorithm and secret)",
      "Signing is impossible and must be done elsewhere",
      "With app.use(jwt()) alone"
    ],
    "correctIndex": 1,
    "explanation": "hono/jwt exports sign, verify and decode helpers so handlers can issue tokens at login.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Why is app.request useful in tests?",
    "options": [
      "It dispatches a Request through the app in-process without opening a network port",
      "It requires a running production server",
      "It only tests static files",
      "It replaces the need for assertions"
    ],
    "correctIndex": 0,
    "explanation": "app.request(input, init, env, executionCtx) returns a Promise<Response> for easy assertions in Vitest/Jest/etc.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "What does testClient(app) from hono/testing provide?",
    "options": [
      "A browser automation driver",
      "A load-testing tool",
      "A way to deploy to Workers",
      "A typed in-process client similar to hc, for calling routes in tests"
    ],
    "correctIndex": 3,
    "explanation": "testClient wraps app.request with RPC-style typed calls when routes are chained.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "How do you set mock environment bindings (c.env) in app.request tests?",
    "options": [
      "By editing process.env only",
      "Bindings cannot be mocked",
      "By passing an env object as the third argument to app.request",
      "By calling c.set before the app exists"
    ],
    "correctIndex": 2,
    "explanation": "app.request(path, init, env) lets you inject KV/secrets-style bindings for handlers that read c.env.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What does app.onError((err, c) => ...) customise?",
    "options": [
      "Only 404 responses",
      "The Response produced when a handler or middleware throws an error",
      "Static file serving",
      "TLS handshake errors"
    ],
    "correctIndex": 1,
    "explanation": "onError catches thrown errors in the chain and lets you build a consistent error Response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "What does app.notFound(handler) customise?",
    "options": [
      "The Response for requests that match no route",
      "Thrown errors only",
      "Successful responses",
      "WebSocket upgrades"
    ],
    "correctIndex": 0,
    "explanation": "notFound handles unmatched paths, replacing the default 404 response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "How do you throw an HTTP error with a specific status in Hono?",
    "options": [
      "Call c.throw(status) which Hono always provides",
      "Set process.exitCode",
      "Return next()",
      "Throw an HTTPException from hono/exceptions, or return an error Response directly"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException carries status and optional message/cause; onError can format it, otherwise Hono sends its status/text.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "What is the Hono logger middleware for?",
    "options": [
      "Persisting logs to a database",
      "Encrypting responses",
      "Logging each request (method, path, status, timings) to the console",
      "Validating JWTs"
    ],
    "correctIndex": 2,
    "explanation": "logger() from hono/logger prints request lines; it is typically added first so failures are logged too.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "What does the CORS middleware configure?",
    "options": [
      "Server certificates",
      "Cross-Origin headers such as Access-Control-Allow-Origin and preflight handling",
      "Cookie signing secrets",
      "Route ordering"
    ],
    "correctIndex": 1,
    "explanation": "cors() adds the headers browsers need for cross-origin calls and can restrict origins/methods/credentials.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Why does Hono ship many small built-in middlewares instead of one huge framework core?",
    "options": [
      "So apps import only what they use, keeping bundles small on edge runtimes",
      "Because middleware cannot be written by users",
      "To avoid TypeScript types",
      "To require every feature on every route"
    ],
    "correctIndex": 0,
    "explanation": "Built-ins (logger, cors, etag, secure-headers...) are opt-in imports, keeping the core tiny.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "What is the SmartRouter/RegExpRouter idea in Hono?",
    "options": [
      "Routes are matched by scanning files on disk",
      "Routing is done by a database query",
      "Only one static route is allowed",
      "RegExpRouter compiles routes into a fast regular expression; SmartRouter picks a suitable router supporting the patterns"
    ],
    "correctIndex": 3,
    "explanation": "Hono's default RegExpRouter is very fast; SmartRouter falls back to routers that support all pattern features.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What does the hono/tiny preset emphasise?",
    "options": [
      "A full admin dashboard",
      "Built-in database support",
      "Minimal bundle size with only the core features",
      "React rendering by default"
    ],
    "correctIndex": 2,
    "explanation": "hono/tiny is a reduced preset for size-sensitive edge deployments; many features are imported separately.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What does c.header(name, value) do?",
    "options": [
      "Reads a request header",
      "Sets (or appends with the append option) a response header on the Context's response",
      "Sets a cookie automatically",
      "Changes the request URL"
    ],
    "correctIndex": 1,
    "explanation": "c.header modifies headers that will be sent with the response built by helpers like c.json.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Given: app.get('/hello', (c) => c.text('Hello')); a GET /hello request returns what?",
    "options": [
      "200 with body 'Hello' and a text content type",
      "404 Not Found",
      "A JSON object {\"text\":\"Hello\"}",
      "A redirect to /hello"
    ],
    "correctIndex": 0,
    "explanation": "c.text produces a plain-text Response with the default 200 status.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Given: app.get('/users/:id', (c) => c.json({ id: c.req.param('id') })); GET /users/42 returns what JSON?",
    "options": [
      "{\"id\":42}",
      "{\"id\":\"users\"}",
      "An error about a missing query",
      "{\"id\":\"42\"} (the param is a string)"
    ],
    "correctIndex": 3,
    "explanation": "Path params are captured as strings from the URL segments.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Given middleware: app.use(async (c, next) => { c.set('user', 'ada'); await next() }); handler reads c.get('user'). What does it see?",
    "options": [
      "undefined because set only works in handlers",
      "A global visible to later requests",
      "'ada' for that request",
      "The string 'user'"
    ],
    "correctIndex": 2,
    "explanation": "c.set/c.get carry request-scoped values from middleware to the handler.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Given: app.use(async (c, next) => { await next(); c.res.headers.append('X-After', '1') }); handler returns c.text('ok'). Client sees header X-After?",
    "options": [
      "No, headers cannot change after next()",
      "Yes, '1' appended after downstream handling",
      "Only if the handler also sets it",
      "It replaces the body with '1'"
    ],
    "correctIndex": 1,
    "explanation": "Post-next() code can mutate c.res headers before dispatch completes.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Given: app.use((c, next) => c.text('blocked', 401)); app.get('/', ...) . GET / returns what?",
    "options": [
      "401 'blocked'; the / handler never runs",
      "200 from the / handler",
      "404 Not Found",
      "Both responses concatenated"
    ],
    "correctIndex": 0,
    "explanation": "Returning a Response without next() short-circuits downstream handlers.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Order check: app.use(A); app.use(B); handler H, all logging around await next(). Sequence is?",
    "options": [
      "B-in, A-in, H, A-out, B-out",
      "H first, then middleware",
      "A, B, H with no outs",
      "A-in, B-in, H, B-out, A-in-reverse (A-out after B-out)"
    ],
    "correctIndex": 3,
    "explanation": "Onion model: registration order inward, reverse order outward after await next().",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Given: const res = await app.request('/missing'); with no notFound handler. res.status is?",
    "options": [
      "200",
      "500",
      "404",
      "204"
    ],
    "correctIndex": 2,
    "explanation": "Unmatched routes fall through to the default 404 handling.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Given: app.notFound((c) => c.json({ error: 'nope' }, 404)); GET /missing body is?",
    "options": [
      "'404 Not Found' text",
      "{\"error\":\"nope\"} with status 404",
      "A thrown error",
      "Empty body with 200"
    ],
    "correctIndex": 1,
    "explanation": "notFound lets you customise the unmatched-route Response shape.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Given: app.onError((err, c) => c.json({ error: 'boom' }, 500)); handler throws new Error('x'). Response is?",
    "options": [
      "500 {\"error\":\"boom\"}",
      "The thrown error page unhandled",
      "404",
      "200 with 'x'"
    ],
    "correctIndex": 0,
    "explanation": "onError converts thrown errors into your chosen Response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Given: throw new HTTPException(403, { message: 'Forbidden' }) with default handling (no custom onError). Status?",
    "options": [
      "500 always",
      "401",
      "200",
      "403 with the exception message"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException carries its status/message into the default error response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Given: app.get('/q', (c) => c.json({ name: c.req.query('name') })); GET /q?name=kim jsonifies?",
    "options": [
      "{\"name\":\"/q\"}",
      "An error because query needs a validator",
      "{\"name\":\"kim\"}",
      "{\"name\":undefined}"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query('name') reads the name query parameter without needing a validator.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Given repeated query: GET /t?tag=a&tag=b and handler c.req.queries('tag'). Result?",
    "options": [
      "'a&tag=b'",
      "['a', 'b']",
      "'a'",
      "['tag=a','tag=b']"
    ],
    "correctIndex": 1,
    "explanation": "queries(name) collects every occurrence of a repeated query key.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Given POST handler: const body = await c.req.json(); return c.json(body). Client sends JSON {\"n\":1} with Content-Type application/json. Response?",
    "options": [
      "Echoes {\"n\":1}",
      "Empty object because JSON needs a validator",
      "400 always",
      "The raw string '{\"n\":1}' as text"
    ],
    "correctIndex": 0,
    "explanation": "Without a validator, c.req.json() parses the body for the handler to echo.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Given: app.post('/x', validator('json', (v, c) => typeof v.n === 'number' ? v : c.json({ error: 'bad' }, 400)), handler) and body {\"n\":\"s\"} returns?",
    "options": [
      "200 echoing the body",
      "500 crash",
      "Handler runs with v.n converted",
      "400 {\"error\":\"bad\"} from the validator; handler does not run"
    ],
    "correctIndex": 3,
    "explanation": "A validator returning a Response rejects the request before the handler.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Given zValidator('query', z.object({ page: z.coerce.number() })) and handler c.req.valid('query').page for ?page=2. Type/value?",
    "options": [
      "string '2' always",
      "undefined because query stays string",
      "number 2 (number type at runtime after coercion)",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "z.coerce.number() converts the query string to a number in the validated result.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Given: c.req.valid('json') used but no validator middleware ran. What happens/should you expect?",
    "options": [
      "It runs Zod automatically",
      "It does not magically validate; you must register a validator (or behaviour is not the validated path)",
      "It always equals c.req.json()",
      "Hono blocks the request"
    ],
    "correctIndex": 1,
    "explanation": "valid() reads results stored by validator middleware; without one there is no validated value to trust.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Given: app.get('/a', h1); app.get('/a', h2) registered twice. Which handler serves GET /a (assuming no next())?",
    "options": [
      "The first matching handler that returns a Response without calling next()",
      "Both run and bodies merge",
      "The last registered always wins silently",
      "An error is thrown at startup"
    ],
    "correctIndex": 0,
    "explanation": "Route matching takes the first match whose handler does not call next() onward.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Given wildcard: app.get('/static/*', (c) => c.text(c.req.param('*'))) and GET /static/css/a.css. Param '*' is?",
    "options": [
      "'static'",
      "undefined because wildcards are unnamed",
      "['css','a.css']",
      "'css/a.css'"
    ],
    "correctIndex": 3,
    "explanation": "The '*' wildcard captures the remaining path suffix.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Given optional param route '/posts/:id?' and request GET /posts. Handler c.req.param('id') is?",
    "options": [
      "404 because id is required",
      "Empty string '' guaranteed",
      "undefined (segment absent but route matches)",
      "The string 'posts'"
    ],
    "correctIndex": 2,
    "explanation": "Optional '?param' routes match with or without the segment; absent params are undefined.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Given app.route('/api', api) where api has get('/items'). Full path is?",
    "options": [
      "//items",
      "/api/items",
      "/items (prefix ignored)",
      "/api//items only"
    ],
    "correctIndex": 1,
    "explanation": "app.route prefixes sub-app paths with the mount point.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Given: app.get('/', (c) => c.redirect('/login')). Client sees?",
    "options": [
      "A redirect Response (302 by default) with Location: /login",
      "200 JSON with the URL",
      "404",
      "A streamed body"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect builds a redirect with the Location header.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Given middleware sets c.header('X-Env', 'test') before c.json({ ok: true }). Response headers include?",
    "options": [
      "Only Content-Type, preset headers are dropped",
      "X-Env as a request header",
      "An error",
      "X-Env: test alongside the JSON content type"
    ],
    "correctIndex": 3,
    "explanation": "Preset Context headers merge into helper-built responses.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Given c.status(201) then return c.json({ id: 1 }). Status is?",
    "options": [
      "200 because c.json defaults override presets",
      "204",
      "201",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "c.status presets the status later response helpers apply.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Given top-level: const client = hc<AppType>('http://localhost:8787'); const res = await client.posts.$get({ query: { id: '1' } }); res.ok true means?",
    "options": [
      "true guarantees the post exists semantically",
      "Server responded 2xx; typed narrowing lets you read the success JSON shape",
      "ok is a compile-time-only flag",
      "res.ok is always true for hc"
    ],
    "correctIndex": 1,
    "explanation": "hc wraps fetch Responses; ok mirrors HTTP success and enables typed branch narrowing.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Given server: .post('/login', zValidator('json', schema), (c) => c.json({ token }, 200)) and hc client. Calling client.login.$post({ json: {...} }) sends?",
    "options": [
      "A JSON body built from the argument, typed by the schema",
      "Query string parameters",
      "A form field named json",
      "No body"
    ],
    "correctIndex": 0,
    "explanation": "hc serialises arguments to the validator target declared on the route (json here).",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Given a route registered unchained (const app = new Hono(); app.get(...)) passed to hc via typeof app. RPC inference?",
    "options": [
      "Perfect inference regardless",
      "Runtime error at import",
      "hc generates it from OpenAPI",
      "Mostly lost/weak for that route; docs recommend chaining for full inference"
    ],
    "correctIndex": 3,
    "explanation": "Chained definitions on the instance are what typeof capture sees for route-level inference.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Given: await app.request('/items', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({name:'x'}) }) against a json-validated POST. Handler sees?",
    "options": [
      "Empty object because app.request strips bodies",
      "A 404",
      "Validated input via c.req.valid('json') including name 'x'",
      "Only headers"
    ],
    "correctIndex": 2,
    "explanation": "Tests must send matching Content-Type or json parsing yields empty input.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Given: const res = await app.request('/x?name=a'); await res.json(). This works without a server port because?",
    "options": [
      "It secretly binds port 3000",
      "app.request dispatches in-process and returns a fetch Response",
      "Hono mocks fetch globally",
      "Vitest injects sockets"
    ],
    "correctIndex": 1,
    "explanation": "app.request is an in-process dispatch helper returning Promise<Response>.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Given app.request('/x', {}, { SECRET: 's' }) and handler reads c.env.SECRET. Handler sees?",
    "options": [
      "'s' from the mocked env argument",
      "Real process.env.SECRET only",
      "undefined always in tests",
      "A thrown bindings error"
    ],
    "correctIndex": 0,
    "explanation": "The third app.request argument becomes c.env for that dispatch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Given jwt middleware + handler returning c.get('jwtPayload'). Valid token request yields?",
    "options": [
      "The raw Authorization header",
      "undefined because payload needs manual decode",
      "The signing secret",
      "The decoded verified payload object (claims)"
    ],
    "correctIndex": 3,
    "explanation": "jwt middleware verifies and stores claims as jwtPayload on the Context.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Given an expired JWT sent to jwt-protected route. Expected result?",
    "options": [
      "Handler runs; exp is advisory",
      "500 error",
      "Rejected (401-style) before the handler runs",
      "Token refreshed automatically"
    ],
    "correctIndex": 2,
    "explanation": "Verification includes expiry; invalid/expired tokens are rejected by middleware.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Given bearerAuth({ verifyToken: async (token, c) => token === 'good' }) and header 'Bearer bad'. Result?",
    "options": [
      "200 because any Bearer token passes",
      "401 and handler does not run",
      "403 with payload",
      "Redirect to /login"
    ],
    "correctIndex": 1,
    "explanation": "The verify callback's false result rejects with unauthorized handling.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Given basicAuth verify returning false for wrong password. Response?",
    "options": [
      "401 Unauthorized",
      "200",
      "500",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Failed Basic credentials are rejected as unauthorized.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Given cors() default and a cross-origin GET from another origin (simple request). Browser needs?",
    "options": [
      "A preflight only for simple GETs always",
      "Server-side cookie",
      "A JWT",
      "Access-Control-Allow-Origin on the actual response, which cors middleware adds"
    ],
    "correctIndex": 3,
    "explanation": "CORS middleware stamps allow-origin headers; preflights handle non-simple requests.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Given cors({ origin: 'https://app.example', credentials: true }) preflight from that origin. Allow-Origin is?",
    "options": [
      "'*' because credentials are ignored",
      "Absent",
      "https://app.example (echoed specific origin)",
      "The server host"
    ],
    "correctIndex": 2,
    "explanation": "Credentialed CORS echoes the trusted specific origin rather than '*'.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Given logger() first and a handler throws handled by onError returning 500. Logger saw?",
    "options": [
      "Nothing because errors skip logging set first",
      "A log line for the request (including final status handling)",
      "Only successful requests log",
      "A stack trace always printed"
    ],
    "correctIndex": 1,
    "explanation": "Registering logger early means it wraps downstream including error responses.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Given streamSSE handler writing { data: 'hello' }. Client receives an SSE line beginning?",
    "options": [
      "'data: hello' (SSE framing)",
      "'{\"data\":\"hello\"}' raw JSON only",
      "'event: hello'",
      "HTTP chunk headers manually"
    ],
    "correctIndex": 0,
    "explanation": "streamSSE frames writes as Server-Sent Events data lines.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Given stream(c, async (stream) => { await stream.write('a'); await stream.write('b') }). Body is?",
    "options": [
      "Only the last write 'b'",
      "An array of chunks",
      "A JSON array",
      "Concatenated chunks 'ab' as they are written"
    ],
    "correctIndex": 3,
    "explanation": "Streaming writers append chunks to the response body in order.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Given Node entry: import { serve } from '@hono/node-server'; serve({ fetch: app.fetch, port: 3000 }). This does?",
    "options": [
      "Exports the app for Workers",
      "Runs migrations",
      "Starts a Node HTTP server adapting fetch handler app.fetch",
      "Opens a WebSocket only"
    ],
    "correctIndex": 2,
    "explanation": "The Node adapter bridges Node http to the Web Standards fetch interface.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Given Workers entry is just export default app. Who calls app.fetch?",
    "options": [
      "app.listen inside the handler",
      "The Cloudflare Workers runtime per incoming request",
      "A Node adapter",
      "The developer's browser"
    ],
    "correctIndex": 1,
    "explanation": "Workers invoke the default-exported fetch handler automatically.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Given a handler returns c.html('<h1>Hi</h1>'). Content-Type is?",
    "options": [
      "text/html (charset variants aside)",
      "application/json",
      "text/plain",
      "Absent"
    ],
    "correctIndex": 0,
    "explanation": "c.html sets an HTML content type for server-rendered markup.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Given html`<p>${userInput}</p>` with userInput '<script>'. Output escapes it to?",
    "options": [
      "<script> executed as markup",
      "An error",
      "JSON encoding",
      "'&lt;script&gt;' inside the paragraph (escaped, not raw HTML)"
    ],
    "correctIndex": 3,
    "explanation": "The html helper escapes interpolated values to prevent accidental markup injection.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Given getCookie(c, 'session') after client sent Cookie: session=abc. Result?",
    "options": [
      "['session=abc']",
      "undefined always",
      "'abc'",
      "c.env.session"
    ],
    "correctIndex": 2,
    "explanation": "getCookie parses the Cookie header for the named cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Given setCookie(c, 'sid', 'v', { httpOnly: true, path: '/' }). Response includes?",
    "options": [
      "document.cookie assignment",
      "A Set-Cookie: sid=v; HttpOnly; Path=/ header",
      "A JSON field",
      "c.req header mutation"
    ],
    "correctIndex": 1,
    "explanation": "setCookie emits the Set-Cookie header via the Context response.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Given app.use('/admin/*', authMiddleware); app.get('/admin/users', h). GET /public/skips auth because?",
    "options": [
      "Middleware path pattern only matches /admin/* routes",
      "auth runs for all routes regardless",
      "/public matches /admin/*",
      "Middleware paths are ignored"
    ],
    "correctIndex": 0,
    "explanation": "Scoped app.use patterns limit middleware to matching paths.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Given new Hono<{ Variables: { userId: string } }>() and c.var.userId after c.set('userId','7'). Typeguarantee?",
    "options": [
      "any always",
      "number 7",
      "Compile error because var is untyped",
      "string (typed by Variables), value '7'"
    ],
    "correctIndex": 3,
    "explanation": "The Variables generic types c.var keys/values for the app.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Given new Hono<{ Bindings: { KV: KVNamespace } }>() handler c.env.KV.get('k'). KV typing comes from?",
    "options": [
      "Runtime discovery",
      "process.env",
      "The Bindings generic you declare for c.env",
      "A global KV variable"
    ],
    "correctIndex": 2,
    "explanation": "Bindings generic describes platform bindings injected as c.env.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Given handler: return c.json({ ok: true }, 201) vs c.json({ ok: true }). Default status difference?",
    "options": [
      "Both 201",
      "201 explicitly vs 200 default",
      "Both 204",
      "First becomes 500"
    ],
    "correctIndex": 1,
    "explanation": "The second c.json argument overrides the default 200 status.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "rpc-client"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Given route app.get('/files/*', ...) but request GET /files (no trailing segment). Matches?",
    "options": [
      "Generally no: '/*' expects the wildcard segment portion be present as registered",
      "Yes, '*' matches empty always",
      "It redirects to /files/",
      "It matches every route"
    ],
    "correctIndex": 0,
    "explanation": "Wildcard patterns require their segment structure; register '/files' too if bare access matters.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Given middleware that does await next() twice (second call after downstream). Expect?",
    "options": [
      "Downstream runs twice producing merged bodies",
      "Server restarts",
      "It creates a second response",
      "Downstream runs once; a second next() is effectively a no-op/error-prone misuse-do not rely on it"
    ],
    "correctIndex": 3,
    "explanation": "next() continues the chain once; calling it repeatedly is misuse and downstream handlers should not re-run.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "How is a trailing-slash-sensitive route difference handled?",
    "options": [
      "Hono always strips trailing slashes automatically",
      "Slashes are ignored in all runtimes",
      "Paths are matched as written; register both variants or a wildcard if you need leniency",
      "A 301 is always generated"
    ],
    "correctIndex": 2,
    "explanation": "Hono matches the registered pattern literally, so apps often register explicit variants when trailing-slash tolerance matters.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "What does c.req.param() return when called with no argument?",
    "options": [
      "The raw URL string",
      "An object containing all named path parameters for the route",
      "Only the first parameter",
      "Undefined always"
    ],
    "correctIndex": 1,
    "explanation": "Called without a key, c.req.param() returns every captured parameter as an object.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "How do you get multiple values for the same query key, such as ?tag=a&tag=b?",
    "options": [
      "With c.req.queries('tag') which returns an array",
      "c.req.query('tag') always returns an array",
      "c.req.param('tag')",
      "They cannot be read in Hono"
    ],
    "correctIndex": 0,
    "explanation": "queries(name) returns all values for a repeated query key, while query(name) returns the first/merged string handling of a single value.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What does c.req.raw give you?",
    "options": [
      "A Node.js IncomingMessage",
      "The Response object",
      "The environment bindings",
      "The underlying standard Request object"
    ],
    "correctIndex": 3,
    "explanation": "c.req.raw is the original fetch Request, useful for APIs not wrapped by Hono helpers (for example formData()).",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "How are routes registered directly on a fresh app instance often chained for RPC?",
    "options": [
      "app.use(...).listen(...)",
      "Only inside async functions",
      "new Hono().get(...).post(...) keeps the inferred type flowing to typeof app",
      "Via a routes array passed to Hono()"
    ],
    "correctIndex": 2,
    "explanation": "Chaining route methods on the instance preserves literal route/input/output types for hc and testClient.",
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
    "question": "What is the role of next() in an async middleware?",
    "options": [
      "It skips all remaining handlers unconditionally",
      "It runs downstream middleware/handlers and resolves when they finish, enabling post-processing",
      "It restarts the server",
      "It returns the request body"
    ],
    "correctIndex": 1,
    "explanation": "await next() yields downstream, then execution resumes so middleware can modify c.res or headers.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Can middleware modify the response after await next()?",
    "options": [
      "Yes, via c.res (for example appending headers) before the response is sent",
      "No, responses are frozen after handlers run",
      "Only by re-registering the route",
      "Only in Node.js adapter"
    ],
    "correctIndex": 0,
    "explanation": "After next(), c.res is the downstream Response; middleware commonly adds headers or logs status there.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What happens when middleware throws an error?",
    "options": [
      "Hono always returns 200",
      "The error is silently swallowed",
      "Only route handlers can throw",
      "It propagates to app.onError handling unless caught inside the middleware"
    ],
    "correctIndex": 3,
    "explanation": "Thrown errors bubble up the chain to onError (or the default error response) if not handled locally.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "What does createMiddleware from hono/factory help with?",
    "options": [
      "Creating database tables",
      "Starting a WebSocket server",
      "Writing reusable typed middleware and handlers with shared generics/variables",
      "Compiling JSX only"
    ],
    "correctIndex": 2,
    "explanation": "createMiddleware/createFactory give typed helpers for middleware/handlers and composing middleware factories.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "How do Environment and Variables generics appear on new Hono<E>()?",
    "options": [
      "They are runtime options only",
      "new Hono<{ Variables: ...; Bindings: ... }>() types c.var and c.env for handlers",
      "They must be passed as strings",
      "Generics change route matching"
    ],
    "correctIndex": 1,
    "explanation": "Hono<E> parameterises Context with Bindings (c.env) and Variables (c.var), giving autocomplete and checking.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What type does a handler returning c.json(obj, 201) contribute to RPC output inference?",
    "options": [
      "The inferred JSON body type plus a 201 status specialization",
      "Only the status number",
      "Nothing; hc cannot infer bodies",
      "A string always"
    ],
    "correctIndex": 0,
    "explanation": "hc infers response data types from c.json return values, including status-specific variants when used.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What strict TypeScript setting does Hono RPC guidance call out for monorepos?",
    "options": [
      "Set strict: false for inference",
      "Disable noImplicitAny only",
      "Use allowJs instead",
      "Enable strict: true in both client and server tsconfig.json"
    ],
    "correctIndex": 3,
    "explanation": "RPC types rely on strict checking across packages; the docs recommend strict mode on both sides.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What does zValidator('json', schema) do on validation failure by default?",
    "options": [
      "It throws and crashes the process",
      "It calls the handler with empty body",
      "It returns a 400 Response with validation error details before the handler runs",
      "It redirects to /login"
    ],
    "correctIndex": 2,
    "explanation": "The Zod validator middleware short-circuits with a validation-error Response when parsing fails.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "How do you customise a validator's failure response (for example hook in zValidator)?",
    "options": [
      "Validators cannot be customised",
      "Pass a hook option that receives the result and Context and may return a custom Response",
      "Only by wrapping the whole app",
      "By editing the schema"
    ],
    "correctIndex": 1,
    "explanation": "zValidator accepts a hook (and Standard Schema validators support similar hooks) to shape error responses.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What is Standard Schema in the Hono validators story?",
    "options": [
      "A common spec that lets libraries like Zod, Valibot or ArkType plug into Hono validators uniformly",
      "A Hono-only routing format",
      "A CSS standard",
      "A JWT claim"
    ],
    "correctIndex": 0,
    "explanation": "Hono's validator helpers accept Standard Schema-compatible validators, so several schema libraries share one integration.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Why is c.req.valid('json') preferred over await c.req.json() after validation?",
    "options": [
      "It works even without any validator",
      "It does not parse JSON",
      "It returns a string",
      "It returns the already-parsed, typed, validated value without re-reading the consumed body stream"
    ],
    "correctIndex": 3,
    "explanation": "Bodies are consumed once; valid() returns the stored typed result from the validator middleware.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "What does the manual validator helper return to signal rejection?",
    "options": [
      "An empty object",
      "next()",
      "A Response, which short-circuits the chain before the handler",
      "A status code number only"
    ],
    "correctIndex": 2,
    "explanation": "validator(target, fn) treats a returned Response as rejection and any other result as the validated value.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "For which targets is Content-Type important when parsing with validators?",
    "options": [
      "Only query strings",
      "json and form, because the body is only parsed for matching content types (e.g. application/json)",
      "Only cookies",
      "Content-Type never matters"
    ],
    "correctIndex": 1,
    "explanation": "If the Content-Type does not match the target, Hono may hand the validator an empty object instead of the body.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "What does the hc client do with a POST validator input?",
    "options": [
      "It sends the argument as the JSON body (or target payload) and types the call from the schema",
      "It ignores inputs and sends GET",
      "It calls handlers directly in-process",
      "It requires FormData always"
    ],
    "correctIndex": 0,
    "explanation": "hc mirrors the server contract: arguments are serialised to the target (json/query/param...) the validator declared.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "How does hc handle a non-2xx response at runtime?",
    "options": [
      "It always throws on 404 so types are unnecessary",
      "It returns undefined",
      "It retries forever",
      "It resolves with a Response-like result whose ok/status reflect the status; typed branches distinguish success vs error"
    ],
    "correctIndex": 3,
    "explanation": "Fetch-based hc returns response objects; RPC types let you narrow res.ok before reading data.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "What is the benefit of sharing AppType instead of duplicating types on the client?",
    "options": [
      "It removes the need for fetch",
      "It guarantees runtime validation on the client",
      "Client calls stay in sync with server routes/validators automatically via inference",
      "It makes the server faster"
    ],
    "correctIndex": 2,
    "explanation": "AppType is compile-time only: it aligns client signatures with server definitions without a code generator step.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "How do you type a custom Variables value for c.get/c.set?",
    "options": [
      "Store it in process.env",
      "Declare it in the Variables generic, e.g. new Hono<{ Variables: { user: User } }>()",
      "Cast c to any everywhere",
      "Variables are always string keys only"
    ],
    "correctIndex": 1,
    "explanation": "The Variables generic gives c.set/c.get/c.var typed keys for request-scoped data.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What does c.var contain?",
    "options": [
      "Shortcut access to values set with c.set, so c.var.user reads the 'user' variable",
      "Environment bindings",
      "Query parameters",
      "Set-Cookie headers"
    ],
    "correctIndex": 0,
    "explanation": "c.var proxies c.get for known keys, giving dot-access typed by the Variables generic.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "How are Cloudflare-style bindings accessed in handlers?",
    "options": [
      "Through process.env on Workers",
      "Through c.req.env",
      "Bindings are global variables",
      "Through c.env (typed by the Bindings generic), for example c.env.KV or c.env.DB"
    ],
    "correctIndex": 3,
    "explanation": "c.env holds platform bindings injected by the runtime; Node apps often map config into it.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "What does c.executionCtx provide on Cloudflare Workers?",
    "options": [
      "A database connection",
      "The JWT payload",
      "Access to ctx.waitUntil / passThroughOnException for extending work after the response",
      "Static file serving"
    ],
    "correctIndex": 2,
    "explanation": "executionCtx exposes Workers ExecutionContext helpers when running on Cloudflare.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "What is the purpose of secureHeaders middleware?",
    "options": [
      "It encrypts the request body",
      "It sets security-related response headers such as X-Content-Type-Options and frame protections",
      "It validates JWT signatures",
      "It compresses HTML"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders() adds a sensible set of hardening headers and allows per-header overrides.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What does bodyLimit middleware do?",
    "options": [
      "Rejects request bodies larger than a configured size with a 413-style response",
      "Limits response JSON depth",
      "Rate-limits by IP",
      "Sets cookie size"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit checks Content-Length/streamed size against maxSize before handlers consume huge payloads.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "What does etag middleware add?",
    "options": [
      "JWT verification",
      "CORS preflight",
      "Request logging",
      "ETag headers and conditional-request handling (304) for cacheable responses"
    ],
    "correctIndex": 3,
    "explanation": "etag() computes/uses ETags so clients and proxies can revalidate instead of re-downloading bodies.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What does compress middleware do?",
    "options": [
      "Compresses request JSON schemas",
      "Minifies JavaScript routes",
      "Compresses responses (e.g. gzip) when the client accepts it, trading CPU for bandwidth",
      "Zips static folders at startup"
    ],
    "correctIndex": 2,
    "explanation": "compress() wraps responses with CompressionStream-based encoding where supported by the runtime.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "What does contextStorage middleware enable?",
    "options": [
      "Global access to all contexts",
      "Accessing the current Context outside handlers via a request-scoped storage helper",
      "Database transactions",
      "Static asset caching"
    ],
    "correctIndex": 1,
    "explanation": "It stores the active Context (AsyncLocalStorage-style) so helpers can reach c without threading it through every call.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which helper reads/writes cookies in Hono?",
    "options": [
      "getCookie/setCookie (and deleteCookie) from hono/cookie",
      "c.req.cookie() only",
      "document.cookie on the server",
      "c.env.cookie"
    ],
    "correctIndex": 0,
    "explanation": "hono/cookie provides server-side helpers to parse the Cookie header and set Set-Cookie attributes.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What attributes can setCookie apply?",
    "options": [
      "Only a name and value",
      "A JWT algorithm",
      "A route pattern",
      "Options such as path, domain, maxAge, secure, httpOnly and sameSite"
    ],
    "correctIndex": 3,
    "explanation": "setCookie(name, value, options) supports the usual cookie attributes, typically httpOnly + secure + sameSite for session cookies.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "What is stream() from hono/streaming for?",
    "options": [
      "Serving files from disk only",
      "WebSocket messaging only",
      "Building a transforming ReadableStream response chunk by chunk",
      "Compressing requests"
    ],
    "correctIndex": 2,
    "explanation": "stream(c, executor) gives a writer for pushing chunks inside a fetch Response.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What does streamSSE provide over plain streaming?",
    "options": [
      "Automatic JWT auth",
      "Server-Sent Events formatting (data: lines, id/event fields) with heartbeat/close helpers",
      "Database persistence",
      "HTTP/2 server push guarantees"
    ],
    "correctIndex": 1,
    "explanation": "streamSSE wraps the stream with SSE framing and writeSSE helpers for event-oriented endpoints.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "How do you return a stream from a handler idiomatically?",
    "options": [
      "Return stream(c, async (s) => { await s.write(...) }) or streamText/streamSSE variants",
      "Return a plain string of all chunks eagerly",
      "Call c.json on each chunk",
      "Throw after writing"
    ],
    "correctIndex": 0,
    "explanation": "Streaming helpers return a Response whose body is produced lazily by the executor.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "handlers"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What runtime adapter is needed to run Hono on Node.js?",
    "options": [
      "Node runs Hono natively with no adapter",
      "Express must be installed as the server",
      "A Cloudflare wrangler config",
      "@hono/node-server (serve(app) or getRequestListener) bridging Node http and fetch APIs"
    ],
    "correctIndex": 3,
    "explanation": "Node does not natively expose the Workers fetch handler shape, so @hono/node-server adapts requests/responses.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "How is a Hono app typically exported for Cloudflare Workers?",
    "options": [
      "Via app.listen(3000) required on Workers",
      "Only through @hono/node-server",
      "As the default export (export default app) with fetch/request handling by the runtime",
      "As a CommonJS module.exports call"
    ],
    "correctIndex": 2,
    "explanation": "Workers invoke the exported fetch handler; app itself satisfies that shape, so export default app is idiomatic.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Why does the same Hono app code port across Bun and Deno?",
    "options": [
      "They both use Express internally",
      "Both runtimes implement Web Standards fetch APIs that Hono targets",
      "Hono transpiles itself per request",
      "Porting always requires rewriting handlers"
    ],
    "correctIndex": 1,
    "explanation": "With standard Request/Response and platform globals like Bun.serve/Deno.serve, handlers stay unchanged across runtimes.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "What does app.fetch do?",
    "options": [
      "It is the fetch handler that dispatches a Request through middleware and routes",
      "It downloads a URL from the internet",
      "It fetches environment variables",
      "It compiles TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "app.fetch(request, env, executionCtx) is the entry point runtimes call; app.request is the test-friendly wrapper.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What signature does app.request accept in tests?",
    "options": [
      "app.request(host, port, body)",
      "app.request(schema)",
      "It takes no arguments",
      "app.request(pathOrRequest, init?, env?, executionCtx?) returning Promise<Response>"
    ],
    "correctIndex": 3,
    "explanation": "app.request mimics a fetch call against the app in-process, including optional mocked env/execution context.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What assertion style fits app.request tests?",
    "options": [
      "Assert on internal middleware call counts only",
      "Read c.var after the request",
      "Assert on res.status and await res.json()/res.text() from the returned Response",
      "Socket-level assertions only"
    ],
    "correctIndex": 2,
    "explanation": "Because app.request returns a real Response, tests assert like fetch integration tests without a port.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "When should a test set Content-Type: application/json with app.request?",
    "options": [
      "Never; Hono ignores Content-Type",
      "Whenever testing a JSON POST route, so the validator/handler parses the body",
      "Only for GET requests",
      "Only in production code"
    ],
    "correctIndex": 1,
    "explanation": "Validators/handlers parse json bodies only for matching content types; tests must send the header explicitly.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What is the default notFound response shape in plain Hono?",
    "options": [
      "A 404 response with the text '404 Not Found'",
      "A JSON error object always",
      "A redirect to /",
      "An empty 204"
    ],
    "correctIndex": 0,
    "explanation": "Without app.notFound, unmatched requests get Hono's default 404 text response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "What does the default onError behaviour do for a thrown HTTPException(403)?",
    "options": [
      "It always sends 500 overwriting the status",
      "It returns 404",
      "It rethrows to the runtime",
      "It sends status 403 (with its message) instead of a generic 500"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException carries its own status/resolution; custom onError handlers often format err.getResponse().",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "What is getResponse() on HTTPException useful for?",
    "options": [
      "Parsing cookies",
      "Signing JWTs",
      "Building the Response for the exception, including custom headers/body, inside onError",
      "Registering routes"
    ],
    "correctIndex": 2,
    "explanation": "err.getResponse() returns the Response a thrown HTTPException represents, handy in custom error handlers.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What HTTP status does CORS preflight use when handled successfully?",
    "options": [
      "200 with the route body",
      "204 No Content (with CORS headers) for an OPTIONS preflight",
      "301 redirect",
      "401 unauthorized"
    ],
    "correctIndex": 1,
    "explanation": "Browsers send OPTIONS preflight; cors middleware answers it before the actual handler runs.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Why must cors({ credentials: true }) not be combined carelessly with wildcard origins?",
    "options": [
      "Credentialed CORS forbids '*' origins in browsers; specific origins must be listed",
      "CORS ignores credentials flags",
      "Wildcard plus credentials is required",
      "It only affects non-browser clients"
    ],
    "correctIndex": 0,
    "explanation": "With credentials, Access-Control-Allow-Origin must echo a specific trusted origin, not '*'.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "What does the timing middleware add?",
    "options": [
      "JWT expiry checks",
      "Response compression levels",
      "Cookie signing",
      "Server-Timing headers (and timing data) to observe handler/middleware durations"
    ],
    "correctIndex": 3,
    "explanation": "timing() records start/end marks and emits Server-Timing entries for debugging performance.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Why keep route modules exporting their own AppType when using app.route?",
    "options": [
      "app.route erases all types otherwise at runtime",
      "Sub-app types are only for documentation",
      "So a client can target just that sub-app, or the composed app's chained type stays inferable",
      "Runtime routing needs the type export"
    ],
    "correctIndex": 2,
    "explanation": "Exporting each sub-app's typeof supports per-module hc clients; chaining the composed app keeps full inference.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "What is a common reason to split a Hono API into sub-apps with app.route()?",
    "options": [
      "Automatically parallelising requests",
      "Organisation: separate modules for authors, books, auth etc. mounted under prefixes",
      "Removing middleware",
      "Replacing validators"
    ],
    "correctIndex": 1,
    "explanation": "app.route('/books', booksApp) composes independently developed route modules into one app.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Given: app.get('/n/:id', (c) => c.json({ doubled: Number(c.req.param('id')) * 2 })); GET /n/21 jsonifies?",
    "options": [
      "{\"doubled\":42}",
      "{\"doubled\":\"2121\"}",
      "{\"doubled\":null}",
      "Error: params are numbers not strings"
    ],
    "correctIndex": 0,
    "explanation": "Params arrive as strings; Number() converts before arithmetic.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Given: await app.request('/users/7'); res = ...; handler echoed c.req.param('id'). res text contains?",
    "options": [
      "'users'",
      "undefined",
      "'/users/7'",
      "'7' from the path"
    ],
    "correctIndex": 3,
    "explanation": "param('id') captures only the :id segment.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "testing"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Given middleware: c.res.headers.append after next(), and handler c.json. A duplicate header append joins values how?",
    "options": [
      "Replaces the handler body",
      "Throws TypeError always",
      "Appended as an additional header value (combined per Fetch headers semantics)",
      "Deletes other headers"
    ],
    "correctIndex": 2,
    "explanation": "headers.append adds values rather than overwriting, per web Fetch Headers behaviour.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Given: app.use('/api/*', async (c, next) => { await next(); c.header('X-API', '1') }); GET /api/x vs GET /web. X-API appears?",
    "options": [
      "On both",
      "On /api/x response; not via this middleware on /web",
      "On neither because c.header after next is ignored",
      "On /web only"
    ],
    "correctIndex": 1,
    "explanation": "Path-scoped middleware runs only for matching routes; c.header post-next edits c.res.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Given validator hook returns c.json({ error: 'custom' }, 422). Failed validation response is?",
    "options": [
      "422 with the hook's custom body",
      "Default 400 always",
      "Handler echo",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "Hooks override the default validation-failure Response shape/status.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Given zValidator('json', z.object({ email: z.string().email() })) and body {\"email\":\"nope\"}. Result?",
    "options": [
      "200 storing the invalid email",
      "500 schema crash",
      "Email auto-corrected",
      "400 validation error; handler not called"
    ],
    "correctIndex": 3,
    "explanation": "Schema validation rejects malformed emails before handlers run.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Given manual validator('query', (v) => ({ q: v.q?.trim() ?? '' })) and ?q=%20hi%20. c.req.valid('query') yields?",
    "options": [
      "Raw query object untouched",
      "undefined",
      "{ q: 'hi' } trimmed by your validator",
      "A Response"
    ],
    "correctIndex": 2,
    "explanation": "Manual validators may transform values; valid() returns the transformed result.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Given no Content-Type on POST json validator test (body as string). Validator likely sees?",
    "options": [
      "Parsed JSON anyway",
      "Empty object, failing required-field validation",
      "Form fields",
      "Query params"
    ],
    "correctIndex": 1,
    "explanation": "JSON parsing needs Content-Type application/json, a common app.request test pitfall.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Given RPC client call client.items.$get({ query: { page: 2 } }) where schema coerces page to number. Wire format sends?",
    "options": [
      "page=2 in the query string (numbers serialise to strings on the wire)",
      "A JSON body on GET",
      "page as path param",
      "No query because GET has no inputs"
    ],
    "correctIndex": 0,
    "explanation": "Query targets serialise values into the URL; server coercion restores numbers.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Given server returns c.json({ error: 'unsaved' }, 422). hc res.ok and typed reading?",
    "options": [
      "res.ok true because JSON parsed",
      "hc throws automatically",
      "Status hidden from client",
      "res.ok is false; read error shape from response per narrowed types"
    ],
    "correctIndex": 3,
    "explanation": "Fetch semantics: ok reflects 2xx; RPC types distinguish success/error bodies.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Given chained app: export const route = new Hono().get('/a', ...).post('/b', ...); export type RouteType = typeof route. hc<RouteType> targets?",
    "options": [
      "Only the last route /b",
      "Neither without OpenAPI",
      "Both /a and /b with their inferred contracts",
      "Only routes with validators"
    ],
    "correctIndex": 2,
    "explanation": "typeof the chained variable captures all chained route types.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Given sub-app AppType exported and hc<SubType>('/authors'). client.$get targets sub-app routes under that base?",
    "options": [
      "No, base URL must equal server origin path exactly with /authors suffix too",
      "Yes, relative to the provided base URL at runtime",
      "It ignores baseUrl",
      "It calls handlers in-process"
    ],
    "correctIndex": 1,
    "explanation": "The client resolves route paths against the base URL you pass to hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "sub-apps"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Given testClient(app).items.$post({ json: { name: 'x' } }) in Vitest. It executes?",
    "options": [
      "In-process via app.request machinery with typed signatures",
      "Over real HTTP to localhost:3000",
      "By calling handler functions directly bypassing middleware",
      "Only if app.listen ran"
    ],
    "correctIndex": 0,
    "explanation": "testClient dispatches through the app in-process like hc but without network.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Given chained routes NOT used with testClient (separate app.get calls). Expected DX?",
    "options": [
      "Runtime routes break",
      "Perfect inference anyway",
      "testClient throws",
      "Weaker/no route typing in the test client despite runtime working"
    ],
    "correctIndex": 3,
    "explanation": "testClient inference relies on chained declarations; runtime dispatch still works.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Given handler: const auth = c.req.header('Authorization'); if (!auth) return c.json({error:'x'},401). Missing header yields?",
    "options": [
      "200 echo",
      "500",
      "401 JSON {\"error\":\"x\"}",
      "Redirect"
    ],
    "correctIndex": 2,
    "explanation": "Manual header checks commonly return explicit error Responses.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "authentication",
      "handlers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Given secureHeaders() applied globally. A normal GET response gains headers such as?",
    "options": [
      "Set-Cookie session automatically",
      "X-Content-Type-Options (nosniff) and related hardening headers",
      "Authorization echo",
      "ETag only"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders stamps a bundle of protective response headers by default.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Given bodyLimit({ maxSize: 1024 }) and a 2KB POST body. Result?",
    "options": [
      "Rejected (413-style) before handler consumes the oversized body",
      "Handler receives full body",
      "Body truncated silently to 1024",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit enforces a max request size gate.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Given etag() and handler GET returning same body with client If-None-Match matching. Result?",
    "options": [
      "200 full body always",
      "404",
      "401",
      "304 Not Modified with no body"
    ],
    "correctIndex": 3,
    "explanation": "Matching etags let the middleware/caches answer 304.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Given compress() and client Accept-Encoding: gzip on a compressible text response. Wire body?",
    "options": [
      "Plain text always",
      "JSON array of byte numbers",
      "Gzip-encoded bytes with Content-Encoding: gzip (runtime permitting)",
      "Encrypted TLS record"
    ],
    "correctIndex": 2,
    "explanation": "Compression middleware encodes responses the client accepts.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Given logger() without other middleware and GET / -> 200. Console line includes?",
    "options": [
      "JWT payload",
      "Method, path and status (wording varies)",
      "Request body always",
      "Stack trace"
    ],
    "correctIndex": 1,
    "explanation": "The logger prints request summaries, not bodies/secrets by default.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Given timing() middleware. Debug clients can inspect?",
    "options": [
      "Server-Timing header entries for measured segments",
      "c.var timings object only",
      "Database timings",
      "Client performance.now"
    ],
    "correctIndex": 0,
    "explanation": "timing() surfaces durations via Server-Timing response headers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Given contextStorage() used and a helper later calls storage.getStore() inside request handling. It returns?",
    "options": [
      "All contexts globally",
      "undefined outside handlers by design",
      "c.env",
      "The current request Context"
    ],
    "correctIndex": 3,
    "explanation": "Context storage exposes the active per-request Context to deeper helpers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Given setCookie with sameSite: 'Lax', secure: true, httpOnly: true. Browser sends cookie?",
    "options": [
      "On every cross-site POST xhr without conditions",
      "Only in fetch init",
      "On same-site/top-level GET navigations over HTTPS, hidden from JS",
      "Never because httpOnly blocks sending"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly hides from JS but not from sending; Secure/Lax govern transport/site conditions.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Given deleteCookie(c, 'sid') in a logout handler. Response?",
    "options": [
      "Removes server-side session data automatically",
      "Set-Cookie expiring 'sid' (empty/expired) for the matching path/options",
      "Deletes all cookies",
      "Returns 204 always"
    ],
    "correctIndex": 1,
    "explanation": "deleteCookie emits an expired cookie; server session invalidation is separate logic.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Given streamText writing 'one' then awaiting a second write after client abort. Executor should?",
    "options": [
      "Stop/abort work on signal; writes to a closed stream fail and cleanup runs",
      "Keep generating forever",
      "Throw to crash the server",
      "Buffer unboundedly in memory"
    ],
    "correctIndex": 0,
    "explanation": "Respecting abort signals prevents leaked timers/work for departed clients.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Given SSE endpoint with last-event-id support. A reconnecting client sends Last-Event-ID and server should?",
    "options": [
      "Ignore reconnects always",
      "Send a full HTML page",
      "Close with 500",
      "Resume from missed ids / replay according to app logic using the header"
    ],
    "correctIndex": 3,
    "explanation": "SSE resume semantics are app-defined; helpers expose ids so servers can replay missed events.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Given Bun.serve({ fetch: app.fetch, port: 3000 }) equivalent setup. Bun calls?",
    "options": [
      "Express middleware",
      "@hono/node-server serve",
      "app.fetch per request like other fetch runtimes",
      "app.listen()"
    ],
    "correctIndex": 2,
    "explanation": "Bun's server accepts fetch handlers directly.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Given Deno.serve(app.fetch). Deno equivalent to Node adapter serve() is?",
    "options": [
      "@hono/node-server required",
      "Deno.serve is built in; no node adapter needed",
      "wrangler dev",
      "Express app.listen"
    ],
    "correctIndex": 1,
    "explanation": "Deno natively serves fetch handlers.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Given Node adapter getRequestListener(app) used inside overriding http.createServer. Response is written by?",
    "options": [
      "The adapter converting the fetch Response to Node's res",
      "Hono calling res.end directly in handlers",
      "The client",
      "Chromium"
    ],
    "correctIndex": 0,
    "explanation": "In Node integrations the adapter bridges fetch Response objects to http ServerResponse.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Given Cloudflare worker: handler accesses c.env.MY_SECRET. Secrets are provided as?",
    "options": [
      "process.env automatically on Workers",
      "Query parameters",
      "Cookies",
      "Bindings configured in the Worker environment, typed/asserted via Bindings generic"
    ],
    "correctIndex": 3,
    "explanation": "Workers inject configuration as env bindings distinct from Node process.env.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Given JSX component returning <p>{name}</p> rendered via c.html with name '<b>x</b>'. Output?",
    "options": [
      "Nested <b> element (raw)",
      "JSON string",
      "Escaped text &lt;b&gt;x&lt;/b&gt; inside the paragraph",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "JSX children strings are escaped by default, preventing markup injection via text.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Given c.html(html`<a href=\"${url}\">x</a>`) with url containing a double quote. html helper should?",
    "options": [
      "Insert raw quote breaking attribute",
      "Escape the attribute interpolation so it cannot break out of the attribute",
      "URL-encode everything to %22 necessarily",
      "Throw"
    ],
    "correctIndex": 1,
    "explanation": "The html tagged template escapes interpolations appropriate to context content.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Given handler: return c.newResponse('made', 201, { 'X-Made': '1' }). Result?",
    "options": [
      "201 body 'made' with X-Made: made header/entry '1'",
      "JSON {made}",
      "200 default ignoring args",
      "Redirect"
    ],
    "correctIndex": 0,
    "explanation": "newResponse constructs a Response with explicit body/status/headers.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Given HEAD request to a GET-only route (no explicit head handler). Per Hono handling?",
    "options": [
      "404 Not Found",
      "405 always",
      "POST handler runs",
      "Handled like GET with body stripped, headers/status preserved"
    ],
    "correctIndex": 3,
    "explanation": "Hono's dispatch unifies HEAD with GET and removes the body.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Given app.all('/ping', (c) => c.text('pong')). POST /ping returns?",
    "options": [
      "405 Method Not Allowed",
      "404",
      "200 'pong' (all methods matched)",
      "Only GET works"
    ],
    "correctIndex": 2,
    "explanation": "app.all matches every method for the path.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Given app.on(['PUT','PATCH'], '/doc', h). DELETE /doc returns?",
    "options": [
      "h runs for DELETE",
      "404 (no match for DELETE unless another route exists)",
      "405 from Hono by default for every mismatch",
      "Redirect"
    ],
    "correctIndex": 1,
    "explanation": "Method+path matching: unmatched method/path combos fall through to notFound handling.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Given two validators in sequence zValidator('query',...) then zValidator('json',...) on POST. Both pass then?",
    "options": [
      "Handler runs and reads both via c.req.valid('query') and valid('json')",
      "Second replaces first storage",
      "Only one target allowed per route",
      "Handler blocked"
    ],
    "correctIndex": 0,
    "explanation": "Multiple validators can guard different targets; results coexist by target key.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Given valid('param') after zValidator('param', z.object({ id: z.coerce.number() })) with /items/9. Handler id is?",
    "options": [
      "string '9' runtime",
      "undefined",
      "NaN because params are strings",
      "number 9 typed"
    ],
    "correctIndex": 3,
    "explanation": "Coercion in param schemas produces typed numbers in valid results.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Given form POST with zValidator('form', ...) test via app.request using FormData body. Content-Type auto?",
    "options": [
      "Must manually set it to application/json",
      "app.request forbids FormData",
      "multipart/form-data set by the FormData body in fetch init",
      "Treated as query"
    ],
    "correctIndex": 2,
    "explanation": "FormData bodies carry their own multipart content type in fetch semantics.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Given onError receives HTTPException(404) thrown in handler. Typical custom formatting uses?",
    "options": [
      "err.c.json (exception has no Context)",
      "err.getResponse() or err.status/message to craft the body",
      "process.exit(1)",
      "next()"
    ],
    "correctIndex": 1,
    "explanation": "HTTPException exposes status/message/getResponse for error handlers.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Given middleware catches its own downstream error: try { await next() } catch { return 502 }. Client gets?",
    "options": [
      "502 from middleware; global onError not invoked for that error",
      "Always onError 500",
      "Downstream body plus 502",
      "Crash"
    ],
    "correctIndex": 0,
    "explanation": "Local try/catch around next() intercepts propagation.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Given notFound handler itself throws. Result?",
    "options": [
      "Infinite notFound loop",
      "404 text guaranteed",
      "Server crash",
      "Escalates to error handling (onError/default 500) rather than looping notFound"
    ],
    "correctIndex": 3,
    "explanation": "Errors thrown by notFound go through error handling, not re-dispatch to notFound.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Given cors origin function returns undefined for an origin. Preflight/actual response?",
    "options": [
      "'*' fallback automatically",
      "Origin reflected anyway",
      "No allow-origin echoed for that origin; browser blocks cross-origin read",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Origin callbacks control reflection; non-allowed origins get no CORS permission.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Given Authorization header 'Bearer' with no token to bearerAuth. Result?",
    "options": [
      "200 anonymous pass",
      "401 (missing/invalid credential format)",
      "Handler runs with empty user",
      "400 always"
    ],
    "correctIndex": 1,
    "explanation": "Malformed/absent bearer credentials fail authentication.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Given sign({ sub: '42' }, secret, 'HS256') from hono/jwt then jwt middleware with same secret. Handler c.get('jwtPayload').sub is?",
    "options": [
      "'42'",
      "undefined",
      "The secret",
      "A promise that never resolves"
    ],
    "correctIndex": 0,
    "explanation": "sign/verify round-trip preserves claims for handlers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Given decode(token) from hono/jwt on a tampered token. decode gives?",
    "options": [
      "Verified claims guaranteed",
      "Error always separating tamper",
      "The secret",
      "Payload without signature verification-trust only after verify()"
    ],
    "correctIndex": 3,
    "explanation": "decode parses without trusting; verify must gate acceptance.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Given createMiddleware<{ Variables: { user: User } }>(async (c, next) => {...}) factory usage goal is?",
    "options": [
      "Creating routes automatically",
      "Signing JWTs",
      "Reusable middleware with typed c.var for apps declaring that Variables shape",
      "Serving static files"
    ],
    "correctIndex": 2,
    "explanation": "Factories package typed middleware that composes with matching app generics.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Given app.use(logger(), etag()) order swapped vs etag(), logger(). Functional difference?",
    "options": [
      "Routes register differently",
      "Mostly logging/composition nuances; both wrap handlers, order affects header/log interplay not routing",
      "ETag stops working if second",
      "Logger becomes a handler"
    ],
    "correctIndex": 1,
    "explanation": "Middleware order matters for wrapping semantics, but both still apply around handlers.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Given a sub-app mounted at /v1 with its own middleware via subApp.use(...). Requests to /v1/... get?",
    "options": [
      "Sub-app middleware runs for its routes (scoped by mount/app)",
      "Global app middleware skipped entirely",
      "Middleware is lost on mount",
      "Only root routes have middleware"
    ],
    "correctIndex": 0,
    "explanation": "Sub-apps retain their middleware/handlers under the mount prefix alongside global ones.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Given composed app export type AppType = typeof app where app = root.route('/a', aApp).route('/b', bApp) chained. hc sees?",
    "options": [
      "Only root's own routes",
      "No mounted routes",
      "Only the last mount",
      "Union of mounted routes from both chained mounts"
    ],
    "correctIndex": 3,
    "explanation": "Chaining app.route() on the instance preserves mounted route types in typeof.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What does the html helper from hono/html provide?",
    "options": [
      "A full JSX runtime alias",
      "A CSS preprocessor",
      "A tagged-template helper that safely builds HTML strings (escaping interpolated values) for c.html responses",
      "A database templating engine"
    ],
    "correctIndex": 2,
    "explanation": "html`...` composes markup strings with escaping, useful for small server-rendered fragments.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Can Hono render JSX on the server?",
    "options": [
      "No, JSX is client-only in Hono",
      "Yes, with the JSX runtime (hono/jsx) producing HTML responses without a separate view engine",
      "Only via React DOM server",
      "Only with Next.js"
    ],
    "correctIndex": 1,
    "explanation": "Hono ships its own JSX support for server rendering, independent of React.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What is the purpose of hono/jsx/dom bindings where used?",
    "options": [
      "Client-side rendering/DOM updates for Hono JSX in certain setups",
      "Server routing",
      "JWT signing",
      "Database access"
    ],
    "correctIndex": 0,
    "explanation": "Hono provides JSX runtimes for both server HTML output and DOM-oriented usage in supported environments.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "ecosystem"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What does c.newResponse(body, status|init) give you?",
    "options": [
      "A new Hono app instance",
      "A cloned request",
      "A cookie jar",
      "A lower-level Response constructor on the Context when helpers like c.json are not enough"
    ],
    "correctIndex": 3,
    "explanation": "newResponse lets you set body/status/headers directly while respecting headers/status preset on the Context.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "How do preset headers interact with c.json()/c.text()?",
    "options": [
      "Helpers always discard preset headers",
      "Presets create a second response",
      "Headers/status set via c.header()/c.status() before the helper are merged into the produced Response",
      "Only c.redirect honours presets"
    ],
    "correctIndex": 2,
    "explanation": "Context accumulates status/headers, and response helpers apply them unless overridden by their arguments.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What does c.status(code) do?",
    "options": [
      "Throws an HTTPException immediately",
      "Sets the default status for the next response helper call on this Context",
      "Changes the request method",
      "Sets a cookie"
    ],
    "correctIndex": 1,
    "explanation": "c.status presets the status used by subsequent c.json/c.text calls.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "How can middleware set a header on every response efficiently?",
    "options": [
      "Call c.header('X-Name', ...) before next(), or append to c.res.headers after await next()",
      "Register a route for the header",
      "Mutate the Request object",
      "Use app.onError only"
    ],
    "correctIndex": 0,
    "explanation": "Both pre-next Context headers and post-next c.res edits are standard patterns for response-wide headers.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What does app.all(path, handler) register?",
    "options": [
      "All paths for one method",
      "Static file serving",
      "WebSocket routes only",
      "The handler for every HTTP method on that path"
    ],
    "correctIndex": 3,
    "explanation": "app.all matches any method, useful for health checks or catch-alls, though narrower methods are usually clearer.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What does app.on(['GET','POST'], path, handler) provide?",
    "options": [
      "A chainable WebSocket server",
      "Middleware ordering control",
      "Registration of the same handler for a chosen set of methods",
      "A static folder"
    ],
    "correctIndex": 2,
    "explanation": "app.on accepts an array of methods when one handler should serve several verbs.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Why might a GET route also answer HEAD requests?",
    "options": [
      "HEAD is aliased to POST",
      "Hono converts HEAD handling so headers/status mirror GET without a body",
      "Browsers send HEAD for POST",
      "HEAD always returns 404 otherwise"
    ],
    "correctIndex": 1,
    "explanation": "Per Hono guidance, HEAD is handled via the GET pipeline with the body stripped, matching HTTP expectations.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What does the preview/proxy helper family in Hono ecosystem commonly need care about?",
    "options": [
      "Forwarding method/headers/body faithfully and not leaking internal headers",
      "JWT algorithms",
      "Route parameter types",
      "Cookie parsing only"
    ],
    "correctIndex": 0,
    "explanation": "Proxy helpers are ecosystem utilities; correct forwarding of headers/body and error mapping matters most.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What are Hono Stacks?",
    "options": [
      "A Docker deployment preset",
      "A CSS framework",
      "A database stack",
      "The recommended combination of Hono + a validator (e.g. Zod) + RPC client for type-safe full-stack APIs"
    ],
    "correctIndex": 3,
    "explanation": "The docs describe the Hono Stack as Hono server, validator middleware, and hc client sharing AppType.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "rpc-client"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Why is server code often kept separate from client type imports in RPC monorepos?",
    "options": [
      "Types create runtime servers",
      "Clients need handler source at runtime",
      "To avoid shipping server runtime code into client bundles while importing only types",
      "Importing types always pulls dependencies"
    ],
    "correctIndex": 2,
    "explanation": "import type { AppType } is erased at compile time, so clients get inference without server code.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What happens at runtime if a client calls an RPC route that no longer exists on the server?",
    "options": [
      "The compiler prevents the request at runtime",
      "It receives a normal HTTP error Response (e.g. 404); type safety is compile-time, not a runtime guarantee",
      "hc throws a type error",
      "Hono auto-creates the route"
    ],
    "correctIndex": 1,
    "explanation": "AppType only aligns compile-time signatures; mismatched deployments still fail as ordinary HTTP errors.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "How does Hono's validator integration avoid locking you to Zod?",
    "options": [
      "It supports Standard Schema validators, and a built-in validator() escape hatch for custom logic",
      "Every validator must be Zod",
      "Validation is built into routing only",
      "Only manual checks are allowed"
    ],
    "correctIndex": 0,
    "explanation": "Standard Schema support lets Zod/Valibot/ArkType etc. share middleware, with validator() for bespoke rules.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What is a common use for validator('param', ...) manual validation?",
    "options": [
      "Validating response JSON",
      "Signing cookies",
      "Compressing bodies",
      "Checking/normalising path params (e.g. numeric IDs) before the handler reads them via c.req.valid('param')"
    ],
    "correctIndex": 3,
    "explanation": "Manual validators can transform or reject any target, including params, beyond schema-library defaults.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What are the trade-offs of validating on the server even with a typed RPC client?",
    "options": [
      "Typed clients make server validation redundant",
      "Validators only improve DX",
      "Server validation is still required: clients can be bypassed, so server must not trust inputs",
      "Validation slows every request equally"
    ],
    "correctIndex": 2,
    "explanation": "Types help honest clients but attackers send raw HTTP; server-side validation remains the security boundary.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "How does jwt middleware read tokens from cookies when configured?",
    "options": [
      "It always reads a 'token' cookie",
      "With the cookie option naming the cookie that carries the JWT",
      "Cookies cannot carry JWTs in Hono",
      "It reads the query string instead"
    ],
    "correctIndex": 1,
    "explanation": "jwt({ secret, cookie: 'session' }) verifies the named cookie in addition to/alongside header strategies per docs.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "What should happen to jwtPayload typing in handlers using jwt middleware?",
    "options": [
      "Declare Variables with jwtPayload so c.get('jwtPayload') is typed (middleware supplies its own generic helper)",
      "Payloads are always any",
      "Handlers must decode the header manually",
      "Typing requires casting Context to any"
    ],
    "correctIndex": 0,
    "explanation": "jwt middleware can be given a Variables shape so downstream code reads payload claims safely.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "typescript"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "How are token expiry (exp) and issuer (iss) typically handled by jwt middleware?",
    "options": [
      "Expiry is only informational",
      "Middleware refreshes tokens automatically",
      "Claims are never checked",
      "Verification checks signature and configured claims such as exp; expired tokens are rejected"
    ],
    "correctIndex": 3,
    "explanation": "verify/jwt middleware enforce exp (and other configured checks); expired/invalid tokens get 401-style rejection.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What does bearerAuth's verify callback receive and return?",
    "options": [
      "A password hash only",
      "The full Request body",
      "It receives the extracted token (and Context); returning true allows, false yields 401",
      "A JWT secret"
    ],
    "correctIndex": 2,
    "explanation": "The callback decides validity, enabling DB/session checks beyond simple shared-token comparison.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What status does failed basicAuth/bearerAuth typically return?",
    "options": [
      "403 Forbidden always",
      "401 Unauthorized (with WWW-Authenticate where applicable)",
      "500 Server Error",
      "302 Redirect"
    ],
    "correctIndex": 1,
    "explanation": "Auth middleware rejects unauthenticated requests with 401; authorisation failures are a separate concern (403).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "How is authentication different from authorisation in a Hono API?",
    "options": [
      "Authentication verifies identity; authorisation (often handler/middleware logic) decides permitted actions",
      "They are identical in Hono",
      "Authorisation is done by CORS",
      "Authentication sets cookies only"
    ],
    "correctIndex": 0,
    "explanation": "Verify who the caller is first (auth), then check roles/permissions per route (authz) in your own logic.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "What does cors()'s origin option accept?",
    "options": [
      "Only '*' is allowed",
      "A JWT secret",
      "A file path",
      "A string, array of origins, or function deciding the allowed origin(s) per request"
    ],
    "correctIndex": 3,
    "explanation": "Flexible origin options let apps echo trusted origins, especially when credentials are enabled.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What headers does a CORS preflight response need?",
    "options": [
      "Set-Cookie only",
      "Server-Timing",
      "Access-Control-Allow-Origin/Methods/Headers (and credentials/max-age when configured)",
      "ETag"
    ],
    "correctIndex": 2,
    "explanation": "Preflight answers tell the browser which cross-origin request shapes are permitted.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "What is csrf protection concerned with in relation to cookies?",
    "options": [
      "Compressing HTML forms",
      "Ensuring state-changing cookie-authenticated requests carry a token/origin check attackers cannot forge",
      "Signing JWTs",
      "Setting SameSite=None automatically"
    ],
    "correctIndex": 1,
    "explanation": "Cookie sessions need CSRF defences (tokens and/or SameSite/origin checks) because browsers attach cookies automatically.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "What does prettyJSON middleware do?",
    "options": [
      "Pretty-prints JSON responses with indentation for human readability",
      "Minifies JSON aggressively",
      "Validates schemas",
      "Sets secure headers"
    ],
    "correctIndex": 0,
    "explanation": "prettyJSON() opts responses into indented JSON, handy in development.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What is the language middleware/helper concerned with?",
    "options": [
      "Translating route paths",
      "Detecting programming languages in files",
      "JWT locales",
      "Detecting the preferred language from headers/cookies for localisation"
    ],
    "correctIndex": 3,
    "explanation": "Hono ecosystem helpers can negotiate language so handlers/apps localise responses.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "How does Deno serve a Hono app idiomatically?",
    "options": [
      "Via @hono/node-server required",
      "Only through Express",
      "With Deno.serve(app.fetch) or the app exported as a fetch handler for Deno.serve",
      "Deno cannot run Hono"
    ],
    "correctIndex": 2,
    "explanation": "Deno implements fetch APIs, so its built-in server accepts Hono's fetch handler directly.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "How does Bun serve a Hono app idiomatically?",
    "options": [
      "Only via Node adapter",
      "By exporting the app/fetch handler to Bun.serve (or Bun's HTTP server integration)",
      "Bun has no HTTP server",
      "Must use Cloudflare wrangler"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve accepts a fetch function, matching Hono's Web Standards handler shape.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What adapter story covers AWS Lambda / Vercel-style deployments?",
    "options": [
      "Official/community adapters translate platform events to fetch Request/Response for the same app",
      "Hono only runs on Workers",
      "Each platform needs rewritten handlers",
      "Lambda requires Express"
    ],
    "correctIndex": 0,
    "explanation": "Adapters (hono/aws-lambda, vercel helpers etc.) bridge event formats while handlers stay fetch-based.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "What does streamText help build compared to stream?",
    "options": [
      "Binary file downloads only",
      "WebSocket frames",
      "JSON responses",
      "Text chunk responses with a simpler writeText API over a ReadableStream"
    ],
    "correctIndex": 3,
    "explanation": "streamText(c, executor) is a convenience wrapper for text-oriented streaming responses.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Why add a heartbeat to long-lived SSE streams?",
    "options": [
      "To sign events",
      "To compress events",
      "To keep proxies/clients from timing out idle connections and to detect dead peers",
      "To authenticate clients"
    ],
    "correctIndex": 2,
    "explanation": "Periodic SSE comments/events keep connections alive through intermediaries and surface disconnects.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "How should handlers clean up SSE/stream subscribers on disconnect?",
    "options": [
      "Streams clean themselves in all runtimes",
      "Listen for abort/onAbort (or stream onAbort) to stop timers and unsubscribe workers",
      "Throwing is the cleanup mechanism",
      "Restart the app per client"
    ],
    "correctIndex": 1,
    "explanation": "Stream helpers expose abort signals so generators unsubscribe and clear intervals when clients leave.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "What does cache middleware (built-in) typically cache?",
    "options": [
      "Responses for cacheable requests per its cacheName/directives, often with Cache API storage",
      "Request bodies only",
      "Route definitions",
      "JWT secrets"
    ],
    "correctIndex": 0,
    "explanation": "The cache middleware leverages runtime cache storage for repeatable GET responses in supported environments.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "What is a risk of compressing already-compressed or tiny responses?",
    "options": [
      "Compression always reduces size",
      "Small bodies grow unboundedly",
      "Compression breaks HTTP",
      "CPU overhead and possible expansion with little benefit; middleware/runtimes have thresholds/conditions"
    ],
    "correctIndex": 3,
    "explanation": "Compression trades CPU for bytes; encoders typically skip very small/already-encoded bodies.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "How does etag help with bandwidth on repeat GETs?",
    "options": [
      "It hashes passwords",
      "It sets cookies",
      "Clients resend If-None-Match; unchanged resources return 304 with no body",
      "It signs URLs"
    ],
    "correctIndex": 2,
    "explanation": "ETags let caches/proxies revalidate cheaply instead of transferring the full representation.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What does serveStatic-style helpers provided by adapters do?",
    "options": [
      "Compile TypeScript routes",
      "Serve files from the platform filesystem/blob storage with correct content types",
      "Validate JSON schemas",
      "Manage JWT sessions"
    ],
    "correctIndex": 1,
    "explanation": "Adapter static helpers map URLs to platform assets, unlike Workers assets configuration in some deployments.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What is the main difference between app.fetch and app.request?",
    "options": [
      "app.fetch is the runtime entry point; app.request is a convenience for tests that builds a Request for you",
      "app.request opens a TCP port",
      "app.fetch only works in browsers",
      "They are unrelated APIs"
    ],
    "correctIndex": 0,
    "explanation": "Both dispatch in-process; app.request accepts path/init sugar and optional env for testing.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "handlers"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "How do you pass custom headers in an app.request call?",
    "options": [
      "As a third positional string",
      "Only via real sockets",
      "Through c.set before dispatch",
      "Via the init argument, e.g. app.request('/x', { headers: { Authorization: 'Bearer t' } })"
    ],
    "correctIndex": 3,
    "explanation": "app.request mirrors fetch's init, so headers/method/body are supplied like a fetch call.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "What is testClient's typing prerequisite, repeated for emphasis?",
    "options": [
      "Routes must be in separate files",
      "A running server is required",
      "Routes defined by chaining on the Hono instance so typeof flows into the test client",
      "No chaining is needed if tests are JS"
    ],
    "correctIndex": 2,
    "explanation": "testClient (like hc) infers from chained definitions; separately registered routes lose some inference.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What does an HTTPException's cause/message customisation enable in onError?",
    "options": [
      "Automatic retries",
      "Logging the root cause while returning a safe client-facing message/status",
      "Cookie deletion",
      "Route regeneration"
    ],
    "correctIndex": 1,
    "explanation": "Exceptions can carry cause for observability; onError decides what clients see.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "How should a handler signal 'resource not found' idiomatically besides a 404 JSON return?",
    "options": [
      "Return c.json(..., 404) for RPC shape control, or throw HTTPException(404) handled consistently",
      "Return c.text('') with 200",
      "Call next() repeatedly",
      "Redirect to /404 always"
    ],
    "correctIndex": 0,
    "explanation": "Either style works; explicit c.json 404s integrate cleanly with RPC client narrowing.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "What form target validation is useful for multipart/urlencoded submissions?",
    "options": [
      "query target for bodies",
      "param target for files",
      "header target",
      "validator('form', ...) / zValidator('form', ...) reading form fields via c.req.valid('form')"
    ],
    "correctIndex": 3,
    "explanation": "Form targets parse submitted fields distinctly from query strings and JSON bodies.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "How can an hc client send auth headers per call?",
    "options": [
      "Auth can only be set by editing server code",
      "hc injects cookies automatically",
      "Pass fetch options/headers when constructing hc or per request options supported by the client",
      "Headers are part of AppType runtime"
    ],
    "correctIndex": 2,
    "explanation": "hc is fetch-based; callers supply headers through its options just like fetch.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "What does the Env generic's Bindings shape customise?",
    "options": [
      "Route paths",
      "The type of c.env (secrets, KV, DB, durable objects...) injected by the runtime",
      "Response JSON",
      "Middleware order"
    ],
    "correctIndex": 1,
    "explanation": "Bindings typing makes platform services discoverable and checked in handlers.",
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
    "question": "Can a handler be async and return a streamed response?",
    "options": [
      "Yes, many streaming helpers are async executors producing a Response immediately",
      "No, streams must be synchronous",
      "Async handlers cannot return Responses",
      "Streaming forbids middleware"
    ],
    "correctIndex": 0,
    "explanation": "Async executors run while the Response body streams to the client.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "handlers",
      "streaming"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "What does strict routing pattern syntax for regex segments support conceptually?",
    "options": [
      "SQL LIKE patterns",
      "Glob only",
      "Query-string patterns",
      "Constrained params such as /posts/:id{\\d+} matched only when the segment fits the pattern"
    ],
    "correctIndex": 3,
    "explanation": "Hono route patterns can constrain parameters (router-dependent support), with SmartRouter helping feature coverage.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "How does TypeScript infer path param names for c.req.param?",
    "options": [
      "Params are always string-indexed",
      "Names come from handler comments",
      "Literal param names from the registered path pattern flow into param() completions/types",
      "Inference needs a schema file"
    ],
    "correctIndex": 2,
    "explanation": "Hono's generics extract ':name' segments so param('name') is checked against the route pattern.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "What does createFactory<App>() from hono/factory typically return?",
    "options": [
      "A new HTTP server",
      "Pre-bound createMiddleware/createHandlers helpers sharing the app's generics",
      "A router implementation",
      "A JWT signer"
    ],
    "correctIndex": 1,
    "explanation": "Factories let libraries/authors export typed middleware/handlers consistent with an app's Env.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Given: app.get('/echo/:word', (c) => c.text(c.req.param('word'))); GET /echo/hono returns?",
    "options": [
      "Body 'hono' status 200",
      "Body 'echo'",
      "JSON {\"word\":\"hono\"}",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "param('word') captures the segment into a text response.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Given: const { word } = c.req.param(); for route /echo/:word/:n GET /echo/a/3. Object is?",
    "options": [
      "{\"word\":\"a\"} only",
      "['a','3']",
      "undefined without keys",
      "{\"word\":\"a\",\"n\":\"3\"}"
    ],
    "correctIndex": 3,
    "explanation": "param() with no argument returns all captured params as an object.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Given middleware sets header before next() and handler returns c.redirect('/x'). Header preset?",
    "options": [
      "Discarded because redirect builds fresh response ignoring context",
      "Added to request instead",
      "Still applied to the redirect response unless overridden",
      "Causes duplicate Location"
    ],
    "correctIndex": 2,
    "explanation": "Context-preset headers merge into helper responses including redirects.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Given: app.use(async (c,next)=>{ await next(); if (c.res.status===200) c.res.headers.append('X-Good','1') }). Handler 404 via c.json(...,404). X-Good?",
    "options": [
      "Present because next() completed",
      "Absent because status is not 200",
      "Replaces status to 200",
      "Present on request"
    ],
    "correctIndex": 1,
    "explanation": "Post-next logic can branch on final c.res.status.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Given: handler returns next() after an earlier middleware responded? Actually upstream middleware already returned short-circuit. Handler runs?",
    "options": [
      "No, short-circuit prevents downstream handlers",
      "Yes, next() in handler re-enters",
      "Only if handler is GET",
      "Twice"
    ],
    "correctIndex": 0,
    "explanation": "Once upstream returns a Response without next(), downstream never runs.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Given route '/items/:id{[0-9]+}' (regex-constrained, on supporting router) request /items/abc. Result?",
    "options": [
      "Matches with id='abc'",
      "Matches with id undefined",
      "500 pattern error",
      "No match (falls to 404/other routes) because 'abc' violates the pattern"
    ],
    "correctIndex": 3,
    "explanation": "Constrained patterns must satisfy the constraint segment to match.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Given SmartRouter fallback situation: pattern feature unsupported by RegExpRouter initially. SmartRouter?",
    "options": [
      "Rejects the app at startup",
      "Strips the constraint silently",
      "Selects a router supporting the pattern (e.g. LinearRouter) so routes work",
      "Always crashes"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter tries routers so all supported patterns remain usable.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Given: app.get('/dup', h1); app.get('/dup', h2); h1 calls await next() and returns nothing else. Serving handler?",
    "options": [
      "h1's undefined response sent",
      "h2 runs after h1 yields via next(), its response wins",
      "Both bodies concatenated",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Calling next() from a handler continues to the next matching handler.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Given async handler awaiting a DB call then c.json(data). Concurrent requests share Context variables?",
    "options": [
      "No, each request has its own Context/variables",
      "Yes, c.var is global",
      "Only if middleware sets them",
      "Async merges contexts"
    ],
    "correctIndex": 0,
    "explanation": "Contexts are per-request, so concurrent awaits cannot cross-contaminate variables.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Given c.set('n', 1) request A, handler for request B reads c.get('n') without setting. Result?",
    "options": [
      "1 leaked from A",
      "Throws",
      "'n' string",
      "undefined for B (request-scoped storage)"
    ],
    "correctIndex": 3,
    "explanation": "Variables live on the per-request Context only.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Given header case: client sends 'x-custom: v', handler c.req.header('X-Custom'). Result?",
    "options": [
      "undefined because case must match exactly",
      "Error",
      "'v' (header names are case-insensitive)",
      "Object of headers"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers normalise names case-insensitively.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Given c.req.header('Missing') absent. Result?",
    "options": [
      "Empty string '' guaranteed",
      "undefined",
      "null",
      "Throw"
    ],
    "correctIndex": 1,
    "explanation": "Absent headers read back as undefined via HonoRequest.header.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Given POST with body consumed by await c.req.json() in middleware, handler also awaits c.req.json(). Expect?",
    "options": [
      "Second read likely fails/empty because streams consume once; cache/validate instead",
      "Both get fresh parsed copies automatically",
      "Hono clones bodies by default always",
      "Handler gets query copy"
    ],
    "correctIndex": 0,
    "explanation": "Request bodies are single-consumption streams; validators/middleware should stash parsed results.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Given zValidator('json', schema) before a manual await c.req.json() in handler. Recommended handler read is?",
    "options": [
      "c.req.json() again (always safe)",
      "c.req.raw.text() again",
      "c.env.body",
      "c.req.valid('json') typed result rather than re-parsing"
    ],
    "correctIndex": 3,
    "explanation": "Validators store parsed input; valid() avoids re-reading consumed streams.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Given validator('header', (v,c)=> v['x-token'] ? v : c.json({error:'no token'},401)). Missing header yields?",
    "options": [
      "200 with empty headers",
      "Handler runs with undefined",
      "401 JSON from validator; handler skipped",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Header-target manual validators gate handlers like other targets.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Given cookie target validator checking a session cookie presence. c.req.valid('cookie') contains?",
    "options": [
      "Set-Cookie response headers",
      "Parsed cookies object for the handler after validation",
      "Query params",
      "JWT payload automatically"
    ],
    "correctIndex": 1,
    "explanation": "Cookie validators parse the Cookie header into a target value.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Given schema z.object({ age: z.number().int() }) for query ?age=30 without coerce. Validation?",
    "options": [
      "Fails (query values are strings) unless schema coerces/parses",
      "Passes with number automatically",
      "Passes with string typed as number (unsafe)",
      "Skipped for query"
    ],
    "correctIndex": 0,
    "explanation": "Query strings arrive as strings; use z.coerce.number() when numbers are intended.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Given Standard Schema validator from Valibot used via hono validator helper. Handler read pattern?",
    "options": [
      "A new API per library",
      "valibot-specific c.req.parse()",
      "No typing",
      "Same c.req.valid(target) pattern as other validators"
    ],
    "correctIndex": 3,
    "explanation": "Standard Schema uniformity means one Hono-facing integration pattern.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Given hc client POST with { json: { name: 123 } } where schema expects string name. Compile-time result?",
    "options": [
      "Runtime converts to string silently",
      "Client sends query instead",
      "Type error on the client call (and server would 400 if bypassed)",
      "No checking anywhere"
    ],
    "correctIndex": 2,
    "explanation": "RPC inference checks argument types against the schema at compile time.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Given hc GET client call with param: client.users[':id'].$get({ param: { id: '5' } }) conceptually targets?",
    "options": [
      "GET /users/:id literal",
      "GET /users/5 (path param substituted)",
      "Query ?id=5",
      "JSON body {id:'5'}"
    ],
    "correctIndex": 1,
    "explanation": "RPC clients encode param arguments into the URL path segments.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Given server handler returns c.json({ id: '1' }, 201) only. hc typed success branch for 200?",
    "options": [
      "No 200 success shape; inference specialises the 201 response",
      "200 shape exists by default",
      "201 treated as error (ok=false semantics aside)",
      "Success type is any"
    ],
    "correctIndex": 0,
    "explanation": "Status-specific c.json returns feed hc's discriminated response typing.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Given monorepo client tsconfig strict:false while server strict:true. RPC guidance impact?",
    "options": [
      "No effect whatsoever",
      "Runtime server rejects client",
      "Types become any intentionally safe",
      "Type inference may degrade/mismatch; strict on both sides is recommended"
    ],
    "correctIndex": 3,
    "explanation": "Strictness differences weaken literal inference across packages.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Given import type { AppType } from '../../server' in a client bundle build. Server handler code included?",
    "options": [
      "Yes, whole server bundled",
      "Only routes bundled",
      "No, type-only imports are erased at compile time",
      "Validators run client-side from import"
    ],
    "correctIndex": 2,
    "explanation": "import type carries no runtime payload into client bundles.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Given app.request('/protected', { headers: { Authorization: 'Bearer good' } }) with jwt middleware expecting HS256 secret via env in test. Setup needs?",
    "options": [
      "Real production secret automatically",
      "Pass secret in mocked env (3rd arg) or configure middleware with test secret so verification passes",
      "A listening server",
      "Token signing in handler"
    ],
    "correctIndex": 1,
    "explanation": "Tests should inject deterministic secrets through env/middleware options.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "jwt"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Given test asserts (await app.request('/x')).status === 201 for create route. Missing Content-Type on JSON POST in that test likely causes?",
    "options": [
      "400/validation failure instead of 201, revealing test setup bug",
      "201 anyway because parsing ignores content type",
      "500 crash of runner",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Json-target parsing needs the correct header in tests as in real fetch calls.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Given testClient call returns res with ok false for a 422. Typed way to read error?",
    "options": [
      "await res.json() typed as success always",
      "Assume throw",
      "Read c.var",
      "Branch on res.ok/status then read error JSON typed by server return types"
    ],
    "correctIndex": 3,
    "explanation": "RPC union types separate success/error responses for safe narrowing.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Given fake env passed to app.request lacks KV binding handler expects (c.env.KV.get). Handler?",
    "options": [
      "Hono auto-creates KV",
      "Returns empty string",
      "Throws TypeError caught by onError/500 unless test provides stub binding",
      "Skips handler"
    ],
    "correctIndex": 2,
    "explanation": "Handlers assume bindings exist; tests must stub the env shape used.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Given error handler: app.onError((err,c)=> c.json({ message: err.message }, 500)). Handler throws HTTPException(400,'bad input')—custom handler unconditionally?",
    "options": [
      "HTTPException status always preserved through custom handler",
      "Forces 500 shape unless handler distinguishes HTTPException (respect err.status)",
      "Custom handler bypassed for HTTPException",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Custom onError must honour HTTPException itself, e.g. getResponse()/status, or it masks 4xx semantics.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Given onError: (err,c)=> err.getResponse() for HTTPException(403,{message:'No'}). Client gets?",
    "options": [
      "403 response defined by the exception",
      "500 generic",
      "200 echo",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "getResponse renders the exception's own status/body/headers.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Given thrown plain Error('db down') with default handling (no onError). Client sees?",
    "options": [
      "Error message as 200",
      "404",
      "Stack trace HTML",
      "500 response (details not safely echoed by default)"
    ],
    "correctIndex": 3,
    "explanation": "Unhandled errors become generic 500s outside custom error handlers.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Given notFound returns c.json({error:'missing'},404) and RPC client hits unknown route. Client receives?",
    "options": [
      "Compile error at runtime",
      "Thrown TypeError",
      "404 JSON readable via response (compile-time route absence aside)",
      "Redirect"
    ],
    "correctIndex": 2,
    "explanation": "Unknown URLs are runtime HTTP outcomes even under typed clients.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Given cors preflight OPTIONS with Access-Control-Request-Method: POST and cors() registered but no app.options route. Handled by?",
    "options": [
      "404 because no OPTIONS route",
      "CORS middleware short-circuiting preflight before routing",
      "POST handler runs",
      "Handler for GET runs"
    ],
    "correctIndex": 1,
    "explanation": "CORS middleware answers preflights itself for configured origins.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Given cors({ origin: ['https://a.example','https://b.example'] }) request from b.example. Allow-Origin?",
    "options": [
      "https://b.example echoed if allowed",
      "'*' always",
      "First array entry regardless of request origin",
      "Absent"
    ],
    "correctIndex": 0,
    "explanation": "Array origins reflect the matching request origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Given secureHeaders({ contentSecurityPolicy: \"default-src 'self'\" }). Response CSP header is?",
    "options": [
      "No CSP because option disables all",
      "Two conflicting CSP headers always sent",
      "Set-Cookie",
      "The configured CSP value (overriding/merging default bundle)"
    ],
    "correctIndex": 3,
    "explanation": "Per-header options customise the default secure-header bundle.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Given request with Authorization Basic base64('user:wrong') to basicAuth expecting correct password. Result?",
    "options": [
      "200",
      "403 with payload",
      "401 (verify callback false)",
      "Lockout permanent"
    ],
    "correctIndex": 2,
    "explanation": "Basic auth rejects mismatched credentials statelessly per request.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Given bearer token in a non-Authorization custom header only. bearerAuth default reads?",
    "options": [
      "Any header containing the token",
      "Authorization: Bearer by default, so custom header alone fails unless configured otherwise",
      "Cookie automatically",
      "Query token"
    ],
    "correctIndex": 1,
    "explanation": "Bearer conventions centre on the Authorization header.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Given jwt({ secret, alg: 'HS256' }) but token signed RS256 with private key. Verification?",
    "options": [
      "Fails algorithm/signature checks; do not accept alg confusion",
      "Passes because secret verifies any alg",
      "Upgrades to RS256 automatically",
      "Handler receives payload anyway"
    ],
    "correctIndex": 0,
    "explanation": "Pinning alg prevents algorithm-confusion acceptance.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Given login handler signs res token then client stores it in an httpOnly cookie via setCookie. Subsequent jwt cookie config reads?",
    "options": [
      "Query string always",
      "LocalStorage on server",
      "c.env cookie",
      "Named cookie token verified by jwt middleware when cookie option set"
    ],
    "correctIndex": 3,
    "explanation": "Cookie-based JWT flows combine setCookie at login with jwt cookie verification.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Given session cookie set without httpOnly. Risk?",
    "options": [
      "Cookie never sent by browsers",
      "Server cannot parse it",
      "JavaScript/XSS can read the cookie, weakening session theft resistance",
      "It becomes a JWT silently"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly prevents script access to session cookies as defence in depth.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Given SameSite=Strict session cookie on cross-site top-level POST callback. Browser behaviour?",
    "options": [
      "Sent always",
      "Cookie withheld on cross-site POST, flows needing it must design accordingly",
      "Blocked by Hono server",
      "Converted to Bearer"
    ],
    "correctIndex": 1,
    "explanation": "SameSite governs browser sending, a key CSRF/session design lever.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Given stream handler slow-writes chunks while middleware logger registered first. Logger duration?",
    "options": [
      "Reflects completed streamed response timing (wrap-around semantics)",
      "Logs before first chunk only with 200 guaranteed",
      "Skips streaming routes",
      "Logs each chunk separately by default"
    ],
    "correctIndex": 0,
    "explanation": "Outer middleware measures until downstream response completes.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Given ReadableStream response returned directly (new Response(stream)) from handler without helpers. Middleware post-next header edits?",
    "options": [
      "Impossible once body is a stream",
      "Requires returning c.text instead",
      "Headers frozen at handler return before middleware resumes",
      "Still possible via c.res.headers append after next() in upstream middleware"
    ],
    "correctIndex": 3,
    "explanation": "Middleware resumes after downstream returns the Response object, stream body notwithstanding.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Given fetch client disconnects mid-SSE. Server executor awaiting a long queue.pop() should?",
    "options": [
      "Keep popping indefinitely",
      "Call process.exit",
      "Race abort signal so it exits and unsubscribes instead of hanging forever",
      "Throw HTTPException to client"
    ],
    "correctIndex": 2,
    "explanation": "Abort-aware producers clean up subscriptions on disconnect.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Given new Hono().get('/a', ...).get('/b', ...) assigned to const app WITHOUT export type. hc<typeof app> base '/api'. Call paths?",
    "options": [
      "'/a' ignoring base",
      "'/api/a' and '/api/b' resolved from base plus route paths",
      "Server origin root dropped",
      "Double slashes guaranteed invalid"
    ],
    "correctIndex": 1,
    "explanation": "hc joins base URL with route paths at runtime.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Given route '/orgs/:orgId/users/:userId' handler param object keys are?",
    "options": [
      "{ orgId, userId } literal names from pattern",
      "{ org, user }",
      "{ '0':..., '1':... }",
      "Query-style naming"
    ],
    "correctIndex": 0,
    "explanation": "Multi-param patterns expose each declared name.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Given app.use('*', middleware) style global registration (where supported pattern). Scope?",
    "options": [
      "Only path '*' literally",
      "Static files only",
      "No routes",
      "All routes (catch-all pattern)"
    ],
    "correctIndex": 3,
    "explanation": "A catch-all middleware pattern applies app-wide.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Given createFactory used to export handler: const { createHandlers } = createFactory<Env>(); createHandlers(...). Benefit?",
    "options": [
      "Runtime route registration magic",
      "Automatic validation",
      "Handlers typed against Env without rebuilding app generics per file",
      "Server startup"
    ],
    "correctIndex": 2,
    "explanation": "Factories centralise Env typing for handler/middleware modules.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Given PrettyJSON plus c.json in dev. Wire body is indented JSON; production recommendation?",
    "options": [
      "Always enable pretty for APIs",
      "Omit pretty printing for compact payloads/bandwidth",
      "It validates output",
      "It compresses"
    ],
    "correctIndex": 1,
    "explanation": "Pretty JSON is a readability aid, not a production default need.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Given language negotiation helper reads Accept-Language. Handler localises from?",
    "options": [
      "Negotiated language value/parsed list provided by helper/middleware",
      "Path param implicit",
      "JWT claim always",
      "c.env always"
    ],
    "correctIndex": 0,
    "explanation": "Language helpers parse browser preferences for localisation choices.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Given Workers asset/static setup confusion: export default app only, no static handler, GET /favicon.ico. Result?",
    "options": [
      "Hono serves ./public automatically in Workers",
      "Node fs reads files",
      "Route /* auto-serves",
      "404/notFound unless Workers assets/static integration configured"
    ],
    "correctIndex": 3,
    "explanation": "Static serving is platform/adapter-specific, not core Hono magic on Workers.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "When both /users/new and /users/:id could match a request for /users/new, which handler runs?",
    "options": [
      "The :id handler, because parameters are checked first",
      "Neither handler; Hono raises a routing conflict error",
      "The static /users/new handler, because a literal segment is more specific than a parameter",
      "Whichever handler was registered second, regardless of pattern"
    ],
    "correctIndex": 2,
    "explanation": "Routers prefer the more specific static segment over a named parameter, so /users/new wins for that exact path. The :id handler still serves values such as /users/42.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What happens to values stored with c.set('key', value) when the handler finishes?",
    "options": [
      "They persist in a global map for the lifetime of the app process",
      "They are discarded with the per-request Context and are not shared with the next request",
      "They are written to a cookie automatically",
      "They are stored in the session adapter by default"
    ],
    "correctIndex": 1,
    "explanation": "Context variables live only for one request/response cycle. The next request gets a fresh Context, so c.set cannot leak data between concurrent or sequential requests.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Why should middleware that does not need the body avoid reading it with await c.req.json() or c.req.text()?",
    "options": [
      "Reading the body makes Hono switch to HTTP/2",
      "Validators refuse to run after any middleware exists",
      "It compresses the response automatically",
      "A request body stream can generally be consumed only once, so downstream handlers or validators may then see an empty or disturbed body"
    ],
    "correctIndex": 3,
    "explanation": "The raw Fetch body is a one-shot stream. Consuming it in middleware without caching can starve later validators and handlers that also need to parse the body.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Must a Hono handler be an async function?",
    "options": [
      "Yes, handlers must always return a Promise",
      "No, a synchronous handler returning a Response (for example via c.text()) is fine; async is needed only when the handler awaits something",
      "Synchronous handlers are rejected by RegExpRouter",
      "Only middleware may be synchronous"
    ],
    "correctIndex": 1,
    "explanation": "Hono handlers receive the Context and return a Response. A plain synchronous function returning c.json(...) or c.text(...) is valid; async/await is for handlers doing asynchronous work.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "How can a handler read the full request URL and the pathname separately?",
    "options": [
      "c.req.url gives the full URL and c.req.path gives the pathname",
      "c.req.rawPath() gives the URL and c.req.url gives only the query string",
      "Only c.req.query() can expose the URL",
      "The full URL is available only through c.env"
    ],
    "correctIndex": 0,
    "explanation": "HonoRequest exposes url for the complete URL (including query string) and path for the pathname portion, which is handy for logging and path checks without manual parsing.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "In a zValidator hook, what does the result argument's success property tell you?",
    "options": [
      "Whether the hook function itself threw an exception",
      "Whether the database write succeeded",
      "Whether schema parsing succeeded, so you can branch on result.data versus result.error and return a custom response",
      "Whether the client is authenticated"
    ],
    "correctIndex": 2,
    "explanation": "The hook receives the Standard Schema result: on success you get parsed data, on failure you get errors you can turn into a custom status and body instead of the default failure response.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "What is hc's $url method for on an RPC client?",
    "options": [
      "It builds the request URL for a route without sending the request, which is useful for links, redirects, or debugging",
      "It uploads a file to the server",
      "It deletes the route from the server",
      "It returns the server's OpenAPI document"
    ],
    "correctIndex": 0,
    "explanation": "$url composes the typed path (including parameters) into a URL string purely on the client. No fetch is performed, so it suits generating links or sharing a canonical address.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Why does `import type { AppType }` from the server module not pull server handler code into a client bundle?",
    "options": [
      "Type-only imports are erased at compile time, so only the type information is used and no server code is emitted",
      "appType imports are lazy-loaded from a CDN at runtime",
      "Bundlers always inline type imports as JavaScript",
      "Hono rewrites type imports into fetch calls"
    ],
    "correctIndex": 3,
    "explanation": "Type-only imports exist solely for the compiler and are erased from the emitted JavaScript. The hc client at runtime only performs fetch calls, so server handler implementations are never bundled into client code.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Which header should accompany a 401 response to ask for Bearer credentials?",
    "options": [
      "WWW-Authenticate: Bearer realm=\"api\" (or similar), telling the client which auth scheme failed",
      "Set-Cookie forcing a new session",
      "Allow: GET, POST only",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 0,
    "explanation": "RFC-style 401 challenges include WWW-Authenticate so clients and browsers know the expected scheme. It complements the status code; it does not by itself authenticate anyone.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Why must JWT verification use the algorithm and secret configured on the server rather than trusting the alg named in the token header?",
    "options": [
      "Because the header is base64url-encoded JSON and therefore \"encrypted\"",
      "Because tokens never carry an alg field",
      "Algorithm confusion (for example switching a signed token to alg none or an asymmetric/symmetric mismatch) must not let an attacker choose the verification method",
      "Because Hono ignores signatures when alg is absent"
    ],
    "correctIndex": 2,
    "explanation": "The server decides which algorithms it accepts and verifies the signature with its own secret/key. Trusting an attacker-controlled alg header is the classic JWT algorithm-confusion vulnerability.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What does the CORS exposeHeaders option control?",
    "options": [
      "Which request headers the server accepts",
      "Which response headers browsers are allowed to expose to JavaScript on a cross-origin response, via Access-Control-Expose-Headers",
      "Which origins may send cookies",
      "The maximum age of a preflight cache entry"
    ],
    "correctIndex": 1,
    "explanation": "By default cross-origin JavaScript can only read a small set of simple response headers. exposeHeaders lists additional header names (such as a custom pagination total) that the browser may surface to script.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "What does getCookie(c, 'name') return when the client sent no such cookie?",
    "options": [
      "An empty string that is safe to use as a session id",
      "Throws a TypeError that onError must handle",
      "undefined, so handlers should treat a missing cookie as absent rather than as a present empty value",
      "The literal string 'undefined'"
    ],
    "correctIndex": 2,
    "explanation": "Cookie helpers return undefined for an absent cookie. Session code must check for that case before trusting or comparing the value.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "When writing SSE with streamSSE, what does writeSSE({ event, id, data }) put on the wire?",
    "options": [
      "A JSON body with those fields as HTTP headers",
      "Nothing until the handler returns, then one JSON response",
      "Headers that terminate the stream after each event",
      "Named SSE fields (event:, id:, data:) formatted as a text/event-stream chunk for that event"
    ],
    "correctIndex": 3,
    "explanation": "writeSSE serialises the fields into the server-sent-events text format, letting EventSource clients dispatch on event name and track the last event id for reconnection.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What does the Node adapter's serveStatic helper need in order to serve files?",
    "options": [
      "A root/filesystem configuration telling it where files live, because core Hono has no filesystem access of its own",
      "A JWT secret in c.env",
      "A RegExpRouter instance",
      "Permission to call app.request from the browser"
    ],
    "correctIndex": 0,
    "explanation": "Static file serving is an adapter concern: the Node helper maps URLs to files under a configured root. Core Hono routes only; it does not read disk by itself.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "What is the point of Hono's small, composable built-in middleware packages (logger, cors, etag and similar)?",
    "options": [
      "They replace the need for any application code",
      "They all run even if never registered",
      "They let you opt into only the behaviour you need (keeping bundles small) instead of importing one monolithic framework core",
      "They are provided by the RPC client, not the server"
    ],
    "correctIndex": 2,
    "explanation": "Each helper is a tiny middleware you register explicitly. That keeps the core lean and avoids paying bundle/run-time cost for features an app does not use.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "How does app.route('/api', subApp) join paths when the sub-app defines '/' or '/items'?",
    "options": [
      "The sub-app's paths are appended under the prefix, with '/' in the sub-app serving the mount point itself (/api)",
      "The prefix is ignored unless the sub-app also calls basePath",
      "Paths are concatenated with a double slash literally",
      "Only the sub-app's root route survives merging"
    ],
    "correctIndex": 0,
    "explanation": "app.route mounts the sub-app under the given prefix: its '/' becomes the prefix path and '/items' becomes '/api/items'. This is how modules compose without duplicating prefixes.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "How does an ETag help a repeat GET request save bandwidth?",
    "options": [
      "It compresses the body with gzip",
      "It stores the response body in IndexedDB",
      "The client sends If-None-Match with the stored tag and the server can answer 304 Not Modified with no body when it still matches",
      "It sets a far-future Cache-Control automatically in all cases"
    ],
    "correctIndex": 2,
    "explanation": "etag middleware stamps the response with a tag derived from the body. On a matching If-None-Match the server replies 304 and skips re-sending the payload.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "In Hono JSX, how do lowercase tags and capitalised identifiers differ?",
    "options": [
      "Capitalised names are treated as HTML elements and lowercase names as components",
      "Both are identical; case never matters in JSX",
      "Lowercase names become intrinsic HTML elements, while capitalised identifiers are treated as components (functions/class-like renderers) invoked with props",
      "Capitalised names are CSS classes only"
    ],
    "correctIndex": 2,
    "explanation": "As in JSX generally, <div> is an intrinsic element and <Widget> is a component reference. Hono's JSX runtime turns both into HTML on the server when rendered through c.html.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "In app.request('/path', init), what is the second argument and what is its default method?",
    "options": [
      "A full Hono app to merge; default method is POST",
      "A RequestInit object; method defaults to GET when omitted",
      "A cookie value; the method defaults to DELETE",
      "An environment object; method defaults to PUT"
    ],
    "correctIndex": 1,
    "explanation": "app.request(path, init) mirrors fetch's RequestInit: you supply method, headers and body as needed. Omitting init entirely performs a GET, which suits simple route tests.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "How can an HTTPException carry a completely custom Response body while keeping its status?",
    "options": [
      "Pass { res: new Response(...) } (or a Response) when constructing the exception, so getResponse()/default handling uses that response",
      "Set c.status(500) after throwing; the exception is swallowed",
      "Return the exception from a validator hook",
      "Attach the body to c.env"
    ],
    "correctIndex": 0,
    "explanation": "HTTPException accepts a res option; when present, that Response is what gets sent (still under the exception's status handling), letting you ship HTML or problem-shaped bodies for errors.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What does new Hono().basePath('/api') change about routes registered on that app?",
    "options": [
      "It removes the need for app.route mounts",
      "It prefixes subsequently defined routes on that app with /api so handlers can be written without repeating the prefix",
      "It changes the server port to 8080",
      "It automatically adds CORS middleware"
    ],
    "correctIndex": 1,
    "explanation": "basePath sets a prefix for the app instance: app.get('/items') then serves /api/items. Larger multi-module apps often prefer app.route mounts, but basePath is the per-app shortcut.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "What is the difference between c.req (HonoRequest) and c.req.raw?",
    "options": [
      "c.req.raw is the parsed JSON body; c.req is the path",
      "c.req is a Response; c.req.raw is a Request",
      "c.req.path returns the raw stream and c.req.raw returns headers",
      "c.req is Hono's wrapper (param/query/header helpers, valid()); c.req.raw is the underlying standard Request object"
    ],
    "correctIndex": 3,
    "explanation": "HonoRequest layers convenient accessors over the Fetch Request. Dropping to .raw gives you the native Request (its body stream, clone(), signal, etc.) when a helper falls short.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What is the \"onion\" shape of Hono middleware execution?",
    "options": [
      "Middleware runs only in reverse registration order",
      "All middleware runs before routing and none after",
      "Each middleware may do work before await next(), then downstream middleware/handlers run, then the middleware resumes to do work after await next()",
      "Middleware is executed by the client, never the server"
    ],
    "correctIndex": 2,
    "explanation": "await next() is the hinge: code before it runs on the way in, downstream runs next, and code after it runs on the way back out, so later middleware can still decorate the response.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Can a handler be an async arrow function that awaits a database call and then returns c.json(rows)?",
    "options": [
      "No, awaiting inside a handler requires a callback instead",
      "Yes; Hono awaits handler promises before finalising the Response, which is the normal pattern for I/O-bound handlers",
      "Async handlers run only on Node.js, never on Workers",
      "Async handlers must still call c.res.send() manually"
    ],
    "correctIndex": 1,
    "explanation": "Handlers may be sync or async; Hono resolves the returned promise to a Response. Database and fetch work inside async handlers is the standard usage on every supported runtime.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "When should a handler read the body with c.req.text() instead of c.req.json()?",
    "options": [
      "Never; text() is only for SSE",
      "Only for GET requests with no body",
      "text() base64-encodes the body for JWTs",
      "When the payload is plain text or form-like data rather than JSON, so you get the raw string without JSON parsing errors"
    ],
    "correctIndex": 3,
    "explanation": "json() parses and throws on non-JSON. text() returns the decoded string for webhook payloads, plain-text posts, or bodies you intend to parse/hash yourself.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does c.get('key') return when no middleware has set that key on this request?",
    "options": [
      "undefined, signalling the value was never stored for this request",
      "The string 'undefined'",
      "An empty Hono app",
      "It throws unless Variables declares the key"
    ],
    "correctIndex": 0,
    "explanation": "Unset variables read back as undefined at runtime, even if the Variables type promises a shape. Handlers must still guard values that depend on earlier middleware having run.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "How does app.use('/api/*', mw) differ from app.use(mw) in Hono?",
    "options": [
      "The path form registers middleware only for matching paths, while the bare form applies to every route",
      "Both are identical; paths are ignored for middleware",
      "The path form applies only after the handler has run",
      "The bare form registers the middleware as a route handler instead"
    ],
    "correctIndex": 0,
    "explanation": "Path-scoped middleware participates only when the request path matches its pattern. Global app.use(mw) applies app-wide, so scoping is how you keep auth or logging off public routes.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What arguments does a terminal route handler receive, compared with middleware?",
    "options": [
      "Handlers receive (c, next) and must call next() to finish",
      "Handlers receive only the Context; the next callback is a middleware concept for delegating downstream",
      "Handlers receive the raw Node req/res pair",
      "Handlers receive no arguments and read a global context"
    ],
    "correctIndex": 1,
    "explanation": "A handler's job is to produce the Response, so its signature is essentially (c). Middleware additionally receives next to invoke the rest of the chain before or after its own work.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "What does c.req.query() return when called with no argument?",
    "options": [
      "The full URL string",
      "undefined always",
      "An object containing all query parameters (first value per key)",
      "A Response with the query echoed"
    ],
    "correctIndex": 2,
    "explanation": "With no key, query() returns the whole parsed query object, handy for logging or forwarding. Use queries(key) when repeated keys matter and query(key) for a single value.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "If a Zod schema uses z.coerce.number() for a query value, what does the handler see through c.req.valid('query')?",
    "options": [
      "The original string, because validators never change values",
      "A number, because coercion converts the query string during parsing before the handler reads it",
      "It still sees a string but TypeScript lies about the type",
      "The value is dropped unless the client sends JSON"
    ],
    "correctIndex": 1,
    "explanation": "Query and param values arrive as strings; coerce transforms them in the schema. The handler then reads the coerced, typed value via valid(), not the raw wire string.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "How does the hc client map an RPC method name such as client.posts.$post to an HTTP call?",
    "options": [
      "$post performs a POST to the /posts route inferred from the server app type",
      "$post always sends a GET because $ methods are read-only",
      "$post opens a WebSocket to the route",
      "The $ suffix is ignored and method comes from the JSON body"
    ],
    "correctIndex": 0,
    "explanation": "The $-prefixed verbs mirror HTTP methods: $get, $post, $put, $delete and so on issue requests to the corresponding typed routes and return a Response-shaped result.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What does createMiddleware<E>() from hono/factory add over a plain (c, next) => {} function?",
    "options": [
      "It converts the middleware to a route handler automatically",
      "Nothing at runtime; it types the middleware's Env (Variables/Bindings) so c.get/c.set/c.env are checked",
      "It registers the middleware globally on every app",
      "It disables TypeScript strict checking inside the middleware"
    ],
    "correctIndex": 1,
    "explanation": "createMiddleware is a typing helper: you supply the Env once when building the middleware, and inside it the Context is correctly typed without casts at every usage site.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What does basicAuth's verify callback receive in Hono?",
    "options": [
      "The raw Authorization header and a Response",
      "Only the hashed password stored in the database",
      "The username and password decoded from the Basic credential, plus the Context, and it returns whether they are accepted",
      "A JWT and the configured secret"
    ],
    "correctIndex": 2,
    "explanation": "basicAuth decodes 'Basic base64(user:pass)' and delegates the accept/reject decision to your verify callback (username, password, c). Returning false produces the 401 challenge.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What kinds of data normally live in a JWT payload handled by Hono's jwt middleware?",
    "options": [
      "Standard claims such as sub, exp and iss, plus custom claims you signed, readable after verification via c.get('jwtPayload')",
      "The server's private signing key",
      "Encrypted request bodies",
      "Only the HMAC of the password"
    ],
    "correctIndex": 0,
    "explanation": "The payload is signed (not encrypted) JSON claims. After jwt middleware verifies signature and expiry, handlers read claims such as sub from jwtPayload.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "What does the CORS maxAge option control?",
    "options": [
      "How long browsers may cache the preflight result (Access-Control-Max-Age) before re-asking",
      "The maximum size of a response body",
      "How long a JWT stays valid",
      "The lifetime of the etag value"
    ],
    "correctIndex": 0,
    "explanation": "maxAge tells browsers how long to reuse a successful preflight, reducing OPTIONS round-trips. Too large a value can keep stale permissions around longer than intended.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "When expiring a cookie with deleteCookie, why should the path match the path used when setting it?",
    "options": [
      "Browsers key cookies by name+path (and domain), so an expired cookie with a different path may not remove the original",
      "deleteCookie ignores attributes entirely",
      "Path only matters for secure cookies",
      "A mismatched path turns the cookie into a session cookie"
    ],
    "correctIndex": 0,
    "explanation": "Deletion works by sending the same name/path/domain cookie with an expired date. If the logout path differs from the login path, the browser keeps a second, still-valid cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What is the onAbort callback in Hono's streaming helpers for?",
    "options": [
      "To restart the stream automatically after an error",
      "To be notified when the client disconnects so the producer can stop generating events and clean up",
      "To compress each chunk before sending",
      "To set the SSE heartbeat interval"
    ],
    "correctIndex": 1,
    "explanation": "Streams outlive the initial response, so detecting disconnect matters: onAbort lets you cancel timers, unsubscribe from queues, and stop doing work nobody will receive.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What must an adapter provide for a non-Web-Standards runtime such as Node.js to run a Hono app?",
    "options": [
      "A bridge that creates standard Request objects from the runtime's native requests, calls app.fetch, and writes the returned Response back natively",
      "A rewrite of every handler into Express middleware",
      "A browser DOM implementation",
      "Its own JSX runtime replacing hono/jsx"
    ],
    "correctIndex": 0,
    "explanation": "Hono apps speak Fetch Request/Response. @hono/node-server (and similar adapters) translate between Node's http req/res and those standard objects, invoking app.fetch in between.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Why does building on Web Standards make the same Hono app portable across Workers, Bun, Deno and Node adapters?",
    "options": [
      "Because all those runtimes implement compatible fetch Request/Response handling that app.fetch consumes",
      "Because Hono transpiles itself per runtime at startup",
      "Because handlers use runtime-specific globals everywhere",
      "Because the RPC client embeds a server in each runtime"
    ],
    "correctIndex": 0,
    "explanation": "Portability comes from the shared interface: if a runtime can hand app.fetch a Request and accept a Response, the same routes run there. Adapters only fill gaps where a runtime lacks a native server.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "When a sub-app mounted with app.route has its own app.use middleware, which requests does that middleware affect?",
    "options": [
      "Every route in the whole composed app",
      "Only requests handled by that sub-app's routes (under its mount prefix)",
      "Only requests to the exact mount path with no trailing segment",
      "No requests; sub-app middleware is dropped during merging"
    ],
    "correctIndex": 1,
    "explanation": "Mounting preserves the sub-app as a unit: its middleware runs for its own routes under the prefix, which is how modules like /admin keep their auth local to themselves.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Why is blanket response caching dangerous for authenticated, per-user GET endpoints?",
    "options": [
      "Cache keys shared across users could serve one user's private response to another unless credentialed responses are excluded or keyed correctly",
      "Caching disables TypeScript inference for the route",
      "ETags stop working after the first cache hit",
      "Cache middleware automatically logs users out"
    ],
    "correctIndex": 0,
    "explanation": "A cache keyed only by URL does not know whose data it stored. Personalised responses need Vary/authorization-aware handling or no caching at all.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What does a JSX fragment (<>...</>) do in Hono server rendering?",
    "options": [
      "It creates a <fragment> HTML element in the output",
      "It groups sibling elements without emitting a wrapper element of its own",
      "It lazy-loads the children on the client",
      "It is only valid in hono/jsx/dom, never on the server"
    ],
    "correctIndex": 1,
    "explanation": "Fragments let a component return multiple siblings without inventing a wrapper div, keeping the emitted HTML clean while composing layouts from pieces.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "What advantage does testClient(app) have over hand-written app.request calls for many routes?",
    "options": [
      "It starts a real HTTP server on a random port",
      "It skips validation middleware by design",
      "It provides the same typed RPC-style client used in production, so test calls get route/input/output inference",
      "It only works for GET routes"
    ],
    "correctIndex": 2,
    "explanation": "testClient builds an in-process client with the app's types, so a typo'd path or wrong payload shape fails at compile time in tests just as it would for hc users.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Why should a custom onError usually special-case HTTPException before formatting everything as 500?",
    "options": [
      "HTTPException is a database error subclass",
      "onError never receives HTTPException instances",
      "Deliberate HTTPExceptions carry intended statuses (400, 403, 404...) that a blanket 500 formatter would mask",
      "Custom onError handlers are forbidden from reading err.status"
    ],
    "correctIndex": 2,
    "explanation": "Throwing an HTTPException is a control-flow signal with a chosen status. A good onError returns err.getResponse() for those, and only synthesises 500 for unexpected errors.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Can the same path pattern be registered separately for GET and for POST?",
    "options": [
      "Yes; handlers are keyed by method plus path, so /items can have distinct GET and POST handlers",
      "No; Hono allows one handler per path across all methods",
      "Only via app.all, never with app.get/app.post",
      "Registering both makes the second registration replace the first for all methods"
    ],
    "correctIndex": 0,
    "explanation": "Routing tables are method-aware: a resource commonly exposes GET /items (list) and POST /items (create) as separate handlers on the same path.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What happens if middleware assigns c.res = someResponse after await next()?",
    "options": [
      "Assignment is ignored; the first response always wins",
      "It replaces the downstream response, so outer middleware can rewrite status, headers, or body before it reaches the client",
      "It throws unless the app uses contextStorage",
      "It sends a second response in parallel"
    ],
    "correctIndex": 1,
    "explanation": "c.res is settable: middleware on the way out can swap or augment the produced Response. Appending headers mutates it; assigning a new Response replaces it wholesale.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "If an inner middleware returns a Response without calling next(), what still runs?",
    "options": [
      "The matched handler still runs after it",
      "Downstream middleware and the handler do not run, but outer middleware that already awaited next() resumes afterwards and may decorate that response",
      "The handler runs but its response is discarded silently only sometimes",
      "All remaining middleware is skipped and the response is sent immediately bypassing outer middleware entirely"
    ],
    "correctIndex": 1,
    "explanation": "Short-circuiting means downstream (closer to the handler) does not run, but outer middleware already awaiting next() resumes afterwards and can still add headers or logs to the short-circuit response.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Can a handler return a Response produced by another handler-function call?",
    "options": [
      "No, returned Responses must come from c.json/c.text helpers",
      "Yes, a handler is just a function returning a Response, so composing handler results is ordinary function composition",
      "Only if both handlers are registered with app.all",
      "Returning a foreign Response forces a 204 status"
    ],
    "correctIndex": 1,
    "explanation": "Since handlers are (c) => Response functions, delegation is just calling one and returning its result. Helpers like c.json are conveniences, not the only legal Response sources.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What does c.req.parseBody() do for a multipart or urlencoded form submission?",
    "options": [
      "Parses the form fields (and files) into an object keyed by field name, for handlers that are not using a 'form' validator",
      "Serialises the body back to JSON for the client",
      "Only works on GET requests",
      "It signs the uploaded files as a JWT"
    ],
    "correctIndex": 0,
    "explanation": "parseBody decodes form submissions into a plain object so handlers can read fields without hand-rolling multipart parsing; validators with the 'form' target are the typed alternative.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "When validating headers with a 'header' validator, how should the handler read a custom token afterwards?",
    "options": [
      "From c.req.valid('header')['x-token'] (header names are normalised for lookup)",
      "Only from c.env, because headers are stripped after validation",
      "Validators delete headers, so the handler must re-read c.req.header() raw and cannot use valid()",
      "Header values are merged into the JSON body instead"
    ],
    "correctIndex": 0,
    "explanation": "The header target collects request headers into an object; after validation the parsed/checked values are available via valid('header'), with header names handled case-insensitively by the underlying Headers.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Given: app.get('/a/:x/b/:y', (c) => c.json({ x: c.req.param('x'), y: c.req.param('y') })); GET /a/1/b/2 returns what JSON?",
    "options": [
      "{\"x\":\"1\",\"y\":\"2\"}",
      "{\"x\":1,\"y\":2} as numbers",
      "{\"y\":\"2\"} only, because later params overwrite earlier ones",
      "{\"x\":\"a\",\"y\":\"b\"} from the literal segments"
    ],
    "correctIndex": 0,
    "explanation": "Path parameters are captured as strings from the matching segments. Both named captures are present, keyed by their declared names.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Given middleware does c.set('count', 41) and the handler returns c.json({ n: (c.get('count') ?? 0) + 1 }), what does the client receive?",
    "options": [
      "{\"n\":42}",
      "{\"n\":\"411\"} by string concatenation",
      "{\"n\":null}, because handlers cannot see middleware values",
      "{\"n\":0}, because each layer gets a fresh Context"
    ],
    "correctIndex": 0,
    "explanation": "Middleware and handler share one Context per request, so the stored number is visible downstream. The handler computes 42 and serialises it as a JSON number.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Given middleware: await next(); c.res.headers.set('X-Mode', 'new') and the handler set X-Mode: old via c.header. The client sees X-Mode as?",
    "options": [
      "old, because the handler value always wins",
      "old, new (two values joined)",
      "new, because headers.set replaces any existing value on the way out",
      "The request fails with a duplicate-header error"
    ],
    "correctIndex": 2,
    "explanation": "Headers.set substitutes a single value rather than appending. Outer middleware running after next() therefore overwrites the handler's earlier header.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Given: app.delete('/items/:id', (c) => c.json({ deleted: c.req.param('id') })); DELETE /items/9 returns what?",
    "options": [
      "404, because Hono has no delete helper",
      "{\"deleted\":\"9\"}",
      "{\"deleted\":9} as a number",
      "405 Method Not Allowed listing GET"
    ],
    "correctIndex": 1,
    "explanation": "app.delete registers a DELETE route just like app.get/app.post. The captured id is the string '9'.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Given a POST handler: const body = await c.req.text(); return c.text(body.toUpperCase()); and the client sends the plain text hello, the response body is?",
    "options": [
      "HELLO",
      "{\"body\":\"hello\"}",
      "An empty body, because text() needs a JSON Content-Type",
      "A 415 Unsupported Media Type from Hono core"
    ],
    "correctIndex": 0,
    "explanation": "text() reads the raw decoded body regardless of JSON content type. Uppercasing 'hello' yields 'HELLO' as a text response.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Given zValidator('query', z.object({ page: z.number() })) and GET /list?page=2 (no coerce), validation result is?",
    "options": [
      "Passes with page === 2 because query strings are auto-converted",
      "Passes with page === '2' typed as number",
      "Fails (400 by default), because the query value is the string '2' and z.number() rejects strings without coercion",
      "Passes because the handler never reads page"
    ],
    "correctIndex": 2,
    "explanation": "URL query values are always strings on the wire. Without z.coerce.number() (or equivalent) the number schema sees a string and validation fails with the default 400 response.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Given const client = hc<AppType>('http://localhost:8787/api'); await client.posts[':id'].$get({ param: { id: '7' } }). Which URL is requested?",
    "options": [
      "POST http://localhost:8787/api/posts with id in the body",
      "GET http://localhost:8787/api/posts/7 with the param substituted into the path",
      "GET http://localhost:8787/api/posts?id=7 as a query string only",
      "No request is sent; $get only builds a URL"
    ],
    "correctIndex": 1,
    "explanation": "Param inputs fill ':' placeholders in the typed route path, and $get issues a GET. The resulting URL is /api/posts/7 under the client's base URL.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Given new Hono<{ Variables: { userId: string } }>() and middleware c.set('userId', 42), what happens at compile time?",
    "options": [
      "It compiles; Variables only affects c.get, not c.set",
      "It is a type error: 42 is a number but userId is declared string",
      "It compiles and converts 42 to '42' at runtime",
      "TypeScript ignores generics on Hono instances"
    ],
    "correctIndex": 1,
    "explanation": "The Variables generic constrains both reads and writes. Storing a number where string was declared is rejected before the code ever runs.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Given basicAuth({ verify: (u, p) => u === 'ada' && p === 's3cret' }) and a request with Authorization: Basic base64('ada:s3cret'), the handler runs and the status is?",
    "options": [
      "401, because Basic auth is never accepted by Hono",
      "200 from the protected handler, because verify returned true",
      "403, because basic auth always forbids",
      "The request hangs waiting for a Bearer token"
    ],
    "correctIndex": 1,
    "explanation": "Valid Basic credentials pass the middleware after verify approves them. The matched handler then produces its normal response.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Given a jwt-protected route and a request with no Authorization header at all, the response is?",
    "options": [
      "200 with an empty jwtPayload",
      "The handler runs with jwtPayload undefined",
      "500, because jwt middleware throws a non-HTTP error",
      "401 from the jwt middleware, and the handler does not run"
    ],
    "correctIndex": 3,
    "explanation": "Without a token to verify, jwt middleware rejects the request before downstream handlers. Clients must send a valid Bearer (or configured cookie) token to proceed.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Given cors({ origin: 'https://good.example' }) and a preflight from https://evil.example, what does the browser use?",
    "options": [
      "Access-Control-Allow-Origin: https://evil.example echoed back",
      "No matching Access-Control-Allow-Origin for the evil origin, so the browser blocks the follow-up request",
      "Access-Control-Allow-Origin: * automatically",
      "The preflight succeeds because CORS only checks simple requests"
    ],
    "correctIndex": 1,
    "explanation": "CORS only grants the configured origins. A disallowed origin receives no matching allow-origin header and the browser refuses to expose the response to script.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Given a handler does setCookie(c, 'theme', 'dark') with no other options, what does the response contain?",
    "options": [
      "A Set-Cookie: theme=dark header (with Hono's default path handling)",
      "A JSON body field theme automatically",
      "Nothing; cookies must be written with c.header only",
      "A 204 status forced by setCookie"
    ],
    "correctIndex": 0,
    "explanation": "setCookie appends a Set-Cookie header to the eventual response. Browsers then send theme=dark back on later requests to the matching path.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Given stream's executor writes 'a', awaits 10ms, then writes 'b', and returns c.newResponse(stream) style streaming, the client body reads?",
    "options": [
      "Only 'b', because earlier chunks are buffered away",
      "A 500 error once the handler returns",
      "ab, delivered as two chunks in order",
      "ba, because async writes are reordered"
    ],
    "correctIndex": 2,
    "explanation": "Streaming helpers forward writes to the response body as they happen, preserving order. The client concatenates the chunks into 'ab'.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Given Node entry: serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) }) with PORT unset, the server listens on?",
    "options": [
      "Port 3000",
      "Port 8787 (the Workers default)",
      "A random ephemeral port reported only in logs",
      "It fails to start without an explicit port"
    ],
    "correctIndex": 0,
    "explanation": "The ?? 3000 fallback supplies 3000 when PORT is absent, and the Node adapter binds that port and forwards requests to app.fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Given app.use('*', logger()) style global logging plus cors() registered after it, a normal GET / response includes?",
    "options": [
      "Only the logger line, because cors short-circuits everything",
      "Neither middleware runs for unmatched routes",
      "Both middleware effects where applicable: a log line and CORS headers on the eventual response",
      "A 404 forced by registering two global middlewares"
    ],
    "correctIndex": 2,
    "explanation": "Global middlewares compose in registration order around routing. The request logs, passes through CORS handling, reaches the handler, and unwinds back through both.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Given const sub = new Hono().get('/', (c) => c.text('root')); app.route('/api', sub); GET /api returns?",
    "options": [
      "'root', because the sub-app's '/' serves the mount point",
      "404, because '/' routes are dropped when mounting",
      "'root' only at /api/ with a trailing slash required",
      "A redirect to / which then 404s"
    ],
    "correctIndex": 0,
    "explanation": "Mounting maps the sub-app root to the prefix itself. GET /api therefore reaches the '/' handler and returns 'root'.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Given etag() middleware and a client sends If-None-Match: \"stale-tag\" that does not match the current body on GET /data, the response is?",
    "options": [
      "304 with no body, because any If-None-Match yields 304",
      "200 with the full current body and a fresh ETag",
      "412 Precondition Failed always",
      "An empty 200 with the old body"
    ],
    "correctIndex": 1,
    "explanation": "304 is only correct when the supplied tag matches the current representation. A stale tag means the client is out of date, so the server sends 200 with the full body.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Given a JSX list: <ul>{['a', 'b'].map((x) => <li>{x}</li>)}</ul> rendered with c.html, the output contains?",
    "options": [
      "<ul><li>a</li><li>b</li></ul>",
      "<ul>[object Object][object Object]</ul>",
      "The literal text ['a','b'] because arrays are not rendered",
      "Only <li>b</li>, because map keeps the last item"
    ],
    "correctIndex": 0,
    "explanation": "Hono's JSX runtime renders arrays of elements by concatenating them. Each mapped <li> appears inside the <ul> in order.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Given const res = await app.request('/echo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ n: 3 }) }) and a handler echoing await c.req.json(), res body is?",
    "options": [
      "{\"n\":3}",
      "An empty object {} because tests cannot send bodies",
      "{\"n\":\"3\"} as a string",
      "A 404 because POST needs a real server"
    ],
    "correctIndex": 0,
    "explanation": "app.request forwards method, headers and body to app.fetch in-process. The JSON body parses to { n: 3 } in the handler and echoes back.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Given a handler throws new HTTPException(429, { message: 'slow down' }) with no custom onError, the client receives?",
    "options": [
      "500 with a stack trace",
      "429 with the exception message body from the default handling",
      "200 with an empty body",
      "404, because thrown errors become not-found"
    ],
    "correctIndex": 1,
    "explanation": "Default error handling respects HTTPException: its status (429) and message are used for the response. Only non-HTTP errors collapse to a generic 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Given const app = new Hono().basePath('/api'); app.get('/items', h); a request to GET /items (no prefix) results in?",
    "options": [
      "200 from h, because basePath is only a documentation hint",
      "A redirect to /api/items automatically",
      "404/notFound, because the route is registered as /api/items",
      "405 Method Not Allowed"
    ],
    "correctIndex": 2,
    "explanation": "basePath prefixes registration, so the effective route is /api/items. The unprefixed path matches nothing and falls to notFound handling.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Given two sequential app.request calls where middleware sets c.set('who', 'first') then (in a second app) 'second', each handler reading c.get('who') sees?",
    "options": [
      "'second' in both, because Context storage is global",
      "'first' then 'second'; each request gets a fresh Context",
      "undefined in both in tests",
      "The values joined as 'firstsecond'"
    ],
    "correctIndex": 1,
    "explanation": "Context variables are scoped to a single request/response cycle. Sequential or concurrent requests never observe each other's c.set values.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "testing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Given outer middleware that awaits next() then appends X-Outer: 1, and an inner middleware that returns c.text('stop', 401) without next(), the client receives?",
    "options": [
      "401 'stop' with X-Outer appended by the outer middleware on the way out",
      "200 from the route handler with no X-Outer",
      "401 'stop' but outer after-code is skipped entirely",
      "500 because short-circuiting is an error"
    ],
    "correctIndex": 0,
    "explanation": "The inner middleware short-circuits the handler, but the outer middleware's post-next() code still resumes and can decorate that 401 response.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Given app.on(['PUT', 'PATCH'], '/doc', (c) => c.text('saved')) and a PATCH /doc request, the response is?",
    "options": [
      "404, because on() only registers PUT",
      "405 Method Not Allowed",
      "'saved' with status 200",
      "'saved' only after a GET preflight"
    ],
    "correctIndex": 2,
    "explanation": "app.on registers the handler for each listed method. PATCH is listed, so the handler runs and returns its text response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Given a handler await c.req.json() but the client sent Content-Type: application/json with body 'not json', and no custom onError, the result is?",
    "options": [
      "The handler receives {} silently",
      "A 400 automatically generated by core Hono parsing",
      "The JSON parse throws, surfacing through error handling as a 500 unless onError/validator handles it",
      "200 with body 'not json' echoed"
    ],
    "correctIndex": 2,
    "explanation": "Manual json() parsing throws SyntaxError on invalid JSON; core Hono does not convert that into a neat 400 for you. Validators or a custom onError are the place to shape parse failures.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Given const res = await client.items.$post({ json: { name: 'x' } }) for a route that returns 201 { id } on success or 422 { error } on failure, how does well-typed client code branch?",
    "options": [
      "It checks res.ok and then reads res.json() through the success/error union types for the matched status",
      "It is typed only as 201, so a 422 body would be a type lie if read as { id }",
      "Branching is impossible; hc throws on non-2xx",
      "It must cast through any because hc returns Response only"
    ],
    "correctIndex": 0,
    "explanation": "hc's typed result encodes the route's declared status union. Checking res.ok (or res.status) narrows between the success payload and the error payload types at compile time.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Given: const route = new Hono().get('/a', h); export type Route = typeof route; const client = hc<Route>('http://x'). Calling client.a.$get() targets?",
    "options": [
      "Nothing until the route is also exported with export const app",
      "GET /a under the base URL, because typeof the chained instance carries the route type",
      "POST /a, because $get on a get-route flips the method",
      "It is a compile error without calling .basePath('/a')"
    ],
    "correctIndex": 1,
    "explanation": "Chaining preserves route information in the instance type, so typeof route is exactly what hc needs. $get then performs a GET to /a.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Given bearerAuth({ verifyToken: async (token) => token === 'good' }) and header Authorization: Bearer good, the downstream handler sees?",
    "options": [
      "401, because verifyToken results are ignored",
      "200 from the handler, because the token passed verification",
      "403 Forbidden specifically",
      "A redirect to /login"
    ],
    "correctIndex": 1,
    "explanation": "bearerAuth extracts the Bearer token and asks verifyToken; a truthy result lets the request continue to the handler, which returns its normal response.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Given decode(token) from hono/jwt succeeds on a token whose signature was forged with a different secret, what has decode actually guaranteed?",
    "options": [
      "That the signature is valid for the server secret",
      "Nothing about authenticity; decode only base64-decodes the payload without verifying the signature",
      "That exp has not passed",
      "That the issuer is trusted"
    ],
    "correctIndex": 1,
    "explanation": "decode is an inspection helper, not a security boundary. Authenticity requires verify()/the jwt middleware with the correct secret and algorithm.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Given cors({ allowMethods: ['GET', 'POST'] }) and a cross-origin preflight for DELETE, the browser will?",
    "options": [
      "Allow the DELETE because methods are advisory",
      "Receive no Access-Control-Allow-Methods covering DELETE and block the follow-up request",
      "Automatically downgrade DELETE to GET",
      "Send the DELETE anyway and let the server 405"
    ],
    "correctIndex": 1,
    "explanation": "Preflight must declare the method the real request will use. If DELETE is not allowed, the browser stops before sending the credentialed cross-origin call.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Given the request sends Cookie: theme=dark; session=abc and the handler reads getCookie(c, 'session'), the result is?",
    "options": [
      "'abc'",
      "'dark'",
      "undefined, because only the first cookie is kept",
      "The whole Cookie header string"
    ],
    "correctIndex": 0,
    "explanation": "Cookie helpers parse the header into name/value pairs. Looking up 'session' returns its value 'abc', independent of other cookies present.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Given an SSE handler that periodically writes ': heartbeat\\n\\n' comments while waiting for events, a conforming EventSource client treats them as?",
    "options": [
      "Dispatchable 'heartbeat' events to the app",
      "Errors that close the connection",
      "Comments that keep the connection alive without firing message events",
      "The end of the stream"
    ],
    "correctIndex": 2,
    "explanation": "Lines starting with ':' are SSE comments. They refresh idle timeouts/proxies without delivering application events, which is exactly why heartbeat comments are used.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Given Bun.serve({ fetch: app.fetch, port: 3000 }), incoming HTTP requests are delivered to the Hono app by?",
    "options": [
      "Bun converting each request to a standard Request and calling app.fetch(request)",
      "Hono opening its own TCP listener inside the handler",
      "A Node http adapter bundled automatically",
      "/manual fetch calls from the browser"
    ],
    "correctIndex": 0,
    "explanation": "Bun natively speaks Fetch-style handlers, so passing app.fetch as the serve callback is the whole integration; no adapter translation layer is needed.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Given timing() middleware registered and a handler response, debugging clients can inspect performance from?",
    "options": [
      "The Server-Timing response header entries added by the middleware",
      "A hidden JSON field appended to the body",
      "The JWT payload of the response",
      "c.env.TIMING always"
    ],
    "correctIndex": 0,
    "explanation": "The timing middleware records durations and exposes them in the standard Server-Timing header, so browser devtools and curl can attribute time to app phases.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Given root.route('/a', aApp).route('/b', bApp) where bApp has get('/x'), a GET to /b/x is served by?",
    "options": [
      "aApp's handlers, because all sub-apps merge into the first mount",
      "bApp's /x handler under the /b prefix",
      "404, because only one route() mount is retained",
      "The root app's notFound handler always"
    ],
    "correctIndex": 1,
    "explanation": "Chained route() mounts compose: each sub-app keeps its prefix. /b/x therefore matches bApp's /x route.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Given compress() middleware and a client that sends Accept-Encoding: identity (no gzip/br accepted) for a text response, the wire body is?",
    "options": [
      "gzip-compressed anyway because compress() ignores preferences",
      "Empty, because no encoding was negotiated",
      "The plain, uncompressed body",
      "Base64-encoded text"
    ],
    "correctIndex": 2,
    "explanation": "Compression is negotiated: without an acceptable content-encoding the middleware passes the body through unchanged rather than forcing gzip on a client that did not offer it.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Given JSX <p>{name}</p> rendered server-side with name = '<script>alert(1)</script>', the emitted HTML contains?",
    "options": [
      "The script executed as a live element",
      "The escaped text &lt;script&gt;... so the browser shows it as text",
      "Nothing; JSX drops expressions containing '<'",
      "name rendered only when using hono/jsx/dom"
    ],
    "correctIndex": 1,
    "explanation": "JSX text interpolation escapes HTML metacharacters. User data therefore displays literally instead of becoming markup, preventing injection through that expression.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Given await app.request('/env', {}, {}) is NOT used, but test does app.request('/env', {}, { MODE: 'test' }) and handler returns c.env.MODE, the body is?",
    "options": [
      "undefined, because env cannot be supplied to app.request",
      "'test', from the third-argument mock environment",
      "401, because env requires auth",
      "The production Workers env regardless of the argument"
    ],
    "correctIndex": 1,
    "explanation": "app.request's third argument is the mock environment/bindings object. Handlers reading c.env.MODE see 'test' in the test without any platform startup.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Given only app.get('/thing', h) is registered (no app.all, no custom notFound) and a POST /thing arrives, the status is?",
    "options": [
      "405 with an Allow: GET header synthesized by core Hono",
      "200 from h because any method matches a get route on that path",
      "404 from the default notFound handling, because no POST route matches",
      "500 from a routing exception"
    ],
    "correctIndex": 2,
    "explanation": "Hono routing is method+path: a POST to a GET-only path matches no route, so notFound handling answers 404. There is no automatic 405 layer in core routing.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Given app.get('/files/*', (c) => c.text(c.req.param('*'))) and GET /files/a/b.txt, param('*') is?",
    "options": [
      "'a'",
      "'a/b.txt', the remainder of the path after /files/",
      "'*'",
      "undefined, because wildcard captures are unnamed"
    ],
    "correctIndex": 1,
    "explanation": "The wildcard captures everything after the static prefix, including slashes. Nested asset paths arrive intact as 'a/b.txt'.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Given handler: c.status(404); return c.text('missing') — the response is?",
    "options": [
      "404 with body 'missing'",
      "200 with body 'missing'",
      "404 with an empty body because text() resets no status",
      "It throws because status must be passed to text()"
    ],
    "correctIndex": 0,
    "explanation": "c.status presets the status consumed by the next response helper. text() therefore produces a 404 response carrying the 'missing' body.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Given app.use('/api/*', spyMiddleware) that increments a counter, then requests GET /api/users and GET /web/page, the counter ends at?",
    "options": [
      "2, because path-scoped middleware runs everywhere",
      "0, because use() patterns never run for routes",
      "1, because only /api/users matches the /api/* pattern",
      "It throws on registration because /* is invalid for use()"
    ],
    "correctIndex": 2,
    "explanation": "Scoped middleware participates only for matching paths. /api/users matches /api/* while /web/page does not, so the counter increments once.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Given an async handler: await sleep(10); return c.json({ ok: true }); a GET request receives?",
    "options": [
      "An immediate empty 200 before the await resolves",
      "500 because handlers cannot await",
      "{ \"ok\": true } after the delay, once the handler promise resolves",
      "The sleep result (undefined) as the body"
    ],
    "correctIndex": 2,
    "explanation": "Hono awaits the handler's promise before finalising the response. After the 10ms pause it sends the JSON result normally.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Given route /org/:orgId/member/:memberId and handler const p = c.req.param(); GET /org/acme/member/7 makes p equal?",
    "options": [
      "{ orgId: 'acme', memberId: '7' }",
      "{ org: 'acme', member: '7' }",
      "['acme', '7'] as an array",
      "undefined because param() needs an argument"
    ],
    "correctIndex": 0,
    "explanation": "Calling param() with no argument returns an object of all named captures keyed by their declared names, with string values.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Given validator('header', (v, c) => v['x-request-id'] ? v : c.json({ error: 'missing id' }, 400)) before a handler, and no x-request-id header is sent, the client gets?",
    "options": [
      "400 { error: 'missing id' } from the validator, and the handler does not run",
      "200 from the handler with an empty header object",
      "500 because manual validators cannot reject",
      "401 because header validation implies auth"
    ],
    "correctIndex": 0,
    "explanation": "Returning a Response from the manual validator function short-circuits the chain with that response. The handler runs only when the validator returns data.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Given const client = hc<AppType>('http://localhost:8787'); const url = client.posts[':id'].$url({ param: { id: '3' } }); what is url and was anything fetched?",
    "options": [
      "'http://localhost:8787/posts/3', built locally with no request sent",
      "'/posts/3' fetched immediately with a GET",
      "A Promise<Response> for the post",
      "undefined, because $url requires fetch first"
    ],
    "correctIndex": 0,
    "explanation": "$url composes the URL from the typed route and supplied params purely client-side. It returns a string/URL value for linking and sends nothing over the network.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Given new Hono<{ Bindings: { TOKEN: string } }>() and handler code c.env.TOKEN.toUpperCase() where TOKEN is undefined at runtime, what improves compile-time safety?",
    "options": [
      "Nothing; toUpperCase on undefined throws at runtime regardless of generics",
      "The Bindings generic types c.env.TOKEN as string, so missing-env mistakes are caught by strict null checks only if your config demands them — the generic prevents typos and wrong types",
      "Generics inject default env values at startup",
      "c.env always contains TOKEN in tests"
    ],
    "correctIndex": 1,
    "explanation": "Bindings generics give c.env a precise shape: wrong names/types are compile errors. Runtime absence is still possible in loose setups, which is why the type contract matters.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Given bearerAuth rejects a request with a bad token, the response typically includes?",
    "options": [
      "401 status and a WWW-Authenticate: Bearer challenge header",
      "302 redirect to a login page",
      "200 with an empty body",
      "500 with the token echoed in the body"
    ],
    "correctIndex": 0,
    "explanation": "Failed bearer auth answers 401 and challenges the client with the Bearer scheme, signalling that (new) credentials are required rather than something being forbidden permanently.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Given jwt middleware configured with secret 'server-secret' and a token signed with secret 'attacker-secret', a request to the protected route receives?",
    "options": [
      "200, because any structurally valid JWT passes",
      "401, because signature verification fails against the configured secret",
      "500, because mismatched secrets are server misconfiguration",
      "200 with the attacker's sub claim trusted"
    ],
    "correctIndex": 1,
    "explanation": "Verification recomputes the signature with the server secret; a token signed elsewhere fails and is rejected with 401 before the handler can trust its claims.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Given cors({ origin: 'https://app.example', exposeHeaders: ['X-Total'] }) and a successful cross-origin GET, script in the browser can read?",
    "options": [
      "Only status and simple headers; X-Total is hidden",
      "The X-Total response header, because exposeHeaders whitelists it for script access",
      "Request headers echoed back by the server",
      "The Set-Cookie value (always readable cross-origin)"
    ],
    "correctIndex": 1,
    "explanation": "Cross-origin responses hide non-simple headers from JavaScript unless listed in Access-Control-Expose-Headers. exposeHeaders makes X-Total readable to the calling script.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "How does RegExpRouter (on runtimes that support it) match requests efficiently?",
    "options": [
      "It compiles the registered patterns into combined regular expressions and matches the path against them in one pass",
      "It calls every handler synchronously and discards wrong-method results",
      "It only matches routes registered in the last second",
      "It delegates matching to the browser's address bar"
    ],
    "correctIndex": 0,
    "explanation": "RegExpRouter fuses many path patterns into a small number of regular expressions, so dispatch is fast even with thousands of routes. SmartRouter picks a suitable router for the patterns in use.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Why can passing a Request object instead of a URL string to app.request be useful in tests?",
    "options": [
      "It automatically starts the Node adapter",
      "It bypasses all middleware by design",
      "You can construct exact headers, body, method and URL (including absolute URLs) once and reuse/inspect the same Request the handler receives as c.req.raw",
      "Requests objects are the only input app.request accepts"
    ],
    "correctIndex": 2,
    "explanation": "app.request accepts a URL string plus init, or a ready Request. Supplying a Request lets tests use the standard Fetch constructor precisely — including pre-built bodies and signals — without a listening server.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "What happens when middleware throws after await next() has already produced a response?",
    "options": [
      "The error is silently ignored because a response exists",
      "It propagates to Hono's error handling (onError/default 500), and the already-produced downstream response is replaced by the error response",
      "The downstream response is resent unchanged",
      "Next middleware from the client is invoked again"
    ],
    "correctIndex": 1,
    "explanation": "Errors anywhere in the composed chain unwind to the app's error handler. If onError returns a response, that becomes the final response even if a handler had produced one earlier.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Besides returning a Response, what may a handler do to produce the final response?",
    "options": [
      "It must return a Response; assigning c.res is forbidden",
      "It may assign c.res (or rely on helpers stored on the Context) and return nothing, and Hono uses the Context's response",
      "It may call process.exit to flush the response",
      "It may write directly to a socket handle"
    ],
    "correctIndex": 1,
    "explanation": "Handlers normally return c.json(...)/c.text(...), but the Context holds the current response. Assigning c.res in middleware/handlers is a supported way to replace what will be sent.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "How can middleware inspect the body and still let a validator parse it afterwards?",
    "options": [
      "By cloning the Request (c.req.raw.clone()) before consuming one copy, leaving the original body readable downstream",
      "By reading it twice from the same stream; streams replay automatically",
      "By setting Content-Type to application/json twice",
      "By calling c.req.json() in both places; Hono caches parsed JSON globally"
    ],
    "correctIndex": 0,
    "explanation": "Fetch bodies are one-shot streams, but a Request can be cloned before either copy is consumed. Logging/middleware clones its copy and leaves c.req.raw's body intact for validators.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What can a zValidator hook do when validation fails but you need a 422 with field errors?",
    "options": [
      "Nothing; the schema dictates status 400 always",
      "Return c.json({ errors: result.error }, 422) from the hook, replacing the default failure response",
      "Throw a TypeError so onError invents field errors",
      "Set c.status(422) after the handler runs"
    ],
    "correctIndex": 1,
    "explanation": "The hook receives the failure result and may return any Response. Returning a 422 JSON body there is the documented customisation point for field-level error payloads.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "How can an hc client customise every request (for example a global Authorization header) at construction?",
    "options": [
      "Only by editing server middleware",
      "By passing options such as headers/fetch to hc(), which are applied to requests the client makes",
      "hc clients cannot send headers",
      "By calling app.use on the client object"
    ],
    "correctIndex": 1,
    "explanation": "hc<AppType>(baseUrl, { headers, fetch }) lets you supply default headers or a custom fetch implementation per client, inherited by all $-method calls unless overridden per call.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What is the default Env when you write new Hono() with no generic argument?",
    "options": [
      "Env with empty Bindings and Variables shapes, loosened as needed",
      "Bindings typed as the Workers environment only",
      "Variables forcing userId: string",
      "It refuses to compile without an explicit Env"
    ],
    "correctIndex": 0,
    "explanation": "The unparameterised app uses a permissive default Env. Declaring new Hono<E>() is what tightens c.env and c.var to your declared Bindings and Variables.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Why are httpOnly session cookies preferred over storing a session token readable by page JavaScript?",
    "options": [
      "httpOnly cookies are sent faster",
      "JavaScript cannot read httpOnly cookies, so an XSS flaw cannot simply steal the session token and replay it from elsewhere",
      "httpOnly disables CSRF automatically",
      "Browsers encrypt httpOnly cookies end-to-end"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly keeps the credential out of document.cookie reach. Combined with Secure and SameSite attributes, a script-injection bug finds it much harder to exfiltrate the session.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "What is signed in a JWT, structurally?",
    "options": [
      "The payload alone, unencoded",
      "base64url(header) + '.' + base64url(payload) are signed (e.g. HMAC) and appended as the third segment",
      "Only the exp claim value",
      "The server's password hash"
    ],
    "correctIndex": 1,
    "explanation": "The signature covers the encoded header and payload segments. Changing either segment invalidates verification, which is why tampered tokens are rejected by jwt middleware.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "When CORS middleware reflects arbitrary Origin values dynamically, why should it also manage the Vary header?",
    "options": [
      "Vary: Origin tells shared caches that the response differed by Origin, preventing a cached response with another origin's allow header being replayed",
      "Vary speeds up preflight by 204-ing it",
      "Without Vary, browsers ignore CORS entirely",
      "Vary is only needed for cookies"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic CORS responses are origin-specific. Declaring Vary: Origin keeps caches from serving one origin's Access-Control-Allow-Origin to a different origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "caching-and-compression"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "What does SameSite=Lax permit compared with SameSite=Strict for a session cookie?",
    "options": [
      "Lax allows the cookie on top-level cross-site GET navigations but withholds it on cross-site POSTs; Strict withholds it on cross-site requests generally",
      "Lax disables Secure",
      "Strict still sends cookies on cross-site POST callbacks",
      "SameSite only affects third-party analytics"
    ],
    "correctIndex": 0,
    "explanation": "Lax is the pragmatic default: normal navigation back from an email/OAuth link keeps the session, while cross-site POST form attacks do not receive the cookie. Strict is stronger but can log users out on inbound links.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Why should streaming producers await stream.write() instead of firing writes in a tight loop?",
    "options": [
      "Awaiting applies backpressure: write resolves when the chunk is accepted/downstream is ready, keeping memory bounded for slow clients",
      "write() is synchronous-only and awaiting throws",
      "Awaiting compresses each chunk",
      "Fire-and-forget writes automatically retry on disconnect"
    ],
    "correctIndex": 0,
    "explanation": "The streaming writer's promise reflects downstream readiness. Awaiting it throttles production to consumption instead of buffering unbounded data for a slow or vanished client.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "What are the two common Cloudflare Workers export forms for a Hono app?",
    "options": [
      "export default app, or export default { fetch: app.fetch }",
      "module.exports = app and nothing else works",
      "Only a named export fetch = app.fetch",
      "Workers ignore exports and discover app globally"
    ],
    "correctIndex": 0,
    "explanation": "Workers invoke the module's default export's fetch handler. Exporting the app itself works because Hono instances expose fetch, as does wrapping it in an explicit object literal.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "What is the typical purpose of OpenAPI-generating ecosystem helpers built on Hono (for example zod-openapi style tooling)?",
    "options": [
      "To replace fetch with WebSockets",
      "To derive an OpenAPI document from the same route/schema definitions that validate requests at runtime",
      "To minify the server bundle",
      "To store routes in a database"
    ],
    "correctIndex": 1,
    "explanation": "These helpers reuse your route and schema definitions to emit an OpenAPI spec, keeping docs and runtime validation in sync instead of maintaining a hand-written YAML copy.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "validators"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "If root middleware calls c.set('requestId', id) and a mounted sub-app handler reads c.get('requestId'), what happens?",
    "options": [
      "It is undefined because sub-apps get separate Contexts",
      "It reads the value, because mounted routes share the single per-request Context of the composed app",
      "Sub-app handlers must use c.env for shared values",
      "Values reset at each app.route boundary"
    ],
    "correctIndex": 1,
    "explanation": "app.route composes routes into one app serving one Context per request. Root middleware values are therefore visible inside sub-app handlers for that request.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "context"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "How do Cache-Control: no-store and an ETag differ in purpose?",
    "options": [
      "They are synonyms; either one alone prevents all caching forever",
      "no-store forbids storing the response at all, while an ETag permits storage but enables cheap revalidation with conditional requests",
      "ETags forbid storage; no-store enables revalidation",
      "no-store only applies to POST responses"
    ],
    "correctIndex": 1,
    "explanation": "no-store is a privacy/no-retention directive. ETags instead make retained copies validatable: a matching If-None-Match earns a bodiless 304 instead of a full re-download.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "In Hono JSX, what does props.children contain for <Layout title=\"x\">body</Layout>?",
    "options": [
      "The string 'x'",
      "Nothing; children are only for DOM rendering",
      "The nested content ('body') passed between the tags, available to the component function",
      "A JWT payload"
    ],
    "correctIndex": 2,
    "explanation": "JSX compiles nested content into props.children. Layout components wrap {children} to compose pages without duplicating outer markup in every handler.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Why does reading res.json() and then res.text() on the same app.request result fail?",
    "options": [
      "Response bodies are one-shot streams; once consumed by json(), a second read rejects because the body is already used/disturbed",
      "app.request results are immutable snapshots",
      "text() is unavailable in tests",
      "json() clones the body automatically for later reads"
    ],
    "correctIndex": 0,
    "explanation": "Fetch Response bodies can be consumed once. Tests should clone() before double-reading, or read text() once and JSON.parse it themselves.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What does the cause option on HTTPException help with?",
    "options": [
      "It sets the HTTP status",
      "It attaches the underlying error so onError/logging can inspect the original failure while responding with the HTTP exception's status/message",
      "It retries the handler automatically",
      "It is the cookie name for the error"
    ],
    "correctIndex": 1,
    "explanation": "Wrapping a low-level error as the cause preserves diagnostics (stack, db error code) for server logs while clients receive the clean HTTP status and message you chose.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Why must path parameter names in Hono patterns be valid identifiers such as :userId?",
    "options": [
      "Because they become object keys in c.req.param() and TypeScript types for c.req.param('userId')",
      "Because the router stores them as global variables",
      "Identifiers are required only for wildcard routes",
      "Any string after ':' would start a new route"
    ],
    "correctIndex": 0,
    "explanation": "Param names surface as keys of the params object and as literal keys in typed param() calls. Identifier-style names keep both the runtime object and the inferred types sane.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What is the practical difference between c.var.userId and c.get('userId')?",
    "options": [
      "c.var is the request body; c.get reads headers",
      "c.var throws if unset, c.get returns undefined",
      "c.var is a typed convenience accessor over the same Variables store that c.get/c.set use",
      "c.var only works in middleware, never handlers"
    ],
    "correctIndex": 2,
    "explanation": "c.var mirrors the declared Variables as properties for ergonomics and typing. Underneath it is the same per-request store populated via c.set in middleware.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "What does const { createMiddleware, createHandlers } = createFactory<E>() give you?",
    "options": [
      "A new server and a new router",
      "Env-bound factories so middleware and handlers you export are typed against E without repeating generics",
      "Automatic route registration on import",
      "A way to disable strict mode in handlers"
    ],
    "correctIndex": 1,
    "explanation": "createFactory binds an Env once and returns typed creators. Modules exporting handlers/middleware with createHandlers get correct c.env/c.var typing at every definition site.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "If two handlers are registered for the same method+path and the first calls await next(), what serves the request?",
    "options": [
      "The first handler's return value is always final",
      "Registration order is irrelevant; Hono picks randomly",
      "The second handler runs downstream and its response becomes final unless the first replaces c.res afterwards",
      "Both run in parallel and responses are merged"
    ],
    "correctIndex": 2,
    "explanation": "Multiple handlers on one route form a mini-chain. Calling next() delegates to the subsequent handler; without next() the first handler's response ends the chain.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "When is c.req.parseBody() preferable to reading c.req.raw.formData() directly?",
    "options": [
      "parseBody returns a plain object of fields for urlencoded/multipart bodies, which is simpler than handling the FormData API when you do not need files' metadata",
      "parseBody works only on JSON bodies",
      "raw.formData() cannot be used in Hono at all",
      "parseBody automatically validates uploaded file types"
    ],
    "correctIndex": 0,
    "explanation": "parseBody collapses form submissions into a field-keyed object (the same shape a 'form' validator checks). Drop to raw.formData() when you need File objects and their details explicitly.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What can go wrong when two routes differ only in a parameter name, such as /users/:id and /users/:userId?",
    "options": [
      "Nothing; parameter names are irrelevant because handlers receive no names",
      "The router prefixes both paths with /users automatically",
      "The second registration silently renames the first handler's parameter in its closure",
      "Both patterns match the same path shape, so dispatch depends on router rules and the handlers can shadow each other instead of serving distinct resources"
    ],
    "correctIndex": 3,
    "explanation": "The two patterns describe the same path shape. Treat them as one route with two names: pick one canonical parameter name, or differentiate them by method or static segments.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Why is c.executionCtx.waitUntil(...) useful on Cloudflare Workers after a response is ready?",
    "options": [
      "It keeps the HTTP response open until the background work finishes",
      "It is required before c.json() may be called",
      "It converts the handler into a WebSocket",
      "It registers work the runtime may keep doing after responding (for example logging or cache warming) without delaying the client"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil extends the invocation's lifetime for background tasks while the response returns immediately. It suits fire-and-forget analytics or post-response writes that must not slow the client.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What does registering several middlewares in one call, such as app.use(a, b, c), mean for execution order?",
    "options": [
      "They are merged into one middleware and run in parallel",
      "Only the last middleware in the list is registered",
      "Registration order is reversed at use time",
      "They run as a chain in the order listed: earlier middleware wraps later middleware around await next()"
    ],
    "correctIndex": 3,
    "explanation": "Variadic use() composes the listed functions in order. The first listed is outermost, so its pre-next code runs first and its post-next code runs last.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "If middleware assigns c.res and a later handler returns nothing, what is sent to the client?",
    "options": [
      "A 500, because handlers must always return a Response",
      "An empty 204 forced by returning undefined",
      "The previous request's response, reused by the runtime",
      "The response held on the Context does not vanish just because the handler returned nothing, so the middleware-assigned c.res can serve as the final response"
    ],
    "correctIndex": 3,
    "explanation": "The Context carries the current response. A handler that only reads data (or relies on upstream code that already set c.res) can leave that response in place instead of returning a new one.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "How does c.req.header('Authorization') behave with respect to header name casing?",
    "options": [
      "Header names must match the client's exact casing or the result is undefined",
      "It returns the header only for requests sent by hc clients",
      "It lowercases the value before returning it",
      "Header lookup via the underlying Headers object is case-insensitive, so 'authorization' and 'Authorization' find the same value"
    ],
    "correctIndex": 3,
    "explanation": "HTTP header names are case-insensitive and Fetch Headers normalises lookup. A client that sends X-Custom and a handler asking for x-custom still meet.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What is a safe way to inspect a request body in logging middleware without breaking a downstream JSON validator?",
    "options": [
      "Read and parse the body in the logger, then let the validator re-read the same disturbed stream",
      "Store the parsed object in c.env for the validator",
      "Ask the client to send the body twice",
      "Clone the raw Request before reading your copy, and leave the original body for downstream"
    ],
    "correctIndex": 3,
    "explanation": "Cloning before consuming gives each side its own readable copy. The validator downstream then parses the untouched original stream as usual.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "middleware"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "How can an hc client be pointed at an in-process test double instead of a real HTTP server?",
    "options": [
      "It cannot; hc always opens sockets",
      "By calling $url with a test body",
      "By registering the client with app.use()",
      "By giving hc a custom fetch implementation in its options, which intercepts requests the client makes"
    ],
    "correctIndex": 3,
    "explanation": "hc accepts a fetch option. Supplying a fetch backed by app.request or a stub lets tests exercise the typed client without a listening port.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Why should role checks live in middleware or handlers after authentication middleware has populated the user?",
    "options": [
      "Roles are read from the JWT header before signature checks",
      "Role middleware must run before the token is verified",
      "Middleware cannot read jwtPayload, so checks must be in the client",
      "Authentication answers who, authorisation answers whether this who may do this; conflating them makes 401 and 403 responses wrong"
    ],
    "correctIndex": 3,
    "explanation": "Authentication establishes identity; authorisation then decides permission and chooses 403 for an authenticated-but-forbidden user. Keeping the steps separate keeps those statuses meaningful.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "What is the practical difference between jwt middleware and manually verifying a token in every handler?",
    "options": [
      "Manual verification is faster because headers are skipped",
      "The middleware reads no token at all",
      "Manual code produces a different payload format",
      "Middleware centralises secret/alg/cookie configuration and rejection, so handlers only read the verified payload"
    ],
    "correctIndex": 3,
    "explanation": "Centralising verification avoids repeating secret handling, expiry checks, and 401 shaping in every handler. Handlers can trust that reaching them means the token verified.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "middleware"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "What does the CORS allowHeaders option control on a preflight response?",
    "options": [
      "Which response headers scripts may read",
      "How many origins may call the API",
      "The maximum request body size",
      "Which requested headers (Access-Control-Allow-Headers) the server permits the follow-up cross-origin request to send"
    ],
    "correctIndex": 3,
    "explanation": "Preflight negotiates both method and headers. allowHeaders lists non-simple request headers such as Authorization or X-Api-Key that browsers may send after a successful preflight.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Why parse cookies with getCookie instead of splitting the raw Cookie header by hand in handlers?",
    "options": [
      "Hand splitting is required, getCookie is deprecated",
      "Raw splitting returns typed values instead of strings",
      "getCookie verifies cookie signatures automatically",
      "getCookie parses name/value pairs (including values containing '=') so handlers do not reimplement header grammar"
    ],
    "correctIndex": 3,
    "explanation": "The Cookie header is a list of pairs with its own separator rules. The helper centralises that parsing, including edge cases such as '=' inside a value.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "When piping an upstream fetch response body through a Hono handler, what does returning a new Response fed by that body stream achieve?",
    "options": [
      "It forces the upstream body through JSON parsing first",
      "It buffers the whole body in memory before sending anything",
      "It turns the response into an SSE stream",
      "The client receives chunks as the upstream producer emits them, without the handler materialising the full body"
    ],
    "correctIndex": 3,
    "explanation": "Fetch bodies are streams. Handing a ReadableStream to Response lets the runtime forward chunks incrementally, keeping latency and memory low for large or slow upstreams.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Why would a team reach for an adapter that exposes getRequestListener instead of serve() on Node.js?",
    "options": [
      "It disables Hono routing inside the listener",
      "serve() cannot be used with app.fetch",
      "getRequestListener starts the RPC client",
      "The team already owns an http.Server (custom timeouts, sockets, or another framework) and wants Hono to handle requests it receives"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener returns the (req, res) callback an existing Node server invokes per request. serve() is the shortcut when Hono should own the server itself.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "What does it mean that ecosystem tooling such as ORMs, queues, or auth libraries integrate with Hono without modifying its core?",
    "options": [
      "They replace app.fetch with their own dispatcher",
      "They require forking the router",
      "They run only in the browser",
      "They work through ordinary handler/middleware code and Fetch-standard Request/Response values, so Hono stays the routing layer"
    ],
    "correctIndex": 3,
    "explanation": "Because handlers are plain functions over standard objects, an ORM call, queue enqueue, or auth check slots into a handler or middleware. Integration does not need framework-internal hooks.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What warning applies when a sub-app already uses basePath('/v1') and is then mounted with app.route('/api', subApp)?",
    "options": [
      "The mounts cancel out and routes serve at '/'",
      "basePath is ignored once a sub-app is mounted anywhere",
      "TypeScript forbids combining basePath with route()",
      "Prefixes stack, so the effective route becomes /api/v1/... unless one of the two prefixes is dropped"
    ],
    "correctIndex": 3,
    "explanation": "Mounting prepends /api and the sub-app's own routes already carry /v1 under its basePath. Choose one place to own each prefix segment to avoid doubled paths.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "How does the built-in cache middleware's Cache-Control maxAge differ from an ETag?",
    "options": [
      "maxAge is a validator; ETag tells caches how long to reuse a response",
      "They are the same header with two spellings",
      "maxAge states a freshness lifetime for stored responses, while an ETag identifies a version for revalidation",
      "Neither applies to GET responses"
    ],
    "correctIndex": 2,
    "explanation": "Freshness (max-age) says reuse without asking; an ETag says ask cheaply whether the stored copy is still current. The cache middleware leans on Cache-Control directives for its stored entries.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "In Hono JSX, what happens when a component spreads props onto an intrinsic element, such as <a {...props}>?",
    "options": [
      "Spread attributes become the element's text content",
      "Spreading is only valid on components, never elements",
      "The element loses all attributes when spread is used",
      "Spread props are passed as attributes to that element, so callers can forward href, class, and handlers through one object"
    ],
    "correctIndex": 3,
    "explanation": "JSX compiles spread onto the target. On an intrinsic element the keys become HTML attributes, which is how small wrapper components forward props without enumerating each one.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Why would a test abort an app.request via a Request signal instead of just ignoring its result?",
    "options": [
      "app.request rejects all requests with signals",
      "Aborting only changes the response status text",
      "Signals are ignored by Fetch implementations",
      "An aborted signal mirrors a client disconnect reaching the handler, exercising timeout and cancellation paths inside the app"
    ],
    "correctIndex": 3,
    "explanation": "Handlers can observe c.req.raw.signal. Passing an already-aborted or aborting signal in tests verifies the app stops work the way it would for a vanished client.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What is the fallback if a custom onError handler itself throws while formatting an error?",
    "options": [
      "The client receives the original handler's response unchanged",
      "Hono retries the original handler once",
      "The error propagates to a last-resort 500-style response rather than looping through onError forever",
      "The process exits with the thrown error"
    ],
    "correctIndex": 2,
    "explanation": "Error handling must terminate. If formatting onError also fails, the framework falls back to a generic error response instead of recursing through the same handler.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "What does Hono's TrieRouter (used by some setups) emphasise compared with a purely pattern-list router?",
    "options": [
      "It stores handlers in a cookie",
      "It requires every route to be a WebSocket",
      "It disables static-segment priority",
      "It organises path segments in a tree so shared prefixes are traversed once during matching"
    ],
    "correctIndex": 3,
    "explanation": "A segment tree shares common prefixes between routes during lookup. That suits APIs with many routes sharing prefixes such as /orgs/:id/... subtrees.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Why keep c.set values request-scoped instead of writing per-user data into a module-level variable in middleware?",
    "options": [
      "Module variables are slower to read",
      "Context storage is shared across processes",
      "Hono forbids module-level variables entirely",
      "Concurrent requests interleave at await points, so a shared variable would leak one user's value into another's response"
    ],
    "correctIndex": 3,
    "explanation": "Async handlers yield at awaits, letting other requests run in between. Per-request Context storage is the isolation boundary that prevents cross-user leaks.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "What interaction should be considered when both compress() and etag() middleware are registered?",
    "options": [
      "They cancel each other and both become no-ops",
      "compress() disables conditional requests entirely",
      "etag() must be registered before the router exists",
      "Compression changes the body, so revalidation semantics must refer to the representation actually sent for the negotiated encoding"
    ],
    "correctIndex": 3,
    "explanation": "An ETag identifies a representation. If compression alters bytes per Accept-Encoding, caches need validators consistent with the encoded variant being served.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "How does the typescript story for hc change when a server route returns c.json with a status but no explicit object schema?",
    "options": [
      "Inference fails and the client type becomes any automatically",
      "Statuses are ignored by the type system in all cases",
      "The client still infers the literal payload shape from the c.json argument and the status as a literal type",
      "hc requires a Zod schema before it can type any route"
    ],
    "correctIndex": 2,
    "explanation": "c.json(obj, 201) contributes both the object shape and the 201 literal to the route type. hc surfaces that union without needing a separate schema definition.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "What is the purpose of Hono's helper for reading a validated cookie target in a handler?",
    "options": [
      "It re-parses the Cookie header from scratch in an untyped way",
      "It deletes cookies after validation",
      "It converts cookies into JSON body fields",
      "It returns the checked cookie values under the declared schema, so handlers read typed session/theme values instead of raw header fragments"
    ],
    "correctIndex": 3,
    "explanation": "A 'cookie' target validator collects cookie pairs into an object checked against the schema. valid('cookie') then gives handlers typed values rather than manual header splitting.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "When is app.on with a custom method string such as 'PURGE' preferable to app.all?",
    "options": [
      "app.all cannot register any handler",
      "Custom methods are handled by the RPC client instead",
      "app.on targets exactly the listed method(s), while app.all would also answer GET/POST against the same path",
      "Methods must be registered lowercase for app.all to work"
    ],
    "correctIndex": 2,
    "explanation": "app.on takes an explicit method list, so a PURGE-only handler does not swallow ordinary verbs on that path. apps.all is for genuinely any-method endpoints.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Given app.get('/shops/:shopId/items/:itemId', (c) => c.json(c.req.param())) and GET /shops/s9/items/i4, the JSON body is?",
    "options": [
      "{\"shopId\":\"s9\"} only, because nested params stop at the first capture",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"} but with numeric values for ids",
      "{\"s9\":\"i4\"} keyed by value instead of by name",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"} with both captures as strings"
    ],
    "correctIndex": 3,
    "explanation": "param() with no argument returns every named capture keyed by its declared name. Both shopId and itemId appear as strings.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Given middleware: c.set('visits', 1); await next(); c.set('visits', 2) and a handler that returns c.text(String(c.get('visits'))), what body does the client receive?",
    "options": [
      "'2', because post-next sets run before the handler",
      "An empty body, because sets after next() are discarded",
      "'12', because both values are appended",
      "'1', because the handler runs downstream between the two sets and answers before the second set executes"
    ],
    "correctIndex": 3,
    "explanation": "The handler executes during await next(), between the two c.set calls. It therefore reads 1; the later set to 2 happens after the response was produced.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Given app.patch('/notes/:id', (c) => c.json({ id: c.req.param('id'), ok: true })) and a PATCH /notes/n77 request, the response is?",
    "options": [
      "404, because Hono has no patch helper",
      "405, because PATCH needs app.on",
      "{\"id\":77,\"ok\":true} with the id parsed as a number",
      "{\"id\":\"n77\",\"ok\":true} echoed from the named capture"
    ],
    "correctIndex": 3,
    "explanation": "app.patch registers a PATCH route like the other verb helpers. The captured id stays the string 'n77' from the path segment.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Given handler: const raw = c.req.raw.clone(); const copy = await raw.text(); const parsed = await c.req.json(); return c.json({ copy, echoed: parsed.n }), and the client POSTs JSON {\"n\":5}, the response is?",
    "options": [
      "A 500, because clone() cannot be called on raw",
      "{\"copy\":\"\",\"echoed\":5}, because the clone drains the original",
      "{\"copy\":\"{\\\"n\\\":5}\",\"echoed\":5} with both reads succeeding because the clone was taken before consuming either body",
      "{\"copy\":\"\",\"echoed\":null}, because raw.text() consumes the original body"
    ],
    "correctIndex": 2,
    "explanation": "Cloning before any read tees the stream into two consumable copies. The clone yields the raw text and the original still parses as JSON downstream.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Given zValidator('json', z.object({ qty: z.coerce.number().int() })) on POST /cart and body {\"qty\":\"3\"}, the handler reads valid('json').qty as?",
    "options": [
      "The string '3', because coercion is output-only",
      "A rejected request, because JSON numbers must arrive as numbers",
      "null, because qty is dropped when types differ",
      "3 (number), because z.coerce.number() converts the string during validation"
    ],
    "correctIndex": 3,
    "explanation": "Coercion schemas transform wire values at parse time. A string '3' in JSON can still coerce to the number 3 for the handler.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Given const client = hc<AppType>('http://api.test', { headers: { 'X-App': 'shop' } }) and a call client.items.$get(), which URL and header does the request use?",
    "options": [
      "GET http://api.test/items with no custom header, because headers only apply to $post",
      "POST http://api.test/items with the header in the JSON body",
      "GET http://api.test/X-App with shop as a query value",
      "GET http://api.test/items with X-App: shop supplied by the client options on every call"
    ],
    "correctIndex": 3,
    "explanation": "Client-level headers from hc options are applied to requests the client issues. The $get to /items carries X-App: shop alongside the typed route.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Given new Hono<{ Variables: { traceId: string } }>() and a handler reading c.var.traceId with no middleware having set it, what does the handler observe at runtime?",
    "options": [
      "A compile-time guarantee that the value is a non-empty string",
      "The string 'undefined' from c.var",
      "undefined at runtime despite the declared type, because types do not populate the per-request store",
      "An empty Hono app instance supplied by the factory"
    ],
    "correctIndex": 2,
    "explanation": "Generics describe the intended shape; they do not run middleware. If nothing calls c.set('traceId', ...), the runtime value is absent regardless of the declared type.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Given app.use('/deals/*', basicAuth({ verify: (u, p) => u === 'promo' && p === 'deal1' })) and GET /deals/today with Basic promo:deal1, plus GET /catalog without auth, the outcomes are?",
    "options": [
      "Both requests return 401, because scoped auth applies globally",
      "GET /deals/today returns 401 and /catalog returns 200",
      "GET /deals/today passes auth to its handler while /catalog never runs the scoped middleware and returns normally",
      "Both handlers run without auth, because basicAuth only logs credentials"
    ],
    "correctIndex": 2,
    "explanation": "Path-scoped basicAuth guards only /deals/*. Correct credentials reach the deals handler; /catalog is outside the pattern and unaffected.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Given jwt({ secret: 's3cr3t', cookie: 'auth' }) and a request carrying Cookie: auth=<valid-token>, the protected handler reads the payload as?",
    "options": [
      "401, because jwt middleware ignores cookies when a secret is set",
      "undefined, because cookie tokens need decode() in the handler",
      "The verified payload from c.get('jwtPayload'), because the cookie token was verified like a Bearer token",
      "A 500, because cookie names cannot contain 'auth'"
    ],
    "correctIndex": 2,
    "explanation": "With cookie configured, jwt middleware extracts the token from that cookie and verifies it the same way. Downstream code reads the verified payload as usual.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Given cors({ origin: 'https://shop.example', allowHeaders: ['X-Cart-Id'] }) and a preflight requesting X-Cart-Id, the preflight response includes?",
    "options": [
      "A 401 asking for the X-Cart-Id value",
      "No allow-headers, because allowHeaders only affects actual requests",
      "Access-Control-Allow-Origin: * replacing the configured origin",
      "Access-Control-Allow-Headers listing X-Cart-Id (plus defaults), so the browser may send that header on the real request"
    ],
    "correctIndex": 3,
    "explanation": "Preflight negotiates custom request headers. Listing X-Cart-Id in allowHeaders advertises it in Access-Control-Allow-Headers so the follow-up request may carry it.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Given a handler: setCookie(c, 'lang', 'fr=CA', { path: '/' }); then a later request sends Cookie: lang=fr=CA, getCookie(c, 'lang') returns?",
    "options": [
      "'fr'",
      "The whole 'lang=fr=CA' pair including the name",
      "undefined, because values with '=' are dropped",
      "'fr=CA', because the value may legally contain '=' and parsing splits only on the first '='"
    ],
    "correctIndex": 3,
    "explanation": "Cookie parsing splits each pair at its first '='. The remaining 'fr=CA' is the value, which is why getCookie returns it intact.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Given an SSE handler using streamSSE that writes event 'tick' with data '1', then '2', a reconnecting EventSource that sent Last-Event-ID: 1 should receive?",
    "options": [
      "The two events merged into one data field",
      "Automatically the missed '2' event resent by Hono core",
      "A 404, because SSE streams cannot be reconnected",
      "Only a fresh subscription with no replay guarantee from the protocol itself; replay depends on the server handler using the last id to resume its event source"
    ],
    "correctIndex": 3,
    "explanation": "SSE reconnection is a browser behaviour; resumption is application logic. The server reads Last-Event-ID itself and decides what to replay from its own event log.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Given getRequestListener(app) passed to an existing http.createServer, an incoming Node request is handled by?",
    "options": [
      "The RPC client intercepting socket traffic",
      "Hono opening a second server on a random port per request",
      "Express middleware synthesised from the routes",
      "The listener converting it to a Fetch Request, calling app.fetch, and writing the Response back to the Node response object"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener is the Node bridge: it adapts req/res to the Fetch objects app.fetch expects and streams the returned Response back out.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Given const billing = new Hono().post('/charge', h); app.route('/pay', billing); a POST /pay/charge request is served by?",
    "options": [
      "404, because route() only mounts GET handlers",
      "The root app's notFound handler, because sub-app POSTs are dropped",
      "billing's /charge handler under the /pay prefix, returning its normal response",
      "A GET /charge handler, because POST is rewritten on mount"
    ],
    "correctIndex": 2,
    "explanation": "Mounting preserves methods as well as paths. POST /pay/charge matches the sub-app's POST /charge route composed under /pay.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Given cache middleware with maxAge 60 on a GET /feed that returns 'v1', a second identical GET within 60 seconds receives?",
    "options": [
      "A fresh 500, because cached responses expire immediately",
      "A redirect to /feed?cached=1",
      "v1 only if the client re-sends an ETag",
      "The stored 'v1' response with Cache-Control freshness instead of re-running the handler within maxAge"
    ],
    "correctIndex": 3,
    "explanation": "Cache middleware stores the response under its key for the maxAge window. Repeat requests inside that window are served from cache without re-running the handler.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Given JSX const Row = (p) => <li {...p}>{p.label}</li> used as <Row class=\"hot\" label=\"Sale\" />, the rendered <li> contains?",
    "options": [
      "Nothing, because components cannot spread onto elements",
      "Only label=\"Sale\", because class is consumed by the component",
      "The literal text '{...p}', because spreads are not compiled",
      "class=\"hot\" label=\"Sale\" as attributes and 'Sale' as text, because spread forwards props while children render the label"
    ],
    "correctIndex": 3,
    "explanation": "Spreading p onto <li> forwards its entries as attributes, and {p.label} renders as the element's text. Wrapper components like Row rely on exactly this forwarding.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Given app.onError((err, c) => { throw new Error('formatter down') }) and a handler that throws new Error('db'), a GET request receives?",
    "options": [
      "The original 'db' error body, because onError is retried",
      "A 200 with an empty body from the failed formatter",
      "A hang, because error handling waits for onError to return",
      "A generic 500 fallback response, because the custom error formatter itself failed"
    ],
    "correctIndex": 3,
    "explanation": "A throwing onError cannot be its own fallback. Hono answers with a last-resort error response instead of recursing or hanging.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Given a Workers handler: c.executionCtx.waitUntil(logLater()); return c.text('ok'), the client receives?",
    "options": [
      "'ok' only after logLater() completes, because waitUntil blocks the response",
      "A stream that stays open until logging finishes",
      "Nothing until the next request triggers the log",
      "'ok' immediately, while logLater() continues under waitUntil after the response is sent"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil is for post-response work on Workers. The client is answered straight away and the runtime keeps the invocation alive for the logging promise.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Given app.use(first, second) where each logs 'in' before await next() and 'out' after, and a handler logging 'H', the log sequence is?",
    "options": [
      "second-in, first-in, H, first-out, second-out",
      "H, first-in, second-in, first-out, second-out",
      "first-in, H, second-in, second-out, first-out",
      "first-in, second-in, H, second-out, first-out"
    ],
    "correctIndex": 3,
    "explanation": "Variadic use() composes in listed order. first is outermost: it enters first and exits last, with second and the handler nested inside it.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Given middleware: c.res = c.text('preset', 202); await next() is never called by the handler, which simply returns; a GET receives?",
    "options": [
      "A 500, because the handler returned undefined",
      "204 with an empty body forced by the undefined return",
      "The handler's own implicit text response",
      "202 with body 'preset', because the Context response set upstream stands when the handler produces none"
    ],
    "correctIndex": 3,
    "explanation": "The upstream middleware short-circuits the chain with c.res preset, so no downstream handler runs. That preset response is the final answer.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Given a client sends header 'AUTHORIZATION: Bearer tok' and a handler reads c.req.header('authorization'), the value is?",
    "options": [
      "undefined, because casing must match exactly",
      "The empty string, because header names are case-sensitive in Fetch",
      "'Bearer tok', because Headers lookup is case-insensitive",
      "'authorization', because the lookup echoes the queried name"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers normalises name lookup case-insensitively. The handler asking for 'authorization' finds the client's 'AUTHORIZATION' entry.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Given hc<AppType>('http://unused.test', { fetch: async () => new Response(JSON.stringify({ stub: true }), { status: 200 }) }) and await client.ping.$get(), the call returns?",
    "options": [
      "A network error, because unused.test does not resolve",
      "The real /ping response fetched over HTTP",
      "A 404 from the server at unused.test",
      "The stubbed 200 { stub: true } response, because the custom fetch answers instead of the network"
    ],
    "correctIndex": 3,
    "explanation": "The fetch option replaces transport. hc hands the request to the supplied fetch, so tests can stub responses deterministically without any server.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Given jwt middleware plus a role middleware after it, and a request with a valid token whose role claim is 'viewer' hitting an admin-only handler, the response is?",
    "options": [
      "401, because role failures are authentication failures",
      "200, because a valid token grants every role",
      "A redirect to /login with the viewer session kept",
      "403 Forbidden, because the user authenticated but is not authorised for admin"
    ],
    "correctIndex": 3,
    "explanation": "401 means unidentified; 403 means identified but not permitted. The role check after successful authentication correctly produces 403 for the viewer.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Given cors({ origin: 'https://admin.example', allowHeaders: ['Authorization', 'X-Trace'] }) and a preflight from that origin requesting header X-Trace, the browser proceeds because?",
    "options": [
      "Preflight always succeeds for same-path requests",
      "allowHeaders is ignored for credentialed requests",
      "The response echoes Access-Control-Allow-Origin for admin.example and lists X-Trace among allowed headers",
      "The server answers the preflight with the X-Trace value itself"
    ],
    "correctIndex": 2,
    "explanation": "A matching origin plus X-Trace in Access-Control-Allow-Headers satisfies preflight negotiation. The browser then sends the real request with that header.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Given a handler streams an upstream body: const up = await fetch('https://files.example/big'); return new Response(up.body), a client downloading it receives?",
    "options": [
      "The whole body re-encoded as JSON by Hono core",
      "A 500, because handlers may only return c.text/c.json results",
      "An empty body, because upstream streams cannot be returned",
      "Chunks forwarded as the upstream produces them, without buffering the full file in the handler"
    ],
    "correctIndex": 3,
    "explanation": "Returning a Response over the upstream ReadableStream pipes bytes through incrementally. Memory stays bounded instead of loading the entire file first.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Given const listener = getRequestListener(app); const server = http.createServer(listener); server.listen(3100), requests to port 3100 are handled by?",
    "options": [
      "Express-style routing synthesised by the adapter",
      "Static file serving only, with routes ignored",
      "The RPC client running inside the Node process",
      "Hono's app.fetch reached through the listener converting each Node request"
    ],
    "correctIndex": 3,
    "explanation": "Your own Node server receives the sockets; the listener adapts each request to Fetch form, invokes app.fetch, and writes the Response back.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Given const sub = new Hono().basePath('/v2').get('/status', h); app.route('/api', sub); GET /api/status returns?",
    "options": [
      "200 from h, because basePath is dropped when mounting",
      "404, because basePath and route() cannot coexist",
      "200 from h at /api/v2/status only, because both prefixes stack",
      "A redirect from /api/status to /api/v2/status"
    ],
    "correctIndex": 2,
    "explanation": "Mounting prepends /api while the sub-app's own basePath already prefixes /v2. The effective path is /api/v2/status, so /api/status matches nothing.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Given cache middleware with maxAge 30 fronting GET /feed, and a request arriving after 31 seconds, the handler runs again because?",
    "options": [
      "Cache entries are keyed by user agent only",
      "maxAge is only a hint browsers may ignore server-side",
      "The stored entry outlived its freshness lifetime, so the middleware re-executes downstream and stores the new response",
      "The client receives 304 because maxAge expiry synthesises conditional requests"
    ],
    "correctIndex": 2,
    "explanation": "After maxAge the cached copy is stale. The middleware misses (or revalidates) and the handler produces a fresh response to store for the next window.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Given JSX <span {...{ id: 'x1', title: 'Tip' }}>hi</span> rendered with c.html, the output span carries?",
    "options": [
      "No attributes, because object spreads are ignored on elements",
      "id=\"x1\" and title=\"Tip\" attributes with text 'hi'",
      "A literal '{...}' attribute name",
      "Only the title, because id is reserved by the runtime"
    ],
    "correctIndex": 1,
    "explanation": "Spreading an object onto an intrinsic element assigns each key as an attribute. The span renders with both id and title around its text.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Given const ctrl = new AbortController(); ctrl.abort(); const res = await app.request(new Request('http://t/slow', { signal: ctrl.signal })) and a handler awaiting a long operation that checks c.req.raw.signal.aborted, the handler observes?",
    "options": [
      "signal.aborted === false, because app.request strips signals",
      "A normal completed response, because aborted requests are retried",
      "signal.aborted === true, so the handler can abandon work for a client that is already gone",
      "signal.aborted === true but only after the handler returns, because signals are buffered"
    ],
    "correctIndex": 2,
    "explanation": "The Request passed to app.request carries its signal into the handler as c.req.raw.signal. An already-aborted signal lets cancellation-aware code stop immediately.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Given TrieRouter-style prefixes /orgs/:org/settings and /orgs/:org/members, a request to /orgs/o1/settings is matched by traversing?",
    "options": [
      "The shared /orgs/:org segment once, then branching to the settings branch",
      "Every registered pattern from scratch in registration order",
      "A cookie lookup before any path matching",
      "The RPC client's route table instead of the server router"
    ],
    "correctIndex": 0,
    "explanation": "A segment tree shares the common prefix during lookup. Matching walks /orgs, the :org capture, then selects the settings branch below it.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Given two concurrent requests whose handlers both await a sleep after middleware sets c.set('userId', <that request's user>), each handler reading c.get('userId') sees?",
    "options": [
      "Whichever userId was set most recently by either request",
      "undefined for both, because sets are lost across awaits",
      "The same first userId in both responses",
      "Its own request's userId, because Context storage is per-request even while handlers interleave"
    ],
    "correctIndex": 3,
    "explanation": "Each request owns its Context regardless of interleaving at awaits. Concurrent handlers never observe each other's c.set values.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Given app.on('PURGE', '/cache', (c) => c.text('purged')) and GET /cache, the response is?",
    "options": [
      "'purged', because app.on matches every method for the path",
      "405 Method Not Allowed synthesised by core routing",
      "404 from notFound, because only a PURGE handler is registered for /cache",
      "200 with an empty purge confirmation body"
    ],
    "correctIndex": 2,
    "explanation": "app.on registers exactly the listed method. A GET matches no handler on that path, so default notFound handling answers instead of running the PURGE handler.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Given zValidator('cookie', z.object({ theme: z.enum(['light', 'dark']) })) and Cookie: theme=neon, the result is?",
    "options": [
      "Passes with theme 'neon', because enums accept any string",
      "Passes with theme dropped, because unknown enum values are stripped",
      "Fails validation (400 by default), because 'neon' is not in the enum",
      "A 500, because cookie targets cannot be validated"
    ],
    "correctIndex": 2,
    "explanation": "The cookie target collects cookies into an object the schema checks. 'neon' violates the enum, so validation fails with the default failure response.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Given const route = new Hono().get('/health', (c) => c.json({ ok: true }, 200)); export type Route = typeof route; hc<Route>('http://h').health.$get() typing for 200 includes?",
    "options": [
      "An error type, because 200 responses cannot be typed",
      "{ ok: boolean } on the success branch matched by status 200",
      "only the URL string, because $get returns no body type",
      "Properties from every route in the file, merged"
    ],
    "correctIndex": 1,
    "explanation": "c.json(obj, 200) contributes { ok: boolean } as the 200 payload type. hc narrows the result by that status literal.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Given new Hono<{ Bindings: { DB: string } }>() with handler c.env.DB.concat('!') and app.request('/x', {}, { DB: 'main' }), the handler returns based on DB 'main' as?",
    "options": [
      "A type error at the app.request call site, because env cannot be mocked",
      "undefined.concat throwing, because mocks bypass Bindings typing",
      "'main!' typed as string, because the mock env satisfies the declared Bindings shape",
      "An empty string, because mock env values are discarded"
    ],
    "correctIndex": 2,
    "explanation": "The third app.request argument is the mock bindings object. Supplying DB: 'main' meets the declared shape, so the handler computes on that value.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Given bearerAuth({ verifyToken: async (t) => t.startsWith('live_') }) on /v2/* and a request to /v2/me with Authorization: Bearer live_abc, the handler sees?",
    "options": [
      "401, because bearerAuth only accepts tokens from cookies",
      "403, because token prefixes are treated as roles",
      "500, because verifyToken must be synchronous",
      "The /v2/me handler response, because the token passed the prefix check in verifyToken"
    ],
    "correctIndex": 3,
    "explanation": "bearerAuth delegates the decision to verifyToken. 'live_abc' satisfies the prefix predicate, so the request continues downstream.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Given jwt({ secret: 'k', alg: 'HS256' }) and a token whose exp claim is in the past sent to a protected route, the response is?",
    "options": [
      "200 with the expired payload trusted for one grace request",
      "500, because expired tokens are server errors",
      "401 from jwt middleware, because expiry is part of verification",
      "302 redirect to a refresh endpoint invented by the middleware"
    ],
    "correctIndex": 2,
    "explanation": "Verification includes exp. An expired token is rejected with 401 before handlers can trust its claims.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Given cors({ origin: ['https://one.example', 'https://two.example'] }) and a simple cross-origin GET from https://two.example, the response carries?",
    "options": [
      "Access-Control-Allow-Origin: https://two.example, echoing the matching configured origin",
      "Access-Control-Allow-Origin: * because lists collapse to wildcard",
      "No CORS headers, because simple requests skip CORS middleware",
      "Access-Control-Allow-Origin: https://one.example, the first list entry always"
    ],
    "correctIndex": 0,
    "explanation": "With a list of origins, the middleware matches the request Origin against the list and echoes the entry that matched, here two.example.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Given a handler: const pref = getCookie(c, 'theme') ?? 'light'; return c.text(pref) and a request with no theme cookie, the body is?",
    "options": [
      "'undefined' as literal text",
      "A 500, because getCookie throws when absent",
      "'light', because the nullish fallback supplies the default when the cookie is absent",
      "An empty body, because text() drops undefined preferences"
    ],
    "correctIndex": 2,
    "explanation": "getCookie returns undefined for a missing cookie. The ?? operator substitutes 'light', giving the handler its default preference.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Given streamSSE writes on a slow timer and the client disconnects, the handler's onAbort fires so it can?",
    "options": [
      "Restart the stream for the same client automatically",
      "Cancel timers and unsubscribe its producer instead of writing into a dead socket",
      "Compress the remaining chunks for reconnect",
      "Re-send the last event id as a cookie"
    ],
    "correctIndex": 1,
    "explanation": "onAbort notifies the producer that the consumer vanished. The handler should stop timers and subscriptions rather than keep generating events nobody receives.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Given Deno.serve({ port: 8000, handler: app.fetch }) and a request to port 8000, Deno delivers it by?",
    "options": [
      "Calling app.fetch with a standard Request and using the returned Response",
      "Starting a Node adapter server in the background",
      "Transpiling handlers to Deno.serveHttp routes automatically",
      "Invoking the RPC client for each incoming socket"
    ],
    "correctIndex": 0,
    "explanation": "Deno speaks Fetch natively, so app.fetch is the serve handler. No adapter translation layer is needed between Deno and the app.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Given a handler calls an ORM query (plain async function) then returns c.json(rows), the Hono-specific integration needed is?",
    "options": [
      "Registering the ORM as a router",
      "Replacing app.fetch with the ORM client",
      "Nothing framework-specific: the awaited rows are just data for c.json in an async handler",
      "A sub-app mounted per model"
    ],
    "correctIndex": 2,
    "explanation": "Ecosystem libraries are ordinary async code inside handlers. Hono routes the request; the ORM call is simply awaited work before responding.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Given const api = new Hono().get('/items', h); const app = new Hono().route('/v1', api); GET /v1/items reaches h, and GET /items reaches?",
    "options": [
      "h as well, because mounts also register the bare sub-path",
      "The api sub-app's notFound handler",
      "A redirect to /v1/items issued by route()",
      "404 from the root app, because the sub-route only exists under its /v1 mount"
    ],
    "correctIndex": 3,
    "explanation": "Mounting composes paths under the prefix only. The bare /items path was never registered on the root app, so it falls to notFound.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Given etag() middleware and compress() both registered, a repeat GET whose compressed representation is unchanged should return?",
    "options": [
      "200 with the full compressed body because etags only apply to identity encoding",
      "304 with no body when If-None-Match matches the current representation's tag",
      "A compressed 304 carrying the full body anyway",
      "412 because two caching middlewares conflict"
    ],
    "correctIndex": 1,
    "explanation": "A matching validator earns a bodiless 304 for the representation served. Compression changes bytes per negotiation, but a matched tag still short-circuits the body.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Given JSX component const Item = ({ label }) => <li>{label}</li> and <ul><Item label=\"Pen\" /></ul> via c.html, output contains?",
    "options": [
      "<ul><li>Pen</li></ul>",
      "<ul>Pen</ul> without the li the component returns",
      "<ul><Item label=\"Pen\" /></ul> as literal text",
      "Nothing, because components need client hydration first"
    ],
    "correctIndex": 0,
    "explanation": "Server JSX invokes the component function and emits its returned <li> inside the <ul>. The label prop becomes the element's text.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Given const res = await app.request('/boom'); where the handler throws new HTTPException(418, { message: 'teapot' }) and no onError is set, res.status is?",
    "options": [
      "500, because HTTPException defaults to server error",
      "418 with the exception message handled by default error handling",
      "200 with 'teapot' as a success body",
      "404, because thrown errors become not-found"
    ],
    "correctIndex": 1,
    "explanation": "Default handling honours HTTPException's chosen status and message. Only unexpected non-HTTP errors collapse to a generic 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Given app.get('/dup/:a', h1) and app.get('/dup/:b', h2) with h1 calling await next() and returning nothing, GET /dup/x is served by?",
    "options": [
      "h1, because the first registration always wins even after next()",
      "Neither, because duplicate shapes are a startup error",
      "h2 downstream, because next() delegates to the second matching handler",
      "Both handlers in parallel with merged bodies"
    ],
    "correctIndex": 2,
    "explanation": "Same-shape routes chain like middleware. h1's next() runs h2, whose response becomes final when h1 adds nothing afterwards.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Given middleware: await next(); c.res.headers.append('X-Seen', 'yes') and a handler returning c.json({ ok: true }), a GET response includes?",
    "options": [
      "No X-Seen header, because post-next code cannot touch responses",
      "X-Seen only on error responses",
      "A duplicate JSON body field named X-Seen instead of a header",
      "X-Seen: yes appended to the handler's response on the way out"
    ],
    "correctIndex": 3,
    "explanation": "After await next(), c.res is the downstream response and remains mutable for headers. Appending there decorates the final response for the client.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Given app.post('/echo', async (c) => c.json(await c.req.json())) and a validated variant where zValidator('json', schema) precedes the same handler reading c.req.valid('json'), the validated handler receives?",
    "options": [
      "The raw unparsed body again, because validators do not store results",
      "An empty object, because valid() only works in middleware",
      "The schema-parsed (and possibly coerced) JSON value, ready to echo",
      "A FormData object, because json validators normalise to form data"
    ],
    "correctIndex": 2,
    "explanation": "The validator stores its parsed output where valid('json') reads it. Handlers use that typed value instead of re-parsing the one-shot body stream.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "What does passing a custom router in `new Hono({ router })` let you choose?",
    "options": [
      "Which router implementation matches patterns for this app, instead of always using the default router selection",
      "A static folder for the app",
      "The JSON body encoding",
      "The session cookie name"
    ],
    "correctIndex": 0,
    "explanation": "new Hono({router}) selects the matcher for the app instead of relying on the default router selection.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "What is the difference between the RegExpRouter and TrieRouter ideas in Hono's router family?",
    "options": [
      "TrieRouter compiles every route to one regex and RegExpRouter stores routes in a trie",
      "RegExpRouter compiles routes into regular expressions for fast matching, while TrieRouter walks a segment tree",
      "RegExpRouter only handles query strings",
      "TrieRouter requires a database lookup per request"
    ],
    "correctIndex": 1,
    "explanation": "RegExpRouter precompiles patterns to regexps for speed; TrieRouter walks segments, aiding patterns regexps handle poorly.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "How does the SmartRouter choose how to serve requests?",
    "options": [
      "It randomly picks a router per request",
      "It merges routes into one static file",
      "It tries the RegExpRouter first and falls back to another router when a pattern is unsupported by RegExpRouter",
      "It delegates matching to the browser"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter tries RegExpRouter/backends in order and falls back when a pattern cannot be handled by the first.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Are Hono route paths case-sensitive for literal segments?",
    "options": [
      "No, all literal segments are lower-cased before matching",
      "Only uppercase segments match",
      "Case matters only for query values",
      "Yes, literal segments such as /Users and /users are different paths"
    ],
    "correctIndex": 3,
    "explanation": "Paths are matched literally, so differently-cased literal segments are different routes.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Does the query string participate in route matching?",
    "options": [
      "No, routes match the pathname and the query string is read separately with c.req.query()",
      "Yes, /items?x=1 needs a ?x=1 suffix in the pattern",
      "The query string becomes the '*' parameter",
      "Query values must match literal segments exactly"
    ],
    "correctIndex": 0,
    "explanation": "Matching uses only the pathname; query values are available separately via c.req.query().",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "What pattern form constrains a parameter with a regular expression?",
    "options": [
      "Square brackets appended to the literal path",
      "A brace pattern such as /posts/:slug{[a-z-]+} on a router that supports regex parameters",
      "A query flag named regex",
      "A separate routes.json entry per pattern"
    ],
    "correctIndex": 1,
    "explanation": "Regex-constrained parameters use :name{pattern} syntax on routers that support regexp parameters.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "When /static/logo.png and /static/* could both match a request for /static/logo.png, which pattern is more specific?",
    "options": [
      "The wildcard, because * is checked first",
      "The one registered second, regardless of pattern",
      "The literal /static/logo.png pattern, because a concrete segment beats a wildcard",
      "Neither, Hono reports a routing conflict"
    ],
    "correctIndex": 2,
    "explanation": "A literal segment is more specific than a wildcard, so it wins regardless of registration order.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Can one handler function be reused for several routes by registering it at multiple paths?",
    "options": [
      "No, each handler can only be registered once per app",
      "Only app.all allows reuse",
      "Reuse requires copying the function source",
      "Yes, the same handler can be passed to several app.get/app.post registrations"
    ],
    "correctIndex": 3,
    "explanation": "The same handler function can be registered for many method+path pairs.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "What does registering a catch-all pattern such as app.all('*', handler) achieve?",
    "options": [
      "A handler that matches any path, often used as an SPA or final fallback",
      "A handler only for the root path",
      "A route that only matches numeric ids",
      "A pattern that disables all other routes"
    ],
    "correctIndex": 0,
    "explanation": "app.all('*', handler) matches every path, providing SPA serving or a last-resort fallback.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "How is an encoded slash (%2F) inside a path segment treated?",
    "options": [
      "It always splits the path into two segments",
      "It makes the route fail to match",
      "It is appended to the query string",
      "It stays inside one segment for matching and decodes to / in the captured parameter"
    ],
    "correctIndex": 3,
    "explanation": "%2F does not split segments during matching; the captured value is percent-decoded afterwards.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "What kind of value does `c.json(data, status)` return?",
    "options": [
      "A web-standard Response with a JSON body, JSON content type and the given status",
      "A plain JavaScript object the runtime serialises later",
      "A cookie value",
      "A promise that middleware must resolve manually"
    ],
    "correctIndex": 0,
    "explanation": "c.json builds a JSON Response with application/json content type at the requested status.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "What does `c.text(body, status)` set on the response it builds?",
    "options": [
      "An application/json content type",
      "The body text with a text/plain content type and the chosen status",
      "A redirect Location header",
      "No content type at all"
    ],
    "correctIndex": 1,
    "explanation": "c.text builds a text/plain Response at the requested status.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "How can middleware add a header that should appear even when the handler later returns its own response?",
    "options": [
      "By writing it into the request body",
      "By returning a string from middleware",
      "Set it with c.header() before next(), so preset headers are merged into the handler's response",
      "Only handlers may set headers"
    ],
    "correctIndex": 2,
    "explanation": "Headers preset with c.header() before next() are merged into the downstream handler's response.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "What is the purpose of `c.res` on the Context?",
    "options": [
      "It stores request query values",
      "It is a database connection",
      "It lists registered routes",
      "It exposes the current response so middleware can inspect or replace it after next()"
    ],
    "correctIndex": 3,
    "explanation": "c.res exposes the in-flight response so middleware can inspect status/headers or replace it.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "What does assigning `c.res = newResponse` before next() do for a downstream handler that returns its own response?",
    "options": [
      "The handler's returned response replaces the preset one unless middleware reassigns c.res afterwards",
      "The preset response always wins and the handler is skipped",
      "It appends the preset body to the handler body",
      "It throws because c.res is read-only"
    ],
    "correctIndex": 0,
    "explanation": "A handler's returned response supersedes a previously preset c.res unless middleware reassigns it after next().",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "How does `c.status(code)` interact with a following `c.json(...)` that passes no status?",
    "options": [
      "c.json() always resets the status to 200",
      "The status set earlier is used for the response built by c.json()",
      "c.status() only works in middleware",
      "The status is stored as a cookie"
    ],
    "correctIndex": 1,
    "explanation": "c.status() records the status that the next response helper (called without a status) will use.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "handlers"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "What does `c.executionCtx` throw or do when accessed outside a Cloudflare Workers runtime?",
    "options": [
      "It returns process.env",
      "It creates a fake timer",
      "It throws because there is no execution context on that runtime",
      "It returns the request body"
    ],
    "correctIndex": 2,
    "explanation": "executionCtx is Workers-only; reading it elsewhere throws because there is no execution context.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "How are typed variables on the Context normally declared for c.set and c.get?",
    "options": [
      "By adding fields to topics.json",
      "By annotating the handler return type",
      "Variables are always `any` with no typing option",
      "Through the Variables generic on the app or factory, for example new Hono<{ Variables: { userId: string } }>()"
    ],
    "correctIndex": 3,
    "explanation": "Variables<E> typing makes c.set/c.get keys and value types checked at compile time.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "What does `c.newResponse(body, init)` give a handler that c.json() cannot express on its own?",
    "options": [
      "A fully custom Response built from a body plus status and headers init object",
      "A database transaction",
      "Automatic content negotiation",
      "A websocket upgrade"
    ],
    "correctIndex": 0,
    "explanation": "c.newResponse lets callers supply arbitrary body/status/headers instead of helper-fixed shapes.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "How can middleware append a second value to a response header instead of replacing it?",
    "options": [
      "By calling c.header twice with the same value, which always appends",
      "By setting the header on c.req instead",
      "Append mode is only available on handlers",
      "By passing { append: true } as the options argument to c.header(name, value, { append: true })"
    ],
    "correctIndex": 3,
    "explanation": "c.header's append option adds a value instead of overwriting the existing header.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "What does a middleware factory such as logger() return?",
    "options": [
      "A middleware function configured with those options, ready to register with app.use()",
      "An HTTP server instance",
      "A route handler that ends every request",
      "A JSON schema"
    ],
    "correctIndex": 0,
    "explanation": "Factories like logger() return a configured middleware function ready for app.use().",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "ecosystem"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "In the onion model, in what order does post-next() code run relative to the handler?",
    "options": [
      "Before the handler, always",
      "Post-next() code runs after the handler, from the innermost middleware outward",
      "Only when the handler throws",
      "In registration order on the way in only"
    ],
    "correctIndex": 1,
    "explanation": "Post-next() code runs on the way back out, innermost first, after downstream completes.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "What should middleware do with a response it wants to short-circuit?",
    "options": [
      "Call next() twice",
      "Throw a generic Error",
      "Return a Response (for example c.text('blocked', 401)) without calling next()",
      "Set a cookie and return undefined"
    ],
    "correctIndex": 2,
    "explanation": "Returning a Response without next() short-circuits: downstream handlers never run.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "How is createMiddleware from hono/factory typically used differently from a plain inline function?",
    "options": [
      "It compiles middleware to WebAssembly",
      "It registers the middleware globally automatically",
      "It replaces the need for next() entirely",
      "It creates a reusable middleware whose Context and environment are typed from the generic you supply"
    ],
    "correctIndex": 3,
    "explanation": "createMiddleware<E>() builds reusable middleware whose Context/env are typed by E.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Why should auth middleware usually run before handlers that read the authenticated user from c.get()?",
    "options": [
      "Because middleware that sets the user value on the Context must execute before the handler reads it",
      "Handlers cannot read Context variables at all",
      "Auth middleware must be last to work",
      "Order never matters in Hono"
    ],
    "correctIndex": 0,
    "explanation": "Middleware runs in registration order, so a setter must run before a handler/reader.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "What happens if middleware calls `await next()` and then returns a brand-new Response instead of touching c.res?",
    "options": [
      "Both responses are sent concatenated",
      "The returned response replaces the downstream response for the client",
      "The downstream response always wins",
      "Hono merges their bodies automatically"
    ],
    "correctIndex": 1,
    "explanation": "A Response returned after await next() replaces the downstream response entirely.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "How does path-scoped middleware registration with app.use('/api/*', mw) differ from app.use(mw)?",
    "options": [
      "Scoped middleware runs only after handlers",
      "Unscoped middleware runs only for POST",
      "The scoped form only runs for requests under /api/, while the unscoped form runs for every request",
      "Scoping changes the URL path"
    ],
    "correctIndex": 2,
    "explanation": "app.use('/api/*', mw) scopes mw to that prefix; app.use(mw) runs for all requests.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "When is response-modifying code placed after `await next()` rather than before it?",
    "options": [
      "Only for logging usernames",
      "When the handler has not been registered yet",
      "Never, post-next() code is ignored",
      "When it needs to inspect or change the final status, headers or body produced downstream"
    ],
    "correctIndex": 3,
    "explanation": "After next(), c.res holds the final response, so status/headers can be adjusted there.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "What is the effect of registering middleware with app.use(a, b, c) in one call?",
    "options": [
      "The middlewares run in the listed order as one composed chain",
      "They run in parallel and race",
      "Only the first one is registered",
      "They are sorted alphabetically"
    ],
    "correctIndex": 0,
    "explanation": "app.use(a, b, c) composes them in that order into one middleware chain.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Can middleware be a synchronous function when it does not await anything?",
    "options": [
      "No, middleware must always be async functions",
      "Sync middleware cannot set Context variables",
      "Sync middleware only works in tests",
      "Yes, a plain synchronous middleware that calls next() or returns a Response is valid"
    ],
    "correctIndex": 3,
    "explanation": "Middleware may be synchronous; async is only needed when it awaits something.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "What must a terminal handler do that middleware need not do?",
    "options": [
      "Return the Response that ends the request; middleware may instead call next() and return nothing",
      "Call next() to reach handlers always",
      "Return a plain object for Hono to serialise",
      "Terminal handlers cannot be async"
    ],
    "correctIndex": 0,
    "explanation": "Terminal handlers produce the final Response; middleware can pass control with next() and finish void.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Which registration helper registers a handler for every HTTP method on a path?",
    "options": [
      "app.any(path, handler)",
      "app.all(path, handler)",
      "app.use(path, handler) for terminal handling",
      "app.on('*', path, handler)"
    ],
    "correctIndex": 1,
    "explanation": "app.all registers the handler for every HTTP method on the path.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Why register one handler for both PUT and PATCH via app.on?",
    "options": [
      "PUT and PATCH must always have separate handlers",
      "app.on merges the two request bodies",
      "Both methods commonly replace/update the same resource, so one handler can implement the shared update logic",
      "One method would shadow the other"
    ],
    "correctIndex": 2,
    "explanation": "PUT and PATCH often share update semantics, so one app.on handler avoids duplication.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Can a single route registration take several handlers chained with next()?",
    "options": [
      "No, extra handlers throw a registration error",
      "Only middleware may be chained",
      "Chained handlers share one response body automatically",
      "Yes, handlers passed together run in order and each may call next()"
    ],
    "correctIndex": 3,
    "explanation": "Multiple handlers on one route run in order; each may await next() to continue.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "What does a handler return value of undefined mean when no middleware preset c.res?",
    "options": [
      "There is no terminal response from that handler, unlike returning a Response",
      "Hono synthesises a JSON {ok:true} body",
      "It is treated as status 204 automatically",
      "It retries the next route always"
    ],
    "correctIndex": 0,
    "explanation": "Returning undefined yields no terminal response from that handler (unlike a Response).",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Why do GET routes in Hono commonly also answer HEAD requests?",
    "options": [
      "HEAD is rewritten to POST by the router",
      "HTTP expects HEAD to behave like GET without a body, and Hono serves the GET handler for HEAD by default",
      "Browsers never send HEAD to APIs",
      "app.get registers HEAD explicitly in code"
    ],
    "correctIndex": 1,
    "explanation": "HEAD behaves like GET without a body; Hono serves GET routes for HEAD by default.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Can a handler return a plain web Response instead of a c.json()/c.text() result?",
    "options": [
      "No, handlers must use Context response helpers",
      "Plain Responses are only allowed in middleware",
      "Yes, returning new Response(body, init) directly is a valid handler result",
      "Returning a Response throws unless async"
    ],
    "correctIndex": 2,
    "explanation": "A handler may return any Response, including one built directly with new Response().",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "What does the fetch handler exposed as app.fetch accept and return?",
    "options": [
      "A Node IncomingMessage only",
      "A port number and a callback",
      "Nothing, it starts listening itself",
      "A standard Request and a Promise of a standard Response"
    ],
    "correctIndex": 3,
    "explanation": "app.fetch is the standard fetch handler: Request in, Promise<Response> out.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "When is app.on with a custom method string useful instead of app.all?",
    "options": [
      "When only a specific non-standard or single method should reach the handler",
      "When every method should match",
      "When registering global middleware",
      "When the path is a catch-all wildcard only"
    ],
    "correctIndex": 0,
    "explanation": "app.on('<METHOD>', ...) targets one (possibly custom) method, unlike app.all.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Can a handler delegate by returning the Response produced by calling another handler function?",
    "options": [
      "No, handlers may only return c.json() results",
      "Delegation requires app.route only",
      "The returned response is discarded",
      "Yes, returning that handler's Response makes it the response for this route"
    ],
    "correctIndex": 3,
    "explanation": "Returning another handler's Response delegates response production to that handler.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "What does c.req expose beyond the raw Request?",
    "options": [
      "HonoRequest helpers such as param(), query(), header() and valid() alongside the standard API",
      "Only Node.js stream methods",
      "A SQL query builder",
      "The route table"
    ],
    "correctIndex": 0,
    "explanation": "HonoRequest adds param/query/header/valid helpers on top of the standard Request API.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "What does c.req.header(name) return when the client sends that header twice?",
    "options": [
      "Only the last value",
      "The combined header value as a single string, per Fetch Headers semantics",
      "An array of values",
      "undefined, repeated headers are invalid"
    ],
    "correctIndex": 1,
    "explanation": "Fetch Headers.get() combines repeated headers into one comma-joined string.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "How can a handler parse query values directly from the full URL when needed?",
    "options": [
      "Only c.req.raw.query() is available",
      "Query strings are stripped from c.req.url",
      "With new URL(c.req.url).searchParams, alongside the c.req.query() helpers",
      "URL parsing requires the router"
    ],
    "correctIndex": 2,
    "explanation": "c.req.url is the full request URL, so URLSearchParams can read its query directly.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "How can a handler type an unvalidated JSON body read?",
    "options": [
      "Validators are the only way to type bodies",
      "Cast through unknown is required",
      "json() accepts a schema argument",
      "By calling c.req.json<YourType>() so the parsed value is typed"
    ],
    "correctIndex": 3,
    "explanation": "c.req.json<T>() offers a generic escape hatch for typed bodies without a validator.",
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
    "question": "What happens when a handler awaits c.req.json() on an empty body?",
    "options": [
      "JSON parsing throws, which flows to onError (typically a 400/500) unless the handler guards it",
      "It resolves to {} automatically",
      "It resolves to null",
      "The router returns 411 before the handler"
    ],
    "correctIndex": 0,
    "explanation": "Empty bodies are not valid JSON, so c.req.json() throws into error handling.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "error-handling"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "What does c.req.parseBody() handle that c.req.json() does not?",
    "options": [
      "JSON arrays with numeric ids",
      "Multipart and urlencoded form bodies, parsed into form fields",
      "Response headers",
      "Path parameters"
    ],
    "correctIndex": 1,
    "explanation": "parseBody parses multipart/urlencoded form fields, which json() cannot handle.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Why can a body be read only once through the standard Request stream?",
    "options": [
      "Hono deletes bodies after routing",
      "Validators cache every body forever",
      "A Fetch body is a one-shot stream unless it is cloned before consumption",
      "Bodies expire after one handler by design of the router"
    ],
    "correctIndex": 2,
    "explanation": "A Fetch body stream is consumed once; clone before reading twice.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Can a handler call c.req.text() and then c.req.json() on the same un-cloned request?",
    "options": [
      "Yes, Hono caches parsed bodies automatically",
      "Only if a validator runs between them",
      "Text reads are replayable by design",
      "No, the one-shot body stream is already consumed, so the second read fails unless the request was cloned first"
    ],
    "correctIndex": 3,
    "explanation": "Bodies are one-shot streams; a second read needs a clone taken before consuming.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "How does c.req.header(name) behave for a header the client did not send?",
    "options": [
      "It returns undefined",
      "It returns an empty string always",
      "It throws a TypeError",
      "It returns the header name itself"
    ],
    "correctIndex": 0,
    "explanation": "Missing headers read as undefined, so callers must handle absence explicitly.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "What does c.req.path return compared with c.req.url?",
    "options": [
      "The full URL including query",
      "Only the query string",
      "The request method",
      "Only the pathname portion, while url is the full request URL"
    ],
    "correctIndex": 3,
    "explanation": "c.req.path is only the pathname; c.req.url includes scheme, host and query.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Which request targets can Hono validator helpers validate besides the JSON body?",
    "options": [
      "Query, path params, headers, cookies, form data and JSON",
      "Only JSON and query",
      "Only the Authorization header",
      "Only multipart files"
    ],
    "correctIndex": 0,
    "explanation": "Validator helpers cover json, query, param, header, cookie and form targets, not just JSON.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "What does the `valid()` argument passed to a validator check function contain for the json target?",
    "options": [
      "The final Response",
      "The parsed JSON body value before schema or manual checking",
      "The route parameters object",
      "The raw request headers"
    ],
    "correctIndex": 1,
    "explanation": "A json validator's check function receives the parsed body value to inspect or transform.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Why does reading a validated value with c.req.valid('json') beat re-parsing with await c.req.json() in the handler?",
    "options": [
      "valid() re-reads the stream a second time",
      "json() cannot be called in handlers",
      "The validator already consumed and transformed the body stream, and valid() returns that stored, typed result",
      "Validators cache the body in a global"
    ],
    "correctIndex": 2,
    "explanation": "valid() returns the validator's stored output; re-reading the stream would disturb or fail.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "How are header names represented in a validated 'header' target object?",
    "options": [
      "Header names keep the exact casing the client sent",
      "Headers are validated from the JSON body",
      "Header validation requires c.req.raw access",
      "Header keys are normalised to lowercase, so a schema field x-token reads the X-Token request header"
    ],
    "correctIndex": 3,
    "explanation": "Header validation reads normalised lowercase keys, matching Fetch's case-insensitive header names.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "How does Zod's default object parsing treat unknown JSON keys not in the schema?",
    "options": [
      "They are stripped from the parsed result returned by valid()",
      "They cause an automatic 400",
      "They are copied through unchanged",
      "They become path parameters"
    ],
    "correctIndex": 0,
    "explanation": "Zod objects strip unknown keys by default, so valid() output excludes them.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "What does z.coerce.number() change for a query value such as ?page=2?",
    "options": [
      "It rejects numeric strings",
      "The string '2' from the query is coerced to the number 2 before validation completes",
      "It leaves the value as a string",
      "It only works for JSON bodies"
    ],
    "correctIndex": 1,
    "explanation": "z.coerce.number() converts the query string '2' to the number 2 during validation.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "rpc-client"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "What additional failure response can a zValidator hook return compared with the default?",
    "options": [
      "A websocket upgrade",
      "A redirect to the login page",
      "A custom Response, such as a 422 JSON body listing field errors",
      "Nothing, defaults cannot be changed"
    ],
    "correctIndex": 2,
    "explanation": "A hook may return any Response (such as 422 with field errors) instead of the default.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Why can the same validator schema be reused for both server validation and RPC client typing?",
    "options": [
      "Schemas are converted to routes.json",
      "The client re-runs server validation code",
      "TypeScript erases schema types at compile time entirely",
      "The inferred input/output types flow into Hono's handler and hc client types from one schema definition"
    ],
    "correctIndex": 3,
    "explanation": "One schema drives both runtime validation and the inferred types used by handlers and hc.",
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
    "question": "What does a Standard Schema adapter let a validator accept besides Zod schemas?",
    "options": [
      "Schemas from libraries such as Valibot or ArkType that implement the Standard Schema spec",
      "Only hand-written functions",
      "SQL table definitions",
      "OpenAPI documents"
    ],
    "correctIndex": 0,
    "explanation": "Standard Schema adapters let Valibot/ArkType schemas plug into Hono validators like Zod.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What does c.req.valid('form') return after a form validator runs?",
    "options": [
      "A standard FormData instance",
      "The raw multipart byte stream",
      "Only the file fields",
      "The parsed form fields as an object (files included as provided), not a raw FormData"
    ],
    "correctIndex": 3,
    "explanation": "valid('form') returns parsed form fields as an object, with files kept as provided.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "How is a server root route `GET /` called through an hc client?",
    "options": [
      "With client.$get() directly on the client, since the root has no path segment property",
      "With client.root.$get()",
      "Root routes cannot be called via hc",
      "With client.index.$post()"
    ],
    "correctIndex": 0,
    "explanation": "The root route has no segment property, so hc exposes it as client.$get() itself.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "How does client.posts[':id'].$get({ param: { id: '7' } }) map to an HTTP request?",
    "options": [
      "It sends POST /posts with id in the body",
      "It builds GET /posts/7 on the client's base URL and sends it",
      "It only constructs a URL without fetching when $get is used",
      "It substitutes :id into the query string"
    ],
    "correctIndex": 1,
    "explanation": "hc builds the path from the route tree and substitutes bracketed param segments.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "How does a path in the hc base URL affect calls?",
    "options": [
      "The base path is ignored and only the host is used",
      "The base path replaces the route path segments",
      "The base path is prepended to every route path, so hc<...>('http://h/api').items.$get() requests /api/items",
      "Base paths only work for $url() calls"
    ],
    "correctIndex": 2,
    "explanation": "hc prepends its base URL path to each route path when forming request URLs.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Why must routes be chained (or the app type exported) for hc<AppType> inference to see them all?",
    "options": [
      "hc traverses the server filesystem",
      "Chaining changes runtime routing only",
      "TypeScript reads routes.json instead",
      "hc infers from the app's type; unchained registrations on a bare new Hono() are not part of the exported route type unless the chained type is captured"
    ],
    "correctIndex": 3,
    "explanation": "Routes enter AppType through chaining; the exported typeof captures the whole route tree.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Which hc method suffix sends an HTTP DELETE with a path param?",
    "options": [
      "client.items[':id'].$delete({ param: { id: '9' } }) sends DELETE /items/9",
      "client.items.$remove({ param: { id: '9' } })",
      "client.items[':id'].$get({ param: { id: '9' } })",
      "client.items[':id'].$post({ param: { id: '9' } })"
    ],
    "correctIndex": 0,
    "explanation": "DELETE/PATCH suffixes send those verbs; the property chain mirrors the path segments.",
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
    "question": "How does hc send an array query value such as { tag: ['a', 'b'] }?",
    "options": [
      "It sends tag=a,b as one comma-joined value",
      "It appends the key repeatedly, producing ?tag=a&tag=b on the wire",
      "Arrays in query are rejected",
      "It JSON-stringifies the array into one value"
    ],
    "correctIndex": 1,
    "explanation": "Array query values are serialised as repeated keys, matching URLSearchParams conventions.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Can one hc call combine param, query and json inputs?",
    "options": [
      "No, each call accepts exactly one input kind",
      "Only fetch() can combine them",
      "Yes, one argument object can carry param, query and json keys for routes that accept all of them",
      "Combining inputs requires raw fetch instead"
    ],
    "correctIndex": 2,
    "explanation": "One hc argument can carry param, query and json keys simultaneously.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "What input shape does a POST hc call use for a JSON body?",
    "options": [
      "{ body: 'raw string' } always",
      "{ query: {...} } for JSON bodies",
      "No input object is accepted",
      "{ json: {...} }, matching the server's validated JSON input"
    ],
    "correctIndex": 3,
    "explanation": "POST hc calls pass the JSON body under the json key, matching validated server input.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "What must client code do itself after an hc call resolves?",
    "options": [
      "Check res.ok/status and parse the body (for example await res.json()), because hc returns a Response",
      "Nothing, hc parses and validates the body automatically",
      "hc throws for every non-2xx status",
      "hc returns the handler's plain object directly"
    ],
    "correctIndex": 0,
    "explanation": "hc resolves to a Response; body parsing and error branching remain the caller's job.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "What happens when an hc call's underlying fetch rejects (for example the server is unreachable)?",
    "options": [
      "It resolves to a synthetic 404 Response",
      "It resolves to a 500 Response from Hono",
      "It retries silently forever",
      "The hc call promise rejects with that network error instead of resolving to a Response"
    ],
    "correctIndex": 3,
    "explanation": "A rejecting fetch (network failure) rejects the hc promise rather than yielding a Response.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "What two shapes does the Env generic of new Hono<E>() typically declare?",
    "options": [
      "Bindings for environment values and Variables for per-request Context values",
      "Routes and middleware only",
      "Headers and query strings",
      "Schemas and sub-apps"
    ],
    "correctIndex": 0,
    "explanation": "Env<E> splits into Bindings (environment) and Variables (per-request Context values).",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "How should an optional binding such as a KV namespace be declared in Env?",
    "options": [
      "Bindings are always required at compile time",
      "As an optional Bindings property, for example Bindings: { KV?: KVNamespace }, so handlers must narrow before use",
      "Optional bindings cannot be declared",
      "Env properties are implicitly optional numbers"
    ],
    "correctIndex": 1,
    "explanation": "Optional Bindings properties model bindings that may be absent, forcing narrowing before use.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "How does c.req.param('id') get its allowed names typed?",
    "options": [
      "From a manually declared interface only",
      "From the JSON schema",
      "From the route pattern string literal, so param names are inferred per route",
      "Param names are always `string` keys with no inference"
    ],
    "correctIndex": 2,
    "explanation": "Route pattern literals type the parameter names available to c.req.param().",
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
    "question": "What does the path-pattern generic parameter of a route Context represent?",
    "options": [
      "The server port type",
      "The JSON schema type",
      "The middleware order index",
      "The route path literal (such as '/users/:id'), which constrains param() names for that handler"
    ],
    "correctIndex": 3,
    "explanation": "Context's pattern generic ties param() typing to the specific route path literal.",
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
    "question": "How can a standalone handler function get a typed Context without the app instance?",
    "options": [
      "By annotating its parameter with the Context type for the app's Env generic",
      "Standalone handlers are always typed any",
      "Context must be imported from the router",
      "Only middleware can be typed this way"
    ],
    "correctIndex": 0,
    "explanation": "Annotating a standalone handler's Context<E> parameter gives it fully typed c.env/c.var.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "How can a handler's Input be typed for a validator's query data?",
    "options": [
      "By casting c.req.query() to any",
      "Through the validator/schema typing that flows into c.req.valid('query')",
      "Input types are runtime-only",
      "Only JSON bodies can be typed"
    ],
    "correctIndex": 1,
    "explanation": "valid() is typed from the schema, so handlers receive the parsed output type directly.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "validators"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Why avoid declaring Bindings as Record<string, any> in an Env generic?",
    "options": [
      "Record<string, any> is required for Workers bindings",
      "Concrete Env types cannot include secrets",
      "It discards checked c.env property names/types, letting handlers read misspelled or unsafe bindings silently",
      "Any bindings are faster at runtime"
    ],
    "correctIndex": 2,
    "explanation": "Concrete Bindings types keep c.env accesses checked instead of silently any-typed.",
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
    "question": "What does exporting `type AppType = typeof route` from a chained app capture?",
    "options": [
      "Only the last registered route",
      "The server port configuration",
      "Runtime handler functions",
      "The full inferred route tree type that hc<AppType> uses for fully typed calls"
    ],
    "correctIndex": 3,
    "explanation": "typeof a chained route captures every chained registration in the exported client type.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "How do Bindings on the Env generic affect c.env access in handlers?",
    "options": [
      "Declared binding names and types become properties of c.env with checking",
      "Bindings are read from process.env automatically",
      "c.env ignores declared types at compile time",
      "Bindings only apply to tests"
    ],
    "correctIndex": 0,
    "explanation": "Declared Bindings become typed c.env properties, checked at compile time.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "What does a validator schema's inferred input type give an hc client call?",
    "options": [
      "hc accepts any JSON object regardless of schema",
      "Input types are only available on the server",
      "The client must mirror types by hand",
      "The $post/$get argument shape is checked against the schema input at compile time"
    ],
    "correctIndex": 3,
    "explanation": "The schema's inferred input flows into hc's call arguments, so wrong-typed payloads fail compilation.",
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
    "question": "Why scope auth middleware to protected prefixes instead of registering it globally?",
    "options": [
      "Scoping protects only the routes that need identity while public routes stay reachable without credentials",
      "Global auth is required for bearer tokens to work",
      "Scoped middleware never runs for subpaths",
      "Public routes cannot coexist with auth middleware"
    ],
    "correctIndex": 0,
    "explanation": "Prefix-scoped auth guards protected routes while leaving public routes credential-free.",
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
    "question": "What scheme does bearerAuth expect in the Authorization header?",
    "options": [
      "Basic base64 credentials",
      "A Bearer token, sent as `Authorization: Bearer <token>`",
      "An API key in a custom header by default",
      "A session cookie only"
    ],
    "correctIndex": 1,
    "explanation": "bearerAuth expects the Bearer scheme: Authorization: Bearer <token>.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "When is 401 correct versus 403 for a protected Hono route?",
    "options": [
      "401 for permission failures and 403 for bad tokens",
      "Both statuses mean the same thing",
      "401 when identity is missing or invalid, 403 when an authenticated identity lacks permission",
      "403 is for missing Authorization headers"
    ],
    "correctIndex": 2,
    "explanation": "Unauthenticated requests get 401; authenticated-but-forbidden requests get 403.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "What kind of work can bearerAuth's verifyToken do before deciding?",
    "options": [
      "It only compares the token string synchronously by rule",
      "It must decode a JWT payload",
      "It can set the response body directly",
      "It may asynchronously look the token up (database, session store or remote check) and return acceptance"
    ],
    "correctIndex": 3,
    "explanation": "verifyToken may asynchronously look tokens up (database/session) before returning acceptance.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "What should a basicAuth verify callback compare the supplied password against?",
    "options": [
      "A stored password hash/digest for that user, not a plaintext password kept in code",
      "The username string itself",
      "The Authorization header verbatim",
      "A JWT signature"
    ],
    "correctIndex": 0,
    "explanation": "Credential checks should compare against stored hashes, never plaintext passwords in code.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "What happens if verifyToken throws an error instead of returning false for a bad token?",
    "options": [
      "It is treated exactly like returning false (401)",
      "The throw propagates to error handling (typically a 500) instead of the clean 401 rejection",
      "Hono converts it to 403 automatically",
      "The handler still runs"
    ],
    "correctIndex": 1,
    "explanation": "Throwing in verify callbacks surfaces as a 500, bypassing the intended 401 rejection.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Why store only a random session id in the cookie instead of session data itself?",
    "options": [
      "Session data in cookies is encrypted by default",
      "Cookie contents cannot be read by clients",
      "Server-side session state can be invalidated and cannot be tampered with by editing cookie contents",
      "Session ids expire automatically"
    ],
    "correctIndex": 2,
    "explanation": "Opaque server-side session ids allow revocation and resist client tampering with session data.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "How does a verified user id normally travel from auth middleware to a handler?",
    "options": [
      "Through a global currentUser variable",
      "By re-reading the Authorization header raw in every handler",
      "Via the route pattern parameters",
      "Through typed Context variables set by the middleware and read with c.get/c.var in the handler"
    ],
    "correctIndex": 3,
    "explanation": "Typed Context variables pass the verified identity from middleware to handlers per request.",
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
    "question": "How are Basic credentials split when the password itself contains colons?",
    "options": [
      "On the first colon only, so the password may contain colons while the username may not contain one",
      "On the last colon, so usernames may contain colons",
      "Basic credentials are split on dots",
      "Colons in passwords make Basic invalid"
    ],
    "correctIndex": 0,
    "explanation": "Basic splits credentials on the first colon, so passwords may themselves contain colons.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Why does a stateless bearer token need an expiry or revocation story?",
    "options": [
      "Bearer tokens expire automatically in one request",
      "Revocation is handled by the router",
      "Tokens are bound to one IP by default",
      "A copied token stays valid until it expires or is revoked, so lifetimes must be bounded"
    ],
    "correctIndex": 3,
    "explanation": "Stateless tokens need bounded lifetimes because a copied token works until expiry/revocation.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "What do a JWT header's alg, typ and kid fields tell a verifier?",
    "options": [
      "alg names the signing algorithm, typ the token type, and kid can select which key should verify",
      "kid carries the payload signature",
      "typ encrypts the payload",
      "alg is chosen by the server after verification"
    ],
    "correctIndex": 0,
    "explanation": "Header fields declare algorithm/token type and may identify the verifying key.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Which claims commonly appear in a Hono JWT payload?",
    "options": [
      "Only a username",
      "Standard claims such as sub, exp, iat and iss, plus application claims",
      "The raw request body",
      "Route patterns"
    ],
    "correctIndex": 1,
    "explanation": "Payloads typically carry standard claims (sub/exp/iat/iss) plus application claims.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "What is the practical difference between HS256 and RS256 signing setups?",
    "options": [
      "HS256 is asymmetric and RS256 is symmetric",
      "Both use a shared secret only",
      "HS256 uses one shared secret to sign and verify, while RS256 uses a private key to sign and a public key to verify",
      "The algorithm never changes key handling"
    ],
    "correctIndex": 2,
    "explanation": "HS256 shares one secret for sign+verify; RS256 signs with a private key, verifies with the public key.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "What security guarantee does decode() on a JWT NOT provide?",
    "options": [
      "It verifies the algorithm fully",
      "It checks the secret",
      "It rejects expired tokens",
      "It does not verify the signature or expiry, it only parses the token"
    ],
    "correctIndex": 3,
    "explanation": "decode() only parses claims; it performs no signature or expiry verification.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Why must verification pin the expected algorithm instead of trusting the token header's alg?",
    "options": [
      "An attacker can choose alg in an unsigned/forged header, so the server must require its configured algorithm and secret",
      "The header alg is always trustworthy",
      "Algorithms do not affect security",
      "Hono reads the secret from the token"
    ],
    "correctIndex": 0,
    "explanation": "Pinning alg+secret server-side prevents alg-confusion and forged-header attacks.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "How can jwt middleware be told to read the token from a cookie instead of the header?",
    "options": [
      "By setting any cookie at all",
      "By configuring its cookie option with the cookie name",
      "Via the CORS credentials flag",
      "Cookies are read automatically first"
    ],
    "correctIndex": 1,
    "explanation": "jwt's cookie option names the cookie to read the token from instead of the header.",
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
    "question": "Why must secrets never be placed in a JWT payload?",
    "options": [
      "Payloads are encrypted with the signing secret",
      "Secrets in payloads are stripped by middleware",
      "The payload is base64url-encoded, not encrypted, so anyone holding the token can read its claims",
      "Only the server can decode payloads"
    ],
    "correctIndex": 2,
    "explanation": "JWT payloads are base64url-encoded, not encrypted, so secrets must never be placed in them.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "What happens to a token whose exp claim is in the past at a protected route?",
    "options": [
      "Hono refreshes the token automatically",
      "The payload is still trusted",
      "Only a warning is logged downstream",
      "Verification fails and the request is rejected, typically with 401"
    ],
    "correctIndex": 3,
    "explanation": "An expired exp fails verification, so protected routes reject the request (typically 401).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "What is signed in a JWT: the payload alone, or more?",
    "options": [
      "The encoded header and payload, so tampering with either breaks the signature",
      "Only the secret key",
      "Only the payload's exp claim",
      "The whole HTTP request"
    ],
    "correctIndex": 0,
    "explanation": "The signature covers the encoded header and payload, so tampering with either is detected.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Why centralise JWT verification in middleware instead of verifying in every handler?",
    "options": [
      "Handlers cannot call verify at all",
      "Middleware makes tokens valid longer",
      "Per-handler checks skip expiry",
      "One configured check protects all mounted routes consistently and populates jwtPayload once"
    ],
    "correctIndex": 3,
    "explanation": "Central middleware verifies once and populates jwtPayload consistently for all mounted routes.",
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
    "question": "What kind of cross-origin request triggers a CORS preflight from a browser?",
    "options": [
      "A non-simple request, such as one with a custom header, a non-simple method, or a JSON content type",
      "Every cross-origin GET request",
      "Any request without cookies",
      "Requests from curl or server-side fetch"
    ],
    "correctIndex": 0,
    "explanation": "Preflights are triggered by non-simple requests: custom headers, non-simple methods or content types.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Who enforces CORS: the browser or the server receiving the request?",
    "options": [
      "The Hono router rejects disallowed origins before handlers",
      "The browser enforces it when exposing the response to page JavaScript; servers only send the policy headers",
      "Non-browser clients are blocked by CORS middleware",
      "CORS replaces authentication on the server"
    ],
    "correctIndex": 1,
    "explanation": "CORS is enforced by browsers reading policy headers; servers merely emit those headers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Does CORS apply to a same-origin request from the app's own page?",
    "options": [
      "Yes, every request needs an Origin allow-list entry",
      "Same-origin POSTs always preflight",
      "No preflight or CORS check is needed for same-origin requests, though middleware may still add headers",
      "CORS middleware blocks same-origin calls"
    ],
    "correctIndex": 2,
    "explanation": "Same-origin requests are not cross-origin, so browsers send them without preflight.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "routing"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "What Origin header fact can a cors origin callback rely on?",
    "options": [
      "Clients can send any Origin header via fetch options",
      "Origin is set only by Hono middleware",
      "curl always sends a browser Origin",
      "Browsers set Origin on CORS requests (and many POSTs), and page script cannot spoof another Origin value"
    ],
    "correctIndex": 3,
    "explanation": "Browsers set Origin themselves, and page script cannot forge a different Origin value.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "What does Access-Control-Allow-Credentials: true on a response require from cors() config?",
    "options": [
      "It is emitted when credentials: true is configured, and then the allowed origin must be a specific origin, not *",
      "It is emitted whenever any Origin header is present",
      "Credentials mode works with a wildcard origin in browsers",
      "It is set by secureHeaders()"
    ],
    "correctIndex": 0,
    "explanation": "credentials:true emits Allow-Credentials, and browsers then require a specific (non-*) origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "cookies"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Why can a browser script read a custom response header in one app but not another?",
    "options": [
      "Custom headers are stripped by the router",
      "Cross-origin script can only read CORS-safelisted headers unless exposeHeaders exposes the custom header",
      "All response headers are always readable cross-origin",
      "Readable headers are decided by the client fetch options"
    ],
    "correctIndex": 1,
    "explanation": "Cross-origin script reads only safelisted headers unless exposeHeaders exposes a custom one.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "What does a wildcard cors origin configuration send back?",
    "options": [
      "The exact request Origin reflected always",
      "No CORS headers at all",
      "Access-Control-Allow-Origin: * when the origin option allows any origin with credentials off",
      "A 401 response"
    ],
    "correctIndex": 2,
    "explanation": "A wildcard origin config answers Access-Control-Allow-Origin: * when credentials are off.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "How does the cors middleware treat a successful OPTIONS preflight?",
    "options": [
      "It passes preflight to the matching app.get handler",
      "It requires an explicit app.options route to work",
      "It returns 204 with no CORS headers",
      "It answers the preflight itself with the configured allow headers/methods instead of calling downstream handlers"
    ],
    "correctIndex": 3,
    "explanation": "Cors middleware answers preflight OPTIONS itself with the configured policy headers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "handlers"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "What is the role of Access-Control-Max-Age during repeated preflights?",
    "options": [
      "It tells the browser how long it may cache the preflight result before asking again",
      "It sets the JWT expiry for CORS requests",
      "It is the maxAge option converted to a cookie",
      "It limits the request body size"
    ],
    "correctIndex": 0,
    "explanation": "Max-Age bounds how long a browser may reuse a cached preflight result.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "cookies"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Why is CORS not a substitute for authentication or authorization?",
    "options": [
      "CORS validates tokens on the server",
      "Disallowed origins cannot reach handlers at all",
      "CORS encrypts the request body",
      "CORS only controls browser exposure of responses; non-browser clients ignore it and credentials still need auth checks"
    ],
    "correctIndex": 3,
    "explanation": "CORS controls browser exposure only; authentication/authorization are still required server-side.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "What does getCookies(c) from hono/cookie return?",
    "options": [
      "An object mapping every cookie name sent by the client to its value",
      "Only the session cookie",
      "A single raw Cookie header string",
      "A Set-Cookie response header"
    ],
    "correctIndex": 0,
    "explanation": "getCookies returns an object of all cookie name/value pairs from the request.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "What does a session cookie mean when setCookie is called without maxAge/expires?",
    "options": [
      "It expires after 24 hours by default",
      "It has no persistent expiry and the browser discards it when the browsing session ends",
      "It is stored forever on the server",
      "It becomes an httpOnly cookie automatically"
    ],
    "correctIndex": 1,
    "explanation": "Without maxAge/expires a cookie is a session cookie, discarded at browser session end.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "How does the Path attribute of setCookie affect later requests?",
    "options": [
      "Path is only cosmetic response metadata",
      "Path must match the route that set it to be stored",
      "The browser only sends that cookie to request paths under the configured path",
      "Cookies ignore path on POST"
    ],
    "correctIndex": 2,
    "explanation": "Browsers send a cookie only to paths under its Path attribute.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "What does deleteCookie(c, name, options) emit?",
    "options": [
      "A request to the browser to delete its cookie jar",
      "An identical cookie with a far-future expiry",
      "A JSON body telling the client to log out",
      "A Set-Cookie that clears the value and expires the cookie immediately, scoped by the given options such as path"
    ],
    "correctIndex": 3,
    "explanation": "deleteCookie emits an expired, cleared Set-Cookie scoped by the supplied options.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "When is SameSite=None usable for a cookie?",
    "options": [
      "Only together with Secure, so the cookie travels only over HTTPS",
      "For any HTTP cookie without other attributes",
      "SameSite=None disables cookie storage",
      "None is the default when unspecified"
    ],
    "correctIndex": 0,
    "explanation": "SameSite=None cookies must also be Secure, so they only travel over HTTPS.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "How does the browser combine multiple cookies set by one Hono response?",
    "options": [
      "All cookies merge into a single Cookie response header",
      "Each setCookie call appends its own Set-Cookie header rather than merging into one header line",
      "Only the last setCookie call survives",
      "Cookies are joined with commas into one header"
    ],
    "correctIndex": 1,
    "explanation": "Each setCookie call appends its own Set-Cookie header rather than merging headers.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "What does the Secure attribute on a cookie emitted by setCookie require for delivery?",
    "options": [
      "Secure cookies are encrypted end-to-end by Hono",
      "Secure only affects SameSite=Lax cookies",
      "The browser sends it only over secure (HTTPS) connections, with localhost treated as secure in browsers",
      "Without Secure, cookies cannot be httpOnly"
    ],
    "correctIndex": 2,
    "explanation": "Secure cookies are sent only over HTTPS (localhost counts as secure in browsers).",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Why does getCookie return undefined instead of throwing for a missing cookie?",
    "options": [
      "Missing cookies always mean a client bug",
      "getCookie throws only in strict mode",
      "Undefined signals a malformed Cookie header specifically",
      "Absent cookies are a normal case, so handlers can fall back with ?? to a default"
    ],
    "correctIndex": 3,
    "explanation": "Missing cookies return undefined so handlers can default with ?? instead of throwing.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "What is the difference between reading cookies and reading the Cookie header manually in a handler?",
    "options": [
      "getCookie parses values (including handling surrounding cookies) instead of error-prone manual splitting",
      "Manual splitting is required by Hono helpers",
      "getCookie reads Set-Cookie response headers",
      "The Cookie header only exists on responses"
    ],
    "correctIndex": 0,
    "explanation": "getCookie parses the Cookie header reliably instead of fragile manual splitting.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "What should a logout handler normally do besides deleteCookie?",
    "options": [
      "Nothing else is ever needed",
      "Redirect to /login only",
      "Set the same cookie to a random value",
      "Invalidate the server-side session/token state as well, because deleting the browser cookie alone does not revoke a copied token"
    ],
    "correctIndex": 3,
    "explanation": "Logout should also invalidate server-side session/token state, not just delete the cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "What resources does Hono's streaming helper executor receive?",
    "options": [
      "A stream object with write/writeln-style methods for pushing chunks to the client",
      "A Node response socket",
      "A database cursor",
      "A websocket pair"
    ],
    "correctIndex": 0,
    "explanation": "The streaming executor receives a stream writer for pushing encoded chunks to the client.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "What content type does an SSE response from streamSSE carry?",
    "options": [
      "application/json",
      "text/event-stream, signalling an EventSource stream to the client",
      "text/plain with a charset only",
      "application/octet-stream"
    ],
    "correctIndex": 1,
    "explanation": "SSE responses use text/event-stream so EventSource treats them as an event stream.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Why can't a browser EventSource send a custom Authorization header?",
    "options": [
      "EventSource automatically adds Bearer tokens",
      "Hono strips custom headers from SSE requests",
      "EventSource follows the browser EventSource API: GET only, no custom request headers, so auth relies on cookies or query handling",
      "EventSource only supports POST with headers"
    ],
    "correctIndex": 2,
    "explanation": "Browser EventSource is GET-only with no custom headers, constraining SSE authentication.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "authentication"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "What is lost when a handler returns `new Response(upstream.body)` by piping a fetch result?",
    "options": [
      "Nothing, Response copies upstream metadata automatically",
      "The upstream connection stays open to the client",
      "Piping converts the body to JSON",
      "Upstream status and headers are not copied; the new Response gets its own defaults unless supplied"
    ],
    "correctIndex": 3,
    "explanation": "new Response(upstream.body) does not copy upstream status/headers unless explicitly supplied.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "How can a long-running streaming producer notice a disconnected client?",
    "options": [
      "By checking abort state / handling the helper's onAbort callback and stopping work then",
      "The client sends a goodbye chunk",
      "Hono keeps writing forever without signal",
      "Only the load balancer can notice"
    ],
    "correctIndex": 0,
    "explanation": "onAbort/abort checks let producers stop work when the client disconnects.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Why await stream.write() instead of firing many writes without awaiting?",
    "options": [
      "Writes are synchronous and cannot be awaited",
      "Awaiting applies backpressure so a fast producer does not buffer unbounded chunks for a slow client",
      "Unawaited writes are dropped always",
      "Backpressure only matters for files"
    ],
    "correctIndex": 1,
    "explanation": "Awaiting write() applies backpressure instead of buffering unboundedly for slow clients.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "What does streamText add over the lower-level stream helper?",
    "options": [
      "It converts JSON",
      "It sets SSE event fields",
      "It encodes each written string as text chunks for a plain text streaming response",
      "It buffers until the handler returns"
    ],
    "correctIndex": 2,
    "explanation": "streamText encodes written strings as text chunks for plain text streaming.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "How do SSE comment lines beginning with ':' behave in an EventSource stream?",
    "options": [
      "They are delivered as events with no data",
      "They close the stream",
      "They set the event id",
      "They are ignored by the client and are commonly used as keep-alive heartbeats"
    ],
    "correctIndex": 3,
    "explanation": "Colon-prefixed SSE comments are ignored by EventSource and serve as heartbeats.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "When should a streaming handler clean up subscriptions and timers?",
    "options": [
      "When the executor finishes or the client aborts, ideally via onAbort, so work stops with the connection",
      "Only at process shutdown",
      "After the next request arrives",
      "Never, streams clean themselves up"
    ],
    "correctIndex": 0,
    "explanation": "Cleanup on finish/abort (via onAbort) stops timers and subscriptions with the connection.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "What happens to middleware that appends headers after next() for a streamed response?",
    "options": [
      "Middleware cannot run for streamed responses",
      "Post-next headers are appended to the last chunk",
      "Streaming bypasses all middleware",
      "Header edits made before streaming starts still apply, because response headers are sent before body chunks"
    ],
    "correctIndex": 3,
    "explanation": "Headers are sent before body chunks, so pre-stream middleware header edits still apply.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "How does environment access differ between Node.js and Cloudflare Workers in a Hono app?",
    "options": [
      "Workers-style bindings come from c.env, while Node code typically reads process.env outside the Context",
      "Both always use process.env inside handlers",
      "c.env is only for tests",
      "Workers populates process.env with bindings"
    ],
    "correctIndex": 0,
    "explanation": "Workers bindings surface through c.env; Node code reads process.env outside the Context.",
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
    "question": "Why do edge runtimes restrict which Node.js APIs a Hono app may use?",
    "options": [
      "Hono bans all runtime APIs equally",
      "Workers-style runtimes implement Web Standards APIs and omit many Node built-ins such as fs and net servers",
      "Edge runtimes run unmodified Node servers",
      "Only the router is restricted"
    ],
    "correctIndex": 1,
    "explanation": "Edge runtimes provide Web Standards APIs and omit many Node built-ins like fs/net.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "What does a Lambda-style adapter do with an API Gateway event?",
    "options": [
      "It starts a long-lived HTTP server per event",
      "It writes routes to a routes.json file",
      "It converts the event into a standard Request, calls app.fetch, and converts the Response back",
      "It requires the handler to read S3 directly"
    ],
    "correctIndex": 2,
    "explanation": "Lambda adapters convert API Gateway events to Requests and Responses back to events.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "What must always be true of the value an adapter hands request handling to Hono?",
    "options": [
      "It must open a TCP listener itself",
      "It must register routes on the app",
      "It must parse the body into objects first",
      "It must ultimately invoke the standard fetch handler (app.fetch) with a Request and await a Response"
    ],
    "correctIndex": 3,
    "explanation": "Adapters must ultimately call app.fetch(Request) and await its Response.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "How does serveStatic from an adapter differ per runtime?",
    "options": [
      "Each runtime adapter supplies its own static-file serving backed by that runtime's file or asset storage",
      "One shared implementation reads the local disk everywhere",
      "Static files are served by the router automatically",
      "serveStatic works without any adapter import"
    ],
    "correctIndex": 0,
    "explanation": "Static serving is supplied per runtime adapter backed by that runtime's storage.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Why is there no `app.listen()` call in a Cloudflare Workers Hono entry?",
    "options": [
      "Workers apps must call listen in middleware",
      "The platform invokes the exported fetch handler per request instead of keeping a user-managed listening server",
      "Hono starts listening when routes are registered",
      "listen is only a typing helper on Workers"
    ],
    "correctIndex": 1,
    "explanation": "Workers platforms invoke exported fetch per request; there is no user-listened server.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "What does @hono/node-server's serve() add around app.fetch on Node.js?",
    "options": [
      "It compiles TypeScript routes at startup",
      "It replaces the need for app.fetch",
      "It creates and listens with a Node HTTP server that translates requests/responses to and from fetch",
      "It runs the app in a browser"
    ],
    "correctIndex": 2,
    "explanation": "@hono/node-server serve() bridges a Node HTTP server to the standard fetch handler.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Which export shape can a Workers entry use besides `export default app`?",
    "options": [
      "A named listen function only",
      "A routes array export",
      "module.exports in ESM always",
      "An object with a fetch property, such as export default { fetch: app.fetch }"
    ],
    "correctIndex": 3,
    "explanation": "Workers entries may export an object with fetch, not only the app default export.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Why can the same handler code run on Bun and Deno without a Node adapter?",
    "options": [
      "Both natively serve standard fetch handlers, so app.fetch can be passed straight to their serve APIs",
      "Bun and Deno both emulate Node http servers internally for Hono",
      "Hono transpiles handlers per runtime",
      "Handlers must be rewritten per runtime"
    ],
    "correctIndex": 0,
    "explanation": "Bun and Deno natively serve standard fetch handlers, so app.fetch plugs in directly.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "What is getRequestListener(app) from @hono/node-server for?",
    "options": [
      "Starting a server on port 8000 immediately",
      "Converting responses to WebSockets",
      "Registering routes without handlers",
      "Adapting app.fetch into a Node http request listener for a server you create and configure yourself"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener adapts app.fetch to a Node listener for a self-managed http server.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "What does the CSRF middleware from the ecosystem check on unsafe requests?",
    "options": [
      "It compares the Origin (or Referer fallback) against the Host for state-changing methods",
      "It verifies a JWT signature",
      "It hashes passwords before storage",
      "It sets CORS allow headers"
    ],
    "correctIndex": 0,
    "explanation": "CSRF middleware compares Origin/Referer against Host on unsafe, state-changing methods.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "cors"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Why are built-in middlewares imported from separate hono/* entry points?",
    "options": [
      "Separate entry points are only documentation examples",
      "So apps pull in only the middleware they use (logger, cors, etag and similar) instead of one monolithic framework bundle",
      "Each entry point starts its own server",
      "Imports from hono/* are replaced at runtime by plugins"
    ],
    "correctIndex": 1,
    "explanation": "Separate hono/* entry points let apps import only the middleware they actually use.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "What does the timing middleware expose to debugging clients?",
    "options": [
      "A JSON body with stack traces",
      "Set-Cookie timing cookies",
      "Server-Timing entries describing how long parts of the request took",
      "A query parameter named timing"
    ],
    "correctIndex": 2,
    "explanation": "timing() adds Server-Timing entries describing request processing durations.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "testing"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "How does prettyJSON change a c.json response in development?",
    "options": [
      "It validates the JSON against a schema",
      "It compresses the body with gzip",
      "It adds a timing header",
      "It pretty-prints the JSON body with indentation instead of compact JSON"
    ],
    "correctIndex": 3,
    "explanation": "prettyJSON indents JSON bodies for readable development responses.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "What language sources can a language-detection helper consider?",
    "options": [
      "Signals such as the Accept-Language header, and app-chosen cookie or query values where configured",
      "Only the server OS locale",
      "The JWT iss claim",
      "The route pattern language segment only"
    ],
    "correctIndex": 0,
    "explanation": "Language helpers consider Accept-Language and app-configured cookie/query signals.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "request-and-response"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "What care does a proxy helper require when forwarding requests?",
    "options": [
      "Proxy helpers automatically authenticate to the upstream",
      "It must forward method, headers and body deliberately, because proxying changes the target and trust boundary",
      "Forwarding needs no header decisions",
      "Proxying is identical to app.route mounting"
    ],
    "correctIndex": 1,
    "explanation": "Proxying forwards method/headers/body to another origin, crossing a trust boundary.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Why do OpenAPI-generating helpers need runtime schema definitions, not just TypeScript types?",
    "options": [
      "TypeScript types are emitted to clients at runtime",
      "OpenAPI specs are built from routes.json files",
      "An OpenAPI document is emitted at runtime, so schemas must exist as values the server can inspect when generating the spec",
      "Runtime schemas change route matching"
    ],
    "correctIndex": 2,
    "explanation": "Runtime schemas are required because OpenAPI documents are generated at runtime.",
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
    "question": "What does it mean that an ORM or queue library integrates with Hono without core changes?",
    "options": [
      "The library patches the router internals",
      "Hono ships ORM-specific middleware in core",
      "Integration requires forking Hono",
      "Handlers call its plain async functions and return responses, because Hono only needs the resulting data"
    ],
    "correctIndex": 3,
    "explanation": "External libraries integrate via plain async calls from handlers, without Hono core changes.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "How can a Node Hono handler read the client remote address?",
    "options": [
      "Via getConnInfo(c) from @hono/node-server/conninfo, which returns the connection info",
      "Via c.req.header('X-Remote-Addr') set by Hono",
      "c.env.REMOTE_ADDR is populated by the adapter",
      "Remote addresses are unavailable on Node"
    ],
    "correctIndex": 0,
    "explanation": "Adapters expose platform connection details through helpers like getConnInfo instead of c.env.",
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
    "question": "Why does Web Standards portability matter for ecosystem middleware?",
    "options": [
      "Middleware must be rewritten for each runtime",
      "Standards APIs are only for browsers",
      "Adapters translate every middleware call",
      "Middleware written against Request/Response/fetch runs across runtimes and adapters without per-runtime rewrites"
    ],
    "correctIndex": 3,
    "explanation": "Web Standards middleware runs unchanged across runtimes and their adapters.",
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
    "question": "How can one sub-app module be mounted under different prefixes in tests and production?",
    "options": [
      "The root supplies the prefix at mount time, so the same module serves under /test-api in tests and /api in production",
      "Prefixes are hard-coded inside every sub-app route",
      "Mounting requires copying the module per prefix",
      "Only one prefix can ever be used"
    ],
    "correctIndex": 0,
    "explanation": "Mount prefixes are supplied by the root, so one module can serve under different prefixes.",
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
    "question": "Can a sub-app be exercised on its own before it is mounted?",
    "options": [
      "No, mounting is required before any route works",
      "Yes, a sub-app is a normal Hono app with routes that app.request can call directly",
      "Sub-apps only run inside their parent",
      "Only root apps support app.request"
    ],
    "correctIndex": 1,
    "explanation": "A sub-app is a full Hono app, so app.request can exercise it before mounting.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "testing"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "What happens when the same sub-app instance is mounted under two prefixes?",
    "options": [
      "The second mount is rejected",
      "Routes are copied and then frozen",
      "Both prefixes serve its routes, because mounting registers its handlers at each prefix",
      "Only the first prefix remains reachable"
    ],
    "correctIndex": 2,
    "explanation": "Mounting registers the sub-app's handlers at each prefix, aliasing them under both.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "How do root-app middlewares and mounted sub-app routes interact?",
    "options": [
      "Mounted routes bypass all root middleware",
      "Root middleware applies only to root-defined routes",
      "Sub-app routes run in a separate request pipeline",
      "Middlewares registered on the root apply to mounted routes too, in root registration order"
    ],
    "correctIndex": 3,
    "explanation": "Root-registered middleware wraps mounted routes because they become part of the root app.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Why export a sub-app's own route type from its module?",
    "options": [
      "So clients and tests can type against that module's routes and compose them into the root AppType",
      "To start the sub-app server separately",
      "To register its routes twice",
      "Types are required for mounting at runtime"
    ],
    "correctIndex": 0,
    "explanation": "Exporting a sub-app's type lets clients/tests compose it into the root AppType.",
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
    "question": "How do nested mounts compose paths?",
    "options": [
      "Only the innermost prefix applies",
      "Prefixes concatenate outward-in, so root.route('/api', sub) where sub mounts inner at '/v1' serves inner routes under /api/v1/...",
      "Mount prefixes replace each other",
      "Nested mounts must share one prefix"
    ],
    "correctIndex": 1,
    "explanation": "Mount prefixes compose outward-in across nested route() calls.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "How can two API versions reuse similar modules with app.route?",
    "options": [
      "Clone the root app per version only",
      "Versions require separate deployments",
      "Mount version-specific sub-apps (or instances) under /v1 and /v2 prefixes on one root app",
      "Prefix must be added inside every handler"
    ],
    "correctIndex": 2,
    "explanation": "Version sub-apps/instances mounted under /v1 and /v2 serve parallel API versions.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "What should a team check when two mounted sub-apps define overlapping paths?",
    "options": [
      "Nothing, overlaps always merge bodies",
      "Hono randomly picks a mount",
      "Overlaps require duplicate registration of the root",
      "Which mount pattern is more specific and whether middleware from both scopes runs for the overlap"
    ],
    "correctIndex": 3,
    "explanation": "Overlapping mounted paths resolve by pattern specificity, with scoped middleware from each mount.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Does app.route copy handler code into the root app?",
    "options": [
      "No, it registers the sub-app's handlers under the prefix on the root app",
      "Yes, source is duplicated per mount",
      "It serialises handlers to routes.json",
      "Mounting only forwards to a separate process"
    ],
    "correctIndex": 0,
    "explanation": "app.route registers handlers under a prefix rather than duplicating handler source.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "handlers"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "How does a root basePath combine with app.route prefixes?",
    "options": [
      "basePath replaces the mount prefix",
      "Mount prefixes ignore basePath",
      "They are mutually exclusive options",
      "Both segments compose in order: the root basePath, then the mount prefix, then sub-app paths"
    ],
    "correctIndex": 3,
    "explanation": "Root basePath and mount prefixes compose in order before sub-app paths.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "What does a weak ETag (W/\"...\") signify compared with a strong ETag?",
    "options": [
      "The representation is semantically equivalent but may not be byte-identical, unlike a strong validator",
      "Weak tags are ignored by caches",
      "Weak tags are only used for POST bodies",
      "Strong tags require compression first"
    ],
    "correctIndex": 0,
    "explanation": "Weak validators signal semantic equivalence without requiring byte-identical representations.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Why does a compressed variant response need Vary: Accept-Encoding?",
    "options": [
      "Vary is only for cookies",
      "Shared caches must key stored responses by the encoding the client accepted",
      "Compression removes the need for Vary",
      "Vary determines the ETag value"
    ],
    "correctIndex": 1,
    "explanation": "Vary: Accept-Encoding tells shared caches to key variants by accepted encoding.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Which responses are poor candidates for compress() middleware?",
    "options": [
      "Only JSON responses can be compressed",
      "Compression applies to every status equally well",
      "Already-compressed bodies and tiny or binary payloads, where CPU cost and size gain are poor trades",
      "Text responses should never be compressed"
    ],
    "correctIndex": 2,
    "explanation": "Compressing already-compressed or tiny/binary bodies wastes CPU for little or negative gain.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "ecosystem"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "What storage does the built-in cache middleware use on Workers-style runtimes?",
    "options": [
      "A module-level JavaScript Map shared by all requests",
      "Redis automatically",
      "The client cookie jar",
      "The runtime Cache API (caches storage) keyed by the request, rather than a process-global map"
    ],
    "correctIndex": 3,
    "explanation": "The built-in cache middleware uses the runtime Cache API keyed by request.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "What do Cache-Control directives on a cached GET tell downstream caches and browsers?",
    "options": [
      "How long they may store and reuse the response (for example max-age) before revalidating",
      "They expire JWTs in the response",
      "They set the compression level",
      "They only affect error responses"
    ],
    "correctIndex": 0,
    "explanation": "Cache-Control max-age directs browsers/shared caches how long a response may be reused.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "How does an ETag differ from cache max-age during revalidation?",
    "options": [
      "max-age sends If-None-Match automatically",
      "The ETag lets a client revalidate cheaply with If-None-Match, while max-age permits reuse without contacting the server",
      "ETags replace the need for any origin contact forever",
      "Both are the same header"
    ],
    "correctIndex": 1,
    "explanation": "ETag revalidation (If-None-Match) saves bandwidth while max-age avoids contacting the origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Why should per-user authenticated GETs not use a blanket shared cache?",
    "options": [
      "Authenticated responses are never cacheable by clients",
      "Hono cache middleware always varies by user",
      "A shared cache could serve one user's authorised response to another user",
      "ETags encrypt per-user bodies"
    ],
    "correctIndex": 2,
    "explanation": "Shared caching of per-user responses risks serving one user's data to another.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "authentication"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "What is the purpose of the cache middleware's cacheControl option?",
    "options": [
      "To choose the compression algorithm",
      "To set the ETag hash function",
      "To enable CORS credentials",
      "To control the Cache-Control header value written on cached responses, such as its max-age"
    ],
    "correctIndex": 3,
    "explanation": "cacheControl sets the Cache-Control header written on cached responses.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "How does compress() decide whether to encode a response?",
    "options": [
      "It negotiates with the request Accept-Encoding header and encodes only when the client accepts an available encoding",
      "It always gzips every response body",
      "Encoding is chosen by route pattern",
      "Clients cannot decline compression"
    ],
    "correctIndex": 0,
    "explanation": "compress() only encodes when the client's Accept-Encoding accepts an available encoding.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "What does Cache-Control: no-store instruct caches to do?",
    "options": [
      "Store but always revalidate",
      "Compress the body before storing",
      "Reject requests carrying the header",
      "Not store the response at all, unlike max-age=0 or an ETag which still permit storage rules"
    ],
    "correctIndex": 3,
    "explanation": "no-store forbids storing the response entirely, unlike revalidation-based directives.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "What does raw() from hono/html do inside an html template or JSX children?",
    "options": [
      "It inserts trusted markup without escaping, for fragments the author intentionally wants as HTML",
      "It escapes markup more strictly",
      "It fetches a URL and inlines it",
      "It sanitises untrusted input automatically"
    ],
    "correctIndex": 0,
    "explanation": "raw() marks trusted markup to insert unescaped, bypassing normal child escaping.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "How is Hono's JSX runtime normally selected in a TypeScript project?",
    "options": [
      "By importing React in every component",
      "By configuring jsxImportSource to 'hono/jsx' (with the react-jsx runtime setting) so JSX compiles to Hono's jsx function",
      "By adding a routes.json JSX entry",
      "JSX needs a Vite React plugin always"
    ],
    "correctIndex": 1,
    "explanation": "Setting jsxImportSource to hono/jsx makes TypeScript compile JSX to Hono's jsx function.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "typescript"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "What does a capitalised JSX identifier signify versus a lowercase tag?",
    "options": [
      "Capitalised tags must be renamed to lowercase",
      "Lowercase identifiers call components",
      "A capitalised name is a component function/variable, while a lowercase name is an intrinsic HTML element",
      "Case has no meaning in Hono JSX"
    ],
    "correctIndex": 2,
    "explanation": "Capitalised JSX names are components; lowercase names are intrinsic HTML elements.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "ecosystem"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "How are numeric children rendered by Hono JSX on the server?",
    "options": [
      "Numbers become comments",
      "Numbers throw unless wrapped",
      "Only strings are allowed as children",
      "They are stringified into the output like other text children"
    ],
    "correctIndex": 3,
    "explanation": "Numeric children are stringified into the rendered output.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "What happens to string children such as '<b>x</b>' in normal JSX rendering?",
    "options": [
      "They are escaped as text, so the markup is shown literally rather than parsed as elements",
      "They are injected as raw HTML always",
      "They are stripped silently",
      "They become attributes"
    ],
    "correctIndex": 0,
    "explanation": "String children are escaped as text, so embedded markup displays literally.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "How does props.children reach a layout component in Hono JSX?",
    "options": [
      "Through a global registry by component name",
      "As the children prop containing the nested JSX/content passed between its tags",
      "Only via c.get('children')",
      "Children are rendered before props exist"
    ],
    "correctIndex": 1,
    "explanation": "Nested JSX arrives in a layout component as its children prop.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "What does c.html() accept besides a JSX element?",
    "options": [
      "Only JSX elements, never strings",
      "A Response object to unwrap",
      "An HtmlEscaped/string value from hono/html helpers, which it sends with an HTML content type",
      "A template file path"
    ],
    "correctIndex": 2,
    "explanation": "c.html sends strings/HtmlEscaped values with an HTML content type.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "How do boolean attributes such as disabled behave in Hono JSX intrinsic elements?",
    "options": [
      "Boolean attributes always render as disabled=\"true\"",
      "Booleans are dropped from intrinsic elements",
      "Only class accepts booleans",
      "A truthy boolean renders the attribute present and falsy omits it, following HTML boolean attribute semantics"
    ],
    "correctIndex": 3,
    "explanation": "Truthy booleans render boolean attributes present; falsy values omit them.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "How are array children rendered in Hono JSX?",
    "options": [
      "Each element of the array is rendered in order, which is how mapped lists produce repeated elements",
      "Arrays throw unless keyed",
      "Only the first element renders",
      "Arrays become comma-joined text"
    ],
    "correctIndex": 0,
    "explanation": "Array children render each element in order, which is how mapped lists are produced.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "What argument does a Hono JSX component function receive?",
    "options": [
      "The Context as first argument always",
      "No arguments; props are globals",
      "A Response to mutate",
      "A props object containing its attributes and children"
    ],
    "correctIndex": 3,
    "explanation": "A component function receives a props object with attributes and children.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Who provides assertions in an app.request-based test?",
    "options": [
      "The test framework (for example Vitest/Jest expect) asserting on the returned Response status, headers and body",
      "Hono assertions built into app.request",
      "The router, via expect() helpers",
      "testClient asserts automatically"
    ],
    "correctIndex": 0,
    "explanation": "Assertions come from the test framework (expect), applied to the returned Response.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "ecosystem"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "What does passing a fake binding object as the third app.request argument do?",
    "options": [
      "It sets request headers",
      "Handlers read it through c.env, so tests can stub KV/secret bindings without real infrastructure",
      "It becomes the request body",
      "It registers extra routes"
    ],
    "correctIndex": 1,
    "explanation": "The third app.request argument becomes c.env, stubbing bindings for handlers.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Why create a fresh app (or fresh state) per test file/test where state is mutable?",
    "options": [
      "Hono apps cannot be reused across requests",
      "app.request mutates route tables",
      "Shared module state can leak between tests and make order-dependent failures",
      "Fresh apps are only needed in production"
    ],
    "correctIndex": 2,
    "explanation": "Fresh app/state per test prevents mutable module state leaking between tests.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "ecosystem"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "How can a test stub a KV binding for a handler that calls c.env.KV.get(key)?",
    "options": [
      "Mock the router pattern",
      "Set a Cookie header named KV",
      "testClient creates KV automatically",
      "Pass a fake env object whose KV.get returns the canned value via app.request's third argument"
    ],
    "correctIndex": 3,
    "explanation": "A fake env object's KV.get supplies canned values to handlers under test.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "How does a test assert a cookie set by a handler using app.request?",
    "options": [
      "It reads the Set-Cookie response header from the returned Response",
      "It calls getCookie on the test Context",
      "Cookies are asserted via a real browser jar",
      "app.request stores cookies automatically"
    ],
    "correctIndex": 0,
    "explanation": "Tests assert cookies by reading the Set-Cookie header on the returned Response.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "cookies"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "How does testClient(app) differ from hand-written app.request calls for typed routes?",
    "options": [
      "It starts a real HTTP server on a port",
      "It exposes typed client-style methods derived from the chained app type",
      "It skips validators in tests",
      "It only works for GET routes"
    ],
    "correctIndex": 1,
    "explanation": "testClient reuses RPC-style typed calls against the app without a network server.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Why avoid long real-timer sleeps in app.request tests of streaming handlers?",
    "options": [
      "Streaming handlers cannot run under app.request",
      "Timers are paused by Hono in tests",
      "Sleep-driven producers make tests slow and flaky; short deterministic writes or fake-timer control keep them reliable",
      "Sleep duration changes the response body"
    ],
    "correctIndex": 2,
    "explanation": "Real-timer sleeps slow and destabilise streaming tests compared with deterministic short writes.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Why do app.request tests not need a free TCP port?",
    "options": [
      "Ports are allocated only above 10000 in tests",
      "app.request binds an ephemeral port itself",
      "No network stack is involved in any test",
      "app.request invokes the fetch handler in-process with a constructed Request, so no listener is created"
    ],
    "correctIndex": 3,
    "explanation": "app.request builds a Request in-process from path/init/env, then calls the fetch handler.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "How can a test pass custom headers with app.request?",
    "options": [
      "Through the init argument's headers, as with a normal fetch RequestInit",
      "Via the third env argument",
      "By setting them on the app instance",
      "Only testClient supports headers"
    ],
    "correctIndex": 0,
    "explanation": "Custom headers go in app.request's init headers, exactly like fetch RequestInit.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "What does a testClient call to a removed route produce at runtime?",
    "options": [
      "A compile-time-only failure with no runtime response",
      "A thrown TypeError from the proxy",
      "An automatic retry on another route",
      "A 404 Response from the app, because testClient still goes through the fetch handler at runtime"
    ],
    "correctIndex": 3,
    "explanation": "testClient still executes through the fetch handler, so missing routes return 404 Responses.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Why log inside onError before formatting the error response?",
    "options": [
      "Logging first preserves the diagnosis even if the formatting code itself throws",
      "Logs are only emitted after a successful response",
      "onError cannot log",
      "Formatting overwrites the original error object"
    ],
    "correctIndex": 0,
    "explanation": "Logging first ensures the original error is recorded even if response formatting fails.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "How can middleware change a downstream HTTPException into a different status?",
    "options": [
      "Return c.status() before next()",
      "Wrap await next() in try/catch, inspect the HTTPException, and return a new response with the replacement status",
      "HTTPExceptions cannot be caught in middleware",
      "Only onError may change statuses"
    ],
    "correctIndex": 1,
    "explanation": "Middleware can catch downstream HTTPExceptions around next() and substitute its own response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "What client-visible body does a thrown HTTPException use by default?",
    "options": [
      "Always a JSON {error} envelope",
      "The original stack trace",
      "Its message (or a default status text) as the response body with the exception status",
      "An empty body unless res is set"
    ],
    "correctIndex": 2,
    "explanation": "A thrown HTTPException's default body uses its message at its status.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Does a thrown HTTPException(404) inside a matched handler go through notFound?",
    "options": [
      "Yes, notFound formats all 404s",
      "Both run and notFound wins",
      "It bypasses error handling entirely",
      "No, thrown errors go to onError (or default handling); notFound is only for unmatched routes"
    ],
    "correctIndex": 3,
    "explanation": "Thrown 404s flow through onError/default handling; notFound is for unmatched routes only.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "What useful special-casing should a custom onError do first?",
    "options": [
      "If err is an HTTPException, return its getResponse() so intentional statuses/bodies survive instead of becoming generic 500s",
      "Format every error as 500 with err.message",
      "Re-throw HTTPExceptions to the router",
      "Log and return c.text('ok')"
    ],
    "correctIndex": 0,
    "explanation": "Special-casing HTTPException preserves intentional statuses/bodies instead of flattening to 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "When is throwing HTTPException preferable to returning an error response directly?",
    "options": [
      "Always, handlers may never return error responses",
      "When the error should flow through centralised onError formatting/logging instead of bespoke per-handler bodies",
      "Only for 500 errors",
      "HTTPException is required for 404s"
    ],
    "correctIndex": 1,
    "explanation": "Throwing lets one onError format and log all such errors consistently.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "How can an error response include the current request id?",
    "options": [
      "Throw the id as the error message only",
      "Cookies are required for request ids",
      "Store the id on the Context early, then have onError read it into the error response",
      "onError cannot access Context variables"
    ],
    "correctIndex": 2,
    "explanation": "A Context-stored request id lets onError correlate error responses with request logs.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "What happens if a custom onError handler itself throws?",
    "options": [
      "The original error is always rethrown",
      "The client receives an empty 200",
      "The process crashes",
      "Hono falls back to a default 500 response instead of propagating the formatter's failure"
    ],
    "correctIndex": 3,
    "explanation": "If onError itself throws, Hono falls back to a default 500 response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "What must a custom notFound handler do about the status code?",
    "options": [
      "Set 404 explicitly (for example c.json({...}, 404)), because context helpers default to 200",
      "notFound responses are forced to 404 by Hono",
      "Any status helper defaults to 404 there",
      "notFound cannot change the status"
    ],
    "correctIndex": 0,
    "explanation": "Context helpers default to 200, so a custom notFound must set 404 explicitly.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "What is the practical difference between returning c.json({...}, 404) and throwing HTTPException(404) in a handler?",
    "options": [
      "They are identical in every app setup",
      "Throwing bypasses onError entirely",
      "Returning a response still triggers onError",
      "Returning answers directly from that handler, while throwing routes the error through centralised onError formatting and logging"
    ],
    "correctIndex": 3,
    "explanation": "Direct returns are local, whereas thrown HTTPExceptions centralise formatting/logging in onError.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```\napp.get('/blog/:slug{[a-z-]+}', (c) => c.text(c.req.param('slug')))\n```\nGET /blog/hello-world returns what body?",
    "options": [
      "hello",
      "hello-world",
      "404, because hyphens are not allowed in params",
      "{\"slug\":\"hello-world\"}"
    ],
    "correctIndex": 1,
    "explanation": "Lowercase letters and hyphens satisfy [a-z-]+, so the slug parameter captures hello-world.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```\napp.get('/n/:id{[0-9]+}', (c) => c.json({ id: c.req.param('id') }))\n```\nGET /n/0042 returns what JSON?",
    "options": [
      "{\"id\":42}",
      "{\"id\":\"42\"}",
      "{\"id\":\"0042\"} (leading zeros preserved as a string)",
      "404, leading zeros reject the regex"
    ],
    "correctIndex": 2,
    "explanation": "Regex params capture the matched segment as a string, preserving leading zeros.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```\napp.get('/posts/:id?', (c) => c.text(String(c.req.param('id'))))\n```\nGET /posts/9 returns what body?",
    "options": [
      "undefined",
      "404",
      "posts/9 newline",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "The optional :id? parameter is present here, capturing 9 as a string.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```\napp.get('/files/*', (c) => c.text(c.req.param('*')))\n```\nGET /files/a/b/c.txt returns what body?",
    "options": [
      "a/b/c.txt",
      "c.txt only",
      "files/a/b/c.txt",
      "\"a/b/c.txt\" with quotes"
    ],
    "correctIndex": 0,
    "explanation": "The trailing wildcard captures the whole remaining suffix including slashes.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```\napp.get('/users/:id', byId)\napp.get('/users/new', fresh)\n```\nGET /users/new is served by which handler?",
    "options": [
      "byId, because it was registered first",
      "fresh, the literal segment is more specific",
      "byId, because parameters beat literals",
      "Neither; the router conflicts"
    ],
    "correctIndex": 1,
    "explanation": "A literal segment beats a parameter segment regardless of registration order.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```\nconst app = new Hono().basePath('/api')\napp.get('/items', (c) => c.text('listed'))\n```\nGET /api/items returns what body?",
    "options": [
      "404, items is at the root",
      "items",
      "listed",
      "listed under /api/items/ only"
    ],
    "correctIndex": 2,
    "explanation": "basePath prefixes every route, so /api/items is the registered path.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```\napp.get('/files/:name', (c) => c.text(c.req.param('name')))\n```\nGET /files/a%2Fb returns what body?",
    "options": [
      "a%2Fb verbatim",
      "a, then a second segment b",
      "404, encoded slashes never match",
      "a/b"
    ],
    "correctIndex": 3,
    "explanation": "%2F stays within one segment during matching and decodes to / in the parameter.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```\napp.get('/n/:id{[0-9]+}', (c) => c.text('ok'))\n```\nGET /n/12a returns what status?",
    "options": [
      "404, the regex must match the whole segment",
      "200 with id '12a'",
      "200 with id '12' and suffix ignored",
      "400 from the router"
    ],
    "correctIndex": 0,
    "explanation": "The regex must match the entire segment, so 12a fails and no route matches.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```\napp.get('/posts/:id?', (c) => c.json({ id: c.req.param('id') }))\n```\nGET /posts returns what JSON body?",
    "options": [
      "{\"id\":null}",
      "{} (an undefined property is dropped by JSON serialisation)",
      "{\"id\":\"undefined\"}",
      "{\"id\":\"\"}"
    ],
    "correctIndex": 1,
    "explanation": "With no id segment the optional param is undefined, which JSON omits.",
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
    "question": "```\nconst app = new Hono({ router: new SmartRouter({ routers: [new RegExpRouter(), new TrieRouter()] }) })\napp.get('/only-regex/:id{[0-9]+}', (c) => c.text(c.req.param('id')))\n```\nGET /only-regex/77 returns what body on the SmartRouter?",
    "options": [
      "404, SmartRouter cannot do regex params",
      "only-regex",
      "77",
      "An error at startup"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter serves regex params supported by its RegExpRouter backend.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.body('created', 201, { 'X-Made': 'yes' }))\n```\nGET / returns which status and header?",
    "options": [
      "200 with X-Made: yes",
      "201 with X-Made: yes",
      "201 with no custom header",
      "200 and body 'created' as header"
    ],
    "correctIndex": 1,
    "explanation": "c.body(body, status, headers) builds the response with exactly those values.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```\napp.get('/old', (c) => c.redirect('/new', 301))\n```\nGET /old returns what status and Location?",
    "options": [
      "302 with Location: /new",
      "200 with body /new",
      "301 with Location: /new",
      "301 with no Location header"
    ],
    "correctIndex": 2,
    "explanation": "c.redirect(url, 301) produces a permanent redirect to the given Location.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Tag', 'one'); c.header('X-Tag', 'two', { append: true }); await next() })\napp.get('/', (c) => c.text('ok'))\n```\nThe response X-Tag header contains what?",
    "options": [
      "two only, the first was replaced",
      "one only, append is ignored",
      "An error, duplicate headers throw",
      "one, two (both appended values)"
    ],
    "correctIndex": 3,
    "explanation": "append:true adds a second header value instead of replacing the first.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { c.status(202); return c.body('accepted') })\n```\nGET / returns what status and body?",
    "options": [
      "202 with body accepted",
      "200 with body accepted",
      "202 with an empty body",
      "204 with body accepted"
    ],
    "correctIndex": 0,
    "explanation": "c.status() presets the status used by the following c.body() call.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "handlers"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json({ v: c.get('missing') }))\n```\nGET / returns what JSON body?",
    "options": [
      "{\"v\":undefined}",
      "{} (undefined values are omitted)",
      "{\"v\":null}",
      "{\"v\":\"missing\"}"
    ],
    "correctIndex": 1,
    "explanation": "JSON serialisation omits properties whose value is undefined.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json(null))\n```\nGET / returns what body and content type?",
    "options": [
      "An empty body",
      "400, null is not valid JSON data",
      "The JSON body null with an application/json content type",
      "text/plain null"
    ],
    "correctIndex": 2,
    "explanation": "null is valid JSON data and serialises to the body null.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Request-Id', 'r-1'); await next() })\napp.get('/', (c) => c.json({ ok: true }, 201))\n```\nGET / response includes which headers?",
    "options": [
      "Only Content-Type, preset headers are discarded",
      "Only X-Request-Id, c.json replaces all headers",
      "Status 200, preset headers reset it",
      "X-Request-Id: r-1 and a JSON content type with status 201"
    ],
    "correctIndex": 3,
    "explanation": "Preset headers merge into handler responses, alongside c.json's own content type/status.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text('hi', 200, { 'X-A': '1' }))\n```\nGET / returns what header besides the body hi?",
    "options": [
      "X-A: 1",
      "No custom header; text() ignores the third argument",
      "Content-Type: application/json",
      "Location: hi"
    ],
    "correctIndex": 0,
    "explanation": "c.text's third argument is a headers object merged into the response.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { await next(); c.res = c.text('wrapped', 201) })\napp.get('/', (c) => c.text('inner'))\n```\nGET / finally returns what body and status?",
    "options": [
      "inner with status 201",
      "wrapped with status 201",
      "wrappedinner concatenated",
      "inner with status 200, reassignment is ignored"
    ],
    "correctIndex": 1,
    "explanation": "Reassigning c.res after next() replaces the downstream response entirely.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.newResponse(null, 204))\n```\nGET / returns what status and body?",
    "options": [
      "200 with body null",
      "204 with body 'null'",
      "204 with an empty body",
      "500, a body is required for newResponse"
    ],
    "correctIndex": 2,
    "explanation": "newResponse(null, 204) yields an empty 204 response.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```\napp.use('/api/*', counter)\napp.get('/api/x', h)\napp.get('/apix', h)\n```\nA GET /apix request increments the counter?",
    "options": [
      "Yes, any path starting with the characters /api matches",
      "No, /api/* is scoped to paths under /api/, not /apix",
      "Yes, wildcard matching is substring-based",
      "Only POST /apix increments it"
    ],
    "correctIndex": 1,
    "explanation": "Scoped /api/* middleware runs only under /api/, not for the /apix path.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```\nconst limit = bodyLimit({ maxSize: 1024 })\napp.post('/up', limit, (c) => c.text('stored'))\n```\nA POST with a body of exactly 1024 bytes gets what?",
    "options": [
      "413, the limit is exclusive",
      "401 from bodyLimit",
      "The handler runs and returns stored",
      "The body is truncated to fit"
    ],
    "correctIndex": 2,
    "explanation": "A body exactly at maxSize is within the limit, so the handler runs.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { await next(); c.res.headers.append('X-Order', c.res.status === 404 ? 'missing' : 'found') })\napp.get('/here', (c) => c.text('ok'))\n```\nGET /here gets X-Order with what value?",
    "options": [
      "missing",
      "No X-Order header",
      "404",
      "found"
    ],
    "correctIndex": 3,
    "explanation": "Post-next() code sees the downstream 200 status and marks it found.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```\napp.use(a, b)\n// a appends 'a' to X-Chain after next(); b appends 'b' after next()\napp.get('/', h)\n```\nGET / final X-Chain append order is what?",
    "options": [
      "b then a on the way out (innermost post-next code runs first)",
      "a then b on the way out",
      "a then b in registration order only",
      "Only b is appended"
    ],
    "correctIndex": 0,
    "explanation": "On the way out, inner middleware post-next code runs before outer code.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { try { await next() } catch { return c.json({ error: 'upstream broke' }, 502) } })\napp.get('/', () => { throw new Error('db') })\n```\nGET / returns what response?",
    "options": [
      "500 from the default onError",
      "502 with the upstream broke JSON body",
      "200 with an empty body",
      "The Error object serialised as JSON"
    ],
    "correctIndex": 1,
    "explanation": "Catching a downstream throw lets middleware answer with its own 502 response.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```\napp.use((c, next) => next())\napp.get('/', (c) => c.text('plain'))\n```\nGET / returns what body?",
    "options": [
      "500, middleware must be async",
      "401, next() without await blocks",
      "plain (a synchronous pass-through middleware is valid)",
      "An empty body"
    ],
    "correctIndex": 2,
    "explanation": "Plain synchronous middleware that calls next() is valid and passes through.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "handlers"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```\nconst tag = createMiddleware<{ Variables: { role: string } }>(async (c, next) => { c.set('role', 'editor'); await next() })\napp.use(tag)\napp.get('/', (c) => c.text(c.var.role))\n```\nGET / returns what body (and typing came from)?",
    "options": [
      "undefined, factories do not type Variables",
      "500 at compile time",
      "role as a header value",
      "editor, typed through createMiddleware's Variables generic"
    ],
    "correctIndex": 3,
    "explanation": "createMiddleware's Variables generic types c.set/c.var across middleware and handler.",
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
    "question": "```\napp.use(async (c, next) => { const res = await next(); return c.text('replaced', 200) })\napp.get('/', (c) => c.text('original'))\n```\nGET / client receives what body?",
    "options": [
      "replaced",
      "original",
      "replacedoriginal",
      "An empty body, returned responses are ignored"
    ],
    "correctIndex": 0,
    "explanation": "A Response returned after next() replaces the downstream response body.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```\napp.use('/admin/*', guard)\napp.get('/admin/panel', (c) => c.text('panel'))\napp.get('/admin', (c) => c.text('admin home'))\n```\nIf guard counts requests, GET /admin (no trailing segment) runs it?",
    "options": [
      "Yes, /admin/* also matches bare /admin",
      "No, '/admin/*' scopes middleware to paths under /admin/, not /admin itself",
      "Only if guard calls next() itself",
      "Middleware scope has no effect on bare paths"
    ],
    "correctIndex": 1,
    "explanation": "/admin/* requires a slash and further path, so bare /admin is out of scope.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.header('X-Outer', 'set'); await next() })\napp.use(async (c, next) => c.text('halt', 403))\napp.get('/', (c) => c.text('never'))\n```\nGET / returns what status/body and X-Outer?",
    "options": [
      "200 never",
      "403 halt without X-Outer",
      "403 halt, with X-Outer: set preset before next()",
      "500, inner middleware must call next()"
    ],
    "correctIndex": 2,
    "explanation": "Headers preset before next() survive an inner middleware's short-circuit response.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```\napp.options('/res', (c) => c.text('options-ok'))\n```\nOPTIONS /res returns what body?",
    "options": [
      "404, OPTIONS routes cannot be registered",
      "options-ok",
      "pong from a default handler",
      "405 with no body"
    ],
    "correctIndex": 1,
    "explanation": "app.options registers a handler specifically for OPTIONS requests.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```\napp.get('/multi', first, second)\n// first: c.set('who', 'first'); await next()\n// second: return c.text(c.get('who'))\n```\nGET /multi returns what body?",
    "options": [
      "second",
      "firstsecond",
      "first",
      "500, handlers cannot be chained"
    ],
    "correctIndex": 2,
    "explanation": "Chained route handlers run in order, sharing Context variables via next().",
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
    "question": "```\napp.all('/ping2', (c) => c.text(c.req.method))\n```\nDELETE /ping2 returns what body?",
    "options": [
      "ping2",
      "404",
      "A method-not-allowed error",
      "DELETE"
    ],
    "correctIndex": 3,
    "explanation": "app.all matches every method, so DELETE reaches the handler and echoes DELETE.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```\napp.on('PURGE', '/cache', (c) => c.text('purged'))\n```\na PURGE /cache request returns what?",
    "options": [
      "purged",
      "404, custom methods cannot match",
      "purged only for GET",
      "405 method not allowed"
    ],
    "correctIndex": 0,
    "explanation": "app.on accepts custom method strings such as PURGE.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```\napp.post('/make', (c) => new Response('made', { status: 202, headers: { 'X-M': '1' } }))\n```\nPOST /make returns what status and header?",
    "options": [
      "200 with no custom header",
      "202 with X-M: 1",
      "202 without X-M because plain Responses drop headers",
      "500, handlers must return c.* helpers"
    ],
    "correctIndex": 1,
    "explanation": "A handler may return a directly constructed Response with chosen status/headers.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```\nconst inner = (c) => c.json({ via: 'inner' }, 201)\napp.get('/outer', (c) => inner(c))\n```\nGET /outer returns what body and status?",
    "options": [
      "200 with an empty body",
      "500, delegation is not allowed",
      "{\"via\":\"inner\"} with status 201",
      "{\"via\":\"outer\"}"
    ],
    "correctIndex": 2,
    "explanation": "Delegating to another handler function returns that handler's Response as the result.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```\napp.get('/calc', async (c) => { const v = await Promise.resolve(20 + 1); return c.json({ v }) })\n```\nGET /calc returns what JSON?",
    "options": [
      "{\"v\":20}",
      "{\"v\":\"21\"} as a string",
      "[object Promise]",
      "{\"v\":21}"
    ],
    "correctIndex": 3,
    "explanation": "The async handler awaits the value 21 before building its JSON response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```\napp.head('/thing', (c) => c.text('should-not-show'))\napp.get('/thing', (c) => c.text('get-body'))\n```\nHEAD /thing is handled by which registration?",
    "options": [
      "The explicit HEAD handler (its body is stripped by HTTP semantics)",
      "The GET handler, HEAD registrations are ignored",
      "404, HEAD cannot be registered",
      "Both handlers run and bodies concatenate"
    ],
    "correctIndex": 0,
    "explanation": "An explicit HEAD registration takes precedence for HEAD requests over the GET route.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```\napp.patch('/items/:id', (c) => c.json({ id: c.req.param('id'), patched: true }))\n```\nPATCH /items/p9 returns what JSON?",
    "options": [
      "{\"id\":9,\"patched\":true}",
      "{\"id\":\"p9\",\"patched\":true}",
      "{\"patched\":true} only",
      "404, PATCH needs app.on"
    ],
    "correctIndex": 1,
    "explanation": "app.patch registers a PATCH handler and the param arrives as the string p9.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```\napp.put('/doc2', (c) => c.text('put-saved'))\n```\nPUT /doc2 returns what body?",
    "options": [
      "404, PUT needs app.on",
      "405 method not allowed",
      "put-saved",
      "put-saved only for PATCH"
    ],
    "correctIndex": 2,
    "explanation": "app.put registers a PUT handler directly, without needing app.on.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```\napp.post('/join', async (c) => { const b = await c.req.parseBody({ all: true }); return c.json({ tags: b.tags }) })\n// Content-Type: application/x-www-form-urlencoded, body: tags=a&tags=b\n```\nThe handler returns what JSON?",
    "options": [
      "{\"tags\":\"a\"}",
      "{\"tags\":[\"a\",\"b\"]}",
      "{\"tags\":\"a,b\"}",
      "{\"tags\":[\"tags=a\",\"tags=b\"]}"
    ],
    "correctIndex": 1,
    "explanation": "parseBody({all:true}) collects repeated fields into arrays under their names.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```\napp.get('/q2', (c) => c.json({ q: c.req.query('q') }))\n```\nGET /q2 (no query string) returns what JSON?",
    "options": [
      "{\"q\":null}",
      "{\"q\":\"\"}",
      "{} (undefined is omitted)",
      "{\"q\":\"undefined\"}"
    ],
    "correctIndex": 2,
    "explanation": "A missing query value is undefined, which JSON serialisation omits.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```\napp.get('/t', (c) => c.text(c.req.query('tag')))\n```\nGET /t?tag=a&tag=b returns what body?",
    "options": [
      "a,b",
      "b",
      "An array printed as a,b with brackets",
      "a (query() returns the first value; queries() returns all)"
    ],
    "correctIndex": 3,
    "explanation": "query(name) returns the first repeated value; queries(name) returns all values.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```\napp.post('/rev', async (c) => { const t = await c.req.text(); return c.text([...t].reverse().join('')) })\n// body: hono\n```\nThe response body is what?",
    "options": [
      "onoh",
      "hono",
      "Error: body already used",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "Reading the body as text yields the raw string, which the handler reverses.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```\napp.post('/arr', async (c) => { const b = await c.req.json(); return c.json({ len: b.length }) })\n// Content-Type: application/json, body: [1,2,3]\n```\nThe response JSON is what?",
    "options": [
      "{\"len\":1}",
      "{\"len\":3}",
      "500, arrays are not valid JSON bodies",
      "[1,2,3] echoed"
    ],
    "correctIndex": 1,
    "explanation": "JSON array bodies parse via c.req.json() like objects do.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```\napp.get('/where', (c) => c.json({ path: c.req.path, method: c.req.method }))\n```\nGET /where?x=1 returns what JSON?",
    "options": [
      "{\"path\":\"/where?x=1\",\"method\":\"GET\"}",
      "{\"path\":\"where\",\"method\":\"get\"}",
      "{\"path\":\"/where\",\"method\":\"GET\"}",
      "{\"url\":\"/where\",\"method\":\"GET\"}"
    ],
    "correctIndex": 2,
    "explanation": "path excludes the query string, and method is the uppercase request method.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```\napp.get('/r/:region/c/:city', (c) => c.json(c.req.param()))\n```\nGET /r/eu/c/oslo returns what JSON?",
    "options": [
      "{\"region\":\"eu\"} only",
      "[\"eu\",\"oslo\"]",
      "{\"0\":\"eu\",\"1\":\"oslo\"}",
      "{\"region\":\"eu\",\"city\":\"oslo\"}"
    ],
    "correctIndex": 3,
    "explanation": "param() with no argument returns all captured params by name.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```\napp.post('/clone2', async (c) => { const raw = c.req.raw.clone(); const text = await raw.text(); const parsed = await c.req.json(); return c.json({ same: text === JSON.stringify(parsed), n: parsed.n }) })\n// body: {\"n\":8} as application/json\n```\nThe response JSON is what?",
    "options": [
      "{\"same\":true,\"n\":8}",
      "{\"same\":false,\"n\":8}",
      "An error: body already used",
      "{\"same\":true} without n"
    ],
    "correctIndex": 0,
    "explanation": "Cloning lets both the raw text and parsed JSON be read from one body.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```\napp.get('/auth-echo', (c) => c.text(c.req.header('authorization')))\n```\nA request with header `Authorization: Bearer tok` returns what body?",
    "options": [
      "undefined, header names are case-sensitive",
      "Bearer tok",
      "Authorization",
      "tok only, scheme stripped"
    ],
    "correctIndex": 1,
    "explanation": "Header lookup is case-insensitive, so authorization reads the Authorization value.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "authentication"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```\napp.post('/form2', async (c) => { const b = await c.req.parseBody(); return c.json({ name: b.name }) })\n// multipart form with field name=kiwi\n```\nThe response JSON is what?",
    "options": [
      "{\"name\":\"multipart/form-data\"}",
      "500, parseBody needs a validator",
      "{\"name\":\"kiwi\"}",
      "{\"name\":null}"
    ],
    "correctIndex": 2,
    "explanation": "parseBody parses multipart fields into an object available to the handler.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```\napp.post('/u', zValidator('json', z.object({ name: z.string() })), (c) => c.json(c.req.valid('json')))\n// body: {\"name\":\"ada\",\"admin\":true}\n```\nThe handler echoes what JSON?",
    "options": [
      "{\"name\":\"ada\",\"admin\":true}",
      "{\"name\":\"ada\"} (unknown keys are stripped)",
      "400, unknown keys are rejected",
      "{\"admin\":true}"
    ],
    "correctIndex": 1,
    "explanation": "Zod strips unknown keys by default, so only schema fields reach valid('json').",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```\napp.get('/s', zValidator('query', z.object({ q: z.string().trim().toLowerCase() })), (c) => c.json(c.req.valid('query')))\n```\nGET /s?q=%20Hi%20 returns what JSON?",
    "options": [
      "{\"q\":\" Hi \"}",
      "{\"q\":\"Hi\"}",
      "{\"q\":\"hi\"}",
      "400, trim is query syntax not trimming"
    ],
    "correctIndex": 2,
    "explanation": "trim().toLowerCase() transform the query string during validation, yielding hi.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```\nconst hook = (result, c) => !result.success ? c.json({ errors: result.error.issues.map(i => i.path.join('.')) }, 422) : undefined\napp.post('/pw', zValidator('json', z.object({ a: z.string(), b: z.string() }).refine(v => v.a === v.b), hook), (c) => c.text('ok'))\n// body: {\"a\":\"x\",\"b\":\"y\"}\n```\nPOST /pw returns what status and body?",
    "options": [
      "400 with default Zod body",
      "200 ok, refine only runs in handlers",
      "500 from the hook",
      "422 with an errors array naming the failing field"
    ],
    "correctIndex": 3,
    "explanation": "The refine hook maps the cross-field failure to a custom 422 errors response.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```\napp.get('/hdr', validator('header', (v, c) => v['x-token'] ? v : c.json({ error: 'no token' }, 401)), (c) => c.text('in'))\n```\nGET /hdr with header `X-Token: abc` returns what?",
    "options": [
      "in (header keys are read case-insensitively)",
      "401 no token",
      "400 missing id",
      "500, X-Token is not a valid header key"
    ],
    "correctIndex": 0,
    "explanation": "Header targets read case-insensitively, so X-Token satisfies the x-token schema field.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```\napp.post('/opt', zValidator('json', z.object({ nick: z.string().optional() })), (c) => c.json(c.req.valid('json')))\n// body: {}\n```\nThe handler echoes what JSON?",
    "options": [
      "{\"nick\":null}",
      "{}",
      "400, nick is required",
      "{\"nick\":\"undefined\"}"
    ],
    "correctIndex": 1,
    "explanation": "An optional field may be absent; the parsed object simply omits it.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```\napp.get('/col', zValidator('cookie', z.object({ theme: z.enum(['light','dark']).catch('light') })), (c) => c.text(c.req.valid('cookie').theme))\n```\nA request with Cookie: theme=neon returns what body?",
    "options": [
      "neon",
      "400 validation error",
      "light (the catch fallback replaces the invalid enum value)",
      "dark"
    ],
    "correctIndex": 2,
    "explanation": "Catch() replaces an invalid enum cookie value with the fallback light.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```\napp.get('/item/:id', zValidator('param', z.object({ id: z.string().uuid() })), (c) => c.text(c.req.valid('param').id))\n```\nGET /item/not-a-uuid returns what status?",
    "options": [
      "200 with not-a-uuid",
      "404 from the router",
      "500",
      "400 (default validator failure)"
    ],
    "correctIndex": 3,
    "explanation": "The uuid param schema rejects not-a-uuid with the default 400 failure.",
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
    "question": "```\napp.post('/up2', zValidator('form', z.object({ title: z.string(), file: z.instanceof(File) })), (c) => c.text(c.req.valid('form').title))\n// multipart with title=t and a file part\n```\nThe handler returns what body?",
    "options": [
      "t",
      "multipart",
      "400, form validators cannot take files",
      "The File object stringified"
    ],
    "correctIndex": 0,
    "explanation": "A form schema validates title and File parts, then valid('form') exposes title.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```\napp.get('/tags', zValidator('query', z.object({ tag: z.array(z.string()) })), (c) => c.json(c.req.valid('query')))\n```\nGET /tags?tag=a&tag=b returns what JSON?",
    "options": [
      "{\"tag\":\"a\"}",
      "{\"tag\":[\"a\",\"b\"]}",
      "400, repeated keys are invalid",
      "{\"tag\":\"a,b\"}"
    ],
    "correctIndex": 1,
    "explanation": "Repeated query keys validate against an array schema as [a, b].",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```\napp.post('/num', zValidator('json', z.object({ code: z.string().transform(s => s.length) })), (c) => c.json(c.req.valid('json')))\n// body: {\"code\":\"abcd\"}\n```\nThe handler echoes what JSON?",
    "options": [
      "{\"code\":\"abcd\"}",
      "{\"code\":\"4\"}",
      "{\"code\":4}",
      "400, transforms are not allowed in schemas"
    ],
    "correctIndex": 2,
    "explanation": "transform() converts the string in the schema output, so code arrives as length 4.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://api.test')\nawait client.items[':id'].$patch({ param: { id: '8' }, json: { name: 'new' } })\n```\nWhich request is sent?",
    "options": [
      "POST /items/8 with query name=new",
      "PATCH /items/8 with a JSON body {name:'new'}",
      "PATCH /items with id in the body",
      "GET /items/8"
    ],
    "correctIndex": 1,
    "explanation": "$patch sends PATCH with path param substitution and the json body to /items/8.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```\nconst url = client.search.$url({ query: { q: 'a b', page: 2 } })\n```\nWhat is url and was anything fetched?",
    "options": [
      "A fetched Response for /search",
      "Only the base URL, query is ignored by $url()",
      "A URL for /search with q and page in the query string, and no fetch was performed",
      "A path without query encoding"
    ],
    "correctIndex": 2,
    "explanation": "$url only constructs the URL (with query encoding) and performs no fetch.",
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
    "question": "```\nconst fetch = async () => { throw new TypeError('down') }\nconst client = hc<AppType>('http://h', { fetch })\nawait client.ping.$get()\n```\nThe awaited call does what?",
    "options": [
      "Resolves to a 503 Response",
      "Resolves to {ok:false}",
      "Retries with the global fetch",
      "Rejects with TypeError: down"
    ],
    "correctIndex": 3,
    "explanation": "A custom fetch that throws makes the underlying request reject, failing the hc promise.",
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
    "question": "```\nconst client = hc<AppType>('http://h/api')\nawait client.$get()\n```\nFor a server root route GET /, which URL is requested?",
    "options": [
      "http://h/api/ (the base URL itself, root of the mounted client)",
      "http://h/api/$get",
      "http://h/ with no path",
      "It throws, root routes need a segment"
    ],
    "correctIndex": 0,
    "explanation": "Root routes are called as client.$get() at the client's base URL.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```\nconst res = await client.audit[':id'].events.$get({ param: { id: '42' } })\n```\nWhich URL is requested?",
    "options": [
      "/audit/events/42",
      "/audit/42/events on the client base",
      "/42/audit/events",
      "/audit/:id/events literal"
    ],
    "correctIndex": 1,
    "explanation": "Nested client properties mirror path segments: /audit/42/events.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```\nawait client.list.$get({ query: { tag: ['a', 'b'] } })\n```\nThe query string sent is what?",
    "options": [
      "?tag=a,b",
      "?tag=%5B%22a%22%2C%22b%22%5D",
      "?tag=a&tag=b",
      "?tag=a&tag=b&tag="
    ],
    "correctIndex": 2,
    "explanation": "Array query values serialise as repeated keys ?tag=a&tag=b.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```\nconst res = await client.me.$get()\n// server responds 401 { error: 'expired' }\nif (!res.ok) { const e = await res.json(); return e.error }\n```\nThe branch value is what?",
    "options": [
      "me",
      "401",
      "Nothing: hc throws on non-2xx",
      "expired"
    ],
    "correctIndex": 3,
    "explanation": "Param, query and json inputs combine in a single hc call argument.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://h', { headers: { 'X-App': 'billing' } })\nawait client.invoices.$get()\n```\nThe request goes to /invoices with which header?",
    "options": [
      "X-App: billing",
      "Authorization: billing",
      "X-App: invoices",
      "No headers, hc options are type-only"
    ],
    "correctIndex": 0,
    "explanation": "Construction headers are sent on every request made by that client.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "request-and-response"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```\nexport const route = new Hono().post('/profile', zValidator('json', schema), h).get('/profile', h2)\nexport type Route = typeof route\nconst res = await hc<Route>('http://h').profile.$post({ json: { name: 'x' } })\n```\nres is what kind of value?",
    "options": [
      "The handler's return object directly",
      "A standard Response for the POST, with res.ok reflecting its status",
      "A string URL",
      "undefined until res.json() is typed by the server"
    ],
    "correctIndex": 1,
    "explanation": "hc returns a standard Response whose ok/status reflect the POST result.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "handlers"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```\nconst client = hc<AppType>('http://h', { fetch: async (input, init) => app.request(input, init) })\nconst res = await client.ping.$get()\n```\nWhere does the ping request end up?",
    "options": [
      "On a real TCP connection to h",
      "Nowhere: custom fetch disables routing",
      "In the in-process app's fetch handling, without real network",
      "In a 404 from the global fetch"
    ],
    "correctIndex": 2,
    "explanation": "A custom fetch delegating to app.request keeps calls in-process without network.",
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
    "question": "```\nconst app = new Hono<{ Variables: { userId: string } }>()\napp.get('/', (c) => c.text(c.var.userName))\n```\nWhat happens when this file is type-checked?",
    "options": [
      "It compiles and returns 'undefined' at runtime",
      "A compile error: userName is not a declared Variable",
      "Variables allows any property access",
      "c.var falls back to c.get('userName') typing"
    ],
    "correctIndex": 1,
    "explanation": "Accessing an undeclared Variables property is a compile-time error in typed handlers.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```\nconst app = new Hono<{ Bindings: { KV?: KVNamespace } }>()\napp.get('/', async (c) => { const v = await c.env.KV?.get('k'); return c.text(v ?? 'none') })\n```\nGET / with no KV binding passed returns what body?",
    "options": [
      "k",
      "500, optional bindings cannot be accessed",
      "none",
      "undefined as the body text"
    ],
    "correctIndex": 2,
    "explanation": "Optional Bindings require narrowing; with KV absent the ?? fallback yields none.",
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
    "question": "```\nimport type { Context } from 'hono'\ntype E = { Variables: { traceId: string } }\nconst handler = (c: Context<E>) => c.text(c.var.traceId)\napp.get('/t', handler)\n```\nWhat does the Context<E> annotation provide?",
    "options": [
      "A runtime Context instance",
      "Route registration",
      "Automatic middleware ordering",
      "Typed c.var.traceId for a handler defined outside the app instance"
    ],
    "correctIndex": 3,
    "explanation": "Context<E> annotates standalone handlers so c.var is typed from E.",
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
    "question": "```\napp.get('/list', zValidator('query', z.object({ page: z.coerce.number() })), (c) => c.json({ page: c.req.valid('query').page, type: typeof c.req.valid('query').page }))\n```\nGET /list?page=3 returns what JSON?",
    "options": [
      "{\"page\":3,\"type\":\"number\"}",
      "{\"page\":\"3\",\"type\":\"string\"}",
      "{\"page\":3,\"type\":\"string\"}",
      "400, query numbers need manual parsing"
    ],
    "correctIndex": 0,
    "explanation": "z.coerce.number() makes valid('query').page a number at runtime and in types.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "validators"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```\napp.get('/shops/:shopId', (c) => c.text(c.req.param('shopName')))\n```\nWhat happens at type-check time?",
    "options": [
      "It compiles; unknown params return undefined typed string",
      "A compile error: shopName is not a parameter of this route pattern",
      "It returns the shopId value at runtime",
      "A runtime 500 instead of a type error"
    ],
    "correctIndex": 1,
    "explanation": "Param names are inferred from the route pattern literal, so shopName errors.",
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
    "question": "```\nconst mw = createMiddleware<{ Variables: { n: number } }>(async (c, next) => { c.set('n', 41); await next() })\napp.use(mw)\napp.get('/', (c) => c.json({ n: c.var.n + 1 }))\n```\nGET / returns what JSON (and why does it type-check)?",
    "options": [
      "{\"n\":42} but only with an any cast",
      "A compile error on c.var.n",
      "{\"n\":42}, because the factory's Variables generic types both set and var access",
      "{\"n\":NaN}, n is untyped"
    ],
    "correctIndex": 2,
    "explanation": "createMiddleware<E> types c.set in middleware and c.var in downstream handlers.",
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
    "question": "```\nconst app = new Hono<{ Bindings: { SECRET: string } }>()\napp.get('/', (c) => c.text(String(c.env.SECRET.length)))\nconst res = await app.request('/', {}, { SECRET: 'abcd' })\n```\nThe response body is what?",
    "options": [
      "abcd",
      "undefined",
      "A compile error: app.request cannot pass Bindings",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "The third app.request argument supplies Bindings, here SECRET of length 4.",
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
    "question": "```\nconst route = new Hono().get('/healthz', (c) => c.json({ ok: true }, 200))\nexport type Route = typeof route\nconst call = hc<Route>('http://h').healthz.$get()\n```\nThe $get call is typed against what?",
    "options": [
      "GET /healthz returning a 200 {ok:true} output in the client type",
      "Any route on any app",
      "Only routes added after the export",
      "A 404 type, healthz is not chained"
    ],
    "correctIndex": 0,
    "explanation": "typeof the chained route types hc calls, including GET /healthz 200 output.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```\nconst { createHandlers } = createFactory<{ Variables: { user: string } }>()\nconst handlers = createHandlers((c) => c.text(c.var.user))\napp.get('/who', ...handlers)\n```\nThe handler's c.var.user is typed how?",
    "options": [
      "As any",
      "As string, from the factory Env generic",
      "As a required compile error",
      "Only at runtime"
    ],
    "correctIndex": 1,
    "explanation": "createFactory<E> handlers get Contexts typed by E, including Variables.",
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
    "question": "```\napp.post('/x', zValidator('json', z.object({ n: z.number() })), (c) => c.json({ n: c.req.valid('json').n }))\n```\nCalling an hc client with { json: { n: 's' } } is caught how?",
    "options": [
      "Only at server runtime as a 400",
      "Not at all, hc sends any JSON",
      "At compile time in the client, because AppType carries the validated JSON input type",
      "By the router rejecting the body"
    ],
    "correctIndex": 2,
    "explanation": "AppType carries the validated JSON input type into hc call arguments.",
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
    "question": "```\napp.use('/vault/*', basicAuth({ verify: (u, p) => u === 'root' && p === 'p:a:ss' }))\napp.get('/vault/item', (c) => c.text('opened'))\n```\nGET /vault/item with Basic base64('root:p:a:ss') returns what?",
    "options": [
      "401, passwords cannot contain colons",
      "opened (the password keeps its colons; split is on the first colon)",
      "401, username would be root:p",
      "400 malformed credentials"
    ],
    "correctIndex": 1,
    "explanation": "Basic splits on the first colon, leaving p:a:ss intact as the password.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: async (t) => { await sleep(1); return t === 'tok-1' } }))\napp.get('/', (c) => c.text('secret'))\n```\nGET / with Authorization: Bearer tok-1 returns what?",
    "options": [
      "401, verifyToken must be synchronous",
      "500, promises are not accepted",
      "secret (async verifyToken results are awaited)",
      "secret only after a second request"
    ],
    "correctIndex": 2,
    "explanation": "verifyToken may be async; bearerAuth awaits its boolean result.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```\napp.use('/admin/*', bearerAuth({ verifyToken: (t) => t === 'adm' }))\napp.get('/admin/home', (c) => c.text('admin'))\napp.get('/home', (c) => c.text('public'))\n```\nGET /home with no Authorization header returns what?",
    "options": [
      "401, bearerAuth is global once registered",
      "403 forbidden",
      "public only with a token",
      "public (auth middleware is scoped to /admin/*)"
    ],
    "correctIndex": 3,
    "explanation": "Scoped bearerAuth only guards /admin/*, leaving /home public.",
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
    "question": "```\napp.use(bearerAuth({ verifyToken: (t) => t === 'good' }))\napp.get('/', (c) => c.text('secret'))\n```\nGET / with no Authorization header returns what status and challenge?",
    "options": [
      "401 with a WWW-Authenticate: Bearer challenge",
      "403 with no challenge header",
      "200 secret",
      "302 to /login"
    ],
    "correctIndex": 0,
    "explanation": "Missing Authorization fails bearerAuth with 401 and a Bearer challenge.",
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
    "question": "```\napp.use(basicAuth({ verify: (u, p) => u === 'ada' && p === 'pw' }))\napp.get('/', (c) => c.text('in'))\n```\nGET / with header Authorization: Basic !!!not-base64!!! returns what?",
    "options": [
      "in, undecodable credentials are ignored",
      "401 (malformed Basic credentials do not pass verification)",
      "500 from base64 decoding",
      "400 from the router"
    ],
    "correctIndex": 1,
    "explanation": "Undecodable Basic credentials cannot verify, so the request is rejected 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: (t) => t === 'u1' }))\napp.use('/edit/*', (c, next) => c.get('userRole') === 'editor' ? next() : c.text('forbidden', 403))\n```\nIn this sketch the role middleware reads userRole that nothing set. A request with a valid token hitting /edit/x gets what from the role check?",
    "options": [
      "200, bearerAuth sets userRole automatically",
      "401, the token check failed",
      "403 forbidden, because userRole was never populated and does not equal 'editor'",
      "500, c.get throws for unset keys"
    ],
    "correctIndex": 2,
    "explanation": "An unset role variable reads undefined, which fails the editor check with 403.",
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
    "question": "```\napp.use('/me', bearerAuth({ verifyToken: (t) => t.startsWith('live_') }))\napp.get('/me', (c) => c.text('me'))\n```\nGET /me?token=live_abc (token only in the query) returns what?",
    "options": [
      "200 me, any token location is accepted",
      "200 me, query tokens are preferred",
      "400 bad token parameter",
      "401, bearerAuth reads the Authorization header by default, not the query"
    ],
    "correctIndex": 3,
    "explanation": "bearerAuth reads Authorization by default, so a query-only token is ignored (401).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "request-and-response"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```\napp.use(bearerAuth({ verifyToken: async (t) => t === 'fresh' }))\napp.get('/', (c) => c.text('ok'))\n```\nGET / with Authorization: Bearer stale returns what?",
    "options": [
      "401, and the handler does not run",
      "200 ok with an error flag",
      "403 from bearerAuth",
      "500, async verify errors are unhandled"
    ],
    "correctIndex": 0,
    "explanation": "A false async verifyToken result rejects the request with 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "error-handling"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```\napp.use('/staff/*', basicAuth({ verify: async (u, p) => u === 'sam' && p === 'pw1' }))\napp.get('/staff/desk', (c) => c.text('desk'))\n```\nGET /staff/desk with Basic sam:pw1 returns what?",
    "options": [
      "401, password check must be synchronous",
      "desk (async basicAuth verify is awaited)",
      "desk only on retry",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Async basicAuth verify callbacks are awaited before deciding.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```\nconst requireEditor = async (c, next) => { if (c.get('role') !== 'editor') return c.text('no', 403); await next() }\napp.use(setRoleFromToken) // sets role='editor' for token 'tok-e'\napp.use('/docs/*', requireEditor)\napp.get('/docs/a', (c) => c.text('doc'))\n```\nGET /docs/a with token tok-e returns what?",
    "options": [
      "403 no, role checks run before auth",
      "401 invalid token",
      "doc (role was populated by earlier middleware, then the check passes)",
      "500, c.get('role') is untyped at runtime"
    ],
    "correctIndex": 2,
    "explanation": "Earlier middleware populated role='editor', so the later role check passes.",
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
    "question": "```\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n// token sub='user-9', exp in the future, signed HS256 with s1\n```\nGET / with that token returns what body?",
    "options": [
      "401, sub is not a standard claim",
      "user-9",
      "{\"sub\":\"user-9\"}",
      "true"
    ],
    "correctIndex": 1,
    "explanation": "A correctly signed, unexpired token passes and exposes sub from jwtPayload.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\napp.get('/', (c) => c.text('ok'))\n```\nGET / with Authorization: Bearer abc.def (only two segments) returns what?",
    "options": [
      "200 ok, segments are counted loosely",
      "500 from the decoder",
      "401, malformed JWTs fail verification",
      "400 from the router"
    ],
    "correctIndex": 2,
    "explanation": "Tokens must have three segments; two-segment inputs fail verification (401).",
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
    "question": "```\n// header {\"alg\":\"none\"}, payload {\"sub\":\"root\"}, empty signature segment\napp.use(jwt({ secret: 's1', alg: 'HS256' }))\n```\nA request bearing that token gets what?",
    "options": [
      "200 with sub root",
      "403 forbidden",
      "Valid if the payload parses",
      "401, unsigned alg=none tokens never satisfy HS256 verification"
    ],
    "correctIndex": 3,
    "explanation": "alg=none tokens cannot satisfy HS256 verification with a server secret.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```\nconst token = await sign({ sub: '7', roles: ['a', 'b'] }, 'k', 'HS384')\napp.use(jwt({ secret: 'k', alg: 'HS384' }))\napp.get('/', (c) => c.json({ roles: c.get('jwtPayload').roles }))\n```\nGET / with that token returns what JSON?",
    "options": [
      "{\"roles\":[\"a\",\"b\"]}",
      "{\"roles\":\"a,b\"}",
      "401, HS384 needs an RS256 key",
      "{\"roles\":\"ab\"}"
    ],
    "correctIndex": 0,
    "explanation": "HS384 signing/verification succeeds with matching secret+alg, preserving array claims.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', cookie: 'session_token' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n```\nA request with Cookie: session_token=<valid HS256 token, sub=42> returns what?",
    "options": [
      "401, cookie tokens need bearerAuth too",
      "42",
      "{\"sub\":42}",
      "session_token"
    ],
    "correctIndex": 1,
    "explanation": "The cookie option reads token from that cookie, exposing sub=42.",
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
    "question": "```\nimport { decode } from 'hono/jwt'\nconst payload = decode(validToken)\n```\nWhat has decode guaranteed here?",
    "options": [
      "The token's signature is valid",
      "The token has not expired",
      "Only that the token parses into header/payload claims; signature and expiry were not verified",
      "The secret matches the server"
    ],
    "correctIndex": 2,
    "explanation": "decode() parses claims without verifying signature or expiry.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'real-secret', alg: 'HS256' }))\napp.get('/p', (c) => c.text('p'))\n```\nA token signed HS256 with secret 'wrong-secret' gets what?",
    "options": [
      "200 p, any well-formed token passes",
      "403 forbidden",
      "p with a warning header",
      "401"
    ],
    "correctIndex": 3,
    "explanation": "A token signed with the wrong secret fails signature verification (401).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', alg: 'HS256' }))\n// token: sub=5, nbf five minutes in the future, correctly signed\n```\nA request with that token gets what?",
    "options": [
      "401, the token is not valid yet (nbf fails verification)",
      "200 with sub 5",
      "403 forbidden",
      "Valid after the first retry automatically"
    ],
    "correctIndex": 0,
    "explanation": "A future nbf means the token is not yet valid, so verification fails.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```\napp.use(jwt({ secret: 'k', alg: 'HS256' }))\napp.get('/', (c) => c.text('ok'))\n```\nA request with a correctly signed token carrying no sub claim at all gets what?",
    "options": [
      "401, sub is mandatory",
      "200 ok, verification checks signature/expiry, not required custom claims",
      "500, handler payload access throws",
      "400 missing sub"
    ],
    "correctIndex": 1,
    "explanation": "Verification checks signature/expiry, not the presence of any particular claim.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```\nconst t = await sign({ sub: 'u2', exp: Math.floor(Date.now()/1000) + 3600 }, 'server-key', 'HS256')\napp.use(jwt({ secret: 'server-key', alg: 'HS256' }))\napp.get('/', (c) => c.text(c.get('jwtPayload').sub))\n```\nGET / with Bearer t returns what body?",
    "options": [
      "401, exp must be a Date object",
      "{\"sub\":\"u2\"}",
      "u2",
      "t itself"
    ],
    "correctIndex": 2,
    "explanation": "A signed token with a future exp verifies and exposes sub u2.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: (o) => o?.endsWith('.example.com') ? o : undefined }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nA cross-origin GET from https://shop.example.com gets Access-Control-Allow-Origin of what?",
    "options": [
      "undefined, function origins never reflect",
      "https://shop.example.com (reflected by the origin callback)",
      "*",
      "https://example.com bare domain"
    ],
    "correctIndex": 1,
    "explanation": "An origin callback returning the request origin reflects it in Allow-Origin.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: '*', credentials: false }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nA cross-origin GET from any origin gets Access-Control-Allow-Origin of what?",
    "options": [
      "The exact request Origin reflected",
      "No allow-origin header",
      "*",
      "401"
    ],
    "correctIndex": 2,
    "explanation": "Wildcard origin config (credentials off) answers with Access-Control-Allow-Origin: *.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```\napp.use(cors({ maxAge: 600 }))\n```\nA successful preflight response includes Access-Control-Max-Age of what?",
    "options": [
      "60",
      "0, maxAge is only a TS option",
      "86400 by conversion",
      "600"
    ],
    "correctIndex": 3,
    "explanation": "The maxAge option is emitted verbatim as Access-Control-Max-Age on preflight.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: 'https://app.example', credentials: true }))\napp.get('/me', (c) => c.json({ name: 'ada' }))\n```\nA credentialed cross-origin GET from https://app.example gets which two headers?",
    "options": [
      "Allow-Origin: https://app.example and Allow-Credentials: true",
      "Allow-Origin: * and Allow-Credentials: true",
      "Allow-Origin: https://app.example and no credentials header",
      "Vary only"
    ],
    "correctIndex": 0,
    "explanation": "credentials:true adds Allow-Credentials: true alongside the specific allowed origin.",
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
    "question": "```\napp.use(cors({ allowMethods: ['GET', 'PUT'] }))\n```\nA preflight for PUT from an allowed origin gets Access-Control-Allow-Methods containing what?",
    "options": [
      "Only GET, PUT needs an app.put route to preflight",
      "PUT",
      "DELETE",
      "An empty allow-methods value"
    ],
    "correctIndex": 1,
    "explanation": "allowMethods lists permitted methods, so a PUT preflight is answered allowing PUT.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "handlers"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```\napp.use(cors({ exposeHeaders: ['X-Page-Count'] }))\napp.get('/list', (c) => { c.header('X-Page-Count', '3'); return c.json([]) })\n```\nCross-origin script in the browser can read which header?",
    "options": [
      "Content-Type only",
      "No custom headers are ever readable",
      "X-Page-Count",
      "X-Page-Count only without credentials"
    ],
    "correctIndex": 2,
    "explanation": "exposeHeaders makes X-Page-Count readable to cross-origin browser script.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: ['https://one.example', 'https://two.example'] }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nA simple cross-origin GET from https://one.example gets Allow-Origin of what?",
    "options": [
      "https://two.example",
      "*",
      "https://one.example, https://two.example joined",
      "https://one.example"
    ],
    "correctIndex": 3,
    "explanation": "Listed origins are echoed individually when the request Origin matches one.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```\napp.use(cors())\napp.get('/d', (c) => c.json({ ok: true }))\n```\nA server-side curl request (no Origin header) to /d gets what?",
    "options": [
      "The handler response; CORS does not block non-browser clients",
      "401 from cors middleware",
      "403 forbidden origin",
      "A preflight redirect"
    ],
    "correctIndex": 0,
    "explanation": "CORS headers do not block non-browser clients; curl ignores the policy.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```\napp.use(cors({ origin: 'https://good.example' }))\napp.get('/d', (c) => c.json({ ok: true }))\n```\nA preflight from https://evil.example receives an Allow-Origin matching evil.example?",
    "options": [
      "Yes, cors reflects any preflight origin",
      "No; the response does not allow that origin, so the browser blocks the follow-up request",
      "Yes, but only for GET",
      "Preflight always succeeds"
    ],
    "correctIndex": 1,
    "explanation": "A disallowed preflight origin gets no matching Allow-Origin, so browsers block it.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```\napp.use(secureHeaders())\napp.get('/', (c) => c.text('ok'))\n```\nGET / response includes which protective header set?",
    "options": [
      "Only CORS allow headers",
      "A Set-Cookie session header",
      "Headers such as X-Content-Type-Options: nosniff (and related defaults)",
      "No extra headers, secureHeaders sets cookies"
    ],
    "correctIndex": 2,
    "explanation": "secureHeaders adds protective defaults such as X-Content-Type-Options: nosniff.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.json(getCookies(c)))\n```\nA request with Cookie: a=1; b=2 returns what JSON?",
    "options": [
      "{\"a\":\"1\"} only",
      "{\"a\":\"1\",\"b\":\"2\"}",
      "a=1; b=2 as a string",
      "500, getCookies needs a validator"
    ],
    "correctIndex": 1,
    "explanation": "getCookies(c) returns every parsed cookie as a name/value object.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'a', '1', { path: '/' }); setCookie(c, 'b', '2', { path: '/' }); return c.text('set') })\n```\nThe response carries how many Set-Cookie headers?",
    "options": [
      "One merged Set-Cookie header",
      "Only the second cookie",
      "Two, one for each setCookie call",
      "Zero, text() drops cookies"
    ],
    "correctIndex": 2,
    "explanation": "Each setCookie call appends its own Set-Cookie header to the response.",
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
    "question": "```\napp.get('/', (c) => { setCookie(c, 'tok', 'v9', { secure: true, httpOnly: true, path: '/' }); return c.text('ok') })\n```\nAn HTTPS response to this handler includes a Set-Cookie with what attributes?",
    "options": [
      "tok=v9 with SameSite=Strict forced",
      "A session cookie without attributes",
      "tok=v9 encrypted with the app secret",
      "tok=v9 with Secure and HttpOnly attributes"
    ],
    "correctIndex": 3,
    "explanation": "secure+httpOnly options are emitted as Secure and HttpOnly Set-Cookie attributes.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'ext', '1', { sameSite: 'None', secure: true }); return c.text('ok') })\n```\nThe Set-Cookie header includes what pair?",
    "options": [
      "SameSite=None together with Secure",
      "SameSite=None alone is emitted unchanged",
      "SameSite=Lax replaced automatically",
      "HttpOnly forced by SameSite=None"
    ],
    "correctIndex": 0,
    "explanation": "SameSite=None is emitted together with Secure, as browsers require for None.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```\n// cookie set with { path: '/admin' }\n// browser then requests GET /public/data\n```\nDoes the browser send that cookie to /public/data?",
    "options": [
      "Yes, Path only affects setting, not sending",
      "No, it is scoped to paths under /admin",
      "Only on POST",
      "Only if SameSite lets it"
    ],
    "correctIndex": 1,
    "explanation": "Browsers send a cookie only to paths under its Path attribute.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "routing"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```\napp.get('/out', (c) => { deleteCookie(c, 'sid', { path: '/app' }); return c.text('bye') })\n// the sid cookie was originally set with path: '/app'\n```\nThe response Set-Cookie for sid does what?",
    "options": [
      "Sets sid to 'bye'",
      "Deletes every cookie in the browser",
      "Expires sid at path /app, matching the original scope",
      "Expires sid at path / by default"
    ],
    "correctIndex": 2,
    "explanation": "deleteCookie with the original path expires that cookie at that scope.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```\napp.get('/', (c) => { setCookie(c, 'flash', 'hi', { maxAge: 0 }); return c.text('ok') })\n```\nThe emitted cookie lifetime is what?",
    "options": [
      "One day by default",
      "Session-length despite maxAge",
      "Rejected entirely by the browser",
      "Immediately expired (Max-Age=0)"
    ],
    "correctIndex": 3,
    "explanation": "maxAge:0 emits an immediately expiring cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'data') ?? 'none'))\n```\nA request with Cookie: data=abc== returns what body?",
    "options": [
      "abc== (values may contain = padding)",
      "abc",
      "none, '=' values are truncated",
      "abc%3D%3D"
    ],
    "correctIndex": 0,
    "explanation": "Cookie values may contain '=' characters (e.g. base64 padding), preserved by getCookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'session') ?? 'anon'))\n```\nA request with Cookie: theme=dark; session=s-77; cart=2 returns what?",
    "options": [
      "theme=dark",
      "s-77",
      "anon",
      "cart"
    ],
    "correctIndex": 1,
    "explanation": "getCookie picks the named cookie out of several sent by the client.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```\napp.get('/', (c) => c.text(getCookie(c, 'theme') ?? 'light'))\n```\nA request with Cookie: theme=dark returns what body?",
    "options": [
      "light",
      "none",
      "dark",
      "theme=dark"
    ],
    "correctIndex": 2,
    "explanation": "getCookie returns the theme cookie's value dark when present.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "context"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```\napp.get('/t', (c) => streamText(c, async (s) => { await s.write('one-'); await s.write('two') }))\n```\nGET /t reads what body?",
    "options": [
      "one- only, first write wins",
      "one-two",
      "\"one-two\" quoted",
      "A 500: streamText needs SSE"
    ],
    "correctIndex": 1,
    "explanation": "streamText writes string chunks sequentially into one text body.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```\napp.get('/sse', (c) => streamSSE(c, async (s) => { await s.writeSSE({ id: '7', event: 'tick', data: 'boom' }) }))\n```\nThe client receives an event whose lines include what?",
    "options": [
      "Only data: boom with no id/event",
      "A JSON object {id:7,...}",
      "id: 7, event: tick and data: boom fields",
      "id=7&event=tick query style"
    ],
    "correctIndex": 2,
    "explanation": "writeSSE emits id/event/data lines in SSE wire format.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```\napp.get('/lines', (c) => stream(c, async (s) => { await s.writeln('a'); await s.writeln('b') }))\n```\nGET /lines body is what?",
    "options": [
      "ab with no newlines",
      "a,b comma joined",
      "400, stream has no writeln method",
      "a\\nb\\n (each writeln adds a newline)"
    ],
    "correctIndex": 3,
    "explanation": "writeln appends a newline after each written chunk.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```\nlet cleaned = false\napp.get('/sse2', (c) => streamSSE(c, async (s) => { s.onAbort(() => { cleaned = true }); await sleep(10000) }))\n```\nThe client disconnects mid-stream. What happens to cleaned?",
    "options": [
      "It becomes true via onAbort, so the handler can stop work",
      "It stays false until process exit",
      "The handler throws to onError",
      "cleaned is sent to the client"
    ],
    "correctIndex": 0,
    "explanation": "onAbort fires on client disconnect, signalling the handler to clean up.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```\napp.get('/multi', (c) => streamSSE(c, async (s) => { await s.writeSSE({ data: 'line1\\nline2' }) }))\n```\nOn the wire the data is sent as what?",
    "options": [
      "One data: line containing a literal newline byte sequence",
      "Two data: lines, one per line of the payload",
      "A JSON string with \\\\n escaped",
      "An error: multiline data is invalid SSE"
    ],
    "correctIndex": 1,
    "explanation": "Multiline SSE data is sent as one data: line per payload line.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```\nconst up = await fetch('https://files.example/report')\nreturn c.newResponse(up.body, { status: 201 })\n```\nA downstream client receives what status and body?",
    "options": [
      "Upstream status copied automatically",
      "201 with an empty body",
      "Status 201 with the upstream body streamed through",
      "Upstream body buffered as JSON"
    ],
    "correctIndex": 2,
    "explanation": "newResponse(up.body, {status}) streams the body under the chosen status.",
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
    "question": "```\napp.get('/up', async (c) => { const up = await fetch('https://x.example/big'); return new Response(up.body) })\n```\nWhat upstream metadata does the client NOT automatically get?",
    "options": [
      "The upstream Content-Type always",
      "The upstream status always",
      "Nothing is ever lost when piping",
      "Upstream status and headers, unless the handler copies them"
    ],
    "correctIndex": 3,
    "explanation": "Piping a fetch body alone does not copy upstream status/headers to the client.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```\napp.get('/seq', (c) => stream(c, async (s) => { for (const part of ['a', 'b', 'c']) await s.write(part) }))\n```\nThe client body reads in what order?",
    "options": [
      "abc",
      "cba",
      "a only, awaited writes overwrite",
      "An interleaved error"
    ],
    "correctIndex": 0,
    "explanation": "Awaited writes preserve chunk order a, b, c in the streamed body.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```\n// SSE producer replays events with ids 1..5; reconnect sends Last-Event-ID: 3\n```\nA server honouring Last-Event-ID should resume by sending which events?",
    "options": [
      "All events 1..5 again always",
      "Events after id 3 (ids 4 and 5), avoiding duplicates already seen",
      "Only id 3 again",
      "Nothing until a new event occurs"
    ],
    "correctIndex": 1,
    "explanation": "Last-Event-ID resumes after the last seen id, sending only newer events.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```\nconst sub = subscribe(topic)\napp.get('/feed', (c) => streamSSE(c, async (s) => { s.onAbort(() => sub.unsubscribe()); for await (const m of sub) await s.writeSSE({ data: m }) }))\n```\nWhen the client disconnects, what does onAbort do here?",
    "options": [
      "Sends a goodbye SSE event",
      "Restarts the stream",
      "Unsubscribes the topic subscription so the producer loop's source is released",
      "Deletes the topic for all clients"
    ],
    "correctIndex": 2,
    "explanation": "onAbort unsubscribes the producer's source when the client goes away.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```\nimport { serve } from '@hono/node-server'\nserve({ fetch: app.fetch, port: Number(process.env.PORT) })\n// PORT=4567 in the environment\n```\nThe Node server listens on which port?",
    "options": [
      "3000 always",
      "4567",
      "80 requires root",
      "A random ephemeral port"
    ],
    "correctIndex": 1,
    "explanation": "process.env.PORT is 4567 here, and serve() listens on the given port.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```\nexport default { fetch: app.fetch }\n```\nOn Cloudflare Workers, who calls fetch on incoming requests?",
    "options": [
      "app.listen inside the module",
      "The router polls a socket",
      "The Workers runtime invokes the exported fetch handler per request",
      "A Node http server created by Hono"
    ],
    "correctIndex": 2,
    "explanation": "Workers invokes the exported {fetch} handler for each incoming request.",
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
    "question": "```\nDeno.serve({ hostname: '0.0.0.0', port: 9000, handler: app.fetch })\n```\nA request to port 9000 on that host is delivered to what?",
    "options": [
      "A Node request listener",
      "Deno's middleware chain only",
      "serveStatic automatically",
      "app.fetch as a standard Request, answered with its Response"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve delivers matching requests to handler app.fetch as standard Requests.",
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
    "question": "```\nBun.serve({ fetch: app.fetch, port: 8080 })\n```\nAn HTTP request to port 8080 reaches the Hono app because Bun calls what?",
    "options": [
      "app.fetch with the incoming standard Request",
      "getRequestListener(app)",
      "A Deno adapter shim",
      "app.listen(8080)"
    ],
    "correctIndex": 0,
    "explanation": "Bun.serve calls the provided fetch (app.fetch) for incoming HTTP requests.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```\nimport { handle } from 'hono/vercel'\nexport default handle(app)\n```\nOn Vercel, an incoming request is delivered to the app via what?",
    "options": [
      "A Node http server started by handle()",
      "The exported default handler, which adapts the platform request to app.fetch",
      "app.listen(3000) called by the adapter",
      "A Workers-style fetch export only"
    ],
    "correctIndex": 1,
    "explanation": "Vercel's handle() default-exports a handler that bridges platform requests to app.fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```\n// Workers handler reads a secret binding\napp.get('/', (c) => c.text(c.env.API_KEY))\n```\nWhere does API_KEY come from at runtime on Workers?",
    "options": [
      "process.env.API_KEY",
      "A cookie sent by the client",
      "The Worker's bindings/secrets configuration surfaced as c.env",
      "routes.json"
    ],
    "correctIndex": 2,
    "explanation": "Workers secrets/bindings are surfaced to handlers through c.env.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```\nimport { serveStatic } from '@hono/node-server/serve-static'\napp.use('/static/*', serveStatic({ root: './public' }))\n```\nGET /static/logo.png is served from which file?",
    "options": [
      "./static/logo.png",
      "The Hono router's built-in disk table",
      "A Cloudflare assets binding",
      "./public/logo.png via the Node adapter's static helper"
    ],
    "correctIndex": 3,
    "explanation": "Node serveStatic serves ./public/logo.png under the /static/* mount.",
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
    "question": "```\n// Lambda adapter wraps app.fetch for an API Gateway proxy event\nconst res = await handler(event, context)\n```\nWhat does the adapter return to API Gateway?",
    "options": [
      "A response object built from the Hono Response (status, headers, body)",
      "A listening server handle",
      "The raw Hono app",
      "A redirect Response always"
    ],
    "correctIndex": 0,
    "explanation": "Lambda adapters translate between API Gateway events and fetch Request/Response.",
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
    "question": "```\napp.get('/hello', (c) => c.text('hi'))\nimport { serve } from '@hono/node-server'\nserve({ fetch: app.fetch, port: 3000 })\n```\nGET http://localhost:3000/hello returns what?",
    "options": [
      "404, serve() ignores GET routes",
      "hi",
      "hi only via app.request",
      "An empty 200 from the adapter"
    ],
    "correctIndex": 1,
    "explanation": "@hono/node-server serve() exposes app.fetch over HTTP on the chosen port.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```\nconst app2 = new Hono()\napp2.get('/ping', (c) => c.text('pong'))\nexport default app2\n```\nOn Workers, GET /ping runs which code?",
    "options": [
      "Nothing until listen() is called",
      "Only middleware, handlers need serve()",
      "The /ping handler through the default-exported app's fetch",
      "A Deno-style serve call"
    ],
    "correctIndex": 2,
    "explanation": "A default-exported Workers app serves its routes via its fetch handler.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "handlers"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```\napp.use(csrf())\napp.post('/transfer', (c) => c.text('done'))\n```\nA POST /transfer with Origin https://evil.example (Host is api.example) gets what?",
    "options": [
      "200 done",
      "403 from the CSRF middleware",
      "401 unauthorized",
      "A CORS preflight response"
    ],
    "correctIndex": 1,
    "explanation": "csrf() rejects cross-origin unsafe requests whose Origin mismatches the Host (403).",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "cors"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```\napp.use(prettyJSON({ space: 4 }))\napp.get('/', (c) => c.json({ a: 1 }))\n```\nGET / body is indented with how many spaces?",
    "options": [
      "2 spaces always",
      "Tabs",
      "4 spaces per level",
      "No indentation, prettyJSON only validates"
    ],
    "correctIndex": 2,
    "explanation": "prettyJSON({space:4}) indents JSON bodies with four spaces per level.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "handlers"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```\napp.use(logger())\napp.use(cors())\napp.get('/', (c) => c.text('ok'))\n```\nGET / response includes CORS headers and the logger does what?",
    "options": [
      "Logger replaces CORS headers",
      "CORS is skipped after logger",
      "500 from middleware ordering",
      "Logs the request line to the console; CORS headers still apply"
    ],
    "correctIndex": 3,
    "explanation": "Logger logs the request while downstream cors() still adds its headers.",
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
    "question": "```\napp.post('/relay', async (c) => proxy('https://upstream.example/echo', { method: 'POST', body: await c.req.text() }))\n```\nPOST /relay returns what?",
    "options": [
      "The upstream response for that POSTed body",
      "A local 'done' text",
      "A redirect to the upstream URL",
      "404, proxy helpers cannot forward bodies"
    ],
    "correctIndex": 0,
    "explanation": "proxy() forwards method/body to the upstream and returns its response.",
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
    "question": "```\napp.use(languageDetector())\napp.get('/', (c) => c.text(c.get('language') ?? 'en'))\n```\nA request with Accept-Language: fr-FR gets what body?",
    "options": [
      "en always",
      "fr (or fr-FR normalised by the detector), not the default en",
      "A 406 response",
      "fr-FR,en;q=0.9 verbatim as body"
    ],
    "correctIndex": 1,
    "explanation": "Language detection reads Accept-Language, yielding fr for this request.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "request-and-response"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```\nconst app = new OpenAPIHono()\n// routes registered with zod-openapi schemas\napp.doc('/spec', { openapi: '3.0.0', info: { title: 'API', version: '1' } })\n```\nGET /spec returns what?",
    "options": [
      "The routes.json file from disk",
      "A Swagger UI with no spec",
      "An OpenAPI JSON document describing the registered routes",
      "404 until schemas are compiled"
    ],
    "correctIndex": 2,
    "explanation": "OpenAPI helpers generate a spec document at the configured /spec route.",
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
    "question": "```\napp.use(cors())\napp.use(etag())\napp.get('/d', (c) => c.text('payload'))\n```\nGET /d response carries what combination?",
    "options": [
      "ETag only, cors replaces it",
      "Neither, both are dev-only",
      "A Server-Timing header instead",
      "CORS headers plus an ETag header"
    ],
    "correctIndex": 3,
    "explanation": "cors() and etag() compose: both policy and validator headers are present.",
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
    "question": "```\napp.post('/jobs', async (c) => { const job = await queue.publish(await c.req.json()); return c.json({ id: job.id }, 202) })\n```\nPOST /jobs with valid JSON returns what?",
    "options": [
      "202 with the queued job id from the plain async library call",
      "500, queues need Hono core support",
      "200 with the whole queue object",
      "A redirect to the worker"
    ],
    "correctIndex": 0,
    "explanation": "Handlers call plain async library functions (queue.publish) and answer 202.",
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
    "question": "```\nimport { Hono } from 'hono/tiny'\nconst app = new Hono()\napp.get('/', (c) => c.text('tiny'))\n```\nGET / on the tiny preset app returns what?",
    "options": [
      "500, tiny has no handlers",
      "tiny (routes work the same; the preset trims footprint)",
      "A frontend bundle",
      "undefined until middleware is added"
    ],
    "correctIndex": 1,
    "explanation": "The tiny preset still serves routes normally with a smaller footprint.",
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
    "question": "```\napp.use(timing())\napp.get('/', (c) => c.text('timed'))\n```\nGET / response includes what debugging header?",
    "options": [
      "X-Timing-Id cookie",
      "Content-Timing JSON body",
      "A Server-Timing header with timing entries",
      "Nothing, timing is server-log only"
    ],
    "correctIndex": 2,
    "explanation": "timing() adds a Server-Timing header describing request timings.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "testing"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```\nconst leaf = new Hono().get('/leaf/node', (c) => c.text('leaf-node'))\nconst app = new Hono().route('/base', leaf)\n```\nGET /base/leaf/node returns what body?",
    "options": [
      "404, nested sub paths need their own mount",
      "leaf-node",
      "leaf only",
      "base/leaf/node"
    ],
    "correctIndex": 1,
    "explanation": "Mounting prepends the root prefix to the sub-app's full internal path.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```\nconst cart = new Hono().post('/add', (c) => c.text('added'))\nconst app = new Hono().route('/shop', cart)\n```\nPOST /shop/add returns what body?",
    "options": [
      "404, cart routes stay at /add",
      "added only for GET /shop/add",
      "added",
      "shop/add"
    ],
    "correctIndex": 2,
    "explanation": "route('/shop', cart) serves cart's /add at /shop/add.",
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
    "question": "```\nconst sub = new Hono().basePath('/admin').get('/panel', (c) => c.text('panel-ok'))\nconst app = new Hono().route('/console', sub)\n```\nGET /console/admin/panel returns what body?",
    "options": [
      "404, basePath must be removed before mounting",
      "panel-ok only at /panel",
      "500 duplicate prefix error",
      "panel-ok"
    ],
    "correctIndex": 3,
    "explanation": "Mount prefix, basePath and route path compose in order: /console/admin/panel.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```\nconst only = new Hono().get('/x', (c) => c.text('x-here'))\nconst app = new Hono().route('/only', only)\n```\nGET /only/x returns what body?",
    "options": [
      "x-here",
      "x",
      "404, chained route() needs two mounts",
      "only/x"
    ],
    "correctIndex": 0,
    "explanation": "The mounted sub route /x is served under the /only prefix.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```\nconst sub = new Hono()\nsub.use(async (c, next) => { c.header('X-Sub', 'yes'); await next() })\nsub.get('/a', (c) => c.text('a'))\nconst app = new Hono().route('/m', sub)\napp.get('/outside', (c) => c.text('out'))\n```\nGET /outside includes X-Sub?",
    "options": [
      "Yes, sub middleware becomes global",
      "No, the sub-app middleware only applies to its mounted routes",
      "Only on error responses",
      "Yes if registered before route()"
    ],
    "correctIndex": 1,
    "explanation": "Sub-app middleware scopes to its mounted routes, not root-defined routes.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { c.set('trace', 't-9'); await next() })\nconst sub = new Hono().get('/who', (c) => c.text(c.get('trace')))\napp.route('/s', sub)\n```\nGET /s/who returns what body?",
    "options": [
      "undefined",
      "404, sub-apps get a fresh Context without root vars",
      "t-9 (root Context variables reach mounted handlers)",
      "s/who"
    ],
    "correctIndex": 2,
    "explanation": "Root and sub handlers share one Context, so c.set/c.get crosses the mount.",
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
    "question": "```\nconst sub = new Hono().get('/ping', (c) => c.text('pong'))\nconst res = await sub.request('/ping')\n```\nBefore any mounting, res body is what?",
    "options": [
      "404, unmounted sub-apps cannot be called",
      "A Response with no body",
      "Mounting is required first",
      "pong"
    ],
    "correctIndex": 3,
    "explanation": "A sub-app is a standalone Hono app and answers app.request('/ping') directly.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "testing"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```\nconst v1 = new Hono().get('/items', (c) => c.text('v1-items'))\nconst v2 = new Hono().get('/items', (c) => c.text('v2-items'))\nconst app = new Hono().route('/v1', v1).route('/v2', v2)\n```\nGET /v2/items returns what body?",
    "options": [
      "v2-items",
      "v1-items, mounts overwrite",
      "404, /items is already taken",
      "items"
    ],
    "correctIndex": 0,
    "explanation": "Each mounted instance serves its own handlers under its own prefix.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```\nconst api = new Hono().get('/known', (c) => c.text('known'))\nconst app = new Hono().route('/api', api)\napp.notFound((c) => c.json({ error: 'gone' }, 404))\n```\nGET /api/unknown returns what body?",
    "options": [
      "known",
      "{\"error\":\"gone\"} with status 404",
      "404 Not Found plain text",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Unmatched sub-app paths fall through to the root notFound handler.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "error-handling"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```\nconst docs = new Hono().get('/', (c) => c.text('docs-home'))\nconst app = new Hono().route('/docs', docs)\n```\nGET /docs returns what body?",
    "options": [
      "404, '/' in a sub-app needs a trailing segment",
      "docs",
      "docs-home",
      "Redirect to /docs/"
    ],
    "correctIndex": 2,
    "explanation": "A sub-app '/' route serves the mount prefix path itself.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```\napp.use(etag())\napp.get('/data2', (c) => c.text('version-two'))\n```\nA repeat GET with If-None-Match carrying the current ETag returns what?",
    "options": [
      "200 with version-two always",
      "304 with an empty body",
      "200 with an empty body",
      "206 partial content"
    ],
    "correctIndex": 1,
    "explanation": "A matching If-None-Match yields 304 with no body from etag().",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```\nlet n = 0\napp.use(etag())\napp.get('/count', (c) => c.text('v' + (++n)))\n```\nA second GET with the first response's ETag in If-None-Match returns what?",
    "options": [
      "304, etag caches by URL only",
      "200 with body v1 cached",
      "200 with body v2 and a new ETag",
      "v2 with the old ETag"
    ],
    "correctIndex": 2,
    "explanation": "A changed body produces a new ETag, so the conditional request gets 200 v2.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```\napp.use(compress())\napp.get('/txt', (c) => c.text('compressible text body'))\n```\nA GET with Accept-Encoding: gzip gets what Content-Encoding?",
    "options": [
      "identity always",
      "br forced",
      "No Content-Encoding, compress is inert",
      "gzip (the body is compressed on the wire)"
    ],
    "correctIndex": 3,
    "explanation": "compress() negotiates gzip from Accept-Encoding and sets Content-Encoding: gzip.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```\nlet hits = 0\napp.use('/feed2/*', cache({ cacheControl: 'max-age=30' }))\napp.get('/feed2/news', (c) => { hits++; return c.text('news-' + hits) })\napp.get('/other', (c) => c.text('other'))\n```\nTwo identical GETs to /other run their handler how many times?",
    "options": [
      "Twice (the cache scope only covers /feed2/*)",
      "Once, cache() applies everywhere",
      "Zero after the first",
      "Alternating hits"
    ],
    "correctIndex": 0,
    "explanation": "The cache is scoped to /feed2/*, so /other handlers run on every request.",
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
    "question": "```\nlet hits = 0\napp.use(cache({ cacheControl: 'max-age=0' }))\napp.get('/live', (c) => { hits++; return c.text('hit-' + hits) })\n```\nTwo immediate identical GETs return bodies hit-1 then what?",
    "options": [
      "hit-1 again from cache",
      "hit-2 (max-age=0 stores nothing reusable)",
      "live twice",
      "304 Not Modified"
    ],
    "correctIndex": 1,
    "explanation": "max-age=0 permits no reuse, so the handler runs again immediately.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```\napp.use(etag({ weak: true }))\napp.get('/w', (c) => c.text('weak-body'))\n```\nThe ETag header value starts with what?",
    "options": [
      "\"strong-",
      "Wbody-",
      "W/\" (weak validator prefix)",
      "No ETag, weak option disables etag"
    ],
    "correctIndex": 2,
    "explanation": "etag({weak:true}) prefixes validator values with W/.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```\napp.use(cache({ cacheControl: 'public, max-age=60' }))\napp.get('/pub', (c) => c.text('public-data'))\n```\nThe cached response's Cache-Control header is what?",
    "options": [
      "private, no-store forced",
      "max-age=60 only by conversion",
      "No Cache-Control on cached responses",
      "public, max-age=60"
    ],
    "correctIndex": 3,
    "explanation": "The cacheControl option is written as the response Cache-Control header.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```\napp.use(compress())\napp.get('/big', (c) => c.text('x'.repeat(5000)))\n```\nA GET with Accept-Encoding: identity returns what encoding?",
    "options": [
      "identity (uncompressed body)",
      "gzip forced",
      "br",
      "406 Not Acceptable"
    ],
    "correctIndex": 0,
    "explanation": "Without gzip/br acceptance, compress() leaves the body identity-encoded.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```\napp.use(etag())\napp.use(compress())\napp.get('/both', (c) => c.text('repeatable'))\n```\nA repeat GET with a matching If-None-Match returns what status?",
    "options": [
      "200 with the full compressed body",
      "304",
      "500 from middleware conflict",
      "206"
    ],
    "correctIndex": 1,
    "explanation": "When both run, a matching conditional request still short-circuits to 304.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```\napp.get('/priv', (c) => { c.header('Cache-Control', 'no-store'); return c.text('secret') })\n```\nWhat does no-store on this response instruct caches to do?",
    "options": [
      "Store it for 60 seconds",
      "Revalidate with ETag next time",
      "Not store it at all",
      "Compress before storing"
    ],
    "correctIndex": 2,
    "explanation": "no-store instructs caches not to store the response at all.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "request-and-response"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```\nimport { raw } from 'hono/html'\nconst page = c.html(<div>{raw('<b>bold</b>')}</div>)\n```\nThe rendered output contains what?",
    "options": [
      "<div>&lt;b&gt;bold&lt;/b&gt;</div>",
      "<div><b>bold</b></div> (raw markup is not escaped)",
      "<div>bold</div> with tags stripped",
      "An error: raw() is client-only"
    ],
    "correctIndex": 1,
    "explanation": "raw() inserts trusted markup without escaping it.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```\nconst Item = ({ label }) => <li>{label}</li>\nconst out = c.html(<ul><Item label=\"Pen\" /></ul>)\n```\nThe output contains what markup?",
    "options": [
      "<ul><Item label=\"Pen\"></Item></ul>",
      "<ul>Pen</ul> without li",
      "<ul><li>Pen</li></ul>",
      "An error: components need class syntax"
    ],
    "correctIndex": 2,
    "explanation": "A capitalised component renders its returned <li> with the label prop.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```\nconst out = c.html(<button disabled={true}>Save</button>)\n```\nThe rendered button markup includes what?",
    "options": [
      "disabled=\"false\"",
      "disabled={true} literally",
      "No button, booleans throw",
      "disabled attribute present"
    ],
    "correctIndex": 3,
    "explanation": "disabled={true} renders the boolean attribute present.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```\nconst out = c.html(<button disabled={false}>Save</button>)\n```\nThe rendered button markup includes what?",
    "options": [
      "No disabled attribute",
      "disabled present",
      "disabled=\"false\"",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "disabled={false} omits the boolean attribute entirely.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```\nconst out = c.html(<p>{42}</p>)\n```\nThe output body is what?",
    "options": [
      "<p></p>, numbers are dropped",
      "<p>42</p>",
      "<p>{42}</p> literal",
      "500, children must be strings"
    ],
    "correctIndex": 1,
    "explanation": "Numeric children are stringified into the markup output.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```\nconst Row = ({ children }) => <tr><td>{children}</td></tr>\nconst out = c.html(<table>{[<Row>a</Row>, <Row>b</Row>]}</table>)\n```\nThe output contains what cells?",
    "options": [
      "a,b as one text node",
      "Only the first row, arrays take element 0",
      "<td>a</td> and <td>b</td> inside table rows",
      "An error: arrays need map()"
    ],
    "correctIndex": 2,
    "explanation": "Array children render each element in order inside the table.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```\nconst out = c.html(<a title={quote}>x</a>)\n// quote = 'say \"hi\"'\n```\nThe title attribute is emitted how?",
    "options": [
      "Verbatim, breaking the attribute",
      "Dropped entirely",
      "Percent-encoded as %22 always",
      "Escaped so the embedded double quotes cannot break out of the attribute"
    ],
    "correctIndex": 3,
    "explanation": "Attribute values are escaped so embedded quotes cannot break out.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```\nconst Badge = (props) => <span {...props}>hi</span>\nconst out = c.html(<Badge id=\"b1\" />)\n```\nThe span carries which attribute?",
    "options": [
      "id=\"b1\" from the spread props",
      "No attributes, spread is ignored on components",
      "children=\"b1\"",
      "class=\"b1\""
    ],
    "correctIndex": 0,
    "explanation": "Spreading props onto an intrinsic element copies them as attributes.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```\nconst out = c.html(<><p>one</p><p>two</p></>)\n```\nThe output is what?",
    "options": [
      "<><p>one</p><p>two</p></>",
      "<p>one</p><p>two</p> with no wrapper element",
      "<div><p>one</p><p>two</p></div>",
      "one,two text only"
    ],
    "correctIndex": 1,
    "explanation": "A fragment renders its children with no wrapper element.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```\nimport { html } from 'hono/html'\nconst out = c.html(html`<p>${'<script>x</script>'}</p>`)\n```\nThe output paragraph contains what?",
    "options": [
      "<script>x</script> as a real element",
      "An empty paragraph, scripts are stripped",
      "&lt;script&gt;x&lt;/script&gt; escaped text",
      "x only"
    ],
    "correctIndex": 2,
    "explanation": "html`` escapes interpolated values, neutralising the script markup as text.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "request-and-response"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```\napp.get('/hdr2', (c) => c.text(c.req.header('x-mode') ?? 'unset'))\nconst req = new Request('http://test/hdr2', { headers: { 'x-mode': 'ci' } })\nconst res = await app.request(req)\n```\nawait res.text() is what?",
    "options": [
      "unset",
      "ci",
      "http://test/hdr2",
      "500, Request objects need a URL string"
    ],
    "correctIndex": 1,
    "explanation": "app.request accepts a Request object, whose headers reach the handler.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```\napp.get('/kv', async (c) => c.text(await c.env.KV.get('color') ?? 'none'))\nconst fakeKV = { get: async () => 'blue' }\nconst res = await app.request('/kv', {}, { KV: fakeKV })\n```\nThe response body is what?",
    "options": [
      "none, env args cannot carry objects",
      "500, KV must be a real namespace",
      "blue",
      "color"
    ],
    "correctIndex": 2,
    "explanation": "The third argument supplies c.env; the fake KV.get returns blue.",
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
    "question": "```\napp.post('/f', zValidator('form', z.object({ a: z.string() })), (c) => c.text(c.req.valid('form').a))\nconst body = new URLSearchParams({ a: 'from-params' })\nconst res = await app.request('/f', { method: 'POST', body })\n```\nThe response body is what?",
    "options": [
      "400, URLSearchParams cannot be a body",
      "{}",
      "The raw query string",
      "from-params"
    ],
    "correctIndex": 3,
    "explanation": "URLSearchParams bodies are sent as form data that form validators parse.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```\nconst route = new Hono().get('/things', (c) => c.json({ q: c.req.query('q') }))\nconst client = testClient(route)\nconst res = await client.things.$get({ query: { q: 'zzz' } })\n```\nThe handler observes q as what?",
    "options": [
      "zzz",
      "undefined, testClient drops query args",
      "\"[object Object]\"",
      "A real HTTP query over a port"
    ],
    "correctIndex": 0,
    "explanation": "testClient maps the typed $get query argument onto the request query.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```\napp.post('/make2', (c) => c.json({ id: 5 }, 201))\nconst res = await app.request('/make2', { method: 'POST' })\nres.status === 201 && (await res.json()).id === 5\n```\nThe assertion expression evaluates to what?",
    "options": [
      "false, status is 200 by default for c.json with 201",
      "true",
      "Throws: status cannot be read",
      "false, json() needs Content-Type set by the test"
    ],
    "correctIndex": 1,
    "explanation": "c.json(data, 201) sets status 201, and the body parses to id 5.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "handlers"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```\napp.post('/needs-json', zValidator('json', z.object({ n: z.number() })), (c) => c.text('ok'))\nconst res = await app.request('/needs-json', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad json' })\n```\nres.status is what?",
    "options": [
      "200 ok",
      "500 unhandled",
      "400 (validator failure on malformed JSON)",
      "201"
    ],
    "correctIndex": 2,
    "explanation": "Malformed JSON fails the json validator with its default 400 response.",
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
    "question": "```\nconst ctrl = new AbortController()\nconst res = await app.request('/fast', { signal: ctrl.signal })\nconst body = await res.text()\n```\nWith a non-aborted signal, the fast handler's body is what?",
    "options": [
      "Empty: any signal cancels the request",
      "AbortError thrown synchronously",
      "404",
      "The normal handler body (signal only matters if aborted)"
    ],
    "correctIndex": 3,
    "explanation": "A non-aborted signal does not affect a normally completing handler.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```\napp.get('/me2', (c) => c.json({ name: 'kim', age: 30 }))\nconst res = await app.request('/me2')\nconst data = await res.json()\nconst ok = data.name === 'kim' && data.age === 30\n```\nok evaluates to what?",
    "options": [
      "true",
      "false: age arrives as a string",
      "Throws: json() was already consumed",
      "undefined: app.request returns no body"
    ],
    "correctIndex": 0,
    "explanation": "Reading res.json() once yields the parsed object for assertions.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```\napp.get('/env2', (c) => c.text(c.env.MODE))\nconst res = await app.request('/env2', {}, { MODE: 'staging' })\n```\nThe response body is what?",
    "options": [
      "test",
      "staging",
      "undefined",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "The third app.request argument becomes c.env.MODE for the handler.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```\napp.get('/streamed', (c) => streamText(c, async (s) => { await s.write('chunk') }))\nconst res = await app.request('/streamed')\nconst body = await res.text()\n```\nbody is what?",
    "options": [
      "Empty: streams need a real server",
      "A ReadableStream object",
      "chunk (app.request collects the streamed body)",
      "500 from streamText in tests"
    ],
    "correctIndex": 2,
    "explanation": "app.request collects streamed bodies, so res.text() returns the chunk text.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "streaming"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```\napp.onError((err, c) => err instanceof HTTPException ? err.getResponse() : c.text('boom', 500))\napp.get('/', () => { throw new HTTPException(401, { message: 'login first' }) })\n```\nGET / returns what status and body?",
    "options": [
      "500 boom",
      "401 with body login first",
      "401 with an empty body",
      "200 with login first"
    ],
    "correctIndex": 1,
    "explanation": "HTTPException.getResponse() preserves the 401 status and message in onError.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```\napp.notFound((c) => c.html('<h1>Missing page</h1>', 404))\n```\nGET /nope returns what Content-Type and status?",
    "options": [
      "application/json with status 404",
      "text/plain 404",
      "text/html with status 404",
      "text/html with status 200"
    ],
    "correctIndex": 2,
    "explanation": "notFound may return HTML; here explicitly with status 404.",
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
    "question": "```\napp.get('/conflict', () => { throw new HTTPException(409, { message: 'already exists' }) })\n```\nWith no custom onError, GET /conflict returns what?",
    "options": [
      "500 Internal Server Error",
      "409 with an empty body",
      "404 not found",
      "409 with body already exists"
    ],
    "correctIndex": 3,
    "explanation": "Default handling turns HTTPException(409) into a 409 with its message body.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```\napp.onError((err, c) => c.json({ error: 'hidden detail' }, 500))\napp.get('/', () => { throw new Error('db password leaked') })\n```\nThe client body contains what about the thrown message?",
    "options": [
      "Nothing of it: the client sees only hidden detail",
      "db password leaked in error",
      "The stack trace",
      "error: db password leaked"
    ],
    "correctIndex": 0,
    "explanation": "A custom onError decides the client body, here hiding the thrown detail.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "request-and-response"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```\napp.use(async (c, next) => { throw new Error('middleware down') })\napp.onError((err, c) => c.text('caught: ' + err.message, 503))\napp.get('/', (c) => c.text('never'))\n```\nGET / returns what?",
    "options": [
      "never",
      "503 with body caught: middleware down",
      "500 default text",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Middleware throws are routed to onError like handler throws.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```\napp.get('/only-get2', (c) => c.text('got'))\n```\nPUT /only-get2 (no PUT route, no notFound) returns what status?",
    "options": [
      "405 Method Not Allowed",
      "501",
      "404",
      "200 got"
    ],
    "correctIndex": 2,
    "explanation": "With no matching method route, the request is unmatched and gets 404.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```\napp.onError((err, c) => err instanceof HTTPException ? err.getResponse() : c.text('generic', 500))\napp.get('/a', () => { throw new HTTPException(418, { message: 'teapot' }) })\napp.get('/b', () => { throw new Error('x') })\n```\nGET /a and GET /b return what respectively?",
    "options": [
      "500 generic for both",
      "418 for both",
      "teapot as a 200 body for /a",
      "418 teapot, then 500 generic"
    ],
    "correctIndex": 3,
    "explanation": "HTTPExceptions surface their status/message while generic errors become 500.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "handlers"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```\napp.get('/custom', (c) => { throw new HTTPException(400, { res: c.json({ field: 'email' }, 400) }) })\n```\nGET /custom (default handling) returns what body?",
    "options": [
      "{\"field\":\"email\"} with status 400",
      "400 with an empty body",
      "{\"field\":\"email\"} only via onError",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "An HTTPException res option supplies the exact custom Response body.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "context"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```\napp.onError((err, c) => { console.error(err); return c.json({ error: 'oops' }, 500) })\napp.get('/', () => { throw new Error('secret cause') })\n```\nThe client JSON body is what?",
    "options": [
      "{\"error\":\"secret cause\"}",
      "{\"error\":\"oops\"} (the cause is only logged)",
      "{\"error\":\"oops\",\"cause\":\"secret cause\"}",
      "An empty 500 body"
    ],
    "correctIndex": 1,
    "explanation": "onError formats the client response while logging the real error server-side.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "testing"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```\napp.get('/gone', () => { throw new HTTPException(404, { message: 'user missing' }) })\napp.notFound((c) => c.text('custom missing', 404))\n```\nGET /gone returns what body?",
    "options": [
      "custom missing",
      "404 Not Found default",
      "user missing (thrown errors use onError/default, not notFound)",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "A thrown HTTPException bypasses notFound, which only handles unmatched routes.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  }
];
