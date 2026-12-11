// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quel type de framework Hono est-il principalement conçu pour être ?",
    "options": [
      "Une bibliothèque d'interface utilisateur frontend avec un DOM virtuel",
      "Un ORM de base de données avec des migrations intégrées",
      "Un framework web ultra-rapide bâti sur les Web Standards qui s'exécute sur de nombreux environnements d'exécution JavaScript",
      "Une boîte à outils d'interface graphique pour bureau"
    ],
    "correctIndex": 2,
    "explanation": "Hono est un petit framework web côté serveur basé sur les Web Standards tels que Request et Response, ce qui lui permet de s'exécuter sur Workers, Bun, Deno, Node.js et bien d'autres.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Comment définir une route GET simple dans Hono ?",
    "options": [
      "Avec app.route(path) et une chaîne de requête SQL",
      "Avec app.get(path, handler), où le handler reçoit le Context",
      "Uniquement à l'intérieur d'un composant React",
      "En modifiant un fichier routes.json"
    ],
    "correctIndex": 1,
    "explanation": "app.get enregistre un handler pour un chemin ; le handler reçoit l'objet Context comme premier argument.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Que déclare un paramètre de chemin tel que /users/:id ?",
    "options": [
      "Un segment nommé dont la valeur est capturée depuis l'URL",
      "Une clé de chaîne de requête que le client doit envoyer",
      "Un nom de fichier avec une expression régulière",
      "Un fichier statique à servir depuis le disque"
    ],
    "correctIndex": 0,
    "explanation": "Les segments préfixés par deux-points sont des paramètres de chemin, lisibles dans les handlers via c.req.param('id').",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Comment écrire des segments de route facultatifs dans Hono ?",
    "options": [
      "Avec des crochets copiés depuis le système de fichiers",
      "En ajoutant un flag optionnel à new Hono()",
      "Ils ne sont pas du tout pris en charge",
      "Avec un point d'interrogation après le paramètre, par exemple /posts/:id?"
    ],
    "correctIndex": 3,
    "explanation": "Hono prend en charge les paramètres facultatifs grâce à la syntaxe ':param?' dans le chemin de la route.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "À quoi servent les routes wildcard dans Hono ?",
    "options": [
      "À ne faire correspondre que des ID numériques",
      "À rejeter les requêtes sans cookie",
      "À faire correspondre tout suffixe de chemin restant, par exemple /static/*",
      "À trier les routes par ordre alphabétique"
    ],
    "correctIndex": 2,
    "explanation": "Un segment wildcard tel que * capture le reste du chemin et est couramment utilisé pour les ressources statiques ou les handlers catch-all.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que fait app.route('/api', subApp) ?",
    "options": [
      "Démarre un serveur TCP sur le port 80",
      "Monte les routes d'une sous-application sous le préfixe /api",
      "Copie routes.json dans le projet",
      "Enregistre /api comme dossier statique"
    ],
    "correctIndex": 1,
    "explanation": "app.route monte une autre application Hono (ou des routes) sous un préfixe, ce qui aide à découper une grande API en modules.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Qu'est-ce que l'objet Context dans Hono ?",
    "options": [
      "Un objet par requête qui donne accès à la requête, aux helpers de réponse, aux variables et aux bindings d'environnement",
      "Un singleton global partagé par toutes les requêtes",
      "Le pool de connexions à la base de données",
      "Un arbre de composants de type React"
    ],
    "correctIndex": 0,
    "explanation": "Un nouveau Context est créé pour chaque requête et contient c.req, c.env, les helpers c.var et les constructeurs de réponse.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Comment lire un en-tête de requête dans un handler Hono ?",
    "options": [
      "Avec c.env.header('Header-Name')",
      "Avec process.headers.get('Header-Name')",
      "Avec c.header.req('Header-Name')",
      "Avec c.req.header('Header-Name')"
    ],
    "correctIndex": 3,
    "explanation": "c.req.header(name) renvoie l'en-tête nommé de la requête entrante, ou undefined s'il est absent.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Comment lire un paramètre de requête (query) dans un handler Hono ?",
    "options": [
      "Uniquement avec c.req.param('name')",
      "Avec c.queryString.name",
      "Avec c.req.query('name')",
      "Avec c.env.query('name')"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query() lit les valeurs de la chaîne de requête, tandis que c.req.param() lit les paramètres de chemin.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Que renvoie c.json(object, status) ?",
    "options": [
      "Un objet JavaScript simple que l'environnement d'exécution sérialisera plus tard",
      "Une Response avec un corps JSON et le code de statut donné",
      "Une redirection vers l'URL de l'objet",
      "Un fragment de texte en streaming"
    ],
    "correctIndex": 1,
    "explanation": "c.json construit une Response conforme aux Web Standards avec un Content-Type application/json.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Que renvoie c.text('hello') ?",
    "options": [
      "Une Response text/plain contenant la chaîne",
      "Une page HTML",
      "Un tableau JSON de caractères",
      "Une réponse 204 No Content"
    ],
    "correctIndex": 0,
    "explanation": "c.text est un helper pratique qui crée une Response en texte simple.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Comment un middleware peut-il transmettre des données à un handler ultérieur pour la même requête ?",
    "options": [
      "Via une variable globale au niveau du module",
      "En modifiant la chaîne de requête de l'URL",
      "Uniquement via process.env",
      "Avec c.set(key, value) et c.get(key), généralement typés via Variables"
    ],
    "correctIndex": 3,
    "explanation": "c.set/c.get stockent des valeurs limitées à la requête, ce qui permet au middleware de partager des données telles que l'utilisateur authentifié avec les handlers.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un middleware Hono ?",
    "options": [
      "Un script de migration de base de données",
      "Uniquement un compresseur d'actifs statiques",
      "Une fonction qui s'exécute avant (et éventuellement après) les handlers et peut inspecter ou modifier la requête et la réponse",
      "Un remplacement des handlers de route"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware reçoit (c, next) ; appeler await next() poursuit la chaîne, et le code qui suit s'exécute sur le trajet du retour.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Que se passe-t-il si un middleware n'appelle jamais next() et renvoie une Response ?",
    "options": [
      "Hono appelle automatiquement le handler suivant de toute façon",
      "Sa Response court-circuite la chaîne et les handlers ultérieurs ne s'exécutent pas",
      "La requête reste bloquée jusqu'au délai d'expiration",
      "Une erreur est toujours levée"
    ],
    "correctIndex": 1,
    "explanation": "Renvoyer une Response sans appeler next() arrête le traitement, ce qui permet au middleware d'authentification de rejeter les requêtes.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Dans quel ordre s'exécutent plusieurs middlewares enregistrés avec app.use ?",
    "options": [
      "Dans l'ordre d'enregistrement à l'entrée et dans l'ordre inverse après await next()",
      "Par ordre alphabétique du nom de la fonction",
      "Dans l'ordre inverse d'enregistrement à l'entrée",
      "Aléatoirement à chaque requête"
    ],
    "correctIndex": 0,
    "explanation": "Les middlewares forment une chaîne en oignon : les enregistrements antérieurs entourent les suivants, de sorte que le code situé après next() s'exécute dans l'ordre inverse.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Comment limiter un middleware à un préfixe de chemin ?",
    "options": [
      "Le middleware s'applique toujours à toutes les routes et ne peut pas être limité",
      "En appelant app.get avec le middleware uniquement",
      "Avec une instance Hono distincte par route",
      "Avec app.use('/api/*', middleware) ou un motif de chemin correspondant"
    ],
    "correctIndex": 3,
    "explanation": "app.use accepte un motif de chemin facultatif afin que le middleware ne protège que les routes correspondantes.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un handler dans Hono ?",
    "options": [
      "Uniquement une factory de middleware",
      "Une classe de serveur WebSocket",
      "La fonction qui produit la Response pour une route correspondante, recevant (c, next)",
      "Un plugin de build pour Vite"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers sont des fonctions telles que (c) => c.json(...) enregistrées avec app.get, app.post et des méthodes similaires.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quelles méthodes HTTP disposent de helpers d'enregistrement dédiés sur une application Hono ?",
    "options": [
      "Uniquement get et post",
      "get, post, put, patch, delete, options et head (plus app.on et all)",
      "Uniquement les méthodes REST définies dans un fichier de configuration",
      "Les méthodes doivent être ajoutées uniquement via app.use"
    ],
    "correctIndex": 1,
    "explanation": "Hono fournit des helpers par méthode, en plus de app.on([...methods], path, handler) et app.all pour toutes les méthodes.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Que fait le fait de ne rien renvoyer (undefined) depuis un handler ?",
    "options": [
      "C'est une erreur : les handlers doivent renvoyer une Response (ou appeler next), sinon le comportement est indéfini/erroné",
      "Hono envoie automatiquement une réponse 200 vide",
      "Hono réexécute le handler précédent",
      "Hono renvoie le corps de la requête"
    ],
    "correctIndex": 0,
    "explanation": "Un handler doit renvoyer une Response ; renvoyer undefined se traduit généralement par une erreur et doit être évité.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "error-handling"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Comment un handler accède-t-il aux données validées après un validateur ?",
    "options": [
      "Avec c.req.json() qui écrase toujours la validation",
      "Avec c.validated.input",
      "Les résultats de validation sont seulement journalisés",
      "Avec c.req.valid('json') (ou 'query', 'param', 'header', 'form')"
    ],
    "correctIndex": 3,
    "explanation": "Les validateurs stockent des résultats typés que les handlers relisent avec c.req.valid(target).",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "handlers"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Qu'est-ce que c.req ?",
    "options": [
      "L'objet Response sortant",
      "L'objet des bindings d'environnement",
      "L'enveloppe HonoRequest autour de la Request entrante, avec les helpers param/query/header/json",
      "Un constructeur de requêtes de base de données"
    ],
    "correctIndex": 2,
    "explanation": "c.req étend la Request standard avec les helpers Hono tels que param(), query() et valid().",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Comment lire un corps JSON analysé sans validateur ?",
    "options": [
      "Avec c.req.query('body')",
      "Avec await c.req.json()",
      "Avec c.json(req.body) de façon synchrone",
      "Les corps JSON ne peuvent pas être lus dans Hono"
    ],
    "correctIndex": 1,
    "explanation": "c.req.json() analyse le corps JSON de façon asynchrone ; remarquez qu'un flux de corps ne peut généralement être consommé qu'une seule fois.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Que produit c.redirect(url) ?",
    "options": [
      "Une Response de redirection avec un en-tête Location",
      "Un corps JSON contenant l'URL",
      "Une réponse 404",
      "Un appel à next() du middleware"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect crée une Response qui indique au client de naviguer vers l'URL donnée.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Que produit c.html(markup) ?",
    "options": [
      "Une chaîne JSON contenant le balisage",
      "Une réponse en texte simple",
      "Un élément JSX qui doit être rendu ailleurs",
      "Une Response HTML avec un type de contenu text/html"
    ],
    "correctIndex": 3,
    "explanation": "c.html construit une Response HTML, couramment utilisée avec le helper html ou une sortie JSX.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "context",
      "jsx-and-html"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Pourquoi Hono met-il l'accent sur Request/Response des Web Standards ?",
    "options": [
      "Pour forcer l'utilisation des API http de Node.js partout",
      "Pour supprimer le besoin de TypeScript",
      "Afin que le même code d'application puisse s'exécuter sur Workers, Bun, Deno, les adaptateurs Node.js et d'autres environnements d'exécution",
      "Pour faire de chaque application un site statique"
    ],
    "correctIndex": 2,
    "explanation": "Étant donné que Hono est bâti sur des objets Request/Response de l'API fetch, les adaptateurs traduisent les spécificités de la plateforme tandis que le code de l'application reste portable.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quel est le rôle d'un middleware validateur tel que zValidator ?",
    "options": [
      "Il compresse le corps de la réponse",
      "Il valide l'entrée de la requête par rapport à un schéma et expose des valeurs typées au handler",
      "Il démarre le serveur HTTP",
      "Il génère des migrations de base de données"
    ],
    "correctIndex": 1,
    "explanation": "zValidator (de @hono/zod-validator) vérifie json/query/param/etc. par rapport à un schéma Zod avant l'exécution du handler.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Quelles cibles de validation la famille de validateurs de Hono prend-elle en charge en plus de json ?",
    "options": [
      "query, header, param, cookie et form",
      "Uniquement les cookies",
      "Uniquement les fragments d'URL",
      "Uniquement les en-têtes de réponse"
    ],
    "correctIndex": 0,
    "explanation": "Les cibles incluent 'json', 'query', 'form', 'header', 'param' et 'cookie', chacune lisible via c.req.valid(target).",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Que fait le helper validator() écrit à la main de hono/validator ?",
    "options": [
      "Il remplace entièrement Zod",
      "Il ne valide que les cookies",
      "Il démarre la terminaison TLS",
      "Il permet d'écrire une logique de validation personnalisée pour une cible et de renvoyer une valeur ou une Response"
    ],
    "correctIndex": 3,
    "explanation": "validator(target, fn) exécute votre fonction avec la valeur analysée ; renvoyez la valeur pour continuer ou une Response pour rejeter.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Que faut-il pour que l'inférence du client RPC fonctionne bien ?",
    "options": [
      "Les routes peuvent être enregistrées n'importe où sans chaînage",
      "Le client doit appeler directement les fonctions du serveur",
      "Les routes doivent être chaînées sur l'instance Hono et le type de l'application exporté (par exemple export type AppType = typeof app)",
      "RPC nécessite un fichier OpenAPI distinct"
    ],
    "correctIndex": 2,
    "explanation": "Hono Client infère les types d'entrée/sortie à partir des définitions de routes chaînées et des validateurs, de sorte que les déclarations chaînées comptent.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que vous donne hc<AppType>(baseUrl) de hono/client ?",
    "options": [
      "Un appel de fonction direct dans le même processus vers les handlers",
      "Un client sûr au niveau des types dont les appels reflètent les routes et les validateurs du serveur",
      "Un client de base de données",
      "Uniquement un hook React généré automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "hc crée un client basé sur fetch, typé à partir de AppType, offrant l'autocomplétion et la vérification des types pour les chemins, les entrées et les sorties.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Qu'est-ce que AppType dans les exemples RPC de Hono ?",
    "options": [
      "Le type exporté de l'application, généralement écrit export type AppType = typeof app",
      "Une classe d'exécution qui démarre le serveur",
      "Un type utilitaire CSS",
      "Le nom de la cible de déploiement"
    ],
    "correctIndex": 0,
    "explanation": "typeof app capture les types de routes chaînées, que hc<AppType> consomme ensuite.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quel est le rôle principal du middleware d'authentification dans Hono ?",
    "options": [
      "Hacher automatiquement les mots de passe pour le stockage",
      "Servir des fichiers statiques",
      "Générer des JWT à partir de zéro pour chaque route",
      "Vérifier les identifiants ou les tokens avant l'exécution des handlers protégés, et rejeter les requêtes non authentifiées"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware d'authentification vérifie les identifiants/tokens et appelle soit next(), soit renvoie une Response de type 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quel schéma le middleware bearer-auth attend-il ?",
    "options": [
      "Uniquement un cookie nommé token",
      "L'authentification Basic dans le chemin de l'URL",
      "Un en-tête Authorization: Bearer <token> comparé à une fonction de vérification ou un token",
      "Automatiquement un paramètre de requête"
    ],
    "correctIndex": 2,
    "explanation": "bearerToken/bearerAuth lisent l'en-tête Authorization, suppriment le préfixe Bearer et vérifient le token.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que vérifie le middleware basic-auth ?",
    "options": [
      "Une signature JWT",
      "Les identifiants HTTP Basic (nom d'utilisateur/mot de passe) provenant de l'en-tête Authorization",
      "Un token de rafraîchissement OAuth",
      "Un token CSRF"
    ],
    "correctIndex": 1,
    "explanation": "basicAuth vérifie les identifiants Basic décodés par rapport au callback de vérification fourni.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un JWT dans le contexte du middleware jwt de Hono ?",
    "options": [
      "Un JSON Web Token signé dont le middleware vérifie les claims (tels que exp et sub)",
      "Une valeur de cookie non signée",
      "Un mot de passe haché",
      "Un certificat TLS"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware jwt vérifie la signature et l'expiration avec un secret/algorithme et stocke le payload pour les handlers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Où un handler peut-il lire le payload JWT vérifié après le middleware jwt ?",
    "options": [
      "Depuis c.req.param('jwtPayload')",
      "Toujours depuis c.env.jwtPayload",
      "Il est jeté après la vérification",
      "Depuis c.get('jwtPayload')"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware jwt de Hono définit jwtPayload sur le Context, lisible avec c.get('jwtPayload').",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Quelles options le middleware jwt de Hono requiert-il couramment ?",
    "options": [
      "Une URL de base de données",
      "Un chemin de dossier public",
      "Un secret (et éventuellement un algorithme/des options d'algorithme et un nom de cookie)",
      "Un numéro de port"
    ],
    "correctIndex": 2,
    "explanation": "jwt({ secret, alg }) vérifie les tokens ; les tokens peuvent provenir de l'en-tête Authorization ou d'un cookie configuré.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Comment signer un JWT dans Hono ?",
    "options": [
      "Avec c.json({ token: ... })",
      "Avec le helper sign() de hono/jwt (asynchrone, utilisant l'algorithme et le secret choisis)",
      "La signature est impossible et doit se faire ailleurs",
      "Avec app.use(jwt()) seul"
    ],
    "correctIndex": 1,
    "explanation": "hono/jwt exporte les helpers sign, verify et decode afin que les handlers puissent émettre des tokens lors de la connexion.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Pourquoi app.request est-il utile dans les tests ?",
    "options": [
      "Il dispatche une Request à travers l'application dans le même processus sans ouvrir de port réseau",
      "Il nécessite un serveur de production en cours d'exécution",
      "Il ne teste que les fichiers statiques",
      "Il remplace le besoin d'assertions"
    ],
    "correctIndex": 0,
    "explanation": "app.request(input, init, env, executionCtx) renvoie une Promise<Response> pour faciliter les assertions dans Vitest/Jest/etc.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Que fournit testClient(app) de hono/testing ?",
    "options": [
      "Un pilote d'automatisation de navigateur",
      "Un outil de test de charge",
      "Un moyen de déployer sur Workers",
      "Un client typé dans le même processus similaire à hc, pour appeler les routes dans les tests"
    ],
    "correctIndex": 3,
    "explanation": "testClient encapsule app.request avec des appels typés de style RPC lorsque les routes sont chaînées.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Comment définir des bindings d'environnement simulés (c.env) dans les tests app.request ?",
    "options": [
      "En modifiant uniquement process.env",
      "Les bindings ne peuvent pas être simulés",
      "En passant un objet env comme troisième argument à app.request",
      "En appelant c.set avant l'existence de l'application"
    ],
    "correctIndex": 2,
    "explanation": "app.request(path, init, env) vous permet d'injecter des bindings de type KV/secrets pour les handlers qui lisent c.env.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Que personnalise app.onError((err, c) => ...) ?",
    "options": [
      "Uniquement les réponses 404",
      "La Response produite lorsqu'un handler ou un middleware lève une erreur",
      "La diffusion de fichiers statiques",
      "Les erreurs de handshake TLS"
    ],
    "correctIndex": 1,
    "explanation": "onError intercepte les erreurs levées dans la chaîne et vous permet de construire une Response d'erreur cohérente.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Que personnalise app.notFound(handler) ?",
    "options": [
      "La Response pour les requêtes qui ne correspondent à aucune route",
      "Uniquement les erreurs levées",
      "Les réponses réussies",
      "Les upgrades WebSocket"
    ],
    "correctIndex": 0,
    "explanation": "notFound gère les chemins sans correspondance, en remplaçant la réponse 404 par défaut.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Comment lever une erreur HTTP avec un statut précis dans Hono ?",
    "options": [
      "Appeler c.throw(status) que Hono fournit toujours",
      "Définir process.exitCode",
      "Renvoyer next()",
      "Lever une HTTPException de hono/exceptions, ou renvoyer directement une Response d'erreur"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException porte le statut et un message/cause facultatif ; onError peut la formater, sinon Hono envoie son statut/texte.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "À quoi sert le middleware logger de Hono ?",
    "options": [
      "À persister les journaux dans une base de données",
      "À chiffrer les réponses",
      "À journaliser chaque requête (méthode, chemin, statut, durées) dans la console",
      "À valider les JWT"
    ],
    "correctIndex": 2,
    "explanation": "logger() de hono/logger affiche les lignes de requête ; il est généralement ajouté en premier afin que les échecs soient aussi journalisés.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Que configure le middleware CORS ?",
    "options": [
      "Les certificats du serveur",
      "Les en-têtes Cross-Origin tels que Access-Control-Allow-Origin et la gestion du preflight",
      "Les secrets de signature des cookies",
      "L'ordre des routes"
    ],
    "correctIndex": 1,
    "explanation": "cors() ajoute les en-têtes dont les navigateurs ont besoin pour les appels cross-origin et peut limiter les origines/méthodes/credentials.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Pourquoi Hono fournit-il de nombreux petits middlewares intégrés plutôt qu'un énorme cœur de framework ?",
    "options": [
      "Afin que les applications n'importent que ce qu'elles utilisent, pour garder des bundles petits sur les environnements edge",
      "Parce que les utilisateurs ne peuvent pas écrire de middleware",
      "Pour éviter les types TypeScript",
      "Pour exiger chaque fonctionnalité sur chaque route"
    ],
    "correctIndex": 0,
    "explanation": "Les intégrés (logger, cors, etag, secure-headers...) sont des imports facultatifs, ce qui garde le cœur minuscule.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quelle est l'idée du SmartRouter/RegExpRouter dans Hono ?",
    "options": [
      "Les routes sont mises en correspondance en parcourant des fichiers sur le disque",
      "Le routage se fait par une requête en base de données",
      "Une seule route statique est autorisée",
      "RegExpRouter compile les routes en une expression régulière rapide ; SmartRouter choisit un routeur adapté prenant en charge les motifs"
    ],
    "correctIndex": 3,
    "explanation": "Le RegExpRouter par défaut de Hono est très rapide ; SmartRouter se replie sur des routeurs qui prennent en charge toutes les fonctionnalités de motifs.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Qu'est-ce que le preset hono/tiny met en avant ?",
    "options": [
      "Un tableau de bord administrateur complet",
      "Une prise en charge intégrée des bases de données",
      "Une taille de bundle minimale avec uniquement les fonctionnalités essentielles",
      "Le rendu React par défaut"
    ],
    "correctIndex": 2,
    "explanation": "hono/tiny est un preset réduit pour les déploiements edge sensibles à la taille ; de nombreuses fonctionnalités sont importées séparément.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Que fait c.header(name, value) ?",
    "options": [
      "Lit un en-tête de requête",
      "Définit (ou ajoute avec l'option append) un en-tête de réponse sur la réponse du Context",
      "Définit automatiquement un cookie",
      "Modifie l'URL de la requête"
    ],
    "correctIndex": 1,
    "explanation": "c.header modifie les en-têtes qui seront envoyés avec la réponse construite par des helpers tels que c.json.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Étant donné : app.get('/hello', (c) => c.text('Hello')) ; une requête GET /hello renvoie quoi ?",
    "options": [
      "200 avec le corps 'Hello' et un type de contenu texte",
      "404 Not Found",
      "Un objet JSON {\"text\":\"Hello\"}",
      "Une redirection vers /hello"
    ],
    "correctIndex": 0,
    "explanation": "c.text produit une Response en texte simple avec le statut 200 par défaut.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Étant donné : app.get('/users/:id', (c) => c.json({ id: c.req.param('id') })) ; GET /users/42 renvoie quel JSON ?",
    "options": [
      "{\"id\":42}",
      "{\"id\":\"users\"}",
      "Une erreur concernant une requête manquante",
      "{\"id\":\"42\"} (le paramètre est une chaîne)"
    ],
    "correctIndex": 3,
    "explanation": "Les paramètres de chemin sont capturés sous forme de chaînes depuis les segments de l'URL.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Étant donné le middleware : app.use(async (c, next) => { c.set('user', 'ada'); await next() }) ; handler lit c.get('user'). Que voit-il ?",
    "options": [
      "undefined parce que set ne fonctionne que dans les handlers",
      "Une variable globale visible pour les requêtes ultérieures",
      "'ada' pour cette requête",
      "La chaîne 'user'"
    ],
    "correctIndex": 2,
    "explanation": "c.set/c.get transportent des valeurs limitées à la requête, du middleware vers le handler.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Étant donné : app.use(async (c, next) => { await next(); c.res.headers.append('X-After', '1') }) ; handler renvoie c.text('ok'). Le client voit-il l'en-tête X-After ?",
    "options": [
      "Non, les en-têtes ne peuvent pas changer après next()",
      "Oui, '1' ajouté après le traitement en aval",
      "Uniquement si le handler le définit aussi",
      "Il remplace le corps par '1'"
    ],
    "correctIndex": 1,
    "explanation": "Le code après next() peut modifier les en-têtes de c.res avant la fin du dispatch.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Étant donné : app.use((c, next) => c.text('blocked', 401)) ; app.get('/', ...) . GET / renvoie quoi ?",
    "options": [
      "401 'blocked' ; le handler / ne s'exécute jamais",
      "200 depuis le handler /",
      "404 Not Found",
      "Les deux réponses concaténées"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer une Response sans appeler next() court-circuite les handlers en aval.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "authentication"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Vérification de l'ordre : app.use(A) ; app.use(B) ; handler H, tous journalisant autour de await next(). La séquence est ?",
    "options": [
      "B-in, A-in, H, A-out, B-out",
      "H d'abord, puis les middlewares",
      "A, B, H sans sorties",
      "A-in, B-in, H, B-out, A-in-reverse (A-out après B-out)"
    ],
    "correctIndex": 3,
    "explanation": "Modèle en oignon : ordre d'enregistrement vers l'intérieur, ordre inverse vers l'extérieur après await next().",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Étant donné : const res = await app.request('/missing') ; sans handler notFound. res.status vaut ?",
    "options": [
      "200",
      "500",
      "404",
      "204"
    ],
    "correctIndex": 2,
    "explanation": "Les routes sans correspondance passent par la gestion 404 par défaut.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Étant donné : app.notFound((c) => c.json({ error: 'nope' }, 404)) ; le corps de GET /missing est ?",
    "options": [
      "Le texte '404 Not Found'",
      "{\"error\":\"nope\"} avec le statut 404",
      "Une erreur levée",
      "Un corps vide avec 200"
    ],
    "correctIndex": 1,
    "explanation": "notFound vous permet de personnaliser la forme de la Response pour les routes sans correspondance.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Étant donné : app.onError((err, c) => c.json({ error: 'boom' }, 500)) ; handler lève new Error('x'). La réponse est ?",
    "options": [
      "500 {\"error\":\"boom\"}",
      "La page d'erreur levée, non gérée",
      "404",
      "200 avec 'x'"
    ],
    "correctIndex": 0,
    "explanation": "onError convertit les erreurs levées en la Response de votre choix.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Étant donné : throw new HTTPException(403, { message: 'Forbidden' }) avec la gestion par défaut (sans onError personnalisé). Statut ?",
    "options": [
      "500 toujours",
      "401",
      "200",
      "403 avec le message de l'exception"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException transmet son statut/message dans la réponse d'erreur par défaut.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Étant donné : app.get('/q', (c) => c.json({ name: c.req.query('name') })) ; GET /q?name=kim convertit en JSON ?",
    "options": [
      "{\"name\":\"/q\"}",
      "Une erreur parce que query nécessite un validateur",
      "{\"name\":\"kim\"}",
      "{\"name\":undefined}"
    ],
    "correctIndex": 2,
    "explanation": "c.req.query('name') lit le paramètre de requête name sans nécessiter de validateur.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Étant donné une requête répétée : GET /t?tag=a&tag=b et handler c.req.queries('tag'). Résultat ?",
    "options": [
      "'a&tag=b'",
      "['a', 'b']",
      "'a'",
      "['tag=a','tag=b']"
    ],
    "correctIndex": 1,
    "explanation": "queries(name) collecte chaque occurrence d'une clé de requête répétée.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Étant donné le handler POST : const body = await c.req.json() ; return c.json(body). Le client envoie du JSON {\"n\":1} avec Content-Type application/json. Réponse ?",
    "options": [
      "Renvoie en écho {\"n\":1}",
      "Objet vide parce que le JSON nécessite un validateur",
      "400 toujours",
      "La chaîne brute '{\"n\":1}' sous forme de texte"
    ],
    "correctIndex": 0,
    "explanation": "Sans validateur, c.req.json() analyse le corps pour que le handler le renvoie en écho.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Étant donné : app.post('/x', validator('json', (v, c) => typeof v.n === 'number' ? v : c.json({ error: 'bad' }, 400)), handler) et le corps {\"n\":\"s\"} renvoie ?",
    "options": [
      "200 en renvoyant le corps en écho",
      "500 plantage",
      "Le handler s'exécute avec v.n converti",
      "400 {\"error\":\"bad\"} depuis le validateur ; le handler ne s'exécute pas"
    ],
    "correctIndex": 3,
    "explanation": "Un validateur qui renvoie une Response rejette la requête avant le handler.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Étant donné zValidator('query', z.object({ page: z.coerce.number() })) et handler c.req.valid('query').page pour ?page=2. Type/valeur ?",
    "options": [
      "La chaîne '2' toujours",
      "undefined parce que la requête reste une chaîne",
      "Le nombre 2 (type number au moment de l'exécution après coercition)",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "z.coerce.number() convertit la chaîne de requête en nombre dans le résultat validé.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Étant donné : c.req.valid('json') utilisé mais aucun middleware validateur ne s'est exécuté. Que se passe-t-il/à quoi s'attendre ?",
    "options": [
      "Il exécute Zod automatiquement",
      "Il ne valide pas magiquement ; vous devez enregistrer un validateur (ou le comportement n'est pas le chemin validé)",
      "Il est toujours égal à c.req.json()",
      "Hono bloque la requête"
    ],
    "correctIndex": 1,
    "explanation": "valid() lit les résultats stockés par le middleware validateur ; sans lui, il n'y a aucune valeur validée à laquelle faire confiance.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Étant donné : app.get('/a', h1) ; app.get('/a', h2) enregistrés deux fois. Quel handler sert GET /a (en supposant aucun next()) ?",
    "options": [
      "Le premier handler correspondant qui renvoie une Response sans appeler next()",
      "Les deux s'exécutent et les corps se fusionnent",
      "Le dernier enregistré gagne toujours silencieusement",
      "Une erreur est levée au démarrage"
    ],
    "correctIndex": 0,
    "explanation": "La correspondance de route prend la première qui correspond et dont le handler n'appelle pas next() en avant.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Étant donné le wildcard : app.get('/static/*', (c) => c.text(c.req.param('*'))) et GET /static/css/a.css. Le paramètre '*' vaut ?",
    "options": [
      "'static'",
      "undefined parce que les wildcards sont sans nom",
      "['css','a.css']",
      "'css/a.css'"
    ],
    "correctIndex": 3,
    "explanation": "Le wildcard '*' capture le suffixe de chemin restant.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Étant donné la route à paramètre facultatif '/posts/:id?' et la requête GET /posts. Handler c.req.param('id') vaut ?",
    "options": [
      "404 parce que id est requis",
      "La chaîne vide '' garantie",
      "undefined (segment absent mais la route correspond)",
      "La chaîne 'posts'"
    ],
    "correctIndex": 2,
    "explanation": "Les routes '?param' facultatives correspondent avec ou sans le segment ; les paramètres absents valent undefined.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Étant donné app.route('/api', api) où api a get('/items'). Le chemin complet est ?",
    "options": [
      "//items",
      "/api/items",
      "/items (préfixe ignoré)",
      "/api//items uniquement"
    ],
    "correctIndex": 1,
    "explanation": "app.route préfixe les chemins de la sous-application avec le point de montage.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Étant donné : app.get('/', (c) => c.redirect('/login')). Le client voit ?",
    "options": [
      "Une Response de redirection (302 par défaut) avec Location: /login",
      "200 JSON avec l'URL",
      "404",
      "Un corps en streaming"
    ],
    "correctIndex": 0,
    "explanation": "c.redirect construit une redirection avec l'en-tête Location.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Étant donné le middleware définit c.header('X-Env', 'test') avant c.json({ ok: true }). Les en-têtes de réponse incluent ?",
    "options": [
      "Uniquement Content-Type, les en-têtes prédéfinis sont supprimés",
      "X-Env comme en-tête de requête",
      "Une erreur",
      "X-Env: test aux côtés du type de contenu JSON"
    ],
    "correctIndex": 3,
    "explanation": "Les en-têtes prédéfinis du Context se fusionnent dans les réponses construites par les helpers.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Étant donné c.status(201) puis return c.json({ id: 1 }). Le statut est ?",
    "options": [
      "200 parce que les valeurs par défaut de c.json écrasent les prédéfinitions",
      "204",
      "201",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "c.status prédéfinit le statut que les helpers de réponse ultérieurs appliquent.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Au niveau racine : const client = hc<AppType>('http://localhost:8787') ; const res = await client.posts.$get({ query: { id: '1' } }) ; res.ok à true signifie ?",
    "options": [
      "true garantit que l'article existe sémantiquement",
      "Le serveur a répondu 2xx ; le rétrécissement typé permet de lire la forme JSON de succès",
      "ok est un flag uniquement au moment de la compilation",
      "res.ok est toujours true pour hc"
    ],
    "correctIndex": 1,
    "explanation": "hc encapsule les Response de fetch ; ok reflète le succès HTTP et permet le rétrécissement de branches typées.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Étant donné serveur : .post('/login', zValidator('json', schema), (c) => c.json({ token }, 200)) et client hc. Appeler client.login.$post({ json: {...} }) envoie ?",
    "options": [
      "Un corps JSON construit à partir de l'argument, typé par le schéma",
      "Des paramètres de chaîne de requête",
      "Un champ de formulaire nommé json",
      "Aucun corps"
    ],
    "correctIndex": 0,
    "explanation": "hc sérialise les arguments vers la cible du validateur déclarée sur la route (json ici).",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Étant donné une route enregistrée sans chaînage (const app = new Hono() ; app.get(...)) transmise à hc via typeof app. Inférence RPC ?",
    "options": [
      "Inférence parfaite quoi qu'il en soit",
      "Erreur d'exécution à l'import",
      "hc la génère à partir d'OpenAPI",
      "En grande partie perdue/faible pour cette route ; la doc recommande le chaînage pour une inférence complète"
    ],
    "correctIndex": 3,
    "explanation": "Les définitions chaînées sur l'instance sont ce que la capture typeof voit pour l'inférence au niveau des routes.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Étant donné : await app.request('/items', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({name:'x'}) }) contre un POST validé en json. Le handler voit ?",
    "options": [
      "Un objet vide parce que app.request supprime les corps",
      "Un 404",
      "L'entrée validée via c.req.valid('json') incluant name 'x'",
      "Uniquement les en-têtes"
    ],
    "correctIndex": 2,
    "explanation": "Les tests doivent envoyer un Content-Type correspondant, sinon l'analyse json donne une entrée vide.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Étant donné : const res = await app.request('/x?name=a') ; await res.json(). Cela fonctionne sans port serveur parce que ?",
    "options": [
      "Il lie secrètement le port 3000",
      "app.request dispatche dans le même processus et renvoie une Response de fetch",
      "Hono simule fetch globalement",
      "Vitest injecte des sockets"
    ],
    "correctIndex": 1,
    "explanation": "app.request est un helper de dispatch dans le même processus qui renvoie une Promise<Response>.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Étant donné app.request('/x', {}, { SECRET: 's' }) et handler lit c.env.SECRET. Le handler voit ?",
    "options": [
      "'s' provenant de l'argument env simulé",
      "Uniquement le vrai process.env.SECRET",
      "undefined toujours dans les tests",
      "Une erreur de bindings levée"
    ],
    "correctIndex": 0,
    "explanation": "Le troisième argument de app.request devient c.env pour ce dispatch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Étant donné le middleware jwt + handler renvoyant c.get('jwtPayload'). Une requête avec un token valide donne ?",
    "options": [
      "L'en-tête Authorization brut",
      "undefined parce que le payload nécessite un décodage manuel",
      "Le secret de signature",
      "L'objet payload vérifié décodé (les claims)"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware jwt vérifie et stocke les claims sous jwtPayload sur le Context.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Étant donné un JWT expiré envoyé à une route protégée par jwt. Résultat attendu ?",
    "options": [
      "Le handler s'exécute ; exp est indicatif",
      "Erreur 500",
      "Rejeté (type 401) avant l'exécution du handler",
      "Token rafraîchi automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "La vérification inclut l'expiration ; les tokens invalides/expirés sont rejetés par le middleware.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Étant donné bearerAuth({ verifyToken: async (token, c) => token === 'good' }) et l'en-tête 'Bearer bad'. Résultat ?",
    "options": [
      "200 parce que tout token Bearer passe",
      "401 et le handler ne s'exécute pas",
      "403 avec le payload",
      "Redirection vers /login"
    ],
    "correctIndex": 1,
    "explanation": "Le résultat false du callback de vérification rejette avec une gestion non autorisée.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Étant donné basicAuth verify renvoyant false pour un mot de passe incorrect. Réponse ?",
    "options": [
      "401 Unauthorized",
      "200",
      "500",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Les identifiants Basic échoués sont rejetés comme non autorisés.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Étant donné cors() par défaut et un GET cross-origin depuis une autre origine (requête simple). Le navigateur a besoin de ?",
    "options": [
      "Un preflight uniquement pour les GET simples toujours",
      "Un cookie côté serveur",
      "Un JWT",
      "Access-Control-Allow-Origin sur la réponse réelle, que le middleware cors ajoute"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware CORS appose les en-têtes allow-origin ; les preflights gèrent les requêtes non simples.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Étant donné cors({ origin: 'https://app.example', credentials: true }) preflight depuis cette origine. Allow-Origin vaut ?",
    "options": [
      "'*' parce que les credentials sont ignorés",
      "Absent",
      "https://app.example (origine spécifique renvoyée en écho)",
      "L'hôte du serveur"
    ],
    "correctIndex": 2,
    "explanation": "Le CORS avec credentials renvoie en écho l'origine spécifique de confiance plutôt que '*'.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Étant donné logger() en premier et un handler qui lève une erreur gérée par onError renvoyant 500. Logger a vu ?",
    "options": [
      "Rien parce que les erreurs sautent la journalisation définie en premier",
      "Une ligne de journal pour la requête (incluant la gestion finale du statut)",
      "Seules les requêtes réussies journalisent",
      "Une stack trace toujours imprimée"
    ],
    "correctIndex": 1,
    "explanation": "Enregistrer logger tôt signifie qu'il encapsule l'aval, y compris les réponses d'erreur.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Étant donné un handler streamSSE écrivant { data: 'hello' }. Le client reçoit une ligne SSE commençant par ?",
    "options": [
      "'data: hello' (cadrage SSE)",
      "'{\"data\":\"hello\"}' JSON brut uniquement",
      "'event: hello'",
      "Les en-têtes de chunk HTTP manuellement"
    ],
    "correctIndex": 0,
    "explanation": "streamSSE cadre les écritures sous forme de lignes de données Server-Sent Events.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Étant donné stream(c, async (stream) => { await stream.write('a') ; await stream.write('b') }). Le corps est ?",
    "options": [
      "Uniquement la dernière écriture 'b'",
      "Un tableau de chunks",
      "Un tableau JSON",
      "Les chunks concaténés 'ab' au fur et à mesure de leur écriture"
    ],
    "correctIndex": 3,
    "explanation": "Les writers de streaming ajoutent les chunks au corps de la réponse dans l'ordre.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Étant donné le point d'entrée Node : import { serve } from '@hono/node-server' ; serve({ fetch: app.fetch, port: 3000 }). Cela fait ?",
    "options": [
      "Exporte l'application pour Workers",
      "Exécute les migrations",
      "Démarre un serveur HTTP Node adaptant le handler fetch app.fetch",
      "Ouvre uniquement un WebSocket"
    ],
    "correctIndex": 2,
    "explanation": "L'adaptateur Node relie le http de Node à l'interface fetch des Web Standards.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Étant donné que le point d'entrée Workers est simplement export default app. Qui appelle app.fetch ?",
    "options": [
      "app.listen à l'intérieur du handler",
      "L'environnement d'exécution Cloudflare Workers pour chaque requête entrante",
      "Un adaptateur Node",
      "Le navigateur du développeur"
    ],
    "correctIndex": 1,
    "explanation": "Workers invoquent automatiquement le handler fetch exporté par défaut.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Étant donné un handler qui renvoie c.html('<h1>Hi</h1>'). Content-Type est ?",
    "options": [
      "text/html (aux variantes de charset près)",
      "application/json",
      "text/plain",
      "Absent"
    ],
    "correctIndex": 0,
    "explanation": "c.html définit un type de contenu HTML pour le balisage rendu côté serveur.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "context"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Étant donné html`<p>${userInput}</p>` avec userInput '<script>'. La sortie l'échappe en ?",
    "options": [
      "<script> exécuté comme balisage",
      "Une erreur",
      "Un encodage JSON",
      "'&lt;script&gt;' à l'intérieur du paragraphe (échappé, pas du HTML brut)"
    ],
    "correctIndex": 3,
    "explanation": "Le helper html échappe les valeurs interpolées pour éviter une injection de balisage accidentelle.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Étant donné getCookie(c, 'session') après que le client a envoyé Cookie: session=abc. Résultat ?",
    "options": [
      "['session=abc']",
      "undefined toujours",
      "'abc'",
      "c.env.session"
    ],
    "correctIndex": 2,
    "explanation": "getCookie analyse l'en-tête Cookie pour le cookie nommé.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Étant donné setCookie(c, 'sid', 'v', { httpOnly: true, path: '/' }). La réponse inclut ?",
    "options": [
      "Une affectation document.cookie",
      "Un en-tête Set-Cookie: sid=v; HttpOnly; Path=/",
      "Un champ JSON",
      "Une mutation de l'en-tête c.req"
    ],
    "correctIndex": 1,
    "explanation": "setCookie émet l'en-tête Set-Cookie via la réponse du Context.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Étant donné app.use('/admin/*', authMiddleware) ; app.get('/admin/users', h). GET /public saute l'authentification parce que ?",
    "options": [
      "Le motif de chemin du middleware ne correspond qu'aux routes /admin/*",
      "auth s'exécute pour toutes les routes quoi qu'il en soit",
      "/public correspond à /admin/*",
      "Les chemins de middleware sont ignorés"
    ],
    "correctIndex": 0,
    "explanation": "Les motifs app.use à portée limitée le middleware aux chemins correspondants.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Étant donné new Hono<{ Variables: { userId: string } }>() et c.var.userId après c.set('userId','7'). Garantie de type ?",
    "options": [
      "any toujours",
      "Le nombre 7",
      "Erreur de compilation parce que var est non typé",
      "string (typé par Variables), valeur '7'"
    ],
    "correctIndex": 3,
    "explanation": "Le générique Variables type les clés/valeurs de c.var pour l'application.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Étant donné new Hono<{ Bindings: { KV: KVNamespace } }>() handler c.env.KV.get('k'). Le typage KV provient de ?",
    "options": [
      "La découverte à l'exécution",
      "process.env",
      "Le générique Bindings que vous déclarez pour c.env",
      "Une variable globale KV"
    ],
    "correctIndex": 2,
    "explanation": "Le générique Bindings décrit les bindings de plateforme injectés sous c.env.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Étant donné handler : return c.json({ ok: true }, 201) vs c.json({ ok: true }). Différence de statut par défaut ?",
    "options": [
      "Les deux 201",
      "201 explicite vs 200 par défaut",
      "Les deux 204",
      "Le premier devient 500"
    ],
    "correctIndex": 1,
    "explanation": "Le deuxième argument de c.json écrase le statut 200 par défaut.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "rpc-client"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Étant donné la route app.get('/files/*', ...) mais la requête GET /files (sans segment final). Correspondance ?",
    "options": [
      "Généralement non : '/*' s'attend à ce que la partie segment wildcard soit présente telle qu'enregistrée",
      "Oui, '*' correspond toujours au vide",
      "Il redirige vers /files/",
      "Il correspond à toutes les routes"
    ],
    "correctIndex": 0,
    "explanation": "Les motifs wildcard exigent leur structure de segments ; enregistrez aussi '/files' si l'accès nu compte.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Étant donné un middleware qui fait await next() deux fois (second appel après l'aval). À quoi s'attendre ?",
    "options": [
      "L'aval s'exécute deux fois en produisant des corps fusionnés",
      "Le serveur redémarre",
      "Il crée une seconde réponse",
      "L'aval s'exécute une fois ; un second next() est en pratique un mauvais usage sans effet/erreur — ne vous y fiez pas"
    ],
    "correctIndex": 3,
    "explanation": "next() poursuit la chaîne une fois ; l'appeler de façon répétée est un mauvais usage et les handlers en aval ne doivent pas se réexécuter.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Comment gère-t-on une différence de route sensible au slash final ?",
    "options": [
      "Hono supprime toujours automatiquement les slashes finaux",
      "Les slashes sont ignorés dans tous les environnements d'exécution",
      "Les chemins correspondent tels qu'écrits ; enregistrez les deux variantes ou un wildcard si vous avez besoin de souplesse",
      "Un 301 est toujours généré"
    ],
    "correctIndex": 2,
    "explanation": "Hono fait correspondre le motif enregistré littéralement, si bien que les applications enregistrent souvent des variantes explicites lorsque la tolérance au slash final compte.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Que renvoie c.req.param() lorsqu'il est appelé sans argument ?",
    "options": [
      "La chaîne d'URL brute",
      "Un objet contenant tous les paramètres de chemin nommés de la route",
      "Uniquement le premier paramètre",
      "Undefined toujours"
    ],
    "correctIndex": 1,
    "explanation": "Appelé sans clé, c.req.param() renvoie chaque paramètre capturé sous forme d'objet.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Comment obtenir plusieurs valeurs pour la même clé de requête, par exemple ?tag=a&tag=b ?",
    "options": [
      "Avec c.req.queries('tag') qui renvoie un tableau",
      "c.req.query('tag') renvoie toujours un tableau",
      "c.req.param('tag')",
      "Elles ne peuvent pas être lues dans Hono"
    ],
    "correctIndex": 0,
    "explanation": "queries(name) renvoie toutes les valeurs d'une clé de requête répétée, tandis que query(name) renvoie pour une valeur unique la première chaîne fusionnée.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Que vous donne c.req.raw ?",
    "options": [
      "Un IncomingMessage de Node.js",
      "L'objet Response",
      "Les bindings d'environnement",
      "L'objet Request standard sous-jacent"
    ],
    "correctIndex": 3,
    "explanation": "c.req.raw est la Request fetch d'origine, utile pour les API non encapsulées par les helpers Hono (par exemple formData()).",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Comment les routes enregistrées directement sur une instance d'application fraîche sont-elles souvent chaînées pour le RPC ?",
    "options": [
      "app.use(...).listen(...)",
      "Uniquement à l'intérieur de fonctions async",
      "new Hono().get(...).post(...) maintient le type inféré circulant jusqu'à typeof app",
      "Via un tableau de routes passé à Hono()"
    ],
    "correctIndex": 2,
    "explanation": "Chaîner les méthodes de route sur l'instance préserve les types littéraux de routes d'entrée/sortie pour hc et testClient.",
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
    "question": "Quel est le rôle de next() dans un middleware async ?",
    "options": [
      "Il saute inconditionnellement tous les handlers restants",
      "Il exécute les middlewares/handlers en aval et se résout lorsqu'ils terminent, ce qui permet un post-traitement",
      "Il redémarre le serveur",
      "Il renvoie le corps de la requête"
    ],
    "correctIndex": 1,
    "explanation": "await next() cède à l'aval, puis l'exécution reprend afin que le middleware puisse modifier c.res ou les en-têtes.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Un middleware peut-il modifier la réponse après await next() ?",
    "options": [
      "Oui, via c.res (par exemple en ajoutant des en-têtes) avant l'envoi de la réponse",
      "Non, les réponses sont figées après l'exécution des handlers",
      "Uniquement en réenregistrant la route",
      "Uniquement dans l'adaptateur Node.js"
    ],
    "correctIndex": 0,
    "explanation": "Après next(), c.res est la Response en aval ; le middleware y ajoute couramment des en-têtes ou journalise le statut.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un middleware lève une erreur ?",
    "options": [
      "Hono renvoie toujours 200",
      "L'erreur est silencieusement avalée",
      "Seuls les handlers de route peuvent lever",
      "Elle se propage jusqu'à la gestion app.onError, sauf si elle est intercepée dans le middleware"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs levées remontent la chaîne jusqu'à onError (ou la réponse d'erreur par défaut) si elles ne sont pas gérées localement.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "À quoi aide createMiddleware de hono/factory ?",
    "options": [
      "À créer des tables de base de données",
      "À démarrer un serveur WebSocket",
      "À écrire des middlewares et handlers réutilisables typés avec des génériques/variables partagés",
      "Uniquement à compiler le JSX"
    ],
    "correctIndex": 2,
    "explanation": "createMiddleware/createFactory fournissent des helpers typés pour les middlewares/handlers et la composition de factories de middleware.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Comment les génériques Environment et Variables apparaissent-ils sur new Hono<E>() ?",
    "options": [
      "Ce sont uniquement des options d'exécution",
      "new Hono<{ Variables: ... ; Bindings: ... }>() type c.var et c.env pour les handlers",
      "Ils doivent être passés sous forme de chaînes",
      "Les génériques modifient la correspondance des routes"
    ],
    "correctIndex": 1,
    "explanation": "Hono<E> paramètre le Context avec Bindings (c.env) et Variables (c.var), ce qui donne autocomplétion et vérification.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Quel type un handler renvoyant c.json(obj, 201) apporte-t-il à l'inférence de sortie RPC ?",
    "options": [
      "Le type de corps JSON inféré plus une spécialisation de statut 201",
      "Uniquement le nombre de statut",
      "Rien ; hc ne peut pas inférer les corps",
      "Une chaîne toujours"
    ],
    "correctIndex": 0,
    "explanation": "hc infère les types de données de réponse à partir des valeurs renvoyées par c.json, y compris des variantes spécifiques au statut lorsque utilisées.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quel paramètre TypeScript strict la documentation RPC de Hono met-elle en avant pour les monorepos ?",
    "options": [
      "Définir strict: false pour l'inférence",
      "Désactiver uniquement noImplicitAny",
      "Utiliser plutôt allowJs",
      "Activer strict: true dans tsconfig.json du client et du serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les types RPC reposent sur une vérification stricte entre les packages ; la documentation recommande le mode strict des deux côtés.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Que fait zValidator('json', schema) par défaut en cas d'échec de validation ?",
    "options": [
      "Il lève une erreur et fait planter le processus",
      "Il appelle le handler avec un corps vide",
      "Il renvoie une Response 400 avec les détails de l'erreur de validation avant l'exécution du handler",
      "Il redirige vers /login"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware validateur Zod court-circuite avec une Response d'erreur de validation lorsque l'analyse échoue.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Comment personnaliser la réponse d'échec d'un validateur (par exemple le hook dans zValidator) ?",
    "options": [
      "Les validateurs ne peuvent pas être personnalisés",
      "Passer une option hook qui reçoit le résultat et le Context et peut renvoyer une Response personnalisée",
      "Uniquement en encapsulant toute l'application",
      "En modifiant le schéma"
    ],
    "correctIndex": 1,
    "explanation": "zValidator accepte un hook (et les validateurs Standard Schema prennent en charge des hooks similaires) pour façonner les réponses d'erreur.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Qu'est-ce que Standard Schema dans l'histoire des validateurs Hono ?",
    "options": [
      "Une spécification commune qui permet à des bibliothèques comme Zod, Valibot ou ArkType de se brancher uniformément sur les validateurs Hono",
      "Un format de routage propre à Hono",
      "Un standard CSS",
      "Un claim JWT"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers validateurs de Hono acceptent des validateurs compatibles Standard Schema, si bien que plusieurs bibliothèques de schémas partagent une seule intégration.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Pourquoi c.req.valid('json') est-il préférable à await c.req.json() après validation ?",
    "options": [
      "Il fonctionne même sans aucun validateur",
      "Il n'analyse pas le JSON",
      "Il renvoie une chaîne",
      "Il renvoie la valeur déjà analysée, typée et validée sans relire le flux de corps consommé"
    ],
    "correctIndex": 3,
    "explanation": "Les corps sont consommés une fois ; valid() renvoie le résultat typé stocké par le middleware validateur.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Que renvoie le helper validator manuel pour signaler un rejet ?",
    "options": [
      "Un objet vide",
      "next()",
      "Une Response, qui court-circuite la chaîne avant le handler",
      "Uniquement un nombre de code de statut"
    ],
    "correctIndex": 2,
    "explanation": "validator(target, fn) traite une Response renvoyée comme un rejet et tout autre résultat comme la valeur validée.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Pour quelles cibles le Content-Type est-il important lors de l'analyse avec des validateurs ?",
    "options": [
      "Uniquement les chaînes de requête",
      "json et form, parce que le corps n'est analysé que pour des types de contenu correspondants (par exemple application/json)",
      "Uniquement les cookies",
      "Le Content-Type n'a jamais d'importance"
    ],
    "correctIndex": 1,
    "explanation": "Si le Content-Type ne correspond pas à la cible, Hono peut remettre au validateur un objet vide au lieu du corps.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Que fait le client hc avec une entrée de validateur POST ?",
    "options": [
      "Il envoie l'argument comme corps JSON (ou payload de la cible) et type l'appel à partir du schéma",
      "Il ignore les entrées et envoie un GET",
      "Il appelle directement les handlers dans le même processus",
      "Il exige toujours FormData"
    ],
    "correctIndex": 0,
    "explanation": "hc reflète le contrat du serveur : les arguments sont sérialisés vers la cible (json/query/param...) déclarée par le validateur.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Comment hc gère-t-il une réponse non-2xx à l'exécution ?",
    "options": [
      "Il lève toujours sur 404 afin que les types soient inutiles",
      "Il renvoie undefined",
      "Il réessaie indéfiniment",
      "Il se résout avec un résultat de type Response dont ok/status reflètent le statut ; des branches typées distinguent le succès de l'erreur"
    ],
    "correctIndex": 3,
    "explanation": "hc basé sur fetch renvoie des objets de réponse ; les types RPC vous permettent de rétrécir res.ok avant de lire les données.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Quel est l'intérêt de partager AppType plutôt que de dupliquer les types côté client ?",
    "options": [
      "Il supprime le besoin de fetch",
      "Il garantit une validation à l'exécution côté client",
      "Les appels client restent automatiquement synchronisés avec les routes/validateurs du serveur via l'inférence",
      "Il rend le serveur plus rapide"
    ],
    "correctIndex": 2,
    "explanation": "AppType n'existe qu'au moment de la compilation : il aligne les signatures du client sur les définitions du serveur sans étape de génération de code.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Comment typer une valeur Variables personnalisée pour c.get/c.set ?",
    "options": [
      "La stocker dans process.env",
      "La déclarer dans le générique Variables, par exemple new Hono<{ Variables: { user: User } }>()",
      "Convertir c en any partout",
      "Les variables sont toujours uniquement des clés de type chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Le générique Variables donne à c.set/c.get/c.var des clés typées pour les données limitées à la requête.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que contient c.var ?",
    "options": [
      "Un accès raccourci aux valeurs définies avec c.set, si bien que c.var.user lit la variable 'user'",
      "Les bindings d'environnement",
      "Les paramètres de requête",
      "Les en-têtes Set-Cookie"
    ],
    "correctIndex": 0,
    "explanation": "c.var agit comme un proxy de c.get pour les clés connues, donnant un accès par point typé par le générique Variables.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Comment accède-t-on aux bindings de type Cloudflare dans les handlers ?",
    "options": [
      "Via process.env sur Workers",
      "Via c.req.env",
      "Les bindings sont des variables globales",
      "Via c.env (typé par le générique Bindings), par exemple c.env.KV ou c.env.DB"
    ],
    "correctIndex": 3,
    "explanation": "c.env contient les bindings de plateforme injectés par l'environnement d'exécution ; les applications Node y mettent souvent la configuration.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Que fournit c.executionCtx sur Cloudflare Workers ?",
    "options": [
      "Une connexion à une base de données",
      "Le payload JWT",
      "L'accès à ctx.waitUntil / passThroughOnException pour prolonger le travail après la réponse",
      "La diffusion de fichiers statiques"
    ],
    "correctIndex": 2,
    "explanation": "executionCtx expose les helpers ExecutionContext de Workers lorsqu'on s'exécute sur Cloudflare.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quel est le rôle du middleware secureHeaders ?",
    "options": [
      "Il chiffre le corps de la requête",
      "Il définit des en-têtes de réponse liés à la sécurité tels que X-Content-Type-Options et des protections de cadrage",
      "Il valide les signatures JWT",
      "Il compresse le HTML"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders() ajoute un ensemble raisonnable d'en-têtes de durcissement et permet des surcharges par en-tête.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Que fait le middleware bodyLimit ?",
    "options": [
      "Rejette les corps de requête plus grands qu'une taille configurée avec une réponse de type 413",
      "Limite la profondeur du JSON de réponse",
      "Limite le débit par IP",
      "Définit la taille des cookies"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit vérifie Content-Length/la taille en streaming par rapport à maxSize avant que les handlers ne consomment d'énormes payloads.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Qu'ajoute le middleware etag ?",
    "options": [
      "La vérification JWT",
      "Le preflight CORS",
      "La journalisation des requêtes",
      "Les en-têtes ETag et la gestion des requêtes conditionnelles (304) pour les réponses mises en cache"
    ],
    "correctIndex": 3,
    "explanation": "etag() calcule/utilise les ETags afin que les clients et les proxys puissent revalider au lieu de re-télécharger les corps.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Que fait le middleware compress ?",
    "options": [
      "Compresse les schémas JSON de requête",
      "Minifie les routes JavaScript",
      "Compresse les réponses (par exemple gzip) lorsque le client l'accepte, au prix de CPU contre de la bande passante",
      "Zippe les dossiers statiques au démarrage"
    ],
    "correctIndex": 2,
    "explanation": "compress() encapsule les réponses avec un encodage basé sur CompressionStream lorsque l'environnement d'exécution le prend en charge.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Que permet le middleware contextStorage ?",
    "options": [
      "Un accès global à tous les contextes",
      "L'accès au Context courant en dehors des handlers via un helper de stockage limité à la requête",
      "Les transactions de base de données",
      "La mise en cache d'actifs statiques"
    ],
    "correctIndex": 1,
    "explanation": "Il stocke le Context actif (de type AsyncLocalStorage) afin que les helpers puissent atteindre c sans le passer à chaque appel.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quel helper lit/écrit les cookies dans Hono ?",
    "options": [
      "getCookie/setCookie (et deleteCookie) de hono/cookie",
      "Uniquement c.req.cookie()",
      "document.cookie côté serveur",
      "c.env.cookie"
    ],
    "correctIndex": 0,
    "explanation": "hono/cookie fournit des helpers côté serveur pour analyser l'en-tête Cookie et définir les attributs Set-Cookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quels attributs setCookie peut-il appliquer ?",
    "options": [
      "Uniquement un nom et une valeur",
      "Un algorithme JWT",
      "Un motif de route",
      "Des options telles que path, domain, maxAge, secure, httpOnly et sameSite"
    ],
    "correctIndex": 3,
    "explanation": "setCookie(name, value, options) prend en charge les attributs de cookie habituels, généralement httpOnly + secure + sameSite pour les cookies de session.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "À quoi sert stream() de hono/streaming ?",
    "options": [
      "Uniquement à servir des fichiers depuis le disque",
      "Uniquement à la messagerie WebSocket",
      "À construire une réponse ReadableStream en transformation, chunk par chunk",
      "À compresser les requêtes"
    ],
    "correctIndex": 2,
    "explanation": "stream(c, executor) donne un writer pour pousser des chunks à l'intérieur d'une Response fetch.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Qu'apporte streamSSE par rapport au streaming simple ?",
    "options": [
      "Une authentification JWT automatique",
      "Le formatage Server-Sent Events (lignes data:, champs id/event) avec des helpers heartbeat/close",
      "La persistance en base de données",
      "Des garanties de server push HTTP/2"
    ],
    "correctIndex": 1,
    "explanation": "streamSSE encapsule le flux avec le cadrage SSE et les helpers writeSSE pour les endpoints orientés événements.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Comment renvoyer idiomatiquement un flux depuis un handler ?",
    "options": [
      "Renvoyer stream(c, async (s) => { await s.write(...) }) ou les variantes streamText/streamSSE",
      "Renvoyer une simple chaîne de tous les chunks de façon eager",
      "Appeler c.json sur chaque chunk",
      "Lever une erreur après l'écriture"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers de streaming renvoient une Response dont le corps est produit paresseusement par l'exécuteur.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "handlers"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quel adaptateur d'exécution est nécessaire pour exécuter Hono sur Node.js ?",
    "options": [
      "Node exécute Hono nativement sans adaptateur",
      "Express doit être installé comme serveur",
      "Une configuration wrangler de Cloudflare",
      "@hono/node-server (serve(app) ou getRequestListener) reliant le http de Node et les API fetch"
    ],
    "correctIndex": 3,
    "explanation": "Node n'expose pas nativement la forme du handler fetch de Workers, si bien que @hono/node-server adapte les requêtes/réponses.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Comment une application Hono est-elle généralement exportée pour Cloudflare Workers ?",
    "options": [
      "Via app.listen(3000) requis sur Workers",
      "Uniquement via @hono/node-server",
      "Comme export par défaut (export default app) avec la gestion fetch/request par l'environnement d'exécution",
      "Comme un appel module.exports CommonJS"
    ],
    "correctIndex": 2,
    "explanation": "Workers invoquent le handler fetch exporté ; app lui-même satisfait cette forme, si bien que export default app est idiomatique.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Pourquoi le même code d'application Hono se porte-t-il entre Bun et Deno ?",
    "options": [
      "Ils utilisent tous deux Express en interne",
      "Les deux environnements d'exécution implémentent les API fetch des Web Standards que Hono cible",
      "Hono se transpile lui-même à chaque requête",
      "Le portage exige toujours de réécrire les handlers"
    ],
    "correctIndex": 1,
    "explanation": "Avec des Request/Response standards et des globaux de plateforme comme Bun.serve/Deno.serve, les handlers restent inchangés entre environnements d'exécution.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Que fait app.fetch ?",
    "options": [
      "C'est le handler fetch qui dispatche une Request à travers les middlewares et les routes",
      "Il télécharge une URL depuis Internet",
      "Il récupère les variables d'environnement",
      "Il compile TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "app.fetch(request, env, executionCtx) est le point d'entrée appelé par les environnements d'exécution ; app.request est l'enveloppe adaptée aux tests.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quelle signature app.request accepte-t-il dans les tests ?",
    "options": [
      "app.request(host, port, body)",
      "app.request(schema)",
      "Il ne prend aucun argument",
      "app.request(pathOrRequest, init?, env?, executionCtx?) renvoyant une Promise<Response>"
    ],
    "correctIndex": 3,
    "explanation": "app.request imite un appel fetch contre l'application dans le même processus, y compris un env/contexte d'exécution simulé facultatif.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel style d'assertion convient aux tests app.request ?",
    "options": [
      "Affirmer uniquement sur les compteurs d'appels internes du middleware",
      "Lire c.var après la requête",
      "Affirmer sur res.status et await res.json()/res.text() de la Response renvoyée",
      "Uniquement des assertions au niveau des sockets"
    ],
    "correctIndex": 2,
    "explanation": "Parce que app.request renvoie une vraie Response, les tests font des assertions comme des tests d'intégration fetch, sans port.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quand un test doit-il définir Content-Type: application/json avec app.request ?",
    "options": [
      "Jamais ; Hono ignore Content-Type",
      "Chaque fois que l'on teste une route POST JSON, afin que le validateur/handler analyse le corps",
      "Uniquement pour les requêtes GET",
      "Uniquement dans le code de production"
    ],
    "correctIndex": 1,
    "explanation": "Les validateurs/handlers n'analysent les corps json que pour des types de contenu correspondants ; les tests doivent envoyer l'en-tête explicitement.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quelle est la forme de réponse notFound par défaut dans Hono simple ?",
    "options": [
      "Une réponse 404 avec le texte '404 Not Found'",
      "Toujours un objet d'erreur JSON",
      "Une redirection vers /",
      "Un 204 vide"
    ],
    "correctIndex": 0,
    "explanation": "Sans app.notFound, les requêtes sans correspondance reçoivent la réponse texte 404 par défaut de Hono.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Que fait le comportement onError par défaut pour une HTTPException(403) levée ?",
    "options": [
      "Il envoie toujours 500 en écrasant le statut",
      "Il renvoie 404",
      "Il relance l'erreur vers l'environnement d'exécution",
      "Il envoie le statut 403 (avec son message) au lieu d'un 500 générique"
    ],
    "correctIndex": 3,
    "explanation": "HTTPException porte son propre statut/résolution ; les handlers onError personnalisés formatent souvent err.getResponse().",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "À quoi getResponse() sur HTTPException est-il utile ?",
    "options": [
      "À analyser les cookies",
      "À signer des JWT",
      "À construire la Response pour l'exception, y compris des en-têtes/un corps personnalisés, dans onError",
      "À enregistrer des routes"
    ],
    "correctIndex": 2,
    "explanation": "err.getResponse() renvoie la Response qu'une HTTPException levée représente, ce qui est pratique dans les handlers d'erreur personnalisés.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quel statut HTTP un preflight CORS utilise-t-il lorsqu'il est géré avec succès ?",
    "options": [
      "200 avec le corps de la route",
      "204 No Content (avec les en-têtes CORS) pour un preflight OPTIONS",
      "Redirection 301",
      "401 non autorisé"
    ],
    "correctIndex": 1,
    "explanation": "Les navigateurs envoient un preflight OPTIONS ; le middleware cors y répond avant l'exécution du handler réel.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Pourquoi cors({ credentials: true }) ne doit-il pas être combiné imprudemment avec des origines wildcard ?",
    "options": [
      "Le CORS avec credentials interdit les origines '*' dans les navigateurs ; des origines spécifiques doivent être listées",
      "CORS ignore les flags credentials",
      "Wildcard plus credentials est requis",
      "Cela n'affecte que les clients non-navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Avec des credentials, Access-Control-Allow-Origin doit renvoyer en écho une origine spécifique de confiance, et non '*'.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "authentication"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Qu'ajoute le middleware timing ?",
    "options": [
      "Des vérifications d'expiration JWT",
      "Des niveaux de compression de réponse",
      "La signature des cookies",
      "Des en-têtes Server-Timing (et des données de timing) pour observer les durées des handlers/middlewares"
    ],
    "correctIndex": 3,
    "explanation": "timing() enregistre des marques de début/fin et émet des entrées Server-Timing pour déboguer les performances.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Pourquoi garder les modules de route exportant leur propre AppType lorsqu'on utilise app.route ?",
    "options": [
      "app.route efface sinon tous les types à l'exécution",
      "Les types de sous-application ne servent qu'à la documentation",
      "Afin qu'un client puisse cibler seulement cette sous-application, ou que le type chaîné de l'application composée reste inférable",
      "Le routage à l'exécution a besoin de l'export du type"
    ],
    "correctIndex": 2,
    "explanation": "Exporter le typeof de chaque sous-application prend en charge des clients hc par module ; chaîner l'application composée maintient une inférence complète.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une raison courante de découper une API Hono en sous-applications avec app.route() ?",
    "options": [
      "Paralléliser automatiquement les requêtes",
      "L'organisation : des modules séparés pour les auteurs, les livres, l'authentification etc., montés sous des préfixes",
      "Supprimer les middlewares",
      "Remplacer les validateurs"
    ],
    "correctIndex": 1,
    "explanation": "app.route('/books', booksApp) compose des modules de routes développés indépendamment en une seule application.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Étant donné : app.get('/n/:id', (c) => c.json({ doubled: Number(c.req.param('id')) * 2 })); GET /n/21 sérialise en JSON ?",
    "options": [
      "{\"doubled\":42}",
      "{\"doubled\":\"2121\"}",
      "{\"doubled\":null}",
      "Erreur : les params sont des nombres et non des chaînes"
    ],
    "correctIndex": 0,
    "explanation": "Les params arrivent sous forme de chaînes ; Number() les convertit avant l'opération arithmétique.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Étant donné : await app.request('/users/7'); res = ... ; le handler a renvoyé c.req.param('id'). Le texte de res contient ?",
    "options": [
      "'users'",
      "undefined",
      "'/users/7'",
      "'7' issu du chemin"
    ],
    "correctIndex": 3,
    "explanation": "param('id') ne capture que le segment :id.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "testing"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Étant donné un middleware : c.res.headers.append après next(), et le handler fait c.json. Comment les valeurs se combinent-elles quand un en-tête est ajouté en double ?",
    "options": [
      "Remplace le corps du handler",
      "Lève toujours TypeError",
      "Ajouté comme valeur d'en-tête supplémentaire (combinée selon la sémantique des en-têtes Fetch)",
      "Supprime les autres en-têtes"
    ],
    "correctIndex": 2,
    "explanation": "headers.append ajoute des valeurs au lieu de les écraser, conformément au comportement des Headers Fetch web.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Étant donné : app.use('/api/*', async (c, next) => { await next(); c.header('X-API', '1') }); GET /api/x vs GET /web. X-API apparaît ?",
    "options": [
      "Sur les deux",
      "Sur la réponse de /api/x ; pas via ce middleware sur /web",
      "Sur aucune, car c.header après next() est ignoré",
      "Sur /web uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Un middleware limité à un chemin ne s'exécute que pour les routes correspondantes ; c.header après next() modifie c.res.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Étant donné un hook de validateur qui renvoie c.json({ error: 'custom' }, 422). La réponse en cas de validation échouée est ?",
    "options": [
      "422 avec le corps personnalisé du hook",
      "Toujours 400 par défaut",
      "Le retour du handler",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "Les hooks remplacent la forme et le statut par défaut de la Response en cas d'échec de validation.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Étant donné zValidator('json', z.object({ email: z.string().email() })) et le corps {\"email\":\"nope\"}. Résultat ?",
    "options": [
      "200 avec stockage de l'e-mail invalide",
      "500, plantage du schéma",
      "E-mail corrigé automatiquement",
      "400 erreur de validation ; le handler n'est pas appelé"
    ],
    "correctIndex": 3,
    "explanation": "La validation par schéma rejette les e-mails mal formés avant l'exécution des handlers.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Étant donné un validateur manuel validator('query', (v) => ({ q: v.q?.trim() ?? '' })) et ?q=%20hi%20. c.req.valid('query') donne ?",
    "options": [
      "L'objet de requête brut, inchangé",
      "undefined",
      "{ q: 'hi' } après trim par votre validateur",
      "Une Response"
    ],
    "correctIndex": 2,
    "explanation": "Les validateurs manuels peuvent transformer les valeurs ; valid() renvoie le résultat transformé.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Étant donné l'absence de Content-Type sur un test de validateur JSON en POST (corps sous forme de chaîne). Que voit probablement le validateur ?",
    "options": [
      "Le JSON parsé quand même",
      "Un objet vide, ce qui fait échouer la validation des champs requis",
      "Des champs de formulaire",
      "Les paramètres de requête (query)"
    ],
    "correctIndex": 1,
    "explanation": "Le parsing JSON nécessite Content-Type application/json, un piège courant dans les tests avec app.request.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Étant donné l'appel client RPC client.items.$get({ query: { page: 2 } }) où le schéma convertit page en nombre. Que transmet le format réseau ?",
    "options": [
      "page=2 dans la chaîne de requête (les nombres sont sérialisés en chaînes sur le réseau)",
      "Un corps JSON sur GET",
      "page comme paramètre de chemin",
      "Aucune requête car GET n'a pas d'entrées"
    ],
    "correctIndex": 0,
    "explanation": "Les cibles de requête sérialisent les valeurs dans l'URL ; la conversion côté serveur restaure les nombres.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Étant donné que le serveur renvoie c.json({ error: 'unsaved' }, 422). res.ok du client hc et lecture typée ?",
    "options": [
      "res.ok vaut true car le JSON a été parsé",
      "hc lève une erreur automatique",
      "Le statut est masqué au client",
      "res.ok vaut false ; lisez la forme d'erreur depuis la réponse selon les types affinés"
    ],
    "correctIndex": 3,
    "explanation": "Sémantique Fetch : ok reflète les réponses 2xx ; les types RPC distinguent les corps de succès et d'erreur.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Étant donné une app chaînée : export const route = new Hono().get('/a', ...).post('/b', ...); export type RouteType = typeof route. hc<RouteType> cible ?",
    "options": [
      "Uniquement la dernière route /b",
      "Aucune sans OpenAPI",
      "À la fois /a et /b avec leurs contrats inférés",
      "Uniquement les routes avec validateurs"
    ],
    "correctIndex": 2,
    "explanation": "typeof de la variable chaînée capture tous les types de routes chaînées.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Étant donné un type AppType de sous-app exporté et hc<SubType>('/authors'). client.$get cible les routes de la sous-app sous cette base ?",
    "options": [
      "Non, l'URL de base doit correspondre exactement à l'origine du serveur, suffixe /authors compris",
      "Oui, par rapport à l'URL de base fournie à l'exécution",
      "Il ignore baseUrl",
      "Il appelle les handlers dans le même processus"
    ],
    "correctIndex": 1,
    "explanation": "Le client résout les chemins de routes par rapport à l'URL de base que vous passez à hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "sub-apps"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Étant donné testClient(app).items.$post({ json: { name: 'x' } }) dans Vitest. Il s'exécute ?",
    "options": [
      "Dans le processus via le mécanisme app.request avec des signatures typées",
      "En HTTP réel vers localhost:3000",
      "En appelant directement les fonctions handler en contournant les middlewares",
      "Uniquement si app.listen a été exécuté"
    ],
    "correctIndex": 0,
    "explanation": "testClient dispatche dans le processus via l'app, comme hc mais sans réseau.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Étant donné des routes chaînées NON utilisées avec testClient (appels app.get séparés). DX attendue ?",
    "options": [
      "Les routes à l'exécution sont cassées",
      "Une inférence parfaite quand même",
      "testClient lève une erreur",
      "Un typage de routes plus faible ou absent dans le client de test malgré un fonctionnement à l'exécution"
    ],
    "correctIndex": 3,
    "explanation": "L'inférence de testClient repose sur les déclarations chaînées ; le dispatch à l'exécution fonctionne toujours.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Étant donné le handler : const auth = c.req.header('Authorization'); if (!auth) return c.json({error:'x'},401). En-tête manquant, résultat ?",
    "options": [
      "200 avec écho",
      "500",
      "401 JSON {\"error\":\"x\"}",
      "Redirection"
    ],
    "correctIndex": 2,
    "explanation": "Les vérifications manuelles d'en-têtes renvoient couramment des Response d'erreur explicites.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "authentication",
      "handlers"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Étant donné secureHeaders() appliqué globalement. Une réponse GET normale gagne des en-têtes tels que ?",
    "options": [
      "Set-Cookie de session automatiquement",
      "X-Content-Type-Options (nosniff) et des en-têtes de durcissement associés",
      "L'écho de Authorization",
      "ETag uniquement"
    ],
    "correctIndex": 1,
    "explanation": "secureHeaders appose par défaut un ensemble d'en-têtes de réponse protecteurs.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Étant donné bodyLimit({ maxSize: 1024 }) et un corps POST de 2 Ko. Résultat ?",
    "options": [
      "Rejeté (de type 413) avant que le handler ne consomme le corps surdimensionné",
      "Le handler reçoit le corps complet",
      "Corps tronqué silencieusement à 1024",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit impose une limite de taille maximale de requête.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/body-limit",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Étant donné etag() et un handler GET renvoyant le même corps avec If-None-Match du client correspondant. Résultat ?",
    "options": [
      "200 corps complet toujours",
      "404",
      "401",
      "304 Not Modified sans corps"
    ],
    "correctIndex": 3,
    "explanation": "Des ETag correspondants permettent au middleware et aux caches de répondre 304.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Étant donné compress() et un client Accept-Encoding: gzip sur une réponse texte compressible. Corps sur le réseau ?",
    "options": [
      "Texte brut toujours",
      "Tableau JSON de nombres d'octets",
      "Octets encodés en gzip avec Content-Encoding: gzip (si le runtime le permet)",
      "Enregistrement TLS chiffré"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware de compression encode les réponses acceptées par le client.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Étant donné logger() sans autre middleware et GET / -> 200. La ligne console inclut ?",
    "options": [
      "Le payload JWT",
      "La méthode, le chemin et le statut (libellé variable)",
      "Le corps de la requête toujours",
      "La trace de pile (stack trace)"
    ],
    "correctIndex": 1,
    "explanation": "Le logger affiche des résumés de requêtes, pas les corps ni les secrets par défaut.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Étant donné le middleware timing(). Les clients de débogage peuvent inspecter ?",
    "options": [
      "Les entrées de l'en-tête Server-Timing des segments mesurés",
      "L'objet c.var timings uniquement",
      "Les temps de base de données",
      "Client performance.now"
    ],
    "correctIndex": 0,
    "explanation": "timing() expose les durées via les en-têtes de réponse Server-Timing.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Étant donné contextStorage() utilisé et un helper qui appelle plus tard storage.getStore() pendant le traitement de la requête. Il renvoie ?",
    "options": [
      "Tous les contextes globalement",
      "undefined en dehors des handlers, par conception",
      "c.env",
      "Le Context de la requête en cours"
    ],
    "correctIndex": 3,
    "explanation": "Le stockage de contexte expose le Context actif de la requête aux helpers plus profonds.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/context-storage",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Étant donné setCookie avec sameSite: 'Lax', secure: true, httpOnly: true. Le navigateur envoie le cookie ?",
    "options": [
      "Sur chaque POST XHR cross-site sans condition",
      "Uniquement dans fetch init",
      "Lors des navigations GET same-site/top-level en HTTPS, masqué pour JS",
      "Jamais, car httpOnly bloque l'envoi"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly masque le cookie pour JS mais pas pour l'envoi ; Secure/Lax gouvernent le transport et les conditions de site.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Étant donné deleteCookie(c, 'sid') dans un handler de déconnexion. Réponse ?",
    "options": [
      "Supprime automatiquement les données de session côté serveur",
      "Set-Cookie expirant 'sid' (vide/expiré) pour le chemin/les options correspondants",
      "Supprime tous les cookies",
      "Renvoie 204 toujours"
    ],
    "correctIndex": 1,
    "explanation": "deleteCookie émet un cookie expiré ; l'invalidation de session côté serveur est une logique distincte.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Étant donné streamText écrivant 'one' puis attendant une seconde écriture après l'abandon du client. L'exécuteur doit ?",
    "options": [
      "Arrêter/annuler le travail sur le signal ; les écritures vers un flux fermé échouent et le nettoyage s'exécute",
      "Continuer à générer indéfiniment",
      "Lever une erreur pour faire planter le serveur",
      "Mettre en mémoire tampon de façon illimitée"
    ],
    "correctIndex": 0,
    "explanation": "Respecter les signaux d'abandon évite les minuteurs et le travail résiduels pour les clients partis.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Étant donné un endpoint SSE avec prise en charge de last-event-id. Un client qui se reconnecte envoie Last-Event-ID et le serveur doit ?",
    "options": [
      "Ignorer toujours les reconnexions",
      "Envoyer une page HTML complète",
      "Fermer avec 500",
      "Reprendre à partir des id manqués / rejouer selon la logique de l'application en utilisant l'en-tête"
    ],
    "correctIndex": 3,
    "explanation": "La sémantique de reprise SSE est définie par l'application ; les helpers exposent les id pour que les serveurs puissent rejouer les événements manqués.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Étant donné une configuration équivalente Bun.serve({ fetch: app.fetch, port: 3000 }). Bun appelle ?",
    "options": [
      "Le middleware Express",
      "@hono/node-server serve",
      "app.fetch à chaque requête, comme dans les autres runtimes fetch",
      "app.listen()"
    ],
    "correctIndex": 2,
    "explanation": "Le serveur de Bun accepte directement les handlers fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Étant donné Deno.serve(app.fetch). L'équivalent Deno de serve() de l'adaptateur Node est ?",
    "options": [
      "@hono/node-server est requis",
      "Deno.serve est intégré ; aucun adaptateur Node n'est nécessaire",
      "wrangler dev",
      "Express app.listen"
    ],
    "correctIndex": 1,
    "explanation": "Deno sert nativement les handlers fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Étant donné getRequestListener(app) de l'adaptateur Node utilisé dans un http.createServer surchargé. La réponse est écrite par ?",
    "options": [
      "L'adaptateur qui convertit la Response fetch en res de Node",
      "Hono qui appelle res.end directement dans les handlers",
      "Le client",
      "Chromium"
    ],
    "correctIndex": 0,
    "explanation": "Dans les intégrations Node, l'adaptateur fait le pont entre les objets Response fetch et ServerResponse http.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Étant donné un Worker Cloudflare : le handler accède à c.env.MY_SECRET. Les secrets sont fournis sous forme de ?",
    "options": [
      "process.env automatiquement sur Workers",
      "Paramètres de requête (query)",
      "Cookies",
      "Bindings configurés dans l'environnement du Worker, typés/déclarés via le générique Bindings"
    ],
    "correctIndex": 3,
    "explanation": "Les Workers injectent la configuration sous forme de bindings env, distincts de process.env de Node.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "context"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Étant donné un composant JSX renvoyant <p>{name}</p> rendu via c.html avec name '<b>x</b>'. Sortie ?",
    "options": [
      "Élément <b> imbriqué (brut)",
      "Chaîne JSON",
      "Texte échappé &lt;b&gt;x&lt;/b&gt; dans le paragraphe",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Les chaînes enfants JSX sont échappées par défaut, ce qui empêche l'injection de balisage via le texte.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Étant donné c.html(html`<a href=\"${url}\">x</a>`) avec url contenant un guillemet double. Le helper html doit ?",
    "options": [
      "Insérer le guillemet brut et casser l'attribut",
      "Échapper l'interpolation d'attribut pour qu'elle ne puisse pas sortir de l'attribut",
      "Encoder en URL tout en %22 nécessairement",
      "Lever une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le template tag html échappe les interpolations selon le contexte du contenu.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Étant donné le handler : return c.newResponse('made', 201, { 'X-Made': '1' }). Résultat ?",
    "options": [
      "201 corps 'made' avec en-tête/entrée X-Made: '1'",
      "JSON {made}",
      "200 par défaut en ignorant les arguments",
      "Redirection"
    ],
    "correctIndex": 0,
    "explanation": "newResponse construit une Response avec un corps, un statut et des en-têtes explicites.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Étant donné une requête HEAD vers une route GET uniquement (sans handler head explicite). Selon la gestion Hono ?",
    "options": [
      "404 Not Found",
      "405 toujours",
      "Le handler POST s'exécute",
      "Traitée comme GET avec le corps retiré, en-têtes/statut préservés"
    ],
    "correctIndex": 3,
    "explanation": "Le dispatch de Hono unifie HEAD avec GET et supprime le corps.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Étant donné app.all('/ping', (c) => c.text('pong')). POST /ping renvoie ?",
    "options": [
      "405 Method Not Allowed",
      "404",
      "200 'pong' (toutes les méthodes correspondent)",
      "Seul GET fonctionne"
    ],
    "correctIndex": 2,
    "explanation": "app.all correspond à toutes les méthodes pour ce chemin.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Étant donné app.on(['PUT','PATCH'], '/doc', h). DELETE /doc renvoie ?",
    "options": [
      "h s'exécute pour DELETE",
      "404 (aucune correspondance pour DELETE sauf si une autre route existe)",
      "405 de Hono par défaut pour tout écart",
      "Redirection"
    ],
    "correctIndex": 1,
    "explanation": "Correspondance méthode+chemin : les combinaisons méthode/chemin non correspondantes tombent dans la gestion notFound.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Étant donné deux validateurs en séquence zValidator('query',...) puis zValidator('json',...) sur POST. Les deux passent, puis ?",
    "options": [
      "Le handler s'exécute et lit les deux via c.req.valid('query') et valid('json')",
      "Le second remplace le stockage du premier",
      "Une seule cible autorisée par route",
      "Handler bloqué"
    ],
    "correctIndex": 0,
    "explanation": "Plusieurs validateurs peuvent protéger différentes cibles ; les résultats coexistent par clé de cible.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Étant donné valid('param') après zValidator('param', z.object({ id: z.coerce.number() })) avec /items/9. L'id dans le handler est ?",
    "options": [
      "chaîne '9' à l'exécution",
      "undefined",
      "NaN car les params sont des chaînes",
      "nombre 9 typé"
    ],
    "correctIndex": 3,
    "explanation": "La coercition dans les schémas de param produit des nombres typés dans les résultats valid().",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Étant donné un POST formulaire avec zValidator('form', ...) testé via app.request avec un corps FormData. Content-Type automatique ?",
    "options": [
      "Doit être défini manuellement à application/json",
      "app.request interdit FormData",
      "multipart/form-data défini par le corps FormData dans fetch init",
      "Traité comme query"
    ],
    "correctIndex": 2,
    "explanation": "Les corps FormData portent leur propre type de contenu multipart dans la sémantique fetch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "validators"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Étant donné onError reçoit HTTPException(404) levée dans le handler. Le formatage personnalisé typique utilise ?",
    "options": [
      "err.c.json (l'exception n'a pas de Context)",
      "err.getResponse() ou err.status/message pour construire le corps",
      "process.exit(1)",
      "next()"
    ],
    "correctIndex": 1,
    "explanation": "HTTPException expose status/message/getResponse pour les handlers d'erreur.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Étant donné un middleware qui intercepte sa propre erreur aval : try { await next() } catch { return 502 }. Le client reçoit ?",
    "options": [
      "502 du middleware ; onError global n'est pas invoqué pour cette erreur",
      "Toujours onError 500",
      "Le corps aval plus 502",
      "Crash"
    ],
    "correctIndex": 0,
    "explanation": "Un try/catch local autour de next() intercepte la propagation.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Étant donné que le handler notFound lui-même lève une erreur. Résultat ?",
    "options": [
      "Boucle notFound infinie",
      "Texte 404 garanti",
      "Crash du serveur",
      "Escalade vers la gestion d'erreurs (onError/500 par défaut) plutôt que de boucler sur notFound"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs levées par notFound passent par la gestion d'erreurs, sans redispatch vers notFound.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Étant donné que la fonction origin de cors renvoie undefined pour une origine. Réponse preflight/réelle ?",
    "options": [
      "Repli '*' automatique",
      "Origine reflétée quand même",
      "Aucun allow-origin renvoyé pour cette origine ; le navigateur bloque la lecture cross-origin",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Les callbacks origin contrôlent la réflexion ; les origines non autorisées n'obtiennent aucune permission CORS.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Étant donné l'en-tête Authorization 'Bearer' sans jeton vers bearerAuth. Résultat ?",
    "options": [
      "200 passage anonyme",
      "401 (format d'identifiant manquant/invalide)",
      "Le handler s'exécute avec un utilisateur vide",
      "400 toujours"
    ],
    "correctIndex": 1,
    "explanation": "Des identifiants bearer absents ou mal formés font échouer l'authentification.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Étant donné sign({ sub: '42' }, secret, 'HS256') de hono/jwt puis le middleware jwt avec le même secret. c.get('jwtPayload').sub dans le handler vaut ?",
    "options": [
      "'42'",
      "undefined",
      "Le secret",
      "Une promesse qui ne se résout jamais"
    ],
    "correctIndex": 0,
    "explanation": "L'aller-retour sign/verify préserve les claims pour les handlers.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Étant donné decode(token) de hono/jwt sur un jeton altéré. decode donne ?",
    "options": [
      "Des claims vérifiés garantis",
      "Toujours une erreur qui distingue l'altération",
      "Le secret",
      "Le payload sans vérification de signature — confiance uniquement après verify()"
    ],
    "correctIndex": 3,
    "explanation": "decode parse sans faire confiance ; verify doit conditionner l'acceptation.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Étant donné l'usage de la factory createMiddleware<{ Variables: { user: User } }>(async (c, next) => {...}). L'objectif est ?",
    "options": [
      "Créer des routes automatiquement",
      "Signer des JWT",
      "Un middleware réutilisable avec c.var typé pour les apps déclarant cette forme Variables",
      "Servir des fichiers statiques"
    ],
    "correctIndex": 2,
    "explanation": "Les factories empaquettent des middlewares typés qui se composent avec des génériques d'app correspondants.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Étant donné app.use(logger(), etag()) avec l'ordre inversé par rapport à etag(), logger(). Différence fonctionnelle ?",
    "options": [
      "Les routes s'enregistrent différemment",
      "Surtout des nuances de journalisation/composition ; les deux enveloppent les handlers, l'ordre affecte l'en-tête/le journal mais pas le routage",
      "ETag cesse de fonctionner s'il est en second",
      "Logger devient un handler"
    ],
    "correctIndex": 1,
    "explanation": "L'ordre des middlewares compte pour la sémantique d'enveloppement, mais les deux s'appliquent autour des handlers.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Étant donné une sous-app montée à /v1 avec son propre middleware via subApp.use(...). Les requêtes vers /v1/... obtiennent ?",
    "options": [
      "Le middleware de la sous-app s'exécute pour ses routes (limité par le montage/l'app)",
      "Le middleware global de l'app est entièrement ignoré",
      "Le middleware est perdu au montage",
      "Seules les routes racines ont un middleware"
    ],
    "correctIndex": 0,
    "explanation": "Les sous-apps conservent leur middleware/handlers sous le préfixe de montage aux côtés des middlewares globaux.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Étant donné une app composée export type AppType = typeof app où app = root.route('/a', aApp).route('/b', bApp) chaîné. hc voit ?",
    "options": [
      "Uniquement les routes propres de root",
      "Aucune route montée",
      "Uniquement le dernier montage",
      "L'union des routes montées des deux montages chaînés"
    ],
    "correctIndex": 3,
    "explanation": "Chaîner app.route() sur l'instance préserve les types de routes montées dans typeof.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "rpc-client"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Que fournit le helper html de hono/html ?",
    "options": [
      "Un alias complet de runtime JSX",
      "Un préprocesseur CSS",
      "Un helper template tag qui construit en toute sécurité des chaînes HTML (en échappant les valeurs interpolées) pour les réponses c.html",
      "Un moteur de templating de base de données"
    ],
    "correctIndex": 2,
    "explanation": "html`...` compose des chaînes de balisage avec échappement, utile pour de petits fragments rendus côté serveur.",
    "docUrl": "https://hono.dev/docs/helpers/html",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Hono peut-il rendre du JSX côté serveur ?",
    "options": [
      "Non, le JSX est réservé au client dans Hono",
      "Oui, avec le runtime JSX (hono/jsx) qui produit des réponses HTML sans moteur de vue séparé",
      "Uniquement via React DOM server",
      "Uniquement avec Next.js"
    ],
    "correctIndex": 1,
    "explanation": "Hono fournit sa propre prise en charge JSX pour le rendu serveur, indépendamment de React.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "À quoi servent les bindings hono/jsx/dom lorsqu'ils sont utilisés ?",
    "options": [
      "Rendu côté client / mises à jour DOM pour le JSX Hono dans certains environnements",
      "Routage serveur",
      "Signature JWT",
      "Accès à la base de données"
    ],
    "correctIndex": 0,
    "explanation": "Hono fournit des runtimes JSX pour la sortie HTML serveur et pour un usage orienté DOM dans les environnements pris en charge.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html",
      "ecosystem"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Que vous donne c.newResponse(body, status|init) ?",
    "options": [
      "Une nouvelle instance d'app Hono",
      "Une requête clonée",
      "Un pot à cookies",
      "Un constructeur Response de bas niveau sur le Context lorsque des helpers comme c.json ne suffisent pas"
    ],
    "correctIndex": 3,
    "explanation": "newResponse vous permet de définir directement le corps/statut/les en-têtes tout en respectant les en-têtes/statut prédéfinis sur le Context.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "request-and-response"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Comment les en-têtes prédéfinis interagissent-ils avec c.json()/c.text() ?",
    "options": [
      "Les helpers ignorent toujours les en-têtes prédéfinis",
      "Les prédéfinis créent une seconde réponse",
      "Les en-têtes/statut définis via c.header()/c.status() avant le helper sont fusionnés dans la Response produite",
      "Seul c.redirect honore les prédéfinis"
    ],
    "correctIndex": 2,
    "explanation": "Le Context accumule statut/en-têtes, et les helpers de réponse les appliquent sauf s'ils sont remplacés par leurs arguments.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Que fait c.status(code) ?",
    "options": [
      "Lève immédiatement une HTTPException",
      "Définit le statut par défaut pour le prochain appel de helper de réponse sur ce Context",
      "Change la méthode de requête",
      "Définit un cookie"
    ],
    "correctIndex": 1,
    "explanation": "c.status prédéfinit le statut utilisé par les appels suivants c.json/c.text.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Comment un middleware peut-il définir efficacement un en-tête sur chaque réponse ?",
    "options": [
      "Appeler c.header('X-Name', ...) avant next(), ou ajouter à c.res.headers après await next()",
      "Enregistrer une route pour l'en-tête",
      "Muter l'objet Request",
      "Utiliser uniquement app.onError"
    ],
    "correctIndex": 0,
    "explanation": "Les en-têtes de Context pré-next() et les modifications de c.res post-next() sont des motifs standard pour les en-têtes valables pour toute la réponse.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Que enregistre app.all(path, handler) ?",
    "options": [
      "Tous les chemins pour une méthode",
      "La diffusion de fichiers statiques",
      "Uniquement des routes WebSocket",
      "Le handler pour toutes les méthodes HTTP sur ce chemin"
    ],
    "correctIndex": 3,
    "explanation": "app.all correspond à toutes les méthodes, utile pour les contrôles de santé ou les attrape-tout, bien que des méthodes plus étroites soient généralement plus claires.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Que fournit app.on(['GET','POST'], path, handler) ?",
    "options": [
      "Un serveur WebSocket chaînable",
      "Le contrôle de l'ordre des middlewares",
      "L'enregistrement du même handler pour un ensemble choisi de méthodes",
      "Un dossier statique"
    ],
    "correctIndex": 2,
    "explanation": "app.on accepte un tableau de méthodes lorsqu'un même handler doit servir plusieurs verbes.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Pourquoi une route GET peut-elle aussi répondre aux requêtes HEAD ?",
    "options": [
      "HEAD est un alias de POST",
      "Hono convertit la gestion HEAD pour que les en-têtes/statut reflètent GET sans corps",
      "Les navigateurs envoient HEAD pour POST",
      "HEAD renvoie toujours 404 sinon"
    ],
    "correctIndex": 1,
    "explanation": "Selon les conseils Hono, HEAD est traité via le pipeline GET avec le corps retiré, conformément aux attentes HTTP.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "handlers",
      "request-and-response"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "À quoi la famille de helpers preview/proxy de l'écosystème Hono doit-elle généralement faire attention ?",
    "options": [
      "Transmettre fidèlement méthode/en-têtes/corps et ne pas fuiter les en-têtes internes",
      "Les algorithmes JWT",
      "Les types de paramètres de route",
      "Uniquement le parsing des cookies"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers proxy sont des utilitaires d'écosystème ; la transmission correcte des en-têtes/du corps et la correspondance des erreurs comptent le plus.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Que sont les Hono Stacks ?",
    "options": [
      "Un préréglage de déploiement Docker",
      "Un framework CSS",
      "Une pile de base de données",
      "La combinaison recommandée Hono + un validateur (par ex. Zod) + un client RPC pour des API full-stack type-sûres"
    ],
    "correctIndex": 3,
    "explanation": "La documentation décrit le Hono Stack comme le serveur Hono, le middleware validateur et le client hc partageant AppType.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "rpc-client"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Pourquoi le code serveur est-il souvent séparé des imports de types client dans les monorepos RPC ?",
    "options": [
      "Les types créent des serveurs à l'exécution",
      "Les clients ont besoin du code source des handlers à l'exécution",
      "Pour éviter d'injecter du code runtime serveur dans les bundles client tout en n'importer que des types",
      "Importer des types tire toujours des dépendances"
    ],
    "correctIndex": 2,
    "explanation": "import type { AppType } est effacé à la compilation, de sorte que les clients obtiennent l'inférence sans code serveur.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Que se passe-t-il à l'exécution si un client appelle une route RPC qui n'existe plus sur le serveur ?",
    "options": [
      "Le compilateur empêche la requête à l'exécution",
      "Il reçoit une Response d'erreur HTTP normale (par ex. 404) ; la sécurité des types est à la compilation, pas une garantie d'exécution",
      "hc lève une erreur de type",
      "Hono crée automatiquement la route"
    ],
    "correctIndex": 1,
    "explanation": "AppType aligne uniquement les signatures à la compilation ; des déploiements incompatibles échouent toujours sous forme d'erreurs HTTP ordinaires.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "error-handling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Comment l'intégration de validateurs de Hono évite-t-elle de vous enfermer dans Zod ?",
    "options": [
      "Elle prend en charge les validateurs Standard Schema, et un validateur() intégré comme solution de repli pour une logique personnalisée",
      "Chaque validateur doit être Zod",
      "La validation est uniquement intégrée au routage",
      "Seules les vérifications manuelles sont autorisées"
    ],
    "correctIndex": 0,
    "explanation": "La prise en charge Standard Schema permet à Zod/Valibot/ArkType etc. de partager un middleware, avec validator() pour des règles sur mesure.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Quel est un usage courant de la validation manuelle validator('param', ...) ?",
    "options": [
      "Valider le JSON de réponse",
      "Signer des cookies",
      "Compresser les corps",
      "Vérifier/normaliser les params de chemin (par ex. des id numériques) avant que le handler ne les lise via c.req.valid('param')"
    ],
    "correctIndex": 3,
    "explanation": "Les validateurs manuels peuvent transformer ou rejeter toute cible, y compris les params, au-delà des défauts des bibliothèques de schéma.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quels sont les compromis de la validation côté serveur même avec un client RPC typé ?",
    "options": [
      "Les clients typés rendent la validation serveur redondante",
      "Les validateurs améliorent uniquement la DX",
      "La validation serveur reste requise : les clients peuvent être contournés, le serveur ne doit donc pas faire confiance aux entrées",
      "La validation ralentit également chaque requête"
    ],
    "correctIndex": 2,
    "explanation": "Les types aident les clients honnêtes mais les attaquants envoient du HTTP brut ; la validation serveur reste la frontière de sécurité.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Comment le middleware jwt lit-il les jetons depuis les cookies lorsqu'il est configuré ?",
    "options": [
      "Il lit toujours un cookie 'token'",
      "Avec l'option cookie qui nomme le cookie portant le JWT",
      "Les cookies ne peuvent pas porter de JWT dans Hono",
      "Il lit plutôt la chaîne de requête"
    ],
    "correctIndex": 1,
    "explanation": "jwt({ secret, cookie: 'session' }) vérifie le cookie nommé en plus/aux côtés des stratégies d'en-tête selon la documentation.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Que devrait-il arriver au typage de jwtPayload dans les handlers utilisant le middleware jwt ?",
    "options": [
      "Déclarer Variables avec jwtPayload pour que c.get('jwtPayload') soit typé (le middleware fournit son propre helper générique)",
      "Les payloads sont toujours any",
      "Les handlers doivent décoder l'en-tête manuellement",
      "Le typage exige de caster le Context en any"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware jwt peut recevoir une forme Variables pour que le code en aval lise les claims du payload en sécurité.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "typescript"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Comment l'expiration du jeton (exp) et l'émetteur (iss) sont-ils généralement gérés par le middleware jwt ?",
    "options": [
      "L'expiration est uniquement informative",
      "Le middleware rafraîchit automatiquement les jetons",
      "Les claims ne sont jamais vérifiés",
      "La vérification contrôle la signature et les claims configurés tels que exp ; les jetons expirés sont rejetés"
    ],
    "correctIndex": 3,
    "explanation": "verify/le middleware jwt imposent exp (et d'autres vérifications configurées) ; les jetons expirés/invalides sont rejetés avec un 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Que reçoit et renvoie le callback verify de bearerAuth ?",
    "options": [
      "Uniquement un hash de mot de passe",
      "Le corps complet de la Request",
      "Il reçoit le jeton extrait (et le Context) ; renvoyer true autorise, false donne 401",
      "Un secret JWT"
    ],
    "correctIndex": 2,
    "explanation": "Le callback décide de la validité, ce qui permet des vérifications BD/session au-delà d'une simple comparaison de jeton partagé.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Quel statut bearerAuth/basicAuth en échec renvoie-t-il typiquement ?",
    "options": [
      "403 Forbidden toujours",
      "401 Unauthorized (avec WWW-Authenticate le cas échéant)",
      "500 Server Error",
      "302 Redirect"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware d'auth rejette les requêtes non authentifiées avec 401 ; les échecs d'autorisation sont une préoccupation distincte (403).",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "En quoi l'authentification diffère-t-elle de l'autorisation dans une API Hono ?",
    "options": [
      "L'authentification vérifie l'identité ; l'autorisation (souvent logique de handler/middleware) décide des actions permises",
      "Elles sont identiques dans Hono",
      "L'autorisation est faite par CORS",
      "L'authentification définit uniquement des cookies"
    ],
    "correctIndex": 0,
    "explanation": "Vérifiez d'abord qui est l'appelant (auth), puis contrôlez rôles/permissions par route (authz) dans votre propre logique.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Qu'accepte l'option origin de cors() ?",
    "options": [
      "Seul '*' est autorisé",
      "Un secret JWT",
      "Un chemin de fichier",
      "Une chaîne, un tableau d'origines, ou une fonction décidant de l'origine/des origines autorisées par requête"
    ],
    "correctIndex": 3,
    "explanation": "Des options d'origine flexibles permettent aux applications de refléter des origines de confiance, surtout lorsque les identifiants sont activés.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Quels en-têtes une réponse preflight CORS doit-elle contenir ?",
    "options": [
      "Uniquement Set-Cookie",
      "Server-Timing",
      "Access-Control-Allow-Origin/Methods/Headers (et credentials/max-age lorsque configurés)",
      "ETag"
    ],
    "correctIndex": 2,
    "explanation": "Les réponses preflight indiquent au navigateur quelles formes de requêtes cross-origin sont permises.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "request-and-response"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "De quoi la protection csrf se préoccupe-t-elle en relation avec les cookies ?",
    "options": [
      "Compresser les formulaires HTML",
      "Veiller à ce que les requêtes authentifiées par cookie qui modifient l'état portent un jeton/un contrôle d'origine que les attaquants ne peuvent pas forger",
      "Signer des JWT",
      "Définir automatiquement SameSite=None"
    ],
    "correctIndex": 1,
    "explanation": "Les sessions par cookie ont besoin de défenses CSRF (jetons et/ou contrôles SameSite/origine) car les navigateurs attachent les cookies automatiquement.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Que fait le middleware prettyJSON ?",
    "options": [
      "Formate joliment les réponses JSON avec indentation pour la lisibilité humaine",
      "Minifie le JSON agressivement",
      "Valide des schémas",
      "Définit des en-têtes sécurisés"
    ],
    "correctIndex": 0,
    "explanation": "prettyJSON() opte pour des réponses JSON indentées, pratique en développement.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "De quoi le middleware/helper language se préoccupe-t-il ?",
    "options": [
      "Traduire les chemins de routes",
      "Détecter des langages de programmation dans les fichiers",
      "Les locales JWT",
      "Détecter la langue préférée depuis les en-têtes/cookies pour la localisation"
    ],
    "correctIndex": 3,
    "explanation": "Les helpers d'écosystème Hono peuvent négocier la langue pour que les handlers/apps localisent les réponses.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Comment Deno sert-il idiomatiquement une app Hono ?",
    "options": [
      "Via @hono/node-server requis",
      "Uniquement via Express",
      "Avec Deno.serve(app.fetch) ou l'app exportée comme handler fetch pour Deno.serve",
      "Deno ne peut pas exécuter Hono"
    ],
    "correctIndex": 2,
    "explanation": "Deno implémente les API fetch, donc son serveur intégré accepte directement le handler fetch de Hono.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Comment Bun sert-il idiomatiquement une app Hono ?",
    "options": [
      "Uniquement via l'adaptateur Node",
      "En exportant l'app/handler fetch vers Bun.serve (ou l'intégration serveur HTTP de Bun)",
      "Bun n'a pas de serveur HTTP",
      "Doit utiliser Cloudflare wrangler"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve accepte une fonction fetch, ce qui correspond à la forme du handler Web Standards de Hono.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Quelle histoire d'adaptateurs couvre les déploiements de type AWS Lambda / Vercel ?",
    "options": [
      "Des adaptateurs officiels/communautaires traduisent les événements de plateforme en Request/Response fetch pour la même app",
      "Hono ne fonctionne que sur Workers",
      "Chaque plateforme nécessite des handlers réécrits",
      "Lambda nécessite Express"
    ],
    "correctIndex": 0,
    "explanation": "Les adaptateurs (hono/aws-lambda, helpers vercel, etc.) font le pont entre les formats d'événements tandis que les handlers restent basés sur fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Qu'aide streamText à construire par rapport à stream ?",
    "options": [
      "Uniquement des téléchargements de fichiers binaires",
      "Des trames WebSocket",
      "Des réponses JSON",
      "Des réponses en morceaux de texte avec une API writeText plus simple par-dessus un ReadableStream"
    ],
    "correctIndex": 3,
    "explanation": "streamText(c, executor) est un wrapper de commodité pour les réponses en streaming orientées texte.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Pourquoi ajouter un heartbeat aux flux SSE longue durée ?",
    "options": [
      "Pour signer les événements",
      "Pour compresser les événements",
      "Pour éviter que les proxys/clients ne mettent fin aux connexions inactives et pour détecter les pairs morts",
      "Pour authentifier les clients"
    ],
    "correctIndex": 2,
    "explanation": "Des commentaires/événements SSE périodiques maintiennent les connexions vivantes à travers les intermédiaires et signalent les déconnexions.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Comment les handlers doivent-ils nettoyer les abonnés SSE/flux à la déconnexion ?",
    "options": [
      "Les flux se nettoient seuls dans tous les runtimes",
      "Écouter abort/onAbort (ou onAbort du flux) pour arrêter les minuteurs et se désabonner des workers",
      "Lever une erreur est le mécanisme de nettoyage",
      "Redémarrer l'app par client"
    ],
    "correctIndex": 1,
    "explanation": "Les helpers de flux exposent des signaux d'abandon pour que les générateurs se désabonnent et effacent les intervalles lorsque les clients partent.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Que met en cache typiquement le middleware cache (intégré) ?",
    "options": [
      "Des réponses pour des requêtes cacheables selon son cacheName/ses directives, souvent avec le stockage Cache API",
      "Uniquement les corps de requêtes",
      "Les définitions de routes",
      "Les secrets JWT"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware cache exploite le stockage cache du runtime pour des réponses GET répétables dans les environnements pris en charge.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quel est un risque de compresser des réponses déjà compressées ou minuscules ?",
    "options": [
      "La compression réduit toujours la taille",
      "Les petits corps gonflent sans limite",
      "La compression casse HTTP",
      "Surcharge CPU et possible expansion avec peu de bénéfice ; les middlewares/runtimes ont des seuils/conditions"
    ],
    "correctIndex": 3,
    "explanation": "La compression échange du CPU contre des octets ; les encodeurs ignorent typiquement les corps très petits/déjà encodés.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Comment etag aide-t-il à économiser de la bande passante sur des GET répétés ?",
    "options": [
      "Il hache des mots de passe",
      "Il définit des cookies",
      "Les clients renvoient If-None-Match ; les ressources inchangées renvoient 304 sans corps",
      "Il signe des URL"
    ],
    "correctIndex": 2,
    "explanation": "Les ETag permettent aux caches/proxys de revalider à moindre coût au lieu de transférer la représentation complète.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Que font les helpers de type serveStatic fournis par les adaptateurs ?",
    "options": [
      "Compiler des routes TypeScript",
      "Servir des fichiers depuis le système de fichiers/stockage blob de la plateforme avec les bons types de contenu",
      "Valider des schémas JSON",
      "Gérer des sessions JWT"
    ],
    "correctIndex": 1,
    "explanation": "Les helpers statiques d'adaptateur associent les URL aux assets de la plateforme, contrairement à la configuration des assets Workers dans certains déploiements.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes",
      "ecosystem"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Quelle est la différence principale entre app.fetch et app.request ?",
    "options": [
      "app.fetch est le point d'entrée runtime ; app.request est une commodité pour les tests qui construit une Request pour vous",
      "app.request ouvre un port TCP",
      "app.fetch ne fonctionne que dans les navigateurs",
      "Ce sont des API sans rapport"
    ],
    "correctIndex": 0,
    "explanation": "Les deux dispatchent dans le processus ; app.request accepte une syntaxe sucre chemin/init et un env optionnel pour les tests.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "handlers"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Comment passe-t-on des en-têtes personnalisés dans un appel app.request ?",
    "options": [
      "Comme troisième chaîne positionnelle",
      "Uniquement via de vraies sockets",
      "Via c.set avant le dispatch",
      "Via l'argument init, par ex. app.request('/x', { headers: { Authorization: 'Bearer t' } })"
    ],
    "correctIndex": 3,
    "explanation": "app.request reflète l'init de fetch, donc en-têtes/méthode/corps sont fournis comme dans un appel fetch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "authentication"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Quel est le prérequis de typage de testClient, répété pour insistance ?",
    "options": [
      "Les routes doivent être dans des fichiers séparés",
      "Un serveur en cours d'exécution est requis",
      "Des routes définies par chaînage sur l'instance Hono pour que typeof se propage dans le client de test",
      "Aucun chaînage n'est nécessaire si les tests sont en JS"
    ],
    "correctIndex": 2,
    "explanation": "testClient (comme hc) infère à partir des définitions chaînées ; les routes enregistrées séparément perdent une partie de l'inférence.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Que permet la personnalisation cause/message d'une HTTPException dans onError ?",
    "options": [
      "Des réessais automatiques",
      "Journaliser la cause racine tout en renvoyant un message/statut client sûr",
      "Supprimer des cookies",
      "Régénérer des routes"
    ],
    "correctIndex": 1,
    "explanation": "Les exceptions peuvent porter une cause pour l'observabilité ; onError décide de ce que voient les clients.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Comment un handler doit-il signaler idiomatiquement 'ressource introuvable' en dehors d'un retour JSON 404 ?",
    "options": [
      "Renvoyer c.json(..., 404) pour le contrôle de la forme RPC, ou lever HTTPException(404) gérée de façon cohérente",
      "Renvoyer c.text('') avec 200",
      "Appeler next() à répétition",
      "Rediriger toujours vers /404"
    ],
    "correctIndex": 0,
    "explanation": "Les deux styles fonctionnent ; les 404 explicites via c.json s'intègrent proprement avec l'affinage du client RPC.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Quelle validation de cible form est utile pour les soumissions multipart/urlencoded ?",
    "options": [
      "La cible query pour les corps",
      "La cible param pour les fichiers",
      "La cible header",
      "validator('form', ...) / zValidator('form', ...) lisant les champs de formulaire via c.req.valid('form')"
    ],
    "correctIndex": 3,
    "explanation": "Les cibles form parsent les champs soumis distinctement des chaînes de requête et des corps JSON.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Comment un client hc peut-il envoyer des en-têtes d'auth par appel ?",
    "options": [
      "L'auth ne peut être définie qu'en modifiant le code serveur",
      "hc injecte automatiquement des cookies",
      "Passer les options fetch/les en-têtes lors de la construction de hc ou dans les options par requête prises en charge par le client",
      "Les en-têtes font partie du runtime AppType"
    ],
    "correctIndex": 2,
    "explanation": "hc est basé sur fetch ; les appelants fournissent les en-têtes via ses options, tout comme avec fetch.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Que personnalise la forme Bindings du générique Env ?",
    "options": [
      "Les chemins de routes",
      "Le type de c.env (secrets, KV, DB, objets durables...) injecté par le runtime",
      "Le JSON de réponse",
      "L'ordre des middlewares"
    ],
    "correctIndex": 1,
    "explanation": "Le typage Bindings rend les services de plateforme découvrables et vérifiés dans les handlers.",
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
    "question": "Un handler peut-il être async et renvoyer une réponse en streaming ?",
    "options": [
      "Oui, de nombreux helpers de streaming sont des exécuteurs async qui produisent immédiatement une Response",
      "Non, les flux doivent être synchrones",
      "Les handlers async ne peuvent pas renvoyer de Response",
      "Le streaming interdit les middlewares"
    ],
    "correctIndex": 0,
    "explanation": "Les exécuteurs async s'exécutent pendant que le corps de la Response est diffusé au client.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "handlers",
      "streaming"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Que prend conceptuellement en charge la syntaxe stricte des motifs de routage pour les segments regex ?",
    "options": [
      "Des motifs SQL LIKE",
      "Glob uniquement",
      "Des motifs de chaîne de requête",
      "Des params contraints tels que /posts/:id{\\d+} correspondant uniquement lorsque le segment correspond au motif"
    ],
    "correctIndex": 3,
    "explanation": "Les motifs de routes Hono peuvent contraindre les paramètres (prise en charge dépendante du routeur), SmartRouter aidant à couvrir les fonctionnalités.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Comment TypeScript infère-t-il les noms de params de chemin pour c.req.param ?",
    "options": [
      "Les params sont toujours indexés par chaîne",
      "Les noms viennent des commentaires du handler",
      "Les noms littéraux de params issus du motif de chemin enregistré se propagent dans les complétions/types de param()",
      "L'inférence nécessite un fichier de schéma"
    ],
    "correctIndex": 2,
    "explanation": "Les génériques de Hono extraient les segments ':name' pour que param('name') soit vérifié par rapport au motif de route.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Que renvoie typiquement createFactory<App>() de hono/factory ?",
    "options": [
      "Un nouveau serveur HTTP",
      "Des helpers createMiddleware/createHandlers pré-liés partageant les génériques de l'app",
      "Une implémentation de routeur",
      "Un signataire JWT"
    ],
    "correctIndex": 1,
    "explanation": "Les factories permettent aux bibliothèques/auteurs d'exporter des middlewares/handlers typés cohérents avec l'Env d'une app.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Étant donné : app.get('/echo/:word', (c) => c.text(c.req.param('word'))); GET /echo/hono renvoie ?",
    "options": [
      "Corps 'hono' statut 200",
      "Corps 'echo'",
      "JSON {\"word\":\"hono\"}",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "param('word') capture le segment dans une réponse texte.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Étant donné : const { word } = c.req.param(); pour la route /echo/:word/:n, GET /echo/a/3. L'objet est ?",
    "options": [
      "{\"word\":\"a\"} uniquement",
      "['a','3']",
      "undefined sans clés",
      "{\"word\":\"a\",\"n\":\"3\"}"
    ],
    "correctIndex": 3,
    "explanation": "param() sans argument renvoie tous les params capturés sous forme d'objet.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Étant donné un middleware qui définit un en-tête avant next() et un handler qui renvoie c.redirect('/x'). En-tête prédéfini ?",
    "options": [
      "Ignoré car redirect construit une réponse neuve ignorant le contexte",
      "Ajouté à la requête à la place",
      "Toujours appliqué à la réponse de redirection sauf s'il est remplacé",
      "Provoque un Location en double"
    ],
    "correctIndex": 2,
    "explanation": "Les en-têtes prédéfinis dans le Context fusionnent dans les réponses des helpers, y compris les redirections.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Étant donné : app.use(async (c,next)=>{ await next(); if (c.res.status===200) c.res.headers.append('X-Good','1') }). Handler 404 via c.json(...,404). X-Good ?",
    "options": [
      "Présent car next() s'est terminé",
      "Absent car le statut n'est pas 200",
      "Remplace le statut par 200",
      "Présent sur la requête"
    ],
    "correctIndex": 1,
    "explanation": "La logique post-next() peut brancher sur le statut final de c.res.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Étant donné : le handler renvoie next() après qu'un middleware amont a déjà répondu ? En fait, le middleware amont a déjà renvoyé un court-circuit. Le handler s'exécute ?",
    "options": [
      "Non, le court-circuit empêche les handlers en aval",
      "Oui, next() dans le handler y rentre à nouveau",
      "Uniquement si le handler est GET",
      "Deux fois"
    ],
    "correctIndex": 0,
    "explanation": "Dès qu'un middleware amont renvoie une Response sans next(), l'aval ne s'exécute jamais.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Étant donné la route '/items/:id{[0-9]+}' (contrainte regex, sur un routeur qui la prend en charge), requête /items/abc. Résultat ?",
    "options": [
      "Correspondance avec id='abc'",
      "Correspondance avec id undefined",
      "500 erreur de motif",
      "Aucune correspondance (repli sur 404/autres routes) car 'abc' viole le motif"
    ],
    "correctIndex": 3,
    "explanation": "Les motifs contraints doivent satisfaire la contrainte du segment pour correspondre.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Étant donné une situation de repli SmartRouter : une fonctionnalité de motif non prise en charge initialement par RegExpRouter. SmartRouter ?",
    "options": [
      "Rejette l'app au démarrage",
      "Retire silencieusement la contrainte",
      "Sélectionne un routeur prenant en charge le motif (par ex. LinearRouter) pour que les routes fonctionnent",
      "Plante toujours"
    ],
    "correctIndex": 2,
    "explanation": "SmartRouter essaie différents routeurs pour que tous les motifs pris en charge restent utilisables.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Étant donné : app.get('/dup', h1); app.get('/dup', h2); h1 appelle await next() et ne renvoie rien d'autre. Handler qui sert ?",
    "options": [
      "La réponse undefined de h1 est envoyée",
      "h2 s'exécute après que h1 cède via next(), sa réponse l'emporte",
      "Les deux corps sont concaténés",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Appeler next() depuis un handler continue vers le handler correspondant suivant.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Étant donné un handler async qui attend un appel BD puis fait c.json(data). Les requêtes concurrentes partagent-elles les variables du Context ?",
    "options": [
      "Non, chaque requête a son propre Context/ses propres variables",
      "Oui, c.var est global",
      "Uniquement si un middleware les définit",
      "Async fusionne les contextes"
    ],
    "correctIndex": 0,
    "explanation": "Les contextes sont par requête, donc des await concurrents ne peuvent pas contaminer les variables entre eux.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Étant donné c.set('n', 1) requête A, le handler de la requête B lit c.get('n') sans l'avoir défini. Résultat ?",
    "options": [
      "1 fuité depuis A",
      "Lève une erreur",
      "La chaîne 'n'",
      "undefined pour B (stockage limité à la requête)"
    ],
    "correctIndex": 3,
    "explanation": "Les variables vivent uniquement sur le Context par requête.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Étant donné la casse d'en-tête : le client envoie 'x-custom: v', le handler fait c.req.header('X-Custom'). Résultat ?",
    "options": [
      "undefined car la casse doit correspondre exactement",
      "Erreur",
      "'v' (les noms d'en-têtes ne distinguent pas la casse)",
      "Objet des en-têtes"
    ],
    "correctIndex": 2,
    "explanation": "Les Headers Fetch normalisent les noms sans tenir compte de la casse.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Étant donné c.req.header('Missing') absent. Résultat ?",
    "options": [
      "Chaîne vide '' garantie",
      "undefined",
      "null",
      "Lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les en-têtes absents se lisent comme undefined via HonoRequest.header.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Étant donné un POST dont le corps est consommé par await c.req.json() dans un middleware, le handler fait aussi await c.req.json(). À quoi s'attendre ?",
    "options": [
      "La seconde lecture échoue probablement/est vide car les flux se consomment une fois ; mettez en cache/validez à la place",
      "Les deux obtiennent automatiquement des copies parsées fraîches",
      "Hono clone toujours les corps par défaut",
      "Le handler obtient une copie query"
    ],
    "correctIndex": 0,
    "explanation": "Les corps de requêtes sont des flux à consommation unique ; les validateurs/middlewares doivent stocker les résultats parsés.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Étant donné zValidator('json', schema) avant un await c.req.json() manuel dans le handler. Quelle lecture de handler est recommandée ?",
    "options": [
      "c.req.json() à nouveau (toujours sûr)",
      "c.req.raw.text() à nouveau",
      "c.env.body",
      "Le résultat typé c.req.valid('json') plutôt que de reparser"
    ],
    "correctIndex": 3,
    "explanation": "Les validateurs stockent l'entrée parsée ; valid() évite de relire des flux consommés.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Étant donné validator('header', (v,c)=> v['x-token'] ? v : c.json({error:'no token'},401)). En-tête manquant, résultat ?",
    "options": [
      "200 avec des en-têtes vides",
      "Le handler s'exécute avec undefined",
      "401 JSON du validateur ; handler ignoré",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Les validateurs manuels ciblant les en-têtes bloquent les handlers comme les autres cibles.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "authentication"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Étant donné un validateur ciblant cookie qui vérifie la présence d'un cookie de session. c.req.valid('cookie') contient ?",
    "options": [
      "Les en-têtes Set-Cookie de la réponse",
      "L'objet des cookies parsés pour le handler après validation",
      "Les paramètres de requête (query)",
      "Le payload JWT automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Les validateurs cookie parsent l'en-tête Cookie en valeur cible.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Étant donné le schéma z.object({ age: z.number().int() }) pour query ?age=30 sans coerce. Validation ?",
    "options": [
      "Échoue (les valeurs query sont des chaînes) sauf si le schéma applique une coercition/un parsing",
      "Passe avec un nombre automatiquement",
      "Passe avec une chaîne typée comme nombre (dangereux)",
      "Ignorée pour query"
    ],
    "correctIndex": 0,
    "explanation": "Les chaînes de requête arrivent sous forme de chaînes ; utilisez z.coerce.number() lorsque des nombres sont visés.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Étant donné un validateur Standard Schema de Valibot utilisé via le helper validator de Hono. Motif de lecture par le handler ?",
    "options": [
      "Une nouvelle API par bibliothèque",
      "c.req.parse() spécifique à valibot",
      "Aucun typage",
      "Le même motif c.req.valid(target) que les autres validateurs"
    ],
    "correctIndex": 3,
    "explanation": "L'uniformité Standard Schema signifie un seul motif d'intégration côté Hono.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "ecosystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Étant donné un client hc POST avec { json: { name: 123 } } alors que le schéma attend une chaîne name. Résultat à la compilation ?",
    "options": [
      "L'exécution convertit silencieusement en chaîne",
      "Le client envoie plutôt une query",
      "Erreur de type sur l'appel client (et le serveur renverrait 400 si contourné)",
      "Aucune vérification nulle part"
    ],
    "correctIndex": 2,
    "explanation": "L'inférence RPC vérifie les types d'argument par rapport au schéma à la compilation.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "validators"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Étant donné un appel GET client hc avec param : client.users[':id'].$get({ param: { id: '5' } }) cible conceptuellement ?",
    "options": [
      "GET /users/:id littéral",
      "GET /users/5 (param de chemin substitué)",
      "Query ?id=5",
      "Corps JSON {id:'5'}"
    ],
    "correctIndex": 1,
    "explanation": "Les clients RPC encodent les arguments param dans les segments de chemin de l'URL.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Étant donné que le handler serveur renvoie uniquement c.json({ id: '1' }, 201). Branche de succès typée hc pour 200 ?",
    "options": [
      "Aucune forme de succès 200 ; l'inférence spécialise la réponse 201",
      "Une forme 200 existe par défaut",
      "201 traité comme erreur (sémantique ok=false mise à part)",
      "Le type de succès est any"
    ],
    "correctIndex": 0,
    "explanation": "Les retours c.json spécifiques au statut alimentent le typage discriminé des réponses de hc.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Étant donné un tsconfig client monorepo strict:false alors que le serveur est en strict:true. Impact sur les conseils RPC ?",
    "options": [
      "Aucun effet du tout",
      "Le serveur à l'exécution rejette le client",
      "Les types deviennent any en toute sécurité intentionnelle",
      "L'inférence de types peut se dégrader/ne pas correspondre ; strict des deux côtés est recommandé"
    ],
    "correctIndex": 3,
    "explanation": "Des différences de strictness affaiblissent l'inférence littérale entre packages.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Étant donné import type { AppType } from '../../server' dans un build de bundle client. Le code handler serveur est-il inclus ?",
    "options": [
      "Oui, tout le serveur est bundlé",
      "Seules les routes sont bundlées",
      "Non, les imports type-only sont effacés à la compilation",
      "Les validateurs s'exécutent côté client depuis l'import"
    ],
    "correctIndex": 2,
    "explanation": "import type ne transporte aucun payload runtime dans les bundles client.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Étant donné app.request('/protected', { headers: { Authorization: 'Bearer good' } }) avec le middleware jwt attendant un secret HS256 via env en test. La configuration nécessite ?",
    "options": [
      "Le vrai secret de production automatique",
      "Passer le secret dans l'env simulé (3e argument) ou configurer le middleware avec un secret de test pour que la vérification réussisse",
      "Un serveur en écoute",
      "La signature du jeton dans le handler"
    ],
    "correctIndex": 1,
    "explanation": "Les tests doivent injecter des secrets déterministes via les options env/middleware.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "jwt"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Étant donné qu'un test vérifie (await app.request('/x')).status === 201 pour une route de création. Un Content-Type manquant sur un POST JSON dans ce test provoque probablement ?",
    "options": [
      "400/échec de validation au lieu de 201, ce qui révèle un bogue de configuration du test",
      "201 quand même car le parsing ignore le type de contenu",
      "500 crash du runner",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Le parsing ciblant json nécessite le bon en-tête dans les tests comme dans les vrais appels fetch.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Étant donné qu'un appel testClient renvoie res avec ok false pour un 422. Manière typée de lire l'erreur ?",
    "options": [
      "await res.json() typé comme succès toujours",
      "Supposer une erreur levée",
      "Lire c.var",
      "Brancher sur res.ok/status puis lire le JSON d'erreur typé par les types de retour du serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les types union RPC séparent les réponses de succès/d'erreur pour un affinage sûr.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Étant donné un faux env passé à app.request qui n'a pas le binding KV attendu par le handler (c.env.KV.get). Handler ?",
    "options": [
      "Hono crée automatiquement KV",
      "Renvoie une chaîne vide",
      "Lève TypeError interceptée par onError/500 sauf si le test fournit un binding factice",
      "Ignore le handler"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers supposent que les bindings existent ; les tests doivent simuler la forme d'env utilisée.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Étant donné le handler d'erreur : app.onError((err,c)=> c.json({ message: err.message }, 500)). Le handler lève HTTPException(400,'bad input') — que fait le handler personnalisé de façon inconditionnelle ?",
    "options": [
      "Le statut d'HTTPException est toujours préservé à travers le handler personnalisé",
      "Force une forme 500 sauf si le handler distingue HTTPException (respecte err.status)",
      "Le handler personnalisé est contourné pour HTTPException",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Un onError personnalisé doit honorer HTTPException elle-même, par ex. getResponse()/status, sinon il masque la sémantique 4xx.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Étant donné onError : (err,c)=> err.getResponse() pour HTTPException(403,{message:'No'}). Le client reçoit ?",
    "options": [
      "403 réponse définie par l'exception",
      "500 générique",
      "200 écho",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "getResponse rend le statut/corps/les en-têtes propres à l'exception.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Étant donné un Error simple levé ('db down') avec la gestion par défaut (sans onError). Le client voit ?",
    "options": [
      "Le message d'erreur en 200",
      "404",
      "HTML avec trace de pile",
      "Réponse 500 (les détails ne sont pas renvoyés en écho par défaut en sécurité)"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs non gérées deviennent des 500 génériques en dehors des handlers d'erreur personnalisés.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Étant donné que notFound renvoie c.json({error:'missing'},404) et que le client RPC touche une route inconnue. Le client reçoit ?",
    "options": [
      "Erreur de compilation à l'exécution",
      "TypeError levée",
      "404 JSON lisible via la réponse (absence de route à la compilation mise à part)",
      "Redirection"
    ],
    "correctIndex": 2,
    "explanation": "Les URL inconnues sont des résultats HTTP à l'exécution même avec des clients typés.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "rpc-client"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Étant donné un preflight CORS OPTIONS avec Access-Control-Request-Method: POST et cors() enregistré mais sans route app.options. Pris en charge par ?",
    "options": [
      "404 car aucune route OPTIONS",
      "Le middleware CORS qui court-circuite le preflight avant le routage",
      "Le handler POST s'exécute",
      "Le handler pour GET s'exécute"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware CORS répond lui-même aux preflights pour les origines configurées.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Étant donné cors({ origin: ['https://a.example','https://b.example'] }) requête depuis b.example. Allow-Origin ?",
    "options": [
      "https://b.example reflété si autorisé",
      "'*' toujours",
      "Première entrée du tableau quelle que soit l'origine de la requête",
      "Absent"
    ],
    "correctIndex": 0,
    "explanation": "Les origines en tableau reflètent l'origine de requête correspondante.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Étant donné secureHeaders({ contentSecurityPolicy: \"default-src 'self'\" }). L'en-tête CSP de la réponse est ?",
    "options": [
      "Aucun CSP car l'option désactive tout",
      "Deux en-têtes CSP contradictoires toujours envoyés",
      "Set-Cookie",
      "La valeur CSP configurée (remplaçant/fusionnant le bundle par défaut)"
    ],
    "correctIndex": 3,
    "explanation": "Les options par en-tête personnalisent le bundle d'en-têtes sécurisés par défaut.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/secure-headers",
    "topics": [
      "cors",
      "middleware"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Étant donné une requête avec Authorization Basic base64('user:wrong') vers basicAuth attendant le mot de passe correct. Résultat ?",
    "options": [
      "200",
      "403 avec payload",
      "401 (callback verify false)",
      "Verrouillage permanent"
    ],
    "correctIndex": 2,
    "explanation": "L'auth Basic rejette les identifiants incompatibles sans état, requête par requête.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Étant donné un jeton bearer uniquement dans un en-tête personnalisé non-Authorization. bearerAuth lit par défaut ?",
    "options": [
      "Tout en-tête contenant le jeton",
      "Authorization: Bearer par défaut, donc l'en-tête personnalisé seul échoue sauf configuration contraire",
      "Cookie automatiquement",
      "Jeton en query"
    ],
    "correctIndex": 1,
    "explanation": "Les conventions Bearer sont centrées sur l'en-tête Authorization.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Étant donné jwt({ secret, alg: 'HS256' }) mais un jeton signé RS256 avec une clé privée. Vérification ?",
    "options": [
      "Échoue aux contrôles d'algorithme/signature ; n'acceptez pas la confusion d'algorithme",
      "Passe car le secret vérifie tout algorithme",
      "Met à jour automatiquement en RS256",
      "Le handler reçoit quand même le payload"
    ],
    "correctIndex": 0,
    "explanation": "Épingler alg empêche l'acceptation par confusion d'algorithme.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Étant donné un handler login qui signe un jeton res puis le client le stocke dans un cookie httpOnly via setCookie. La configuration jwt cookie ultérieure lit ?",
    "options": [
      "La chaîne de requête toujours",
      "LocalStorage sur le serveur",
      "c.env cookie",
      "Le jeton du cookie nommé vérifié par le middleware jwt lorsque l'option cookie est définie"
    ],
    "correctIndex": 3,
    "explanation": "Les flux JWT par cookie combinent setCookie au login avec la vérification jwt par cookie.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Étant donné un cookie de session défini sans httpOnly. Risque ?",
    "options": [
      "Le cookie n'est jamais envoyé par les navigateurs",
      "Le serveur ne peut pas le parser",
      "JavaScript/XSS peut lire le cookie, ce qui affaiblit la résistance au vol de session",
      "Il devient silencieusement un JWT"
    ],
    "correctIndex": 2,
    "explanation": "httpOnly empêche l'accès par script aux cookies de session, en défense en profondeur.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Étant donné un cookie de session SameSite=Strict sur un callback POST cross-site top-level. Comportement du navigateur ?",
    "options": [
      "Envoyé toujours",
      "Cookie retenu sur un POST cross-site, les flux qui en ont besoin doivent être conçus en conséquence",
      "Bloqué par le serveur Hono",
      "Converti en Bearer"
    ],
    "correctIndex": 1,
    "explanation": "SameSite régit l'envoi par le navigateur, un levier clé de conception CSRF/session.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Étant donné un handler de flux qui écrit lentement des morceaux alors que le middleware logger est enregistré en premier. Durée du logger ?",
    "options": [
      "Reflète le timing de la réponse en streaming terminée (sémantique d'enveloppement)",
      "Journalise avant le premier morceau uniquement avec 200 garanti",
      "Ignore les routes en streaming",
      "Journalise chaque morceau séparément par défaut"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware externe mesure jusqu'à la fin de la réponse en aval.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Étant donné une réponse ReadableStream renvoyée directement (new Response(stream)) depuis un handler sans helpers. Modifications d'en-tête post-next() du middleware ?",
    "options": [
      "Impossible dès que le corps est un flux",
      "Nécessite de renvoyer c.text à la place",
      "En-têtes figés au retour du handler avant la reprise du middleware",
      "Toujours possible via c.res.headers.append après next() dans le middleware amont"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware reprend après que l'aval a renvoyé l'objet Response, corps en flux ou non.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "middleware"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Étant donné qu'un client fetch se déconnecte au milieu d'un SSE. L'exécuteur serveur qui attend un long queue.pop() doit ?",
    "options": [
      "Continuer à dépiler indéfiniment",
      "Appeler process.exit",
      "Faire une course avec le signal d'abandon pour sortir et se désabonner au lieu de rester bloqué indéfiniment",
      "Lever HTTPException vers le client"
    ],
    "correctIndex": 2,
    "explanation": "Les producteurs sensibles à l'abandon nettoient les abonnements à la déconnexion.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Étant donné new Hono().get('/a', ...).get('/b', ...) assigné à const app SANS export type. hc<typeof app> base '/api'. Chemins d'appel ?",
    "options": [
      "'/a' en ignorant la base",
      "'/api/a' et '/api/b' résolus depuis la base plus les chemins de routes",
      "Racine d'origine du serveur supprimée",
      "Doubles barres obliques garanties invalides"
    ],
    "correctIndex": 1,
    "explanation": "hc joint l'URL de base aux chemins de routes à l'exécution.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Étant donné la route '/orgs/:orgId/users/:userId', les clés de l'objet param du handler sont ?",
    "options": [
      "{ orgId, userId } noms littéraux issus du motif",
      "{ org, user }",
      "{ '0':..., '1':... }",
      "Nomination de type query"
    ],
    "correctIndex": 0,
    "explanation": "Les motifs multi-params exposent chaque nom déclaré.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Étant donné app.use('*', middleware) de type enregistrement global (lorsque le motif est pris en charge). Portée ?",
    "options": [
      "Uniquement le chemin '*' littéral",
      "Uniquement les fichiers statiques",
      "Aucune route",
      "Toutes les routes (motif attrape-tout)"
    ],
    "correctIndex": 3,
    "explanation": "Un motif de middleware attrape-tout s'applique à toute l'app.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Étant donné createFactory utilisé pour exporter un handler : const { createHandlers } = createFactory<Env>(); createHandlers(...). Bénéfice ?",
    "options": [
      "Magie d'enregistrement de routes à l'exécution",
      "Validation automatique",
      "Des handlers typés par rapport à Env sans reconstruire les génériques d'app par fichier",
      "Démarrage du serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les factories centralisent le typage Env pour les modules de handlers/middlewares.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Étant donné PrettyJSON plus c.json en dev. Le corps réseau est un JSON indenté ; recommandation en production ?",
    "options": [
      "Toujours activer pretty pour les API",
      "Omettre le pretty printing pour des payloads compacts/la bande passante",
      "Il valide la sortie",
      "Il compresse"
    ],
    "correctIndex": 1,
    "explanation": "Le JSON joli est une aide à la lisibilité, pas un besoin par défaut en production.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/pretty-json",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Étant donné un helper de négociation de langue qui lit Accept-Language. Le handler localise à partir de ?",
    "options": [
      "La valeur de langue négociée/liste parsée fournie par le helper/middleware",
      "Param de chemin implicite",
      "Claim JWT toujours",
      "c.env toujours"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers de langue parsent les préférences du navigateur pour les choix de localisation.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/language",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Étant donné une confusion de configuration assets/statique Workers : export default app uniquement, aucun handler statique, GET /favicon.ico. Résultat ?",
    "options": [
      "Hono sert automatiquement ./public dans Workers",
      "Node fs lit des fichiers",
      "La route /* sert automatiquement",
      "404/notFound sauf si une intégration assets/statique Workers est configurée"
    ],
    "correctIndex": 3,
    "explanation": "La diffusion statique est spécifique à la plateforme/à l'adaptateur, pas une magie centrale de Hono dans Workers.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Lorsque /users/new et /users/:id peuvent tous deux correspondre à une requête pour /users/new, quel handler s'exécute ?",
    "options": [
      "Le handler :id, car les paramètres sont vérifiés en premier",
      "Aucun handler ; Hono lève une erreur de conflit de routage",
      "Le handler statique /users/new, car un segment littéral est plus spécifique qu'un paramètre",
      "Le handler enregistré en second, quel que soit le motif"
    ],
    "correctIndex": 2,
    "explanation": "Les routeurs préfèrent le segment statique le plus spécifique au paramètre nommé, donc /users/new l'emporte pour ce chemin exact. Le handler :id sert toujours des valeurs comme /users/42.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Que deviennent les valeurs stockées avec c.set('key', value) quand le handler se termine ?",
    "options": [
      "Elles persistent dans une map globale pendant toute la durée du processus de l'application",
      "Elles sont abandonnées avec le Context par requête et ne sont pas partagées avec la requête suivante",
      "Elles sont écrites automatiquement dans un cookie",
      "Elles sont stockées par défaut dans l'adaptateur de session"
    ],
    "correctIndex": 1,
    "explanation": "Les variables du Context ne vivent que pendant un cycle requête/réponse. La requête suivante reçoit un Context neuf, donc c.set ne peut pas faire fuir de données entre requêtes concurrentes ou séquentielles.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Pourquoi un middleware qui n'a pas besoin du corps doit-il éviter de le lire avec await c.req.json() ou c.req.text() ?",
    "options": [
      "Lire le corps fait basculer Hono vers HTTP/2",
      "Les validateurs refusent de s'exécuter après un middleware quelconque",
      "Cela compresse automatiquement la réponse",
      "Un flux de corps de requête ne peut généralement être consommé qu'une seule fois, donc les handlers ou validateurs en aval peuvent alors voir un corps vide ou perturbé"
    ],
    "correctIndex": 3,
    "explanation": "Le corps Fetch brut est un flux à usage unique. Le consommer dans un middleware sans mise en cache peut affamer les validateurs et handlers ultérieurs qui doivent aussi analyser le corps.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "request-and-response"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Un handler Hono doit-il être une fonction async ?",
    "options": [
      "Oui, les handlers doivent toujours retourner une Promise",
      "Non, un handler synchrone retournant une Response (par exemple via c.text()) convient ; async n'est nécessaire que lorsque le handler attend quelque chose",
      "Les handlers synchrones sont rejetés par RegExpRouter",
      "Seuls les middlewares peuvent être synchrones"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers Hono reçoivent le Context et retournent une Response. Une simple fonction synchrone retournant c.json(...) ou c.text(...) est valide ; async/await sert aux handlers qui effectuent un travail asynchrone.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Comment un handler peut-il lire séparément l'URL complète de la requête et le pathname ?",
    "options": [
      "c.req.url donne l'URL complète et c.req.path donne le pathname",
      "c.req.rawPath() donne l'URL et c.req.url ne donne que la chaîne de requête",
      "Seul c.req.query() peut exposer l'URL",
      "L'URL complète n'est disponible que via c.env"
    ],
    "correctIndex": 0,
    "explanation": "HonoRequest expose url pour l'URL complète (chaîne de requête incluse) et path pour la partie pathname, ce qui est pratique pour la journalisation et les vérifications de chemin sans analyse manuelle.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Dans un hook zValidator, que vous indique la propriété success de l'argument result ?",
    "options": [
      "Si la fonction du hook a elle-même levé une exception",
      "Si l'écriture en base de données a réussi",
      "Si l'analyse du schéma a réussi, afin que vous puissiez brancher sur result.data ou result.error et retourner une réponse personnalisée",
      "Si le client est authentifié"
    ],
    "correctIndex": 2,
    "explanation": "Le hook reçoit le résultat Standard Schema : en cas de succès, vous obtenez les données analysées ; en cas d'échec, vous obtenez des erreurs que vous pouvez transformer en statut et corps personnalisés au lieu de la réponse d'échec par défaut.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "À quoi sert la méthode $url de hc sur un client RPC ?",
    "options": [
      "Elle construit l'URL de requête d'une route sans envoyer la requête, ce qui est utile pour les liens, les redirections ou le débogage",
      "Elle téléverse un fichier vers le serveur",
      "Elle supprime la route du serveur",
      "Elle retourne le document OpenAPI du serveur"
    ],
    "correctIndex": 0,
    "explanation": "$url compose le chemin typé (paramètres inclus) en une chaîne d'URL uniquement côté client. Aucun fetch n'est effectué, donc elle convient pour générer des liens ou partager une adresse canonique.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Pourquoi l'import `import type { AppType }` depuis le module serveur ne tire-t-il pas le code des handlers serveur dans un bundle client ?",
    "options": [
      "Les imports type-only sont effacés à la compilation, seule l'information de type est utilisée et aucun code serveur n'est émis",
      "Les imports appType sont chargés paresseusement depuis un CDN à l'exécution",
      "Les bundleurs intègrent toujours les imports de type en JavaScript",
      "Hono réécrit les imports de type en appels fetch"
    ],
    "correctIndex": 3,
    "explanation": "Les imports type-only existent uniquement pour le compilateur et sont effacés du JavaScript émis. Le client hc à l'exécution n'effectue que des appels fetch, donc les implémentations des handlers serveur ne sont jamais incluses dans le code client.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Quel en-tête doit accompagner une réponse 401 pour demander des identifiants Bearer ?",
    "options": [
      "WWW-Authenticate: Bearer realm=\"api\" (ou similaire), indiquant au client quel schéma d'authentification a échoué",
      "Set-Cookie forçant une nouvelle session",
      "Allow: GET, POST uniquement",
      "X-Frame-Options: DENY"
    ],
    "correctIndex": 0,
    "explanation": "Les défis 401 de style RFC incluent WWW-Authenticate afin que les clients et navigateurs connaissent le schéma attendu. Il complète le code de statut ; il n'authentifie personne à lui seul.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Pourquoi la vérification JWT doit-elle utiliser l'algorithme et le secret configurés sur le serveur plutôt que de faire confiance à l'alg nommé dans l'en-tête du token ?",
    "options": [
      "Parce que l'en-tête est du JSON encodé en base64url et donc « chiffré »",
      "Parce que les tokens ne portent jamais de champ alg",
      "La confusion d'algorithme (par exemple passer un token signé à alg none ou un conflit asymétrique/symétrique) ne doit pas permettre à un attaquant de choisir la méthode de vérification",
      "Parce que Hono ignore les signatures quand alg est absent"
    ],
    "correctIndex": 2,
    "explanation": "Le serveur décide des algorithmes qu'il accepte et vérifie la signature avec son propre secret/clé. Faire confiance à un en-tête alg contrôlé par l'attaquant est la vulnérabilité classique de confusion d'algorithme JWT.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Que contrôle l'option exposeHeaders de CORS ?",
    "options": [
      "Les en-têtes de requête que le serveur accepte",
      "Les en-têtes de réponse que les navigateurs peuvent exposer à JavaScript sur une réponse cross-origin, via Access-Control-Expose-Headers",
      "Les origines qui peuvent envoyer des cookies",
      "L'âge maximal d'une entrée de cache de preflight"
    ],
    "correctIndex": 1,
    "explanation": "Par défaut, JavaScript cross-origin ne peut lire qu'un petit ensemble d'en-têtes de réponse simples. exposeHeaders liste des noms d'en-têtes supplémentaires (comme un total de pagination personnalisé) que le navigateur peut exposer au script.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que retourne getCookie(c, 'name') quand le client n'a envoyé aucun cookie de ce nom ?",
    "options": [
      "Une chaîne vide utilisable sans danger comme id de session",
      "Lève une TypeError que onError doit gérer",
      "undefined, donc les handlers doivent traiter un cookie absent comme absent plutôt que comme une valeur vide présente",
      "La chaîne littérale 'undefined'"
    ],
    "correctIndex": 2,
    "explanation": "Les helpers de cookies retournent undefined pour un cookie absent. Le code de session doit vérifier ce cas avant de faire confiance à la valeur ou de la comparer.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Quand vous écrivez du SSE avec streamSSE, que met writeSSE({ event, id, data }) sur le fil ?",
    "options": [
      "Un corps JSON avec ces champs comme en-têtes HTTP",
      "Rien tant que le handler n'est pas retourné, puis une seule réponse JSON",
      "Des en-têtes qui terminent le flux après chaque événement",
      "Des champs SSE nommés (event:, id:, data:) formatés comme un chunk text/event-stream pour cet événement"
    ],
    "correctIndex": 3,
    "explanation": "writeSSE sérialise les champs dans le format texte server-sent-events, permettant aux clients EventSource de répartir selon le nom de l'événement et de suivre le dernier id d'événement pour la reconnexion.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "De quoi le helper serveStatic de l'adaptateur Node a-t-il besoin pour servir des fichiers ?",
    "options": [
      "Une configuration root/système de fichiers lui indiquant où vivent les fichiers, car Hono core n'a lui-même aucun accès au système de fichiers",
      "Un secret JWT dans c.env",
      "Une instance RegExpRouter",
      "La permission d'appeler app.request depuis le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "La diffusion de fichiers statiques relève de l'adaptateur : le helper Node associe les URL à des fichiers sous une racine configurée. Hono core ne fait que router ; il ne lit pas le disque lui-même.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Quel est l'intérêt des petits packages de middleware intégrés et composables de Hono (logger, cors, etag et similaires) ?",
    "options": [
      "Ils remplacent le besoin de tout code d'application",
      "Ils s'exécutent tous même s'ils ne sont jamais enregistrés",
      "Ils permettent d'activer uniquement le comportement nécessaire (bundles petits) au lieu d'importer un noyau de framework monolithique",
      "Ils sont fournis par le client RPC, pas par le serveur"
    ],
    "correctIndex": 2,
    "explanation": "Chaque helper est un petit middleware que vous enregistrez explicitement. Cela garde le noyau léger et évite de payer le coût en bundle/exécution pour des fonctionnalités qu'une application n'utilise pas.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Comment app.route('/api', subApp) joint-il les chemins quand la sous-application définit '/' ou '/items' ?",
    "options": [
      "Les chemins de la sous-application sont ajoutés sous le préfixe, avec '/' dans la sous-application servant le point de montage lui-même (/api)",
      "Le préfixe est ignoré sauf si la sous-application appelle aussi basePath",
      "Les chemins sont concaténés avec un double slash littéral",
      "Seule la route racine de la sous-application survit à la fusion"
    ],
    "correctIndex": 0,
    "explanation": "app.route monte la sous-application sous le préfixe donné : son '/' devient le chemin du préfixe et '/items' devient '/api/items'. C'est ainsi que les modules se composent sans dupliquer les préfixes.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Comment un ETag aide-t-il une requête GET répétée à économiser de la bande passante ?",
    "options": [
      "Il compresse le corps avec gzip",
      "Il stocke le corps de la réponse dans IndexedDB",
      "Le client envoie If-None-Match avec le tag stocké et le serveur peut répondre 304 Not Modified sans corps quand il correspond toujours",
      "Il définit automatiquement un Cache-Control distant dans tous les cas"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware etag appose sur la réponse un tag dérivé du corps. Sur un If-None-Match correspondant, le serveur répond 304 et évite de renvoyer le payload.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Dans Hono JSX, en quoi les balises en minuscules et les identifiants en majuscules diffèrent-ils ?",
    "options": [
      "Les noms en majuscules sont traités comme des éléments HTML et les minuscules comme des composants",
      "Les deux sont identiques ; la casse ne compte jamais en JSX",
      "Les noms en minuscules deviennent des éléments HTML intrinsèques, tandis que les identifiants en majuscules sont traités comme des composants (fonctions/rendeurs de type classe) invoqués avec des props",
      "Les noms en majuscules ne sont que des classes CSS"
    ],
    "correctIndex": 2,
    "explanation": "Comme en JSX en général, <div> est un élément intrinsèque et <Widget> est une référence de composant. Le runtime JSX de Hono transforme les deux en HTML sur le serveur lorsqu'ils sont rendus via c.html.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Dans app.request('/path', init), quel est le deuxième argument et quelle est sa méthode par défaut ?",
    "options": [
      "Une application Hono complète à fusionner ; méthode par défaut POST",
      "Un objet RequestInit ; la méthode vaut GET par défaut quand elle est omise",
      "Une valeur de cookie ; la méthode vaut DELETE par défaut",
      "Un objet d'environnement ; la méthode vaut PUT par défaut"
    ],
    "correctIndex": 1,
    "explanation": "app.request(path, init) reflète le RequestInit de fetch : vous fournissez method, headers et body selon vos besoins. Omettre complètement init effectue un GET, ce qui convient aux tests de routes simples.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Comment une HTTPException peut-elle porter un corps de Response entièrement personnalisé tout en gardant son statut ?",
    "options": [
      "Passer { res: new Response(...) } (ou une Response) lors de la construction de l'exception, afin que getResponse()/le traitement par défaut utilise cette réponse",
      "Définir c.status(500) après le lancement ; l'exception est avalée",
      "Retourner l'exception depuis un hook de validation",
      "Attacher le corps à c.env"
    ],
    "correctIndex": 0,
    "explanation": "HTTPException accepte une option res ; quand elle est présente, c'est cette Response qui est envoyée (toujours sous la gestion du statut de l'exception), ce qui permet d'envoyer des corps HTML ou structurés pour les erreurs.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que modifie new Hono().basePath('/api') sur les routes enregistrées sur cette application ?",
    "options": [
      "Il supprime le besoin des montages app.route",
      "Il préfixe les routes définies ensuite sur cette application avec /api afin que les handlers s'écrivent sans répéter le préfixe",
      "Il change le port du serveur en 8080",
      "Il ajoute automatiquement le middleware CORS"
    ],
    "correctIndex": 1,
    "explanation": "basePath définit un préfixe pour l'instance de l'application : app.get('/items') sert alors /api/items. Les grandes applications multi-modules préfèrent souvent les montages app.route, mais basePath est le raccourci par application.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Quelle est la différence entre c.req (HonoRequest) et c.req.raw ?",
    "options": [
      "c.req.raw est le corps JSON analysé ; c.req est le chemin",
      "c.req est une Response ; c.req.raw est une Request",
      "c.req.path retourne le flux brut et c.req.raw retourne les en-têtes",
      "c.req est l'enveloppe de Hono (helpers param/query/header, valid()) ; c.req.raw est l'objet Request standard sous-jacent"
    ],
    "correctIndex": 3,
    "explanation": "HonoRequest ajoute des accesseurs pratiques au-dessus de la Request Fetch. Passer à .raw vous donne la Request native (son flux de corps, clone(), signal, etc.) quand un helper ne suffit pas.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "context"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Quelle est la forme « oignon » de l'exécution des middlewares Hono ?",
    "options": [
      "Les middlewares ne s'exécutent que dans l'ordre inverse d'enregistrement",
      "Tous les middlewares s'exécutent avant le routage et aucun après",
      "Chaque middleware peut effectuer un travail avant await next(), puis les middlewares/handlers en aval s'exécutent, puis le middleware reprend pour effectuer un travail après await next()",
      "Les middlewares sont exécutés par le client, jamais par le serveur"
    ],
    "correctIndex": 2,
    "explanation": "await next() est la charnière : le code avant s'exécute à l'entrée, l'aval s'exécute ensuite, et le code après s'exécute au retour, de sorte que les middlewares ultérieurs peuvent encore décorer la réponse.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Un handler peut-il être une fonction fléchée async qui attend un appel en base de données puis retourne c.json(rows) ?",
    "options": [
      "Non, attendre dans un handler exige un callback à la place",
      "Oui ; Hono attend les promises des handlers avant de finaliser la Response, ce qui est le motif normal pour les handlers liés aux I/O",
      "Les handlers async ne s'exécutent que sur Node.js, jamais sur Workers",
      "Les handlers async doivent toujours appeler c.res.send() manuellement"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers peuvent être synchrones ou async ; Hono résout la promise retournée en une Response. Le travail en base de données et fetch dans des handlers async est l'usage standard sur tous les runtimes pris en charge.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Quand un handler doit-il lire le corps avec c.req.text() plutôt qu'avec c.req.json() ?",
    "options": [
      "Jamais ; text() sert uniquement au SSE",
      "Uniquement pour les requêtes GET sans corps",
      "text() encode le corps en base64 pour les JWT",
      "Quand le payload est du texte brut ou de type formulaire plutôt que du JSON, afin d'obtenir la chaîne brute sans erreurs d'analyse JSON"
    ],
    "correctIndex": 3,
    "explanation": "json() analyse et lève une erreur sur du non-JSON. text() retourne la chaîne décodée pour les payloads de webhooks, les posts en texte brut ou les corps que vous comptez analyser/hacher vous-même.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que retourne c.get('key') quand aucun middleware n'a défini cette clé pour cette requête ?",
    "options": [
      "undefined, signalant que la valeur n'a jamais été stockée pour cette requête",
      "La chaîne 'undefined'",
      "Une application Hono vide",
      "Il lève une erreur sauf si Variables déclare la clé"
    ],
    "correctIndex": 0,
    "explanation": "Les variables non définies se lisent undefined à l'exécution, même si le type Variables promet une forme. Les handlers doivent toujours protéger les valeurs qui dépendent de l'exécution d'un middleware antérieur.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "En quoi app.use('/api/*', mw) diffère-t-il de app.use(mw) dans Hono ?",
    "options": [
      "La forme avec chemin n'enregistre le middleware que pour les chemins correspondants, tandis que la forme nue s'applique à toutes les routes",
      "Les deux sont identiques ; les chemins sont ignorés pour les middlewares",
      "La forme avec chemin ne s'applique qu'après l'exécution du handler",
      "La forme nue enregistre le middleware comme handler de route à la place"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware limité à un chemin ne participe que lorsque le chemin de la requête correspond à son motif. app.use(mw) global s'applique à toute l'application, donc la portée est le moyen de garder l'auth ou la journalisation hors des routes publiques.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Quels arguments un handler de route terminal reçoit-il, comparé à un middleware ?",
    "options": [
      "Les handlers reçoivent (c, next) et doivent appeler next() pour terminer",
      "Les handlers ne reçoivent que le Context ; le callback next est un concept de middleware pour déléguer en aval",
      "Les handlers reçoivent la paire req/res brute de Node",
      "Les handlers ne reçoivent aucun argument et lisent un contexte global"
    ],
    "correctIndex": 1,
    "explanation": "Le travail d'un handler est de produire la Response, donc sa signature est essentiellement (c). Le middleware reçoit en plus next pour invoquer le reste de la chaîne avant ou après son propre travail.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Que retourne c.req.query() quand il est appelé sans argument ?",
    "options": [
      "La chaîne d'URL complète",
      "undefined toujours",
      "Un objet contenant tous les paramètres de requête (première valeur par clé)",
      "Une Response avec la requête en écho"
    ],
    "correctIndex": 2,
    "explanation": "Sans clé, query() retourne l'objet de requête complet analysé, pratique pour la journalisation ou la transmission. Utilisez queries(key) quand les clés répétées comptent et query(key) pour une valeur unique.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Si un schéma Zod utilise z.coerce.number() pour une valeur de requête, que voit le handler via c.req.valid('query') ?",
    "options": [
      "La chaîne d'origine, car les validateurs ne modifient jamais les valeurs",
      "Un nombre, car la coercition convertit la chaîne de requête pendant l'analyse avant que le handler la lise",
      "Il voit toujours une chaîne mais TypeScript ment sur le type",
      "La valeur est abandonnée sauf si le client envoie du JSON"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs de requête et de paramètre arrivent sous forme de chaînes ; coerce les transforme dans le schéma. Le handler lit ensuite la valeur coercée et typée via valid(), et non la chaîne brute du fil.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "typescript"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Comment le client hc mappe-t-il un nom de méthode RPC comme client.posts.$post vers un appel HTTP ?",
    "options": [
      "$post effectue un POST vers la route /posts déduite du type de l'application serveur",
      "$post envoie toujours un GET car les méthodes $ sont en lecture seule",
      "$post ouvre un WebSocket vers la route",
      "Le suffixe $ est ignoré et la méthode vient du corps JSON"
    ],
    "correctIndex": 0,
    "explanation": "Les verbes préfixés par $ reflètent les méthodes HTTP : $get, $post, $put, $delete, etc., émettent des requêtes vers les routes typées correspondantes et retournent un résultat en forme de Response.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Qu'ajoute createMiddleware<E>() de hono/factory à une simple fonction (c, next) => {} ?",
    "options": [
      "Il convertit automatiquement le middleware en handler de route",
      "Rien à l'exécution ; il type l'Env (Variables/Bindings) du middleware afin que c.get/c.set/c.env soient vérifiés",
      "Il enregistre le middleware globalement sur toutes les applications",
      "Il désactive la vérification stricte de TypeScript dans le middleware"
    ],
    "correctIndex": 1,
    "explanation": "createMiddleware est un helper de typage : vous fournissez l'Env une fois lors de la construction du middleware, et à l'intérieur le Context est correctement typé sans casts à chaque site d'utilisation.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "typescript",
      "middleware"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que reçoit le callback verify de basicAuth dans Hono ?",
    "options": [
      "L'en-tête Authorization brut et une Response",
      "Uniquement le mot de passe haché stocké en base de données",
      "Le nom d'utilisateur et le mot de passe décodés de l'identifiant Basic, plus le Context, et il retourne s'ils sont acceptés",
      "Un JWT et le secret configuré"
    ],
    "correctIndex": 2,
    "explanation": "basicAuth décode 'Basic base64(user:pass)' et délègue la décision d'acceptation/rejet à votre callback verify (username, password, c). Retourner false produit le défi 401.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Quels types de données vivent normalement dans un payload JWT géré par le middleware jwt de Hono ?",
    "options": [
      "Des claims standards comme sub, exp et iss, plus des claims personnalisés que vous avez signés, lisibles après vérification via c.get('jwtPayload')",
      "La clé de signature privée du serveur",
      "Des corps de requête chiffrés",
      "Uniquement le HMAC du mot de passe"
    ],
    "correctIndex": 0,
    "explanation": "Le payload est du JSON de claims signé (et non chiffré). Après vérification de la signature et de l'expiration par le middleware jwt, les handlers lisent des claims comme sub depuis jwtPayload.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Que contrôle l'option maxAge de CORS ?",
    "options": [
      "Pendant combien de temps les navigateurs peuvent mettre en cache le résultat du preflight (Access-Control-Max-Age) avant de redemander",
      "La taille maximale d'un corps de réponse",
      "Pendant combien de temps un JWT reste valide",
      "La durée de vie de la valeur etag"
    ],
    "correctIndex": 0,
    "explanation": "maxAge indique aux navigateurs pendant combien de temps réutiliser un preflight réussi, réduisant les allers-retours OPTIONS. Une valeur trop grande peut conserver des permissions obsolètes plus longtemps que prévu.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Quand vous expirez un cookie avec deleteCookie, pourquoi le chemin doit-il correspondre au chemin utilisé lors de sa définition ?",
    "options": [
      "Les navigateurs indexent les cookies par nom+chemin (et domaine), donc un cookie expiré avec un chemin différent peut ne pas supprimer l'original",
      "deleteCookie ignore entièrement les attributs",
      "Le chemin ne compte que pour les cookies secure",
      "Un chemin non correspondant transforme le cookie en cookie de session"
    ],
    "correctIndex": 0,
    "explanation": "La suppression fonctionne en envoyant le même cookie nom/chemin/domaine avec une date expirée. Si le chemin de déconnexion diffère du chemin de connexion, le navigateur conserve un second cookie toujours valide.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "À quoi sert le callback onAbort dans les helpers de streaming de Hono ?",
    "options": [
      "À redémarrer automatiquement le flux après une erreur",
      "À être notifié quand le client se déconnecte afin que le producteur puisse arrêter de générer des événements et se nettoyer",
      "À compresser chaque chunk avant l'envoi",
      "À définir l'intervalle de battement de cœur SSE"
    ],
    "correctIndex": 1,
    "explanation": "Les flux survivent à la réponse initiale, donc détecter la déconnexion compte : onAbort vous permet d'annuler des timers, de vous désabonner de files et d'arrêter de faire un travail que personne ne recevra.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Qu'un adaptateur doit-il fournir pour qu'un runtime non conforme aux Web Standards comme Node.js exécute une application Hono ?",
    "options": [
      "Un pont qui crée des objets Request standards à partir des requêtes natives du runtime, appelle app.fetch et écrit la Response retournée nativement",
      "Une réécriture de chaque handler en middleware Express",
      "Une implémentation du DOM du navigateur",
      "Son propre runtime JSX remplaçant hono/jsx"
    ],
    "correctIndex": 0,
    "explanation": "Les applications Hono parlent Fetch Request/Response. @hono/node-server (et les adaptateurs similaires) traduisent entre le http req/res de Node et ces objets standards, en invoquant app.fetch entre les deux.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Pourquoi bâtir sur les Web Standards rend-il la même application Hono portable entre Workers, Bun, Deno et les adaptateurs Node ?",
    "options": [
      "Parce que tous ces runtimes implémentent une gestion fetch Request/Response compatible que app.fetch consomme",
      "Parce que Hono se transpile lui-même par runtime au démarrage",
      "Parce que les handlers utilisent partout des globaux spécifiques au runtime",
      "Parce que le client RPC embarque un serveur dans chaque runtime"
    ],
    "correctIndex": 0,
    "explanation": "La portabilité vient de l'interface partagée : si un runtime peut remettre une Request à app.fetch et accepter une Response, les mêmes routes y fonctionnent. Les adaptateurs ne comblent que les manques quand un runtime n'a pas de serveur natif.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Quand une sous-application montée avec app.route a son propre middleware app.use, quelles requêtes ce middleware affecte-t-il ?",
    "options": [
      "Chaque route de toute l'application composée",
      "Uniquement les requêtes gérées par les routes de cette sous-application (sous son préfixe de montage)",
      "Uniquement les requêtes vers le chemin de montage exact sans segment final",
      "Aucune requête ; le middleware de sous-application est abandonné lors de la fusion"
    ],
    "correctIndex": 1,
    "explanation": "Le montage préserve la sous-application comme une unité : son middleware s'exécute pour ses propres routes sous le préfixe, ce qui permet à des modules comme /admin de garder leur auth localement.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "middleware"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Pourquoi le cache de réponses global est-il dangereux pour les endpoints GET authentifiés et par utilisateur ?",
    "options": [
      "Des clés de cache partagées entre utilisateurs pourraient servir la réponse privée d'un utilisateur à un autre, sauf si les réponses credentialées sont exclues ou correctement indexées",
      "Le cache désactive l'inférence TypeScript pour la route",
      "Les ETags cessent de fonctionner après le premier hit de cache",
      "Le middleware de cache déconnecte automatiquement les utilisateurs"
    ],
    "correctIndex": 0,
    "explanation": "Un cache indexé uniquement par URL ne sait pas à qui appartiennent les données stockées. Les réponses personnalisées ont besoin d'une gestion Vary/authorization ou d'aucun cache du tout.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Que fait un fragment JSX (<>...</>) dans le rendu côté serveur Hono ?",
    "options": [
      "Il crée un élément HTML <fragment> dans la sortie",
      "Il regroupe des éléments frères sans émettre d'élément enveloppe de son propre chef",
      "Il charge paresseusement les enfants côté client",
      "Il n'est valide que dans hono/jsx/dom, jamais côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les fragments permettent à un composant de retourner plusieurs frères sans inventer un div enveloppe, gardant le HTML émis propre tout en composant des layouts à partir de morceaux.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Quel avantage testClient(app) a-t-il sur des appels app.request écrits à la main pour de nombreuses routes ?",
    "options": [
      "Il démarre un vrai serveur HTTP sur un port aléatoire",
      "Il saute les middlewares de validation par conception",
      "Il fournit le même client typé de style RPC qu'en production, de sorte que les appels de test bénéficient de l'inférence route/entrée/sortie",
      "Il ne fonctionne que pour les routes GET"
    ],
    "correctIndex": 2,
    "explanation": "testClient construit un client en processus avec les types de l'application, de sorte qu'un chemin fautif ou une forme de payload erronée échoue à la compilation dans les tests comme pour les utilisateurs de hc.",
    "docUrl": "https://hono.dev/docs/helpers/testing",
    "topics": [
      "testing",
      "rpc-client"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Pourquoi un onError personnalisé doit-il généralement traiter HTTPException en cas particulier avant de tout formater en 500 ?",
    "options": [
      "HTTPException est une sous-classe d'erreur de base de données",
      "onError ne reçoit jamais d'instances HTTPException",
      "Les HTTPExceptions délibérées portent des statuts voulus (400, 403, 404...) qu'un formateur 500 global masquerait",
      "Les handlers onError personnalisés n'ont pas le droit de lire err.status"
    ],
    "correctIndex": 2,
    "explanation": "Lancer une HTTPException est un signal de contrôle de flux avec un statut choisi. Un bon onError retourne err.getResponse() pour celles-ci, et ne synthétise un 500 que pour les erreurs inattendues.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Le même motif de chemin peut-il être enregistré séparément pour GET et pour POST ?",
    "options": [
      "Oui ; les handlers sont indexés par méthode plus chemin, donc /items peut avoir des handlers GET et POST distincts",
      "Non ; Hono autorise un handler par chemin toutes méthodes confondues",
      "Uniquement via app.all, jamais avec app.get/app.post",
      "Enregistrer les deux fait remplacer le premier enregistrement par le second pour toutes les méthodes"
    ],
    "correctIndex": 0,
    "explanation": "Les tables de routage prennent en compte la méthode : une ressource expose couramment GET /items (liste) et POST /items (création) comme handlers séparés sur le même chemin.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que se passe-t-il si un middleware assigne c.res = someResponse après await next() ?",
    "options": [
      "L'assignation est ignorée ; la première réponse l'emporte toujours",
      "Elle remplace la réponse en aval, de sorte que le middleware externe peut réécrire le statut, les en-têtes ou le corps avant d'atteindre le client",
      "Il lève une erreur sauf si l'application utilise contextStorage",
      "Elle envoie une seconde réponse en parallèle"
    ],
    "correctIndex": 1,
    "explanation": "c.res est assignable : le middleware au retour peut échanger ou augmenter la Response produite. Ajouter des en-têtes la mute ; assigner une nouvelle Response la remplace entièrement.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Si un middleware interne retourne une Response sans appeler next(), que s'exécute-t-il encore ?",
    "options": [
      "Le handler correspondant s'exécute quand même après lui",
      "Les middlewares en aval et le handler ne s'exécutent pas, mais le middleware externe qui a déjà fait await next() reprend ensuite et peut décorer cette réponse",
      "Le handler s'exécute mais sa réponse est silencieusement abandonnée seulement parfois",
      "Tout le middleware restant est sauté et la réponse est envoyée immédiatement en contournant entièrement le middleware externe"
    ],
    "correctIndex": 1,
    "explanation": "Le court-circuit signifie que l'aval (plus proche du handler) ne s'exécute pas, mais le middleware externe qui attend déjà next() reprend ensuite et peut encore ajouter en-têtes ou logs à la réponse de court-circuit.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Un handler peut-il retourner une Response produite par un autre appel de fonction handler ?",
    "options": [
      "Non, les Responses retournées doivent venir des helpers c.json/c.text",
      "Oui, un handler n'est qu'une fonction retournant une Response, donc composer des résultats de handlers est une composition de fonctions ordinaire",
      "Uniquement si les deux handlers sont enregistrés avec app.all",
      "Retourner une Response étrangère force un statut 204"
    ],
    "correctIndex": 1,
    "explanation": "Puisque les handlers sont des fonctions (c) => Response, la délégation consiste simplement à en appeler une et à retourner son résultat. Des helpers comme c.json sont des commodités, pas les seules sources légales de Response.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que fait c.req.parseBody() pour une soumission de formulaire multipart ou urlencoded ?",
    "options": [
      "Analyse les champs du formulaire (et les fichiers) en un objet indexé par nom de champ, pour les handlers qui n'utilisent pas de validateur 'form'",
      "Resérialise le corps en JSON pour le client",
      "Ne fonctionne que sur les requêtes GET",
      "Il signe les fichiers téléversés comme un JWT"
    ],
    "correctIndex": 0,
    "explanation": "parseBody décode les soumissions de formulaire en un objet simple afin que les handlers lisent les champs sans réimplémenter l'analyse multipart ; les validateurs avec la cible 'form' sont l'alternative typée.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Quand vous validez des en-têtes avec un validateur 'header', comment le handler doit-il ensuite lire un token personnalisé ?",
    "options": [
      "Depuis c.req.valid('header')['x-token'] (les noms d'en-têtes sont normalisés pour la recherche)",
      "Uniquement depuis c.env, car les en-têtes sont retirés après validation",
      "Les validateurs suppriment les en-têtes, donc le handler doit relire c.req.header() brut et ne peut pas utiliser valid()",
      "Les valeurs d'en-têtes sont fusionnées dans le corps JSON à la place"
    ],
    "correctIndex": 0,
    "explanation": "La cible header collecte les en-têtes de la requête en un objet ; après validation, les valeurs analysées/vérifiées sont disponibles via valid('header'), les noms d'en-têtes étant gérés sans tenir compte de la casse par les Headers sous-jacents.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Étant donné : app.get('/a/:x/b/:y', (c) => c.json({ x: c.req.param('x'), y: c.req.param('y') })); GET /a/1/b/2 retourne quel JSON ?",
    "options": [
      "{\"x\":\"1\",\"y\":\"2\"}",
      "{\"x\":1,\"y\":2} sous forme de nombres",
      "{\"y\":\"2\"} uniquement, car les paramètres ultérieurs écrasent les antérieurs",
      "{\"x\":\"a\",\"y\":\"b\"} depuis les segments littéraux"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres de chemin sont capturés comme chaînes depuis les segments correspondants. Les deux captures nommées sont présentes, indexées par leurs noms déclarés.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Étant donné un middleware qui fait c.set('count', 41) et un handler qui retourne c.json({ n: (c.get('count') ?? 0) + 1 }), que reçoit le client ?",
    "options": [
      "{\"n\":42}",
      "{\"n\":\"411\"} par concaténation de chaînes",
      "{\"n\":null}, car les handlers ne peuvent pas voir les valeurs du middleware",
      "{\"n\":0}, car chaque couche reçoit un Context neuf"
    ],
    "correctIndex": 0,
    "explanation": "Middleware et handler partagent un seul Context par requête, donc le nombre stocké est visible en aval. Le handler calcule 42 et le sérialise comme nombre JSON.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Étant donné le middleware : await next(); c.res.headers.set('X-Mode', 'new') et un handler qui a défini X-Mode: old via c.header. Le client voit X-Mode comme ?",
    "options": [
      "old, car la valeur du handler l'emporte toujours",
      "old, new (deux valeurs jointes)",
      "new, car headers.set remplace toute valeur existante au retour",
      "La requête échoue avec une erreur d'en-tête dupliqué"
    ],
    "correctIndex": 2,
    "explanation": "Headers.set substitue une valeur unique plutôt que d'ajouter. Le middleware externe qui s'exécute après next() écrase donc l'en-tête antérieur du handler.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Étant donné : app.delete('/items/:id', (c) => c.json({ deleted: c.req.param('id') })); DELETE /items/9 retourne quoi ?",
    "options": [
      "404, car Hono n'a pas de helper delete",
      "{\"deleted\":\"9\"}",
      "{\"deleted\":9} sous forme de nombre",
      "405 Method Not Allowed listant GET"
    ],
    "correctIndex": 1,
    "explanation": "app.delete enregistre une route DELETE comme app.get/app.post. L'id capturé est la chaîne '9'.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Étant donné un handler POST : const body = await c.req.text(); return c.text(body.toUpperCase()); et le client envoie le texte brut hello, le corps de la réponse est ?",
    "options": [
      "HELLO",
      "{\"body\":\"hello\"}",
      "Un corps vide, car text() a besoin d'un Content-Type JSON",
      "Un 415 Unsupported Media Type depuis Hono core"
    ],
    "correctIndex": 0,
    "explanation": "text() lit le corps brut décodé quel que soit le Content-Type JSON. Mettre 'hello' en majuscules donne 'HELLO' comme réponse texte.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Étant donné zValidator('query', z.object({ page: z.number() })) et GET /list?page=2 (sans coerce), le résultat de validation est ?",
    "options": [
      "Passe avec page === 2 car les chaînes de requête sont automatiquement converties",
      "Passe avec page === '2' typé comme number",
      "Échoue (400 par défaut), car la valeur de requête est la chaîne '2' et z.number() rejette les chaînes sans coercition",
      "Passe car le handler ne lit jamais page"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs de requête URL sont toujours des chaînes sur le fil. Sans z.coerce.number() (ou équivalent), le schéma numérique voit une chaîne et la validation échoue avec la réponse 400 par défaut.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Étant donné const client = hc<AppType>('http://localhost:8787/api'); await client.posts[':id'].$get({ param: { id: '7' } }). Quelle URL est demandée ?",
    "options": [
      "POST http://localhost:8787/api/posts avec l'id dans le corps",
      "GET http://localhost:8787/api/posts/7 avec le paramètre substitué dans le chemin",
      "GET http://localhost:8787/api/posts?id=7 comme seule chaîne de requête",
      "Aucune requête n'est envoyée ; $get ne fait que construire une URL"
    ],
    "correctIndex": 1,
    "explanation": "Les entrées param remplissent les espaces réservés ':' dans le chemin de route typé, et $get émet un GET. L'URL résultante est /api/posts/7 sous l'URL de base du client.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "routing"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Étant donné new Hono<{ Variables: { userId: string } }>() et un middleware c.set('userId', 42), que se passe-t-il à la compilation ?",
    "options": [
      "Cela compile ; Variables n'affecte que c.get, pas c.set",
      "C'est une erreur de type : 42 est un nombre mais userId est déclaré string",
      "Cela compile et convertit 42 en '42' à l'exécution",
      "TypeScript ignore les génériques sur les instances Hono"
    ],
    "correctIndex": 1,
    "explanation": "Le générique Variables contraint lectures et écritures. Stocker un nombre là où une chaîne a été déclarée est rejeté avant même l'exécution du code.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Étant donné basicAuth({ verify: (u, p) => u === 'ada' && p === 's3cret' }) et une requête avec Authorization: Basic base64('ada:s3cret'), le handler s'exécute et le statut est ?",
    "options": [
      "401, car l'auth Basic n'est jamais acceptée par Hono",
      "200 depuis le handler protégé, car verify a retourné true",
      "403, car l'auth basique interdit toujours",
      "La requête reste bloquée à attendre un token Bearer"
    ],
    "correctIndex": 1,
    "explanation": "Des identifiants Basic valides passent le middleware après approbation de verify. Le handler correspondant produit alors sa réponse normale.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Étant donné une route protégée par jwt et une requête sans aucun en-tête Authorization, la réponse est ?",
    "options": [
      "200 avec un jwtPayload vide",
      "Le handler s'exécute avec jwtPayload undefined",
      "500, car le middleware jwt lève une erreur non HTTP",
      "401 depuis le middleware jwt, et le handler ne s'exécute pas"
    ],
    "correctIndex": 3,
    "explanation": "Sans token à vérifier, le middleware jwt rejette la requête avant les handlers en aval. Les clients doivent envoyer un token Bearer valide (ou le cookie configuré) pour continuer.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Étant donné cors({ origin: 'https://good.example' }) et un preflight depuis https://evil.example, que fait le navigateur ?",
    "options": [
      "Access-Control-Allow-Origin: https://evil.example renvoyé en écho",
      "Aucun Access-Control-Allow-Origin correspondant pour l'origine evil, donc le navigateur bloque la requête de suivi",
      "Access-Control-Allow-Origin: * automatiquement",
      "Le preflight réussit car CORS ne vérifie que les requêtes simples"
    ],
    "correctIndex": 1,
    "explanation": "CORS n'accorde que les origines configurées. Une origine refusée ne reçoit aucun en-tête allow-origin correspondant et le navigateur refuse d'exposer la réponse au script.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Étant donné un handler qui fait setCookie(c, 'theme', 'dark') sans autres options, que contient la réponse ?",
    "options": [
      "Un en-tête Set-Cookie: theme=dark (avec la gestion de chemin par défaut de Hono)",
      "Un champ theme dans le corps JSON automatiquement",
      "Rien ; les cookies doivent être écrits uniquement avec c.header",
      "Un statut 204 forcé par setCookie"
    ],
    "correctIndex": 0,
    "explanation": "setCookie ajoute un en-tête Set-Cookie à la réponse éventuelle. Les navigateurs renvoient ensuite theme=dark lors des requêtes ultérieures vers le chemin correspondant.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Étant donné un executor stream qui écrit 'a', attend 10ms, puis écrit 'b', et un streaming de style c.newResponse(stream), le corps du client se lit ?",
    "options": [
      "Uniquement 'b', car les chunks antérieurs sont tamponnés et perdus",
      "Une erreur 500 dès que le handler retourne",
      "ab, livré en deux chunks dans l'ordre",
      "ba, car les écritures async sont réordonnées"
    ],
    "correctIndex": 2,
    "explanation": "Les helpers de streaming transmettent les écritures au corps de la réponse au fur et à mesure, préservant l'ordre. Le client concatène les chunks en 'ab'.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Étant donné l'entrée Node : serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) }) avec PORT non défini, le serveur écoute sur ?",
    "options": [
      "Le port 3000",
      "Le port 8787 (le défaut Workers)",
      "Un port éphémère aléatoire signalé uniquement dans les logs",
      "Le démarrage échoue sans port explicite"
    ],
    "correctIndex": 0,
    "explanation": "Le repli ?? 3000 fournit 3000 quand PORT est absent, et l'adaptateur Node lie ce port et transmet les requêtes à app.fetch.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Étant donné app.use('*', logger()) pour la journalisation globale plus cors() enregistré après lui, une réponse GET / normale inclut ?",
    "options": [
      "Uniquement la ligne du logger, car cors court-circuite tout",
      "Aucun des deux middlewares ne s'exécute pour les routes non correspondantes",
      "Les effets des deux middlewares le cas échéant : une ligne de log et des en-têtes CORS sur la réponse éventuelle",
      "Un 404 forcé par l'enregistrement de deux middlewares globaux"
    ],
    "correctIndex": 2,
    "explanation": "Les middlewares globaux se composent dans l'ordre d'enregistrement autour du routage. La requête est journalisée, passe dans CORS, atteint le handler, puis remonte à travers les deux.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/logger",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Étant donné const sub = new Hono().get('/', (c) => c.text('root')); app.route('/api', sub); GET /api retourne ?",
    "options": [
      "'root', car le '/' de la sous-application sert le point de montage",
      "404, car les routes '/' sont abandonnées lors du montage",
      "'root' uniquement à /api/ avec slash final requis",
      "Une redirection vers / qui fait ensuite un 404"
    ],
    "correctIndex": 0,
    "explanation": "Le montage associe la racine de la sous-application au préfixe lui-même. GET /api atteint donc le handler '/' et retourne 'root'.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "routing"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Étant donné le middleware etag() et un client qui envoie If-None-Match: \"stale-tag\" qui ne correspond pas au corps courant sur GET /data, la réponse est ?",
    "options": [
      "304 sans corps, car tout If-None-Match donne un 304",
      "200 avec le corps courant complet et un ETag neuf",
      "412 Precondition Failed toujours",
      "Un 200 vide avec l'ancien corps"
    ],
    "correctIndex": 1,
    "explanation": "304 n'est correct que lorsque le tag fourni correspond à la représentation courante. Un tag obsolète signifie que le client est à jour de retard, donc le serveur envoie 200 avec le corps complet.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Étant donné une liste JSX : <ul>{['a', 'b'].map((x) => <li>{x}</li>)}</ul> rendue avec c.html, la sortie contient ?",
    "options": [
      "<ul><li>a</li><li>b</li></ul>",
      "<ul>[object Object][object Object]</ul>",
      "Le texte littéral ['a','b'] car les tableaux ne sont pas rendus",
      "Uniquement <li>b</li>, car map garde le dernier élément"
    ],
    "correctIndex": 0,
    "explanation": "Le runtime JSX de Hono rend les tableaux d'éléments en les concaténant. Chaque <li> mappé apparaît dans le <ul> dans l'ordre.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Étant donné const res = await app.request('/echo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ n: 3 }) }) et un handler qui fait écho à await c.req.json(), le corps de res est ?",
    "options": [
      "{\"n\":3}",
      "Un objet {} vide car les tests ne peuvent pas envoyer de corps",
      "{\"n\":\"3\"} sous forme de chaîne",
      "Un 404 car POST a besoin d'un vrai serveur"
    ],
    "correctIndex": 0,
    "explanation": "app.request transmet method, headers et body à app.fetch en processus. Le corps JSON s'analyse en { n: 3 } dans le handler et fait écho en retour.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Étant donné un handler qui lève new HTTPException(429, { message: 'slow down' }) sans onError personnalisé, le client reçoit ?",
    "options": [
      "500 avec une trace de pile",
      "429 avec le corps message de l'exception issu du traitement par défaut",
      "200 avec un corps vide",
      "404, car les erreurs levées deviennent not-found"
    ],
    "correctIndex": 1,
    "explanation": "Le traitement d'erreurs par défaut respecte HTTPException : son statut (429) et son message sont utilisés pour la réponse. Seules les erreurs non HTTP se réduisent à un 500 générique.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Étant donné const app = new Hono().basePath('/api'); app.get('/items', h); une requête GET /items (sans préfixe) donne ?",
    "options": [
      "200 depuis h, car basePath n'est qu'une indication de documentation",
      "Une redirection automatique vers /api/items",
      "404/notFound, car la route est enregistrée comme /api/items",
      "405 Method Not Allowed"
    ],
    "correctIndex": 2,
    "explanation": "basePath préfixe l'enregistrement, donc la route effective est /api/items. Le chemin sans préfixe ne correspond à rien et tombe dans le traitement notFound.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Étant donné deux appels app.request séquentiels où le middleware définit c.set('who', 'first') puis (dans une seconde app) 'second', chaque handler lisant c.get('who') voit ?",
    "options": [
      "'second' dans les deux, car le stockage du Context est global",
      "'first' puis 'second' ; chaque requête reçoit un Context neuf",
      "undefined dans les deux en tests",
      "Les valeurs jointes en 'firstsecond'"
    ],
    "correctIndex": 1,
    "explanation": "Les variables du Context sont limitées à un seul cycle requête/réponse. Les requêtes séquentielles ou concurrentes n'observent jamais les valeurs c.set les unes des autres.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "testing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Étant donné un middleware externe qui fait await next() puis ajoute X-Outer: 1, et un middleware interne qui retourne c.text('stop', 401) sans next(), le client reçoit ?",
    "options": [
      "401 'stop' avec X-Outer ajouté par le middleware externe au retour",
      "200 depuis le handler de route sans X-Outer",
      "401 'stop' mais le code après du middleware externe est entièrement sauté",
      "500 car le court-circuit est une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware interne court-circuite le handler, mais le code post-next() du middleware externe reprend quand même et peut décorer cette réponse 401.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Étant donné app.on(['PUT', 'PATCH'], '/doc', (c) => c.text('saved')) et une requête PATCH /doc, la réponse est ?",
    "options": [
      "404, car on() n'enregistre que PUT",
      "405 Method Not Allowed",
      "'saved' avec le statut 200",
      "'saved' uniquement après un preflight GET"
    ],
    "correctIndex": 2,
    "explanation": "app.on enregistre le handler pour chaque méthode listée. PATCH est listé, donc le handler s'exécute et retourne sa réponse texte.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Étant donné un handler qui fait await c.req.json() alors que le client a envoyé Content-Type: application/json avec le corps 'not json', et aucun onError personnalisé, le résultat est ?",
    "options": [
      "Le handler reçoit {} silencieusement",
      "Un 400 généré automatiquement par l'analyse de Hono core",
      "L'analyse JSON lève une erreur, qui remonte via le traitement d'erreurs en 500 sauf si onError/un validateur la gère",
      "200 avec le corps 'not json' en écho"
    ],
    "correctIndex": 2,
    "explanation": "L'analyse manuelle json() lève une SyntaxError sur du JSON invalide ; Hono core ne la convertit pas en un joli 400 pour vous. Les validateurs ou un onError personnalisé sont l'endroit pour façonner les échecs d'analyse.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Étant donné const res = await client.items.$post({ json: { name: 'x' } }) pour une route qui retourne 201 { id } en succès ou 422 { error } en échec, comment du code client bien typé branche-t-il ?",
    "options": [
      "Il vérifie res.ok puis lit res.json() à travers les types union succès/erreur correspondant au statut",
      "Il est typé uniquement en 201, donc un corps 422 serait un mensonge de type s'il était lu comme { id }",
      "Le branchement est impossible ; hc lève une erreur sur tout non-2xx",
      "Il doit passer par un cast any car hc ne retourne que Response"
    ],
    "correctIndex": 0,
    "explanation": "Le résultat typé de hc encode l'union de statuts déclarés de la route. Vérifier res.ok (ou res.status) fait le narrowing entre les types de payload succès et erreur à la compilation.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Étant donné : const route = new Hono().get('/a', h); export type Route = typeof route; const client = hc<Route>('http://x'). L'appel client.a.$get() cible ?",
    "options": [
      "Rien tant que la route n'est pas aussi exportée avec export const app",
      "GET /a sous l'URL de base, car typeof l'instance chaînée porte le type de la route",
      "POST /a, car $get sur une route get inverse la méthode",
      "C'est une erreur de compilation sans appeler .basePath('/a')"
    ],
    "correctIndex": 1,
    "explanation": "Le chaînage préserve l'information de route dans le type de l'instance, donc typeof route est exactement ce que hc requiert. $get effectue alors un GET vers /a.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Étant donné bearerAuth({ verifyToken: async (token) => token === 'good' }) et l'en-tête Authorization: Bearer good, le handler en aval voit ?",
    "options": [
      "401, car les résultats de verifyToken sont ignorés",
      "200 depuis le handler, car le token a passé la vérification",
      "403 Forbidden spécifiquement",
      "Une redirection vers /login"
    ],
    "correctIndex": 1,
    "explanation": "bearerAuth extrait le token Bearer et demande à verifyToken ; un résultat truthy laisse la requête continuer vers le handler, qui retourne sa réponse normale.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Étant donné que decode(token) de hono/jwt réussit sur un token dont la signature a été forgée avec un autre secret, qu'a réellement garanti decode ?",
    "options": [
      "Que la signature est valide pour le secret du serveur",
      "Rien quant à l'authenticité ; decode décode seulement le payload en base64 sans vérifier la signature",
      "Que exp n'est pas dépassé",
      "Que l'émetteur est de confiance"
    ],
    "correctIndex": 1,
    "explanation": "decode est un helper d'inspection, pas une frontière de sécurité. L'authenticité exige verify()/le middleware jwt avec le secret et l'algorithme corrects.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Étant donné cors({ allowMethods: ['GET', 'POST'] }) et un preflight cross-origin pour DELETE, le navigateur va ?",
    "options": [
      "Autoriser le DELETE car les méthodes sont consultatives",
      "Ne recevoir aucun Access-Control-Allow-Methods couvrant DELETE et bloquer la requête de suivi",
      "Rétrograder automatiquement DELETE en GET",
      "Envoyer le DELETE quand même et laisser le serveur répondre 405"
    ],
    "correctIndex": 1,
    "explanation": "Le preflight doit déclarer la méthode que la requête réelle utilisera. Si DELETE n'est pas autorisé, le navigateur s'arrête avant d'envoyer l'appel cross-origin credentialé.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Étant donné que la requête envoie Cookie: theme=dark; session=abc et le handler lit getCookie(c, 'session'), le résultat est ?",
    "options": [
      "'abc'",
      "'dark'",
      "undefined, car seul le premier cookie est conservé",
      "La chaîne complète de l'en-tête Cookie"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers de cookies analysent l'en-tête en paires nom/valeur. Chercher 'session' retourne sa valeur 'abc', indépendamment des autres cookies présents.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "request-and-response"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Étant donné un handler SSE qui écrit périodiquement des commentaires ': heartbeat\\n\\n' en attendant des événements, un client EventSource conforme les traite comme ?",
    "options": [
      "Des événements 'heartbeat' dispatchables vers l'application",
      "Des erreurs qui ferment la connexion",
      "Des commentaires qui gardent la connexion vivante sans déclencher d'événements message",
      "La fin du flux"
    ],
    "correctIndex": 2,
    "explanation": "Les lignes commençant par ':' sont des commentaires SSE. Elles rafraîchissent les timeouts d'inactivité/des proxies sans livrer d'événements applicatifs, ce qui est exactement pourquoi des commentaires heartbeat sont utilisés.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Étant donné Bun.serve({ fetch: app.fetch, port: 3000 }), les requêtes HTTP entrantes sont livrées à l'application Hono par ?",
    "options": [
      "Bun convertissant chaque requête en une Request standard et appelant app.fetch(request)",
      "Hono ouvrant son propre écouteur TCP dans le handler",
      "Un adaptateur http Node intégré automatiquement",
      "Des appels fetch manuels depuis le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Bun parle nativement des handlers de style Fetch, donc passer app.fetch comme callback de serve constitue toute l'intégration ; aucune couche de traduction d'adaptateur n'est nécessaire.",
    "docUrl": "https://hono.dev/docs/getting-started/bun",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Étant donné le middleware timing() enregistré et une réponse de handler, les clients de débogage peuvent inspecter la performance depuis ?",
    "options": [
      "Les entrées de l'en-tête de réponse Server-Timing ajoutées par le middleware",
      "Un champ JSON caché ajouté au corps",
      "Le payload JWT de la réponse",
      "c.env.TIMING toujours"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware timing enregistre des durées et les expose dans l'en-tête standard Server-Timing, de sorte que les outils navigateur et curl peuvent attribuer le temps aux phases de l'application.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/timing",
    "topics": [
      "ecosystem",
      "middleware"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Étant donné root.route('/a', aApp).route('/b', bApp) où bApp a get('/x'), un GET vers /b/x est servi par ?",
    "options": [
      "Les handlers de aApp, car toutes les sous-applications fusionnent dans le premier montage",
      "Le handler /x de bApp sous le préfixe /b",
      "404, car un seul montage route() est conservé",
      "Le handler notFound de l'application racine toujours"
    ],
    "correctIndex": 1,
    "explanation": "Les montages route() chaînés se composent : chaque sous-application garde son préfixe. /b/x correspond donc à la route /x de bApp.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Étant donné le middleware compress() et un client qui envoie Accept-Encoding: identity (aucun gzip/br accepté) pour une réponse texte, le corps sur le fil est ?",
    "options": [
      "Compressé en gzip quand même car compress() ignore les préférences",
      "Vide, car aucun encodage n'a été négocié",
      "Le corps brut non compressé",
      "Du texte encodé en base64"
    ],
    "correctIndex": 2,
    "explanation": "La compression est négociée : sans content-encoding acceptable, le middleware laisse passer le corps inchangé plutôt que de forcer gzip sur un client qui ne l'a pas proposé.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Étant donné le JSX <p>{name}</p> rendu côté serveur avec name = '<script>alert(1)</script>', le HTML émis contient ?",
    "options": [
      "Le script exécuté comme élément vivant",
      "Le texte échappé &lt;script&gt;... de sorte que le navigateur l'affiche comme texte",
      "Rien ; JSX abandonne les expressions contenant '<'",
      "name rendu uniquement en utilisant hono/jsx/dom"
    ],
    "correctIndex": 1,
    "explanation": "L'interpolation de texte JSX échappe les métacaractères HTML. Les données utilisateur s'affichent donc littéralement au lieu de devenir du balisage, empêchant l'injection via cette expression.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Étant donné que app.request('/env', {}, {}) n'est PAS utilisé, mais le test fait app.request('/env', {}, { MODE: 'test' }) et le handler retourne c.env.MODE, le corps est ?",
    "options": [
      "undefined, car l'env ne peut pas être fourni à app.request",
      "'test', depuis l'environnement simulé du troisième argument",
      "401, car l'env exige une auth",
      "L'env Workers de production quel que soit l'argument"
    ],
    "correctIndex": 1,
    "explanation": "Le troisième argument de app.request est l'objet environnement/bindings simulé. Les handlers lisant c.env.MODE voient 'test' dans le test sans aucun démarrage de plateforme.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "context"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Étant donné que seul app.get('/thing', h) est enregistré (pas de app.all, pas de notFound personnalisé) et qu'un POST /thing arrive, le statut est ?",
    "options": [
      "405 avec un en-tête Allow: GET synthétisé par Hono core",
      "200 depuis h car toute méthode correspond à une route get sur ce chemin",
      "404 depuis le traitement notFound par défaut, car aucune route POST ne correspond",
      "500 depuis une exception de routage"
    ],
    "correctIndex": 2,
    "explanation": "Le routage Hono est méthode+chemin : un POST vers un chemin uniquement GET ne correspond à aucune route, donc le traitement notFound répond 404. Il n'y a pas de couche 405 automatique dans le routage core.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Étant donné app.get('/files/*', (c) => c.text(c.req.param('*'))) et GET /files/a/b.txt, param('*') vaut ?",
    "options": [
      "'a'",
      "'a/b.txt', le reste du chemin après /files/",
      "'*'",
      "undefined, car les captures wildcard sont anonymes"
    ],
    "correctIndex": 1,
    "explanation": "Le wildcard capture tout ce qui suit le préfixe statique, barres obliques incluses. Les chemins d'assets imbriqués arrivent intacts sous la forme 'a/b.txt'.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Étant donné le handler : c.status(404); return c.text('missing') — la réponse est ?",
    "options": [
      "404 avec le corps 'missing'",
      "200 avec le corps 'missing'",
      "404 avec un corps vide car text() ne réinitialise pas le statut",
      "Il lève une erreur car le statut doit être passé à text()"
    ],
    "correctIndex": 0,
    "explanation": "c.status pré-définit le statut consommé par le prochain helper de réponse. text() produit donc une réponse 404 portant le corps 'missing'.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Étant donné app.use('/api/*', spyMiddleware) qui incrémente un compteur, puis des requêtes GET /api/users et GET /web/page, le compteur finit à ?",
    "options": [
      "2, car le middleware limité à un chemin s'exécute partout",
      "0, car les motifs use() ne s'exécutent jamais pour les routes",
      "1, car seul /api/users correspond au motif /api/*",
      "L'enregistrement lève une erreur car /* est invalide pour use()"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware limité à une portée ne participe que pour les chemins correspondants. /api/users correspond à /api/* alors que /web/page non, donc le compteur s'incrémente une fois.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Étant donné un handler async : await sleep(10); return c.json({ ok: true }); une requête GET reçoit ?",
    "options": [
      "Un 200 vide immédiat avant la résolution de l'attente",
      "500 car les handlers ne peuvent pas attendre",
      "{ \"ok\": true } après le délai, une fois la promise du handler résolue",
      "Le résultat du sleep (undefined) comme corps"
    ],
    "correctIndex": 2,
    "explanation": "Hono attend la promise du handler avant de finaliser la réponse. Après la pause de 10 ms, il envoie le résultat JSON normalement.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Étant donné la route /org/:orgId/member/:memberId et le handler const p = c.req.param(); GET /org/acme/member/7 donne p égal à ?",
    "options": [
      "{ orgId: 'acme', memberId: '7' }",
      "{ org: 'acme', member: '7' }",
      "['acme', '7'] comme tableau",
      "undefined car param() a besoin d'un argument"
    ],
    "correctIndex": 0,
    "explanation": "Appeler param() sans argument retourne un objet de toutes les captures nommées indexées par leurs noms déclarés, avec des valeurs chaînes.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Étant donné validator('header', (v, c) => v['x-request-id'] ? v : c.json({ error: 'missing id' }, 400)) avant un handler, et aucun en-tête x-request-id envoyé, le client obtient ?",
    "options": [
      "400 { error: 'missing id' } depuis le validateur, et le handler ne s'exécute pas",
      "200 depuis le handler avec un objet d'en-têtes vide",
      "500 car les validateurs manuels ne peuvent pas rejeter",
      "401 car la validation d'en-têtes implique une auth"
    ],
    "correctIndex": 0,
    "explanation": "Retourner une Response depuis la fonction du validateur manuel court-circuite la chaîne avec cette réponse. Le handler ne s'exécute que lorsque le validateur retourne des données.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Étant donné const client = hc<AppType>('http://localhost:8787'); const url = client.posts[':id'].$url({ param: { id: '3' } }); que vaut url et quelque chose a-t-il été fetché ?",
    "options": [
      "'http://localhost:8787/posts/3', construit localement sans requête envoyée",
      "'/posts/3' fetché immédiatement avec un GET",
      "Une Promise<Response> pour le post",
      "undefined, car $url exige d'abord un fetch"
    ],
    "correctIndex": 0,
    "explanation": "$url compose l'URL depuis la route typée et les paramètres fournis uniquement côté client. Elle retourne une valeur chaîne/URL pour les liens et n'envoie rien sur le réseau.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Étant donné new Hono<{ Bindings: { TOKEN: string } }>() et le code de handler c.env.TOKEN.toUpperCase() où TOKEN est undefined à l'exécution, qu'est-ce qui améliore la sécurité à la compilation ?",
    "options": [
      "Rien ; toUpperCase sur undefined lève une erreur à l'exécution quel que soit le générique",
      "Le générique Bindings type c.env.TOKEN comme string, de sorte que les erreurs d'env manquant ne sont détectées par les contrôles null stricts que si votre configuration l'exige — le générique empêche les fautes de frappe et les mauvais types",
      "Les génériques injectent des valeurs d'env par défaut au démarrage",
      "c.env contient toujours TOKEN en tests"
    ],
    "correctIndex": 1,
    "explanation": "Les génériques Bindings donnent à c.env une forme précise : noms/types erronés sont des erreurs de compilation. L'absence à l'exécution reste possible dans les configurations lâches, d'où l'importance du contrat de type.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Étant donné que bearerAuth rejette une requête avec un mauvais token, la réponse inclut typiquement ?",
    "options": [
      "Le statut 401 et un en-tête défi WWW-Authenticate: Bearer",
      "Une redirection 302 vers une page de connexion",
      "200 avec un corps vide",
      "500 avec le token en écho dans le corps"
    ],
    "correctIndex": 0,
    "explanation": "Une auth Bearer en échec répond 401 et défie le client avec le schéma Bearer, signalant que de (nouveaux) identifiants sont requis plutôt que quelque chose d'interdit définitivement.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Étant donné le middleware jwt configuré avec le secret 'server-secret' et un token signé avec le secret 'attacker-secret', une requête vers la route protégée reçoit ?",
    "options": [
      "200, car tout JWT structurellement valide passe",
      "401, car la vérification de signature échoue contre le secret configuré",
      "500, car des secrets non correspondants sont une mauvaise configuration serveur",
      "200 avec le claim sub de l'attaquant pris pour argent comptant"
    ],
    "correctIndex": 1,
    "explanation": "La vérification recalcule la signature avec le secret du serveur ; un token signé ailleurs échoue et est rejeté avec 401 avant que le handler puisse faire confiance à ses claims.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "authentication"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Étant donné cors({ origin: 'https://app.example', exposeHeaders: ['X-Total'] }) et un GET cross-origin réussi, le script du navigateur peut lire ?",
    "options": [
      "Uniquement le statut et les en-têtes simples ; X-Total est caché",
      "L'en-tête de réponse X-Total, car exposeHeaders le met en liste blanche pour l'accès au script",
      "Les en-têtes de requête renvoyés en écho par le serveur",
      "La valeur Set-Cookie (toujours lisible cross-origin)"
    ],
    "correctIndex": 1,
    "explanation": "Les réponses cross-origin cachent les en-têtes non simples à JavaScript sauf s'ils sont listés dans Access-Control-Expose-Headers. exposeHeaders rend X-Total lisible par le script appelant.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Comment RegExpRouter (sur les runtimes qui le prennent en charge) fait-il correspondre les requêtes efficacement ?",
    "options": [
      "Il compile les motifs enregistrés en expressions régulières combinées et fait correspondre le chemin en une passe",
      "Il appelle chaque handler synchronement et abandonne les résultats de mauvaise méthode",
      "Il ne fait correspondre que les routes enregistrées dans la dernière seconde",
      "Il délègue la correspondance à la barre d'adresse du navigateur"
    ],
    "correctIndex": 0,
    "explanation": "RegExpRouter fusionne de nombreux motifs de chemins en quelques expressions régulières, de sorte que la répartition est rapide même avec des milliers de routes. SmartRouter choisit un routeur adapté aux motifs utilisés.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Pourquoi passer un objet Request plutôt qu'une chaîne d'URL à app.request peut-il être utile en tests ?",
    "options": [
      "Cela démarre automatiquement l'adaptateur Node",
      "Cela contourne tous les middlewares par conception",
      "Vous pouvez construire exactement en-têtes, corps, méthode et URL (URL absolues incluses) une fois et réutiliser/inspecter la même Request que le handler reçoit comme c.req.raw",
      "Les objets Request sont la seule entrée acceptée par app.request"
    ],
    "correctIndex": 2,
    "explanation": "app.request accepte une chaîne d'URL plus init, ou une Request prête. Fournir une Request permet aux tests d'utiliser précisément le constructeur Fetch standard — corps préconstruits et signaux inclus — sans serveur à l'écoute.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Que se passe-t-il quand un middleware lève une erreur après que await next() a déjà produit une réponse ?",
    "options": [
      "L'erreur est silencieusement ignorée car une réponse existe",
      "Elle se propage au traitement d'erreurs de Hono (onError/500 par défaut), et la réponse en aval déjà produite est remplacée par la réponse d'erreur",
      "La réponse en aval est renvoyée inchangée",
      "Le prochain middleware depuis le client est invoqué à nouveau"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs dans toute la chaîne composée remontent au handler d'erreurs de l'application. Si onError retourne une réponse, celle-ci devient la réponse finale même si un handler en avait produit une plus tôt.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "error-handling"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Outre retourner une Response, que peut faire un handler pour produire la réponse finale ?",
    "options": [
      "Il doit retourner une Response ; assigner c.res est interdit",
      "Il peut assigner c.res (ou s'appuyer sur des helpers stockés sur le Context) et ne rien retourner, et Hono utilise la réponse du Context",
      "Il peut appeler process.exit pour vider la réponse",
      "Il peut écrire directement sur un handle de socket"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers retournent normalement c.json(...)/c.text(...), mais le Context détient la réponse courante. Assigner c.res dans les middlewares/handlers est un moyen pris en charge de remplacer ce qui sera envoyé.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Comment un middleware peut-il inspecter le corps tout en laissant un validateur l'analyser ensuite ?",
    "options": [
      "En clonant la Request (c.req.raw.clone()) avant de consommer une copie, laissant le corps d'origine lisible en aval",
      "En le lisant deux fois depuis le même flux ; les flux se rejouent automatiquement",
      "En définissant Content-Type sur application/json deux fois",
      "En appelant c.req.json() aux deux endroits ; Hono met le JSON analysé en cache globalement"
    ],
    "correctIndex": 0,
    "explanation": "Les corps Fetch sont des flux à usage unique, mais une Request peut être clonée avant la consommation de l'une ou l'autre copie. La journalisation/clonage conserve une copie et laisse le corps de c.req.raw intact pour les validateurs.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que peut faire un hook zValidator quand la validation échoue mais que vous avez besoin d'un 422 avec des erreurs de champ ?",
    "options": [
      "Rien ; le schéma dicte toujours le statut 400",
      "Retourner c.json({ errors: result.error }, 422) depuis le hook, en remplaçant la réponse d'échec par défaut",
      "Lancer une TypeError pour que onError invente des erreurs de champ",
      "Définir c.status(422) après l'exécution du handler"
    ],
    "correctIndex": 1,
    "explanation": "Le hook reçoit le résultat d'échec et peut retourner n'importe quelle Response. Retourner un corps JSON 422 à cet endroit est le point de personnalisation documenté pour les payloads d'erreurs par champ.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "error-handling"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Comment un client hc peut-il personnaliser chaque requête (par exemple un en-tête Authorization global) à la construction ?",
    "options": [
      "Uniquement en modifiant le middleware serveur",
      "En passant des options telles que headers/fetch à hc(), qui sont appliquées aux requêtes du client",
      "Les clients hc ne peuvent pas envoyer d'en-têtes",
      "En appelant app.use sur l'objet client"
    ],
    "correctIndex": 1,
    "explanation": "hc<AppType>(baseUrl, { headers, fetch }) vous permet de fournir des en-têtes par défaut ou une implémentation fetch personnalisée par client, hérités par tous les appels de méthodes $ sauf surcharge par appel.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "authentication"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Quel est l'Env par défaut quand vous écrivez new Hono() sans argument générique ?",
    "options": [
      "Env avec des formes Bindings et Variables vides, assouplies selon les besoins",
      "Bindings typés comme l'environnement Workers uniquement",
      "Variables forçant userId: string",
      "Il refuse de compiler sans un Env explicite"
    ],
    "correctIndex": 0,
    "explanation": "L'application sans paramétrage utilise un Env par défaut permissif. Déclarer new Hono<E>() est ce qui resserre c.env et c.var sur vos Bindings et Variables déclarés.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Pourquoi les cookies de session httpOnly sont-ils préférés au stockage d'un token de session lisible par le JavaScript de la page ?",
    "options": [
      "Les cookies httpOnly sont envoyés plus vite",
      "JavaScript ne peut pas lire les cookies httpOnly, donc une faille XSS ne peut pas simplement voler le token de session et le rejouer depuis ailleurs",
      "httpOnly désactive automatiquement CSRF",
      "Les navigateurs chiffrent les cookies httpOnly de bout en bout"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly garde l'identifiant hors de portée de document.cookie. Combiné aux attributs Secure et SameSite, un bug d'injection de script trouve beaucoup plus difficile d'exfiltrer la session.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "authentication",
      "cookies"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Qu'est-ce qui est signé dans un JWT, structurellement ?",
    "options": [
      "Le payload seul, non encodé",
      "base64url(header) + '.' + base64url(payload) sont signés (par exemple HMAC) et ajoutés comme troisième segment",
      "Uniquement la valeur du claim exp",
      "Le hash du mot de passe du serveur"
    ],
    "correctIndex": 1,
    "explanation": "La signature couvre les segments encodés header et payload. Modifier l'un ou l'autre segment invalide la vérification, d'où le rejet des tokens altérés par le middleware jwt.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Quand le middleware CORS reflète dynamiquement des valeurs Origin arbitraires, pourquoi doit-il aussi gérer l'en-tête Vary ?",
    "options": [
      "Vary: Origin indique aux caches partagés que la réponse différait selon Origin, empêchant qu'une réponse en cache avec l'en-tête allow d'une autre origine soit rejouée",
      "Vary accélère le preflight en le répondant en 204",
      "Sans Vary, les navigateurs ignorent entièrement CORS",
      "Vary n'est nécessaire que pour les cookies"
    ],
    "correctIndex": 0,
    "explanation": "Les réponses CORS dynamiques sont spécifiques à l'origine. Déclarer Vary: Origin empêche les caches de servir l'Access-Control-Allow-Origin d'une origine à une autre.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors",
      "caching-and-compression"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Que permet SameSite=Lax par rapport à SameSite=Strict pour un cookie de session ?",
    "options": [
      "Lax autorise le cookie lors des navigations GET cross-site de niveau supérieur mais le retient sur les POST cross-site ; Strict le retient sur les requêtes cross-site en général",
      "Lax désactive Secure",
      "Strict envoie toujours des cookies sur les callbacks POST cross-site",
      "SameSite n'affecte que l'analyse tierce"
    ],
    "correctIndex": 0,
    "explanation": "Lax est le défaut pragmatique : une navigation normale de retour depuis un lien e-mail/OAuth garde la session, tandis que les attaques par formulaire POST cross-site ne reçoivent pas le cookie. Strict est plus fort mais peut déconnecter les utilisateurs sur les liens entrants.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies",
      "authentication"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Pourquoi les producteurs de streaming doivent-ils faire await stream.write() plutôt que de lancer des écritures en boucle serrée ?",
    "options": [
      "L'attente applique la rétropression : write se résout quand le chunk est accepté/que l'aval est prêt, gardant la mémoire bornée pour les clients lents",
      "write() est synchrone uniquement et l'attente lève une erreur",
      "L'attente compresse chaque chunk",
      "Les écritures fire-and-forget réessaient automatiquement sur déconnexion"
    ],
    "correctIndex": 0,
    "explanation": "La promise du writer de streaming reflète la disponibilité de l'aval. L'attendre limite la production à la consommation au lieu de tamponner des données sans borne pour un client lent ou disparu.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Quelles sont les deux formes d'export courantes pour une application Hono sur Cloudflare Workers ?",
    "options": [
      "export default app, ou export default { fetch: app.fetch }",
      "module.exports = app et rien d'autre ne fonctionne",
      "Uniquement un export nommé fetch = app.fetch",
      "Workers ignore les exports et découvre l'app globalement"
    ],
    "correctIndex": 0,
    "explanation": "Workers invoque le handler fetch de l'export par défaut du module. Exporter l'application elle-même fonctionne parce que les instances Hono exposent fetch, tout comme l'envelopper dans un littéral d'objet explicite.",
    "docUrl": "https://hono.dev/docs/getting-started/cloudflare-workers",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Quel est le but typique des helpers écosystème générant OpenAPI bâtis sur Hono (par exemple les outils de style zod-openapi) ?",
    "options": [
      "Remplacer fetch par des WebSockets",
      "Dériver un document OpenAPI des mêmes définitions de route/schéma qui valident les requêtes à l'exécution",
      "Minifier le bundle serveur",
      "Stocker les routes en base de données"
    ],
    "correctIndex": 1,
    "explanation": "Ces helpers réutilisent vos définitions de routes et de schémas pour émettre une spécification OpenAPI, gardant docs et validation à l'exécution synchronisés au lieu de maintenir une copie YAML écrite à la main.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem",
      "validators"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Si le middleware racine appelle c.set('requestId', id) et qu'un handler de sous-application montée lit c.get('requestId'), que se passe-t-il ?",
    "options": [
      "Il vaut undefined car les sous-applications reçoivent des Contexts séparés",
      "Il lit la valeur, car les routes montées partagent le Context unique par requête de l'application composée",
      "Les handlers de sous-application doivent utiliser c.env pour les valeurs partagées",
      "Les valeurs se réinitialisent à chaque frontière app.route"
    ],
    "correctIndex": 1,
    "explanation": "app.route compose les routes en une application servant un Context par requête. Les valeurs du middleware racine sont donc visibles dans les handlers de sous-application pour cette requête.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps",
      "context"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "En quoi Cache-Control: no-store et un ETag diffèrent-ils en objectif ?",
    "options": [
      "Ce sont des synonymes ; l'un ou l'autre seul empêche tout cache pour toujours",
      "no-store interdit de stocker la réponse du tout, tandis qu'un ETag autorise le stockage mais permet une revalidation bon marché avec des requêtes conditionnelles",
      "Les ETags interdisent le stockage ; no-store permet la revalidation",
      "no-store ne s'applique qu'aux réponses POST"
    ],
    "correctIndex": 1,
    "explanation": "no-store est une directive de confidentialité/non-rétention. Les ETags rendent plutôt les copies conservées validables : un If-None-Match correspondant mérite un 304 sans corps au lieu d'un nouveau téléchargement complet.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Dans Hono JSX, que contient props.children pour <Layout title=\"x\">body</Layout> ?",
    "options": [
      "La chaîne 'x'",
      "Rien ; les enfants ne servent qu'au rendu DOM",
      "Le contenu imbriqué ('body') passé entre les balises, disponible pour la fonction composant",
      "Un payload JWT"
    ],
    "correctIndex": 2,
    "explanation": "JSX compile le contenu imbriqué en props.children. Les composants Layout enveloppent {children} pour composer des pages sans dupliquer le balisage externe dans chaque handler.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Pourquoi lire res.json() puis res.text() sur le même résultat app.request échoue-t-il ?",
    "options": [
      "Les corps de Response sont des flux à usage unique ; une fois consommé par json(), une seconde lecture rejette car le corps est déjà utilisé/perturbé",
      "Les résultats de app.request sont des instantanés immuables",
      "text() est indisponible en tests",
      "json() clone automatiquement le corps pour les lectures ultérieures"
    ],
    "correctIndex": 0,
    "explanation": "Les corps de Response Fetch ne peuvent être consommés qu'une fois. Les tests doivent cloner() avant une double lecture, ou lire text() une fois et faire JSON.parse eux-mêmes.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "À quoi sert l'option cause sur HTTPException ?",
    "options": [
      "Elle définit le statut HTTP",
      "Elle attache l'erreur sous-jacente afin que onError/la journalisation puisse inspecter l'échec d'origine tout en répondant avec le statut/message de l'exception HTTP",
      "Elle réessaie automatiquement le handler",
      "C'est le nom du cookie pour l'erreur"
    ],
    "correctIndex": 1,
    "explanation": "Envelopper une erreur de bas niveau comme cause préserve les diagnostics (pile, code d'erreur de base de données) pour les logs serveur pendant que les clients reçoivent le statut et le message HTTP propres que vous avez choisis.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Pourquoi les noms de paramètres de chemin dans les motifs Hono doivent-ils être des identifiants valides comme :userId ?",
    "options": [
      "Parce qu'ils deviennent des clés d'objet dans c.req.param() et des types TypeScript pour c.req.param('userId')",
      "Parce que le routeur les stocke comme variables globales",
      "Les identifiants ne sont requis que pour les routes wildcard",
      "Toute chaîne après ':' démarrerait une nouvelle route"
    ],
    "correctIndex": 0,
    "explanation": "Les noms de paramètres ressortent comme clés de l'objet params et comme clés littérales dans les appels param() typés. Des noms de style identifiant gardent l'objet à l'exécution et les types inférés sensés.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "typescript"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Quelle est la différence pratique entre c.var.userId et c.get('userId') ?",
    "options": [
      "c.var est le corps de la requête ; c.get lit les en-têtes",
      "c.var lève une erreur si non défini, c.get retourne undefined",
      "c.var est un accesseur de commodité typé sur le même magasin Variables que c.get/c.set utilisent",
      "c.var ne fonctionne que dans les middlewares, jamais dans les handlers"
    ],
    "correctIndex": 2,
    "explanation": "c.var reflète les Variables déclarées comme propriétés pour l'ergonomie et le typage. En dessous, c'est le même magasin par requête rempli via c.set dans les middlewares.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "typescript"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Que vous donne const { createMiddleware, createHandlers } = createFactory<E>() ?",
    "options": [
      "Un nouveau serveur et un nouveau routeur",
      "Des factories liées à l'Env afin que les middlewares et handlers exportés soient typés contre E sans répéter les génériques",
      "Un enregistrement automatique de routes à l'import",
      "Un moyen de désactiver le mode strict dans les handlers"
    ],
    "correctIndex": 1,
    "explanation": "createFactory lie un Env une fois et retourne des créateurs typés. Les modules exportant handlers/middlewares avec createHandlers obtiennent un typage c.env/c.var correct à chaque site de définition.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Si deux handlers sont enregistrés pour la même méthode+chemin et que le premier appelle await next(), quoi sert la requête ?",
    "options": [
      "La valeur retournée du premier handler est toujours finale",
      "L'ordre d'enregistrement est sans importance ; Hono choisit au hasard",
      "Le second handler s'exécute en aval et sa réponse devient finale sauf si le premier remplace c.res ensuite",
      "Les deux s'exécutent en parallèle et les réponses sont fusionnées"
    ],
    "correctIndex": 2,
    "explanation": "Plusieurs handlers sur une route forment une mini-chaîne. Appeler next() délègue au handler suivant ; sans next(), la réponse du premier handler termine la chaîne.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Quand c.req.parseBody() est-il préférable à la lecture directe de c.req.raw.formData() ?",
    "options": [
      "parseBody retourne un objet simple de champs pour les corps urlencoded/multipart, plus simple que de gérer l'API FormData quand vous n'avez pas besoin des métadonnées des fichiers",
      "parseBody ne fonctionne que sur les corps JSON",
      "raw.formData() ne peut pas être utilisé du tout dans Hono",
      "parseBody valide automatiquement les types de fichiers téléversés"
    ],
    "correctIndex": 0,
    "explanation": "parseBody réduit les soumissions de formulaire à un objet indexé par champ (la même forme qu'un validateur 'form' vérifie). Descendez à raw.formData() quand vous avez explicitement besoin des objets File et de leurs détails.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "validators"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Que peut-il mal tourner quand deux routes ne diffèrent que par un nom de paramètre, comme /users/:id et /users/:userId ?",
    "options": [
      "Rien ; les noms de paramètres sont sans importance car les handlers ne reçoivent aucun nom",
      "Le routeur préfixe automatiquement les deux chemins avec /users",
      "Le second enregistrement renomme silencieusement le paramètre du premier handler dans sa fermeture",
      "Les deux motifs correspondent à la même forme de chemin, donc la répartition dépend des règles du routeur et les handlers peuvent se masquer mutuellement au lieu de servir des ressources distinctes"
    ],
    "correctIndex": 3,
    "explanation": "Les deux motifs décrivent la même forme de chemin. Traitez-les comme une seule route avec deux noms : choisissez un nom de paramètre canonique, ou différenciez-les par méthode ou par segments statiques.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Pourquoi c.executionCtx.waitUntil(...) est-il utile sur Cloudflare Workers après qu'une réponse est prête ?",
    "options": [
      "Il garde la réponse HTTP ouverte jusqu'à la fin du travail en arrière-plan",
      "Il est requis avant de pouvoir appeler c.json()",
      "Il convertit le handler en WebSocket",
      "Il enregistre un travail que le runtime peut continuer après la réponse (par exemple journalisation ou réchauffement de cache) sans retarder le client"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil prolonge la durée de vie de l'invocation pour des tâches en arrière-plan pendant que la réponse retourne immédiatement. Il convient aux analyses fire-and-forget ou aux écritures post-réponse qui ne doivent pas ralentir le client.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que signifie l'enregistrement de plusieurs middlewares en un seul appel, comme app.use(a, b, c), pour l'ordre d'exécution ?",
    "options": [
      "Ils sont fusionnés en un middleware et s'exécutent en parallèle",
      "Seul le dernier middleware de la liste est enregistré",
      "L'ordre d'enregistrement est inversé au moment de use()",
      "Ils s'exécutent en chaîne dans l'ordre listé : le middleware antérieur enveloppe le middleware ultérieur autour de await next()"
    ],
    "correctIndex": 3,
    "explanation": "use() variadique compose les fonctions listées dans l'ordre. La première listée est la plus externe, donc son code pre-next s'exécute en premier et son code post-next en dernier.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Si un middleware assigne c.res et qu'un handler ultérieur ne retourne rien, qu'est-ce qui est envoyé au client ?",
    "options": [
      "Un 500, car les handlers doivent toujours retourner une Response",
      "Un 204 vide forcé par le retour de undefined",
      "La réponse de la requête précédente, réutilisée par le runtime",
      "La réponse détenue sur le Context ne disparaît pas juste parce que le handler n'a rien retourné, donc le c.res assigné par le middleware peut servir de réponse finale"
    ],
    "correctIndex": 3,
    "explanation": "Le Context porte la réponse courante. Un handler qui ne fait que lire des données (ou s'appuie sur du code amont ayant déjà défini c.res) peut laisser cette réponse en place au lieu d'en retourner une nouvelle.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "context"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Comment c.req.header('Authorization') se comporte-t-il vis-à-vis de la casse des noms d'en-têtes ?",
    "options": [
      "Les noms d'en-têtes doivent correspondre exactement à la casse du client sinon le résultat est undefined",
      "Il ne retourne l'en-tête que pour les requêtes envoyées par des clients hc",
      "Il met la valeur en minuscules avant de la retourner",
      "La recherche d'en-tête via l'objet Headers sous-jacent est insensible à la casse, donc 'authorization' et 'Authorization' trouvent la même valeur"
    ],
    "correctIndex": 3,
    "explanation": "Les noms d'en-têtes HTTP sont insensibles à la casse et Fetch Headers normalise la recherche. Un client qui envoie X-Custom et un handler qui demande x-custom se rencontrent quand même.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Quel est un moyen sûr d'inspecter un corps de requête dans un middleware de journalisation sans casser un validateur JSON en aval ?",
    "options": [
      "Lire et analyser le corps dans le logger, puis laisser le validateur relire le même flux perturbé",
      "Stocker l'objet analysé dans c.env pour le validateur",
      "Demander au client d'envoyer le corps deux fois",
      "Cloner la Request brute avant de lire votre copie, et laisser le corps d'origine pour l'aval"
    ],
    "correctIndex": 3,
    "explanation": "Cloner avant consommation donne à chaque côté sa propre copie lisible. Le validateur en aval analyse ensuite le flux d'origine intact comme d'habitude.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "middleware"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Comment un client hc peut-il être pointé vers un double de test en processus plutôt qu'un vrai serveur HTTP ?",
    "options": [
      "Impossible ; hc ouvre toujours des sockets",
      "En appelant $url avec un corps de test",
      "En enregistrant le client avec app.use()",
      "En donnant à hc une implémentation fetch personnalisée dans ses options, qui intercepte les requêtes du client"
    ],
    "correctIndex": 3,
    "explanation": "hc accepte une option fetch. Fournir un fetch adossé à app.request ou un stub permet aux tests d'exercer le client typé sans port à l'écoute.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Pourquoi les contrôles de rôle doivent-ils vivre dans des middlewares ou handlers après que le middleware d'authentification a rempli l'utilisateur ?",
    "options": [
      "Les rôles sont lus depuis l'en-tête JWT avant les vérifications de signature",
      "Le middleware de rôle doit s'exécuter avant la vérification du token",
      "Les middlewares ne peuvent pas lire jwtPayload, donc les contrôles doivent être dans le client",
      "L'authentification répond qui, l'autorisation répond si ce qui peut faire ceci ; les confondre rend les réponses 401 et 403 erronées"
    ],
    "correctIndex": 3,
    "explanation": "L'authentification établit l'identité ; l'autorisation décide ensuite de la permission et choisit 403 pour un utilisateur authentifié mais interdit. Garder les étapes séparées garde ces statuts significatifs.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Quelle est la différence pratique entre le middleware jwt et la vérification manuelle d'un token dans chaque handler ?",
    "options": [
      "La vérification manuelle est plus rapide car les en-têtes sont sautés",
      "Le middleware ne lit aucun token du tout",
      "Le code manuel produit un format de payload différent",
      "Le middleware centralise la configuration secret/alg/cookie et le rejet, de sorte que les handlers ne lisent que le payload vérifié"
    ],
    "correctIndex": 3,
    "explanation": "Centraliser la vérification évite de répéter la gestion du secret, les contrôles d'expiration et la mise en forme 401 dans chaque handler. Les handlers peuvent faire confiance au fait que les atteindre signifie que le token a été vérifié.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "middleware"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Que contrôle l'option allowHeaders de CORS sur une réponse preflight ?",
    "options": [
      "Quels en-têtes de réponse les scripts peuvent lire",
      "Combien d'origines peuvent appeler l'API",
      "La taille maximale du corps de requête",
      "Quels en-têtes demandés (Access-Control-Allow-Headers) le serveur autorise la requête cross-origin de suivi à envoyer"
    ],
    "correctIndex": 3,
    "explanation": "Le preflight négocie méthode et en-têtes. allowHeaders liste les en-têtes de requête non simples comme Authorization ou X-Api-Key que les navigateurs peuvent envoyer après un preflight réussi.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Pourquoi analyser les cookies avec getCookie plutôt que de découper l'en-tête Cookie brut à la main dans les handlers ?",
    "options": [
      "Le découpage manuel est requis, getCookie est obsolète",
      "Le découpage brut retourne des valeurs typées au lieu de chaînes",
      "getCookie vérifie automatiquement les signatures de cookies",
      "getCookie analyse les paires nom/valeur (y compris les valeurs contenant '=') afin que les handlers ne réimplémentent pas la grammaire des en-têtes"
    ],
    "correctIndex": 3,
    "explanation": "L'en-tête Cookie est une liste de paires avec ses propres règles de séparateur. Le helper centralise cette analyse, y compris les cas limites comme '=' à l'intérieur d'une valeur.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Quand vous transférez le corps d'une réponse fetch amont via un handler Hono, que permet le retour d'une nouvelle Response alimentée par ce flux de corps ?",
    "options": [
      "Il force le corps amont à passer d'abord par une analyse JSON",
      "Il tamponne tout le corps en mémoire avant d'envoyer quoi que ce soit",
      "Il transforme la réponse en flux SSE",
      "Le client reçoit les chunks au fur et à mesure que le producteur amont les émet, sans que le handler matérialise tout le corps"
    ],
    "correctIndex": 3,
    "explanation": "Les corps Fetch sont des flux. Remettre un ReadableStream à Response permet au runtime de transmettre les chunks incrémentalement, gardant latence et mémoire basses pour des amonts larges ou lents.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Pourquoi une équipe préférerait-elle un adaptateur qui expose getRequestListener plutôt que serve() sur Node.js ?",
    "options": [
      "Il désactive le routage Hono à l'intérieur de l'écouteur",
      "serve() ne peut pas être utilisé avec app.fetch",
      "getRequestListener démarre le client RPC",
      "L'équipe possède déjà un http.Server (timeouts personnalisés, sockets, ou un autre framework) et veut que Hono gère les requêtes qu'il reçoit"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener retourne le callback (req, res) qu'un serveur Node existant invoque par requête. serve() est le raccourci quand Hono doit posséder le serveur lui-même.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Que signifie que des outils écosystème comme les ORM, les files ou les bibliothèques d'auth s'intègrent à Hono sans modifier son noyau ?",
    "options": [
      "Ils remplacent app.fetch par leur propre répartiteur",
      "Ils exigent un fork du routeur",
      "Ils ne s'exécutent que dans le navigateur",
      "Ils fonctionnent via du code handler/middleware ordinaire et des valeurs Request/Response standards Fetch, de sorte que Hono reste la couche de routage"
    ],
    "correctIndex": 3,
    "explanation": "Puisque les handlers sont des fonctions simples sur des objets standards, un appel ORM, un enqueue de file ou un contrôle d'auth s'insère dans un handler ou un middleware. L'intégration n'a besoin d'aucun hook interne au framework.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Quel avertissement s'applique quand une sous-application utilise déjà basePath('/v1') puis est montée avec app.route('/api', subApp) ?",
    "options": [
      "Les montages s'annulent et les routes servent à '/'",
      "basePath est ignoré dès qu'une sous-application est montée où que ce soit",
      "TypeScript interdit de combiner basePath avec route()",
      "Les préfixes se cumulent, donc la route effective devient /api/v1/... sauf si l'un des deux préfixes est abandonné"
    ],
    "correctIndex": 3,
    "explanation": "Le montage ajoute /api en préfixe et les routes propres de la sous-application portent déjà /v1 sous son basePath. Choisissez un seul endroit pour posséder chaque segment de préfixe afin d'éviter les chemins doublés.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "En quoi le maxAge Cache-Control du middleware de cache intégré diffère-t-il d'un ETag ?",
    "options": [
      "maxAge est un validateur ; ETag indique aux caches combien de temps réutiliser une réponse",
      "C'est le même en-tête sous deux orthographes",
      "maxAge énonce une durée de fraîcheur pour les réponses stockées, tandis qu'un ETag identifie une version pour la revalidation",
      "Aucun des deux ne s'applique aux réponses GET"
    ],
    "correctIndex": 2,
    "explanation": "La fraîcheur (max-age) dit de réutiliser sans demander ; un ETag dit de demander à peu de frais si la copie stockée est toujours à jour. Le middleware de cache s'appuie sur les directives Cache-Control pour ses entrées stockées.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Dans Hono JSX, que se passe-t-il quand un composant propage des props sur un élément intrinsèque, comme <a {...props}> ?",
    "options": [
      "Les attributs propagés deviennent le contenu texte de l'élément",
      "La propagation n'est valide que sur les composants, jamais sur les éléments",
      "L'élément perd tous ses attributs quand la propagation est utilisée",
      "Les props propagées sont passées comme attributs à cet élément, de sorte que les appelants peuvent transmettre href, class et handlers via un seul objet"
    ],
    "correctIndex": 3,
    "explanation": "JSX compile la propagation sur la cible. Sur un élément intrinsèque, les clés deviennent des attributs HTML, ce qui permet à de petits composants enveloppes de transmettre des props sans énumérer chacune.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Pourquoi un test annulerait-il un app.request via un signal Request au lieu d'ignorer simplement son résultat ?",
    "options": [
      "app.request rejette toutes les requêtes avec des signaux",
      "L'annulation ne change que le texte du statut de réponse",
      "Les signaux sont ignorés par les implémentations Fetch",
      "Un signal annulé reflète une déconnexion client atteignant le handler, exerçant les chemins de timeout et d'annulation dans l'application"
    ],
    "correctIndex": 3,
    "explanation": "Les handlers peuvent observer c.req.raw.signal. Passer un signal déjà annulé ou en cours d'annulation en tests vérifie que l'application arrête le travail comme elle le ferait pour un client disparu.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Quel est le repli si un handler onError personnalisé lève lui-même une erreur pendant le formatage d'une erreur ?",
    "options": [
      "Le client reçoit la réponse du handler d'origine inchangée",
      "Hono réessaie le handler d'origine une fois",
      "L'erreur se propage vers une réponse de dernier recours de style 500 plutôt que de boucler indéfiniment dans onError",
      "Le processus sort avec l'erreur levée"
    ],
    "correctIndex": 2,
    "explanation": "Le traitement d'erreurs doit se terminer. Si le formatage onError échoue aussi, le framework retombe sur une réponse d'erreur générique au lieu de récursion dans le même handler.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Qu'accentue le TrieRouter de Hono (utilisé par certaines configurations) par comparaison à un routeur purement par liste de motifs ?",
    "options": [
      "Il stocke les handlers dans un cookie",
      "Il exige que chaque route soit un WebSocket",
      "Il désactive la priorité des segments statiques",
      "Il organise les segments de chemin en un arbre afin que les préfixes partagés soient parcourus une seule fois pendant la correspondance"
    ],
    "correctIndex": 3,
    "explanation": "Un arbre de segments partage les préfixes communs entre routes pendant la recherche. Cela convient aux API avec de nombreuses routes partageant des préfixes comme les sous-arbres /orgs/:id/...",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "ecosystem"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Pourquoi garder les valeurs c.set limitées à la requête plutôt que d'écrire des données par utilisateur dans une variable au niveau module dans un middleware ?",
    "options": [
      "Les variables de module sont plus lentes à lire",
      "Le stockage du Context est partagé entre processus",
      "Hono interdit entièrement les variables au niveau module",
      "Les requêtes concurrentes s'entrelacent aux points d'attente, donc une variable partagée ferait fuir la valeur d'un utilisateur dans la réponse d'un autre"
    ],
    "correctIndex": 3,
    "explanation": "Les handlers async cèdent aux awaits, laissant d'autres requêtes s'exécuter entre-temps. Le stockage Context par requête est la frontière d'isolation qui empêche les fuites entre utilisateurs.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Quelle interaction doit-on considérer quand les middlewares compress() et etag() sont tous deux enregistrés ?",
    "options": [
      "Ils s'annulent mutuellement et deviennent tous deux des no-ops",
      "compress() désactive entièrement les requêtes conditionnelles",
      "etag() doit être enregistré avant l'existence du routeur",
      "La compression modifie le corps, donc la sémantique de revalidation doit se référer à la représentation réellement envoyée pour l'encodage négocié"
    ],
    "correctIndex": 3,
    "explanation": "Un ETag identifie une représentation. Si la compression modifie les octets selon Accept-Encoding, les caches ont besoin de validateurs cohérents avec la variante encodée servie.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/compress",
    "topics": [
      "caching-and-compression",
      "middleware"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Comment l'histoire TypeScript de hc change-t-elle quand une route serveur retourne c.json avec un statut mais sans schéma d'objet explicite ?",
    "options": [
      "L'inférence échoue et le type client devient automatiquement any",
      "Les statuts sont ignorés par le système de types dans tous les cas",
      "Le client infère toujours la forme littérale du payload depuis l'argument c.json et le statut comme type littéral",
      "hc exige un schéma Zod avant de pouvoir typer une route"
    ],
    "correctIndex": 2,
    "explanation": "c.json(obj, 201) contribue à la fois la forme de l'objet et le littéral 201 au type de la route. hc expose cette union sans avoir besoin d'une définition de schéma séparée.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "typescript",
      "rpc-client"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Quel est le but du helper de Hono pour lire une cible cookie validée dans un handler ?",
    "options": [
      "Il réanalyse l'en-tête Cookie depuis zéro de façon non typée",
      "Il supprime les cookies après validation",
      "Il convertit les cookies en champs de corps JSON",
      "Il retourne les valeurs de cookies vérifiées sous le schéma déclaré, de sorte que les handlers lisent des valeurs de session/thème typées plutôt que des fragments d'en-tête bruts"
    ],
    "correctIndex": 3,
    "explanation": "Un validateur à cible 'cookie' collecte les paires de cookies en un objet vérifié contre le schéma. valid('cookie') donne ensuite aux handlers des valeurs typées plutôt qu'un découpage manuel d'en-tête.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Quand app.on avec une chaîne de méthode personnalisée comme 'PURGE' est-il préférable à app.all ?",
    "options": [
      "app.all ne peut enregistrer aucun handler",
      "Les méthodes personnalisées sont gérées par le client RPC à la place",
      "app.on cible exactement la ou les méthodes listées, tandis que app.all répondrait aussi en GET/POST sur le même chemin",
      "Les méthodes doivent être enregistrées en minuscules pour que app.all fonctionne"
    ],
    "correctIndex": 2,
    "explanation": "app.on prend une liste de méthodes explicite, donc un handler uniquement PURGE n'avale pas les verbes ordinaires sur ce chemin. app.all est pour les endpoints véritablement toutes méthodes.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Étant donné app.get('/shops/:shopId/items/:itemId', (c) => c.json(c.req.param())) et GET /shops/s9/items/i4, le corps JSON est ?",
    "options": [
      "{\"shopId\":\"s9\"} uniquement, car les paramètres imbriqués s'arrêtent à la première capture",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"} mais avec des valeurs numériques pour les id",
      "{\"s9\":\"i4\"} indexé par valeur au lieu de par nom",
      "{\"shopId\":\"s9\",\"itemId\":\"i4\"} avec les deux captures comme chaînes"
    ],
    "correctIndex": 3,
    "explanation": "param() sans argument retourne chaque capture nommée indexée par son nom déclaré. shopId et itemId apparaissent tous deux comme chaînes.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "routing",
      "request-and-response"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Étant donné le middleware : c.set('visits', 1); await next(); c.set('visits', 2) et un handler qui retourne c.text(String(c.get('visits'))), quel corps le client reçoit-il ?",
    "options": [
      "'2', car les sets post-next s'exécutent avant le handler",
      "Un corps vide, car les sets après next() sont abandonnés",
      "'12', car les deux valeurs sont ajoutées",
      "'1', car le handler s'exécute en aval entre les deux sets et répond avant l'exécution du second set"
    ],
    "correctIndex": 3,
    "explanation": "Le handler s'exécute pendant await next(), entre les deux appels c.set. Il lit donc 1 ; le set ultérieur à 2 survient après la production de la réponse.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Étant donné app.patch('/notes/:id', (c) => c.json({ id: c.req.param('id'), ok: true })) et une requête PATCH /notes/n77, la réponse est ?",
    "options": [
      "404, car Hono n'a pas de helper patch",
      "405, car PATCH a besoin de app.on",
      "{\"id\":77,\"ok\":true} avec l'id analysé comme nombre",
      "{\"id\":\"n77\",\"ok\":true} en écho depuis la capture nommée"
    ],
    "correctIndex": 3,
    "explanation": "app.patch enregistre une route PATCH comme les autres helpers de verbes. L'id capturé reste la chaîne 'n77' du segment de chemin.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "routing"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Étant donné le handler : const raw = c.req.raw.clone(); const copy = await raw.text(); const parsed = await c.req.json(); return c.json({ copy, echoed: parsed.n }), et le client envoie en POST le JSON {\"n\":5}, la réponse est ?",
    "options": [
      "Un 500, car clone() ne peut pas être appelé sur raw",
      "{\"copy\":\"\",\"echoed\":5}, car le clone draine l'original",
      "{\"copy\":\"{\\\"n\\\":5}\",\"echoed\":5} avec les deux lectures réussissant car le clone a été pris avant la consommation de l'un ou l'autre corps",
      "{\"copy\":\"\",\"echoed\":null}, car raw.text() consomme le corps d'origine"
    ],
    "correctIndex": 2,
    "explanation": "Cloner avant toute lecture divise le flux en deux copies consommables. Le clone donne le texte brut et l'original s'analyse toujours en JSON en aval.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response",
      "middleware"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Étant donné zValidator('json', z.object({ qty: z.coerce.number().int() })) sur POST /cart et le corps {\"qty\":\"3\"}, le handler lit valid('json').qty comme ?",
    "options": [
      "La chaîne '3', car la coercition ne concerne que la sortie",
      "Une requête rejetée, car les nombres JSON doivent arriver comme nombres",
      "null, car qty est abandonné quand les types diffèrent",
      "3 (nombre), car z.coerce.number() convertit la chaîne pendant la validation"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas de coercition transforment les valeurs du fil au moment de l'analyse. Une chaîne '3' en JSON peut encore se convertir par coercition en le nombre 3 pour le handler.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Étant donné const client = hc<AppType>('http://api.test', { headers: { 'X-App': 'shop' } }) et un appel client.items.$get(), quelle URL et quel en-tête la requête utilise-t-elle ?",
    "options": [
      "GET http://api.test/items sans en-tête personnalisé, car les en-têtes ne s'appliquent qu'à $post",
      "POST http://api.test/items avec l'en-tête dans le corps JSON",
      "GET http://api.test/X-App avec shop comme valeur de requête",
      "GET http://api.test/items avec X-App: shop fourni par les options du client à chaque appel"
    ],
    "correctIndex": 3,
    "explanation": "Les en-têtes au niveau client issus des options hc sont appliqués aux requêtes émises par le client. Le $get vers /items porte X-App: shop aux côtés de la route typée.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Étant donné new Hono<{ Variables: { traceId: string } }>() et un handler lisant c.var.traceId sans qu'aucun middleware l'ait défini, qu'observe le handler à l'exécution ?",
    "options": [
      "Une garantie à la compilation que la valeur est une chaîne non vide",
      "La chaîne 'undefined' depuis c.var",
      "undefined à l'exécution malgré le type déclaré, car les types ne remplissent pas le magasin par requête",
      "Une instance d'application Hono vide fournie par la factory"
    ],
    "correctIndex": 2,
    "explanation": "Les génériques décrivent la forme voulue ; ils n'exécutent pas de middleware. Si rien n'appelle c.set('traceId', ...), la valeur à l'exécution est absente quel que soit le type déclaré.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "typescript",
      "context"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Étant donné app.use('/deals/*', basicAuth({ verify: (u, p) => u === 'promo' && p === 'deal1' })) et GET /deals/today avec Basic promo:deal1, plus GET /catalog sans auth, les résultats sont ?",
    "options": [
      "Les deux requêtes retournent 401, car l'auth limitée s'applique globalement",
      "GET /deals/today retourne 401 et /catalog retourne 200",
      "GET /deals/today passe l'auth vers son handler tandis que /catalog n'exécute jamais le middleware limité et retourne normalement",
      "Les deux handlers s'exécutent sans auth, car basicAuth ne fait que journaliser les identifiants"
    ],
    "correctIndex": 2,
    "explanation": "basicAuth limité au chemin ne garde que /deals/*. Des identifiants corrects atteignent le handler deals ; /catalog est hors du motif et inchangé.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/basic-auth",
    "topics": [
      "authentication",
      "middleware"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Étant donné jwt({ secret: 's3cr3t', cookie: 'auth' }) et une requête portant Cookie: auth=<valid-token>, le handler protégé lit le payload comme ?",
    "options": [
      "401, car le middleware jwt ignore les cookies quand un secret est défini",
      "undefined, car les tokens cookie ont besoin de decode() dans le handler",
      "Le payload vérifié depuis c.get('jwtPayload'), car le token cookie a été vérifié comme un token Bearer",
      "Un 500, car les noms de cookies ne peuvent pas contenir 'auth'"
    ],
    "correctIndex": 2,
    "explanation": "Avec cookie configuré, le middleware jwt extrait le token de ce cookie et le vérifie de la même manière. Le code en aval lit le payload vérifié comme d'habitude.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt",
      "cookies"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Étant donné cors({ origin: 'https://shop.example', allowHeaders: ['X-Cart-Id'] }) et un preflight demandant X-Cart-Id, la réponse preflight inclut ?",
    "options": [
      "Un 401 demandant la valeur X-Cart-Id",
      "Aucun allow-headers, car allowHeaders n'affecte que les requêtes réelles",
      "Access-Control-Allow-Origin: * remplaçant l'origine configurée",
      "Access-Control-Allow-Headers listant X-Cart-Id (plus les défauts), de sorte que le navigateur peut envoyer cet en-tête sur la requête réelle"
    ],
    "correctIndex": 3,
    "explanation": "Le preflight négocie les en-têtes de requête personnalisés. Lister X-Cart-Id dans allowHeaders l'annonce dans Access-Control-Allow-Headers afin que la requête de suivi puisse le porter.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Étant donné un handler : setCookie(c, 'lang', 'fr=CA', { path: '/' }); puis une requête ultérieure envoie Cookie: lang=fr=CA, getCookie(c, 'lang') retourne ?",
    "options": [
      "'fr'",
      "La paire complète 'lang=fr=CA' incluant le nom",
      "undefined, car les valeurs avec '=' sont abandonnées",
      "'fr=CA', car la valeur peut légalement contenir '=' et l'analyse ne divise qu'au premier '='"
    ],
    "correctIndex": 3,
    "explanation": "L'analyse des cookies divise chaque paire à son premier '='. Le reste 'fr=CA' est la valeur, d'où le retour intact de getCookie.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Étant donné un handler SSE utilisant streamSSE qui écrit l'événement 'tick' avec data '1', puis '2', un EventSource qui se reconnecte et a envoyé Last-Event-ID: 1 doit recevoir ?",
    "options": [
      "Les deux événements fusionnés en un seul champ data",
      "Automatiquement l'événement manqué '2' renvoyé par Hono core",
      "Un 404, car les flux SSE ne peuvent pas être reconnectés",
      "Uniquement un abonnement neuf sans garantie de rejeu du protocole lui-même ; le rejeu dépend du handler serveur utilisant le dernier id pour reprendre sa source d'événements"
    ],
    "correctIndex": 3,
    "explanation": "La reconnexion SSE est un comportement du navigateur ; la reprise est une logique applicative. Le serveur lit lui-même Last-Event-ID et décide quoi rejouer depuis son propre journal d'événements.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Étant donné getRequestListener(app) passé à un http.createServer existant, une requête Node entrante est gérée par ?",
    "options": [
      "Le client RPC interceptant le trafic socket",
      "Hono ouvrant un second serveur sur un port aléatoire par requête",
      "Un middleware Express synthétisé depuis les routes",
      "L'écouteur la convertissant en une Request Fetch, appelant app.fetch et écrivant la Response en retour sur l'objet de réponse Node"
    ],
    "correctIndex": 3,
    "explanation": "getRequestListener est le pont Node : il adapte req/res aux objets Fetch qu'attend app.fetch et retransmet la Response retournée en sortie.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Étant donné const billing = new Hono().post('/charge', h); app.route('/pay', billing); une requête POST /pay/charge est servie par ?",
    "options": [
      "404, car route() ne monte que les handlers GET",
      "Le handler notFound de l'application racine, car les POST de sous-application sont abandonnés",
      "Le handler /charge de billing sous le préfixe /pay, retournant sa réponse normale",
      "Un handler GET /charge, car POST est réécrit au montage"
    ],
    "correctIndex": 2,
    "explanation": "Le montage préserve les méthodes autant que les chemins. POST /pay/charge correspond à la route POST /charge de la sous-application composée sous /pay.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Étant donné le middleware cache avec maxAge 60 sur un GET /feed qui retourne 'v1', un second GET identique dans les 60 secondes reçoit ?",
    "options": [
      "Un nouveau 500, car les réponses en cache expirent immédiatement",
      "Une redirection vers /feed?cached=1",
      "v1 seulement si le client renvoie un ETag",
      "La réponse 'v1' stockée avec la fraîcheur Cache-Control au lieu de réexécuter le handler dans le maxAge"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware de cache stocke la réponse sous sa clé pendant la fenêtre maxAge. Les requêtes répétées dans cette fenêtre sont servies depuis le cache sans réexécuter le handler.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Étant donné le JSX const Row = (p) => <li {...p}>{p.label}</li> utilisé comme <Row class=\"hot\" label=\"Sale\" />, le <li> rendu contient ?",
    "options": [
      "Rien, car les composants ne peuvent pas propager sur les éléments",
      "Uniquement label=\"Sale\", car class est consommée par le composant",
      "Le texte littéral '{...p}', car les propagations ne sont pas compilées",
      "class=\"hot\" label=\"Sale\" comme attributs et 'Sale' comme texte, car la propagation transmet les props tandis que les enfants rendent le label"
    ],
    "correctIndex": 3,
    "explanation": "Propager p sur <li> transmet ses entrées comme attributs, et {p.label} se rend comme texte de l'élément. Les composants enveloppes comme Row reposent exactement sur cette transmission.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Étant donné app.onError((err, c) => { throw new Error('formatter down') }) et un handler qui lève new Error('db'), une requête GET reçoit ?",
    "options": [
      "Le corps d'erreur 'db' d'origine, car onError est réessayé",
      "Un 200 avec un corps vide issu du formateur en échec",
      "Un blocage, car le traitement d'erreurs attend le retour de onError",
      "Une réponse de repli générique 500, car le formateur d'erreurs personnalisé a lui-même échoué"
    ],
    "correctIndex": 3,
    "explanation": "Un onError qui lève ne peut pas être son propre repli. Hono répond avec une réponse d'erreur de dernier recours au lieu de récursion ou de blocage.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Étant donné un handler Workers : c.executionCtx.waitUntil(logLater()); return c.text('ok'), le client reçoit ?",
    "options": [
      "'ok' seulement après la fin de logLater(), car waitUntil bloque la réponse",
      "Un flux qui reste ouvert jusqu'à la fin de la journalisation",
      "Rien tant que la prochaine requête ne déclenche pas la journalisation",
      "'ok' immédiatement, pendant que logLater() continue sous waitUntil après l'envoi de la réponse"
    ],
    "correctIndex": 3,
    "explanation": "waitUntil sert au travail post-réponse sur Workers. Le client reçoit une réponse immédiatement et le runtime garde l'invocation en vie pour la promise de journalisation.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Étant donné app.use(first, second) où chacun journalise 'in' avant await next() et 'out' après, et un handler qui journalise 'H', la séquence de log est ?",
    "options": [
      "second-in, first-in, H, first-out, second-out",
      "H, first-in, second-in, first-out, second-out",
      "first-in, H, second-in, second-out, first-out",
      "first-in, second-in, H, second-out, first-out"
    ],
    "correctIndex": 3,
    "explanation": "use() variadique se compose dans l'ordre listé. first est le plus externe : il entre en premier et sort en dernier, second et le handler étant imbriqués en lui.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Étant donné le middleware : c.res = c.text('preset', 202); await next() n'est jamais appelé par le handler, qui retourne simplement ; un GET reçoit ?",
    "options": [
      "Un 500, car le handler a retourné undefined",
      "204 avec un corps vide forcé par le retour undefined",
      "La réponse texte implicite propre du handler",
      "202 avec le corps 'preset', car la réponse de Context définie en amont tient quand le handler n'en produit aucune"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware amont court-circuite la chaîne avec c.res pré-défini, donc aucun handler en aval ne s'exécute. Cette réponse pré-définie est la réponse finale.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers",
      "middleware"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Étant donné qu'un client envoie l'en-tête 'AUTHORIZATION: Bearer tok' et qu'un handler lit c.req.header('authorization'), la valeur est ?",
    "options": [
      "undefined, car la casse doit correspondre exactement",
      "La chaîne vide, car les noms d'en-têtes sont sensibles à la casse dans Fetch",
      "'Bearer tok', car la recherche Headers est insensible à la casse",
      "'authorization', car la recherche fait écho au nom interrogé"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers normalise la recherche de noms sans tenir compte de la casse. Le handler qui demande 'authorization' trouve l'entrée 'AUTHORIZATION' du client.",
    "docUrl": "https://hono.dev/docs/api/request",
    "topics": [
      "request-and-response"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Étant donné hc<AppType>('http://unused.test', { fetch: async () => new Response(JSON.stringify({ stub: true }), { status: 200 }) }) et await client.ping.$get(), l'appel retourne ?",
    "options": [
      "Une erreur réseau, car unused.test ne se résout pas",
      "La vraie réponse /ping fetchée en HTTP",
      "Un 404 depuis le serveur à unused.test",
      "La réponse stubée 200 { stub: true }, car le fetch personnalisé répond au lieu du réseau"
    ],
    "correctIndex": 3,
    "explanation": "L'option fetch remplace le transport. hc remet la requête au fetch fourni, de sorte que les tests peuvent stubber des réponses de façon déterministe sans aucun serveur.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "testing"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Étant donné le middleware jwt plus un middleware de rôle après lui, et une requête avec un token valide dont le claim role est 'viewer' frappant un handler réservé aux admins, la réponse est ?",
    "options": [
      "401, car les échecs de rôle sont des échecs d'authentification",
      "200, car un token valide accorde tous les rôles",
      "Une redirection vers /login avec la session viewer conservée",
      "403 Forbidden, car l'utilisateur s'est authentifié mais n'est pas autorisé pour l'admin"
    ],
    "correctIndex": 3,
    "explanation": "401 signifie non identifié ; 403 signifie identifié mais non autorisé. Le contrôle de rôle après une authentification réussie produit correctement un 403 pour le viewer.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication",
      "jwt"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Étant donné cors({ origin: 'https://admin.example', allowHeaders: ['Authorization', 'X-Trace'] }) et un preflight depuis cette origine demandant l'en-tête X-Trace, le navigateur continue car ?",
    "options": [
      "Le preflight réussit toujours pour les requêtes sur le même chemin",
      "allowHeaders est ignoré pour les requêtes credentialées",
      "La réponse fait écho à Access-Control-Allow-Origin pour admin.example et liste X-Trace parmi les en-têtes autorisés",
      "Le serveur répond au preflight avec la valeur X-Trace elle-même"
    ],
    "correctIndex": 2,
    "explanation": "Une origine correspondante plus X-Trace dans Access-Control-Allow-Headers satisfait la négociation preflight. Le navigateur envoie ensuite la requête réelle avec cet en-tête.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Étant donné qu'un handler streame un corps amont : const up = await fetch('https://files.example/big'); return new Response(up.body), un client qui le télécharge reçoit ?",
    "options": [
      "Tout le corps réencodé en JSON par Hono core",
      "Un 500, car les handlers ne peuvent retourner que des résultats c.text/c.json",
      "Un corps vide, car les flux amont ne peuvent pas être retournés",
      "Des chunks transmis au fur et à mesure que l'amont les produit, sans tamponner le fichier complet dans le handler"
    ],
    "correctIndex": 3,
    "explanation": "Retourner une Response sur le ReadableStream amont transmet les octets incrémentalement. La mémoire reste bornée au lieu de charger le fichier entier d'abord.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming",
      "request-and-response"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Étant donné const listener = getRequestListener(app); const server = http.createServer(listener); server.listen(3100), les requêtes au port 3100 sont gérées par ?",
    "options": [
      "Un routage de style Express synthétisé par l'adaptateur",
      "La diffusion de fichiers statiques uniquement, les routes étant ignorées",
      "Le client RPC s'exécutant dans le processus Node",
      "app.fetch de Hono atteint via l'écouteur convertissant chaque requête Node"
    ],
    "correctIndex": 3,
    "explanation": "Votre propre serveur Node reçoit les sockets ; l'écouteur adapte chaque requête en forme Fetch, invoque app.fetch et écrit la Response en retour.",
    "docUrl": "https://hono.dev/docs/getting-started/nodejs",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Étant donné const sub = new Hono().basePath('/v2').get('/status', h); app.route('/api', sub); GET /api/status retourne ?",
    "options": [
      "200 depuis h, car basePath est abandonné au montage",
      "404, car basePath et route() ne peuvent pas coexister",
      "200 depuis h à /api/v2/status uniquement, car les deux préfixes se cumulent",
      "Une redirection de /api/status vers /api/v2/status"
    ],
    "correctIndex": 2,
    "explanation": "Le montage ajoute /api en préfixe pendant que le basePath propre de la sous-application préfixe déjà /v2. Le chemin effectif est /api/v2/status, donc /api/status ne correspond à rien.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Étant donné le middleware cache avec maxAge 30 devant GET /feed, et une requête arrivant après 31 secondes, le handler s'exécute à nouveau car ?",
    "options": [
      "Les entrées de cache sont indexées uniquement par user agent",
      "maxAge n'est qu'une indication que les navigateurs peuvent ignorer côté serveur",
      "L'entrée stockée a dépassé sa durée de fraîcheur, donc le middleware réexécute l'aval et stocke la nouvelle réponse",
      "Le client reçoit 304 car l'expiration maxAge synthétise des requêtes conditionnelles"
    ],
    "correctIndex": 2,
    "explanation": "Après maxAge, la copie en cache est obsolète. Le middleware rate (ou revalide) et le handler produit une réponse fraîche à stocker pour la fenêtre suivante.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cache",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Étant donné le JSX <span {...{ id: 'x1', title: 'Tip' }}>hi</span> rendu avec c.html, le span de sortie porte ?",
    "options": [
      "Aucun attribut, car les propagations d'objet sont ignorées sur les éléments",
      "Les attributs id=\"x1\" et title=\"Tip\" avec le texte 'hi'",
      "Un nom d'attribut littéral '{...}'",
      "Uniquement le title, car id est réservé par le runtime"
    ],
    "correctIndex": 1,
    "explanation": "Propager un objet sur un élément intrinsèque assigne chaque clé comme attribut. Le span se rend avec id et title autour de son texte.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Étant donné const ctrl = new AbortController(); ctrl.abort(); const res = await app.request(new Request('http://t/slow', { signal: ctrl.signal })) et un handler qui attend une longue opération vérifiant c.req.raw.signal.aborted, le handler observe ?",
    "options": [
      "signal.aborted === false, car app.request retire les signaux",
      "Une réponse normale terminée, car les requêtes annulées sont réessayées",
      "signal.aborted === true, de sorte que le handler peut abandonner le travail pour un client déjà parti",
      "signal.aborted === true mais seulement après le retour du handler, car les signaux sont tamponnés"
    ],
    "correctIndex": 2,
    "explanation": "La Request passée à app.request porte son signal dans le handler comme c.req.raw.signal. Un signal déjà annulé permet au code sensible à l'annulation de s'arrêter immédiatement.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "testing",
      "request-and-response"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Étant donné des préfixes de style TrieRouter /orgs/:org/settings et /orgs/:org/members, une requête vers /orgs/o1/settings est appariée en traversant ?",
    "options": [
      "Le segment partagé /orgs/:org une fois, puis en bifurquant vers la branche settings",
      "Chaque motif enregistré depuis le début dans l'ordre d'enregistrement",
      "Une recherche de cookie avant toute correspondance de chemin",
      "La table de routes du client RPC au lieu du routeur serveur"
    ],
    "correctIndex": 0,
    "explanation": "Un arbre de segments partage le préfixe commun pendant la recherche. La correspondance parcourt /orgs, la capture :org, puis sélectionne la branche settings en dessous.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Étant donné deux requêtes concurrentes dont les handlers attendent tous deux un sleep après qu'un middleware a défini c.set('userId', <utilisateur de cette requête>), chaque handler lisant c.get('userId') voit ?",
    "options": [
      "Quel que soit le userId défini le plus récemment par l'une ou l'autre requête",
      "undefined pour les deux, car les sets sont perdus à travers les awaits",
      "Le même premier userId dans les deux réponses",
      "Le userId propre de sa requête, car le stockage du Context est par requête même pendant l'entrelacement des handlers"
    ],
    "correctIndex": 3,
    "explanation": "Chaque requête possède son Context indépendamment de l'entrelacement aux awaits. Les handlers concurrents n'observent jamais les valeurs c.set les uns des autres.",
    "docUrl": "https://hono.dev/docs/api/context",
    "topics": [
      "context",
      "middleware"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Étant donné app.on('PURGE', '/cache', (c) => c.text('purged')) et GET /cache, la réponse est ?",
    "options": [
      "'purged', car app.on fait correspondre toutes les méthodes pour le chemin",
      "405 Method Not Allowed synthétisé par le routage core",
      "404 depuis notFound, car seul un handler PURGE est enregistré pour /cache",
      "200 avec un corps de confirmation de purge vide"
    ],
    "correctIndex": 2,
    "explanation": "app.on enregistre exactement la méthode listée. Un GET ne correspond à aucun handler sur ce chemin, donc le traitement notFound par défaut répond au lieu d'exécuter le handler PURGE.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "handlers"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Étant donné zValidator('cookie', z.object({ theme: z.enum(['light', 'dark']) })) et Cookie: theme=neon, le résultat est ?",
    "options": [
      "Passe avec theme 'neon', car les enums acceptent toute chaîne",
      "Passe avec theme abandonné, car les valeurs enum inconnues sont retirées",
      "Échoue à la validation (400 par défaut), car 'neon' n'est pas dans l'enum",
      "Un 500, car les cibles cookie ne peuvent pas être validées"
    ],
    "correctIndex": 2,
    "explanation": "La cible cookie collecte les cookies en un objet que le schéma vérifie. 'neon' viole l'enum, donc la validation échoue avec la réponse d'échec par défaut.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "cookies"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Étant donné const route = new Hono().get('/health', (c) => c.json({ ok: true }, 200)); export type Route = typeof route; hc<Route>('http://h').health.$get() le typage pour 200 inclut ?",
    "options": [
      "Un type d'erreur, car les réponses 200 ne peuvent pas être typées",
      "{ ok: boolean } sur la branche succès appariée par le statut 200",
      "Uniquement la chaîne d'URL, car $get ne retourne aucun type de corps",
      "Les propriétés de toutes les routes du fichier, fusionnées"
    ],
    "correctIndex": 1,
    "explanation": "c.json(obj, 200) contribue { ok: boolean } comme type de payload 200. hc fait le narrowing du résultat par ce littéral de statut.",
    "docUrl": "https://hono.dev/docs/guides/rpc",
    "topics": [
      "rpc-client",
      "typescript"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Étant donné new Hono<{ Bindings: { DB: string } }>() avec le handler c.env.DB.concat('!') et app.request('/x', {}, { DB: 'main' }), le handler retourne selon DB 'main' comme ?",
    "options": [
      "Une erreur de type au site d'appel app.request, car l'env ne peut pas être simulé",
      "undefined.concat qui lève, car les simulations contournent le typage Bindings",
      "'main!' typé comme string, car l'env simulé satisfait la forme Bindings déclarée",
      "Une chaîne vide, car les valeurs d'env simulées sont abandonnées"
    ],
    "correctIndex": 2,
    "explanation": "Le troisième argument de app.request est l'objet bindings simulé. Fournir DB: 'main' satisfait la forme déclarée, donc le handler calcule sur cette valeur.",
    "docUrl": "https://hono.dev/docs/guides/testing",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Étant donné bearerAuth({ verifyToken: async (t) => t.startsWith('live_') }) sur /v2/* et une requête à /v2/me avec Authorization: Bearer live_abc, le handler voit ?",
    "options": [
      "401, car bearerAuth n'accepte que des tokens depuis des cookies",
      "403, car les préfixes de token sont traités comme des rôles",
      "500, car verifyToken doit être synchrone",
      "La réponse du handler /v2/me, car le token a passé le contrôle de préfixe dans verifyToken"
    ],
    "correctIndex": 3,
    "explanation": "bearerAuth délègue la décision à verifyToken. 'live_abc' satisfait le prédicat de préfixe, donc la requête continue en aval.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/bearer-auth",
    "topics": [
      "authentication"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Étant donné jwt({ secret: 'k', alg: 'HS256' }) et un token dont le claim exp est dans le passé envoyé à une route protégée, la réponse est ?",
    "options": [
      "200 avec le payload expiré pris pour argent comptant pour une requête de grâce",
      "500, car les tokens expirés sont des erreurs serveur",
      "401 depuis le middleware jwt, car l'expiration fait partie de la vérification",
      "302 redirection vers un endpoint de refresh inventé par le middleware"
    ],
    "correctIndex": 2,
    "explanation": "La vérification inclut exp. Un token expiré est rejeté avec 401 avant que les handlers puissent faire confiance à ses claims.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/jwt",
    "topics": [
      "jwt"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Étant donné cors({ origin: ['https://one.example', 'https://two.example'] }) et un GET cross-origin simple depuis https://two.example, la réponse porte ?",
    "options": [
      "Access-Control-Allow-Origin: https://two.example, en écho de l'origine configurée correspondante",
      "Access-Control-Allow-Origin: * car les listes s'effondrent en wildcard",
      "Aucun en-tête CORS, car les requêtes simples sautent le middleware CORS",
      "Access-Control-Allow-Origin: https://one.example, la première entrée de la liste toujours"
    ],
    "correctIndex": 0,
    "explanation": "Avec une liste d'origines, le middleware fait correspondre l'Origin de la requête à la liste et fait écho à l'entrée correspondante, ici two.example.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/cors",
    "topics": [
      "cors"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Étant donné un handler : const pref = getCookie(c, 'theme') ?? 'light'; return c.text(pref) et une requête sans cookie theme, le corps est ?",
    "options": [
      "'undefined' comme texte littéral",
      "Un 500, car getCookie lève quand absent",
      "'light', car le repli nullish fournit le défaut quand le cookie est absent",
      "Un corps vide, car text() abandonne les préférences undefined"
    ],
    "correctIndex": 2,
    "explanation": "getCookie retourne undefined pour un cookie manquant. L'opérateur ?? substitue 'light', donnant au handler sa préférence par défaut.",
    "docUrl": "https://hono.dev/docs/helpers/cookie",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Étant donné que streamSSE écrit sur un timer lent et que le client se déconnecte, onAbort du handler se déclenche pour qu'il puisse ?",
    "options": [
      "Redémarrer le flux automatiquement pour le même client",
      "Annuler les timers et se désabonner de son producteur au lieu d'écrire dans un socket mort",
      "Compresser les chunks restants pour la reconnexion",
      "Renvoyer le dernier id d'événement comme cookie"
    ],
    "correctIndex": 1,
    "explanation": "onAbort notifie le producteur que le consommateur a disparu. Le handler doit arrêter timers et abonnements plutôt que de continuer à générer des événements que personne ne reçoit.",
    "docUrl": "https://hono.dev/docs/helpers/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Étant donné Deno.serve({ port: 8000, handler: app.fetch }) et une requête au port 8000, Deno la livre en ?",
    "options": [
      "Appelant app.fetch avec une Request standard et utilisant la Response retournée",
      "Démarrant un serveur adaptateur Node en arrière-plan",
      "Transpilant les handlers en routes Deno.serveHttp automatiquement",
      "Invoquant le client RPC pour chaque socket entrant"
    ],
    "correctIndex": 0,
    "explanation": "Deno parle Fetch nativement, donc app.fetch est le handler de serve. Aucune couche de traduction d'adaptateur n'est nécessaire entre Deno et l'application.",
    "docUrl": "https://hono.dev/docs/getting-started/deno",
    "topics": [
      "adapters-and-runtimes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Étant donné qu'un handler appelle une requête ORM (fonction async simple) puis retourne c.json(rows), quelle intégration spécifique à Hono est nécessaire ?",
    "options": [
      "Enregistrer l'ORM comme routeur",
      "Remplacer app.fetch par le client ORM",
      "Rien de spécifique au framework : les rows attendues ne sont que des données pour c.json dans un handler async",
      "Une sous-application montée par modèle"
    ],
    "correctIndex": 2,
    "explanation": "Les bibliothèques écosystème sont du code async ordinaire dans les handlers. Hono route la requête ; l'appel ORM est simplement un travail attendu avant de répondre.",
    "docUrl": "https://hono.dev/docs/concepts/stacks",
    "topics": [
      "ecosystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Étant donné const api = new Hono().get('/items', h); const app = new Hono().route('/v1', api); GET /v1/items atteint h, et GET /items atteint ?",
    "options": [
      "h aussi, car les montages enregistrent aussi le sous-chemin nu",
      "Le handler notFound de la sous-application api",
      "Une redirection vers /v1/items émise par route()",
      "404 depuis l'application racine, car la sous-route n'existe que sous son montage /v1"
    ],
    "correctIndex": 3,
    "explanation": "Le montage compose les chemins sous le préfixe uniquement. Le chemin nu /items n'a jamais été enregistré sur l'application racine, donc il tombe dans notFound.",
    "docUrl": "https://hono.dev/docs/guides/best-practices",
    "topics": [
      "sub-apps"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Étant donné les middlewares etag() et compress() tous deux enregistrés, un GET répété dont la représentation compressée est inchangée doit retourner ?",
    "options": [
      "200 avec le corps compressé complet car les etags ne s'appliquent qu'à l'encodage identity",
      "304 sans corps quand If-None-Match correspond au tag de la représentation courante",
      "Un 304 compressé portant quand même le corps complet",
      "412 car deux middlewares de cache entrent en conflit"
    ],
    "correctIndex": 1,
    "explanation": "Un validateur correspondant mérite un 304 sans corps pour la représentation servie. La compression modifie les octets selon la négociation, mais un tag apparié court-circuite toujours le corps.",
    "docUrl": "https://hono.dev/docs/middleware/builtin/etag",
    "topics": [
      "caching-and-compression"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Étant donné le composant JSX const Item = ({ label }) => <li>{label}</li> et <ul><Item label=\"Pen\" /></ul> via c.html, la sortie contient ?",
    "options": [
      "<ul><li>Pen</li></ul>",
      "<ul>Pen</ul> sans le li que retourne le composant",
      "<ul><Item label=\"Pen\" /></ul> comme texte littéral",
      "Rien, car les composants ont d'abord besoin d'une hydratation client"
    ],
    "correctIndex": 0,
    "explanation": "Le JSX serveur invoque la fonction composant et émet son <li> retourné dans le <ul>. La prop label devient le texte de l'élément.",
    "docUrl": "https://hono.dev/docs/guides/jsx",
    "topics": [
      "jsx-and-html"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Étant donné const res = await app.request('/boom'); où le handler lève new HTTPException(418, { message: 'teapot' }) et qu'aucun onError n'est défini, res.status vaut ?",
    "options": [
      "500, car HTTPException vaut par défaut erreur serveur",
      "418 avec le message de l'exception traité par le traitement d'erreurs par défaut",
      "200 avec 'teapot' comme corps de succès",
      "404, car les erreurs levées deviennent not-found"
    ],
    "correctIndex": 1,
    "explanation": "Le traitement par défaut honore le statut et le message choisis de HTTPException. Seules les erreurs non HTTP inattendues se réduisent à un 500 générique.",
    "docUrl": "https://hono.dev/docs/api/hono",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Étant donné app.get('/dup/:a', h1) et app.get('/dup/:b', h2) avec h1 qui appelle await next() et ne retourne rien, GET /dup/x est servi par ?",
    "options": [
      "h1, car le premier enregistrement l'emporte toujours même après next()",
      "Aucun des deux, car les formes dupliquées sont une erreur de démarrage",
      "h2 en aval, car next() délègue au second handler correspondant",
      "Les deux handlers en parallèle avec des corps fusionnés"
    ],
    "correctIndex": 2,
    "explanation": "Les routes de même forme se chaînent comme des middlewares. Le next() de h1 exécute h2, dont la réponse devient finale quand h1 n'ajoute rien ensuite.",
    "docUrl": "https://hono.dev/docs/concepts/routers",
    "topics": [
      "routing",
      "handlers"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Étant donné le middleware : await next(); c.res.headers.append('X-Seen', 'yes') et un handler retournant c.json({ ok: true }), une réponse GET inclut ?",
    "options": [
      "Aucun en-tête X-Seen, car le code post-next ne peut pas toucher les réponses",
      "X-Seen uniquement sur les réponses d'erreur",
      "Un champ de corps JSON dupliqué nommé X-Seen au lieu d'un en-tête",
      "X-Seen: yes ajouté à la réponse du handler au retour"
    ],
    "correctIndex": 3,
    "explanation": "Après await next(), c.res est la réponse en aval et reste mutable pour les en-têtes. Y ajouter décore la réponse finale pour le client.",
    "docUrl": "https://hono.dev/docs/concepts/middleware",
    "topics": [
      "middleware",
      "context"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Étant donné app.post('/echo', async (c) => c.json(await c.req.json())) et une variante validée où zValidator('json', schema) précède le même handler lisant c.req.valid('json'), le handler validé reçoit ?",
    "options": [
      "Le corps brut non analysé à nouveau, car les validateurs ne stockent pas les résultats",
      "Un objet vide, car valid() ne fonctionne que dans les middlewares",
      "La valeur JSON analysée selon le schéma (et possiblement coercée), prête à faire écho",
      "Un objet FormData, car les validateurs json normalisent en données de formulaire"
    ],
    "correctIndex": 2,
    "explanation": "Le validateur stocke sa sortie analysée là où valid('json') la lit. Les handlers utilisent cette valeur typée au lieu de réanalyser le flux de corps à usage unique.",
    "docUrl": "https://hono.dev/docs/guides/validation",
    "topics": [
      "validators",
      "request-and-response"
    ]
  }
];
