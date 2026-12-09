// Hono questions (en), from the standalone question bank.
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
  }
];
