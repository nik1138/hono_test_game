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
  }
];
