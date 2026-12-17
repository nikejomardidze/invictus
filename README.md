# Invictus

One React + TypeScript project, one npm install, one development process. Express runs the API. Vite serves the React app through that same process during development. PostgreSQL runs in Docker and stores players, revoked JWT IDs, memberships and activity.

## Start on Windows

Use Node 24 and Docker Desktop with Linux containers. This edition is ready for an empty PostgreSQL database. Extract the ZIP into a clean folder named invictus. Open the folder containing package.json in VS Code. Keep the earlier downloads separate and do not copy their files into this folder.

Start Docker Desktop and wait for its engine to be running. Open PowerShell in the project folder and run each command in order.

    npm ci
    npm run db:up
    npm run dev

Visit http://127.0.0.1:5173. Use this same address throughout the sign-in flow. Keep the terminal open. The first Docker run downloads PostgreSQL 17. You do not need to create a database manually, install Drizzle separately, or run a schema push. Startup creates a local signing key and applies the migrations in migrations/ through the Drizzle migrator.

Stop the app with Ctrl+C. Run npm run db:stop to pause PostgreSQL. The named volume retains your accounts. On later starts, use npm run db:up if the database is stopped, then npm run dev. npm ci is only needed when installing or restoring dependencies.

The default database connection uses the Docker service on 127.0.0.1 port 5446. For an alternative, set DATABASE_URL in the shell to a dedicated, empty PostgreSQL database before running the app. Local Compose credentials are for development. This release assumes no older non-Drizzle tables exist. Do not point the initial migration at a populated older database without a separate baseline migration.

## Drizzle and JWT

The TypeScript tables live in api/db/schema.ts. Drizzle uses pg underneath. To change the tables later, edit that file, run npm run db:generate, review the SQL, and run npm run db:migrate or restart the app. Commit the SQL and migration metadata with the schema. npm run db:studio opens the optional local database viewer.

The API signs a 12-hour JWT using jose at registration and login, and sends it as an HTTP-only cookie scoped to /api. It checks the signature, expiry, audience, issuer and account before allowing access. Logout revokes that token ID in PostgreSQL until it expires. There is no automatic refresh in this build. Sign in again after 12 hours.

The first local run creates api/.env.jwt.local. Keep it private, outside uploads and version control. Deleting it invalidates existing sign-ins. In production, provision a separate JWT_SECRET environment variable with 32 random bytes encoded as 64 hex characters and use NODE_ENV=production with HTTPS. Never put the signing key into the React bundle or a VITE_ variable.

## Where to work

| Location | What belongs here |
| --- | --- |
| src/App.tsx | Page routes and shared layout |
| src/pages | Components for URL-level screens |
| src/features | Components and logic owned by one feature |
| src/ui | Shared interface elements such as Header and HandleField |
| src/contexts and src/hooks | Session state and the useSession hook |
| src/services/api.ts | Browser requests to /api |
| src/data | Shared world catalog and demo matches |
| src/styles | Global CSS and responsive layout |
| public/media | Hero images and video |
| api/index.ts | One HTTP listener, database startup, Vite in development |
| api/server.ts | Express configuration and route registration |
| api/routes and api/controllers | API URLs and handlers |
| api/middleware | Session checks, Zod validation, error handling |
| api/db and api/utils | Drizzle schema and connection, password and JWT helpers |
| tests | Vitest, JWT and Supertest checks |

TypeScript files that render JSX use .tsx. Other TypeScript files use .ts. Keep browser imports inside src. Server-only modules belong under api. The two tsconfig files let the type checker distinguish browser APIs from Node APIs. Both belong to the same npm project.

### Trace a feature

Open src/pages/CommunityPage.tsx and find change(). Clicking Join calls setMembership in src/features/communities/membership.ts. The shared api helper sends PUT /api/communities/eidolon. Express registers the endpoint in api/routes/communityRoutes.ts. The route checks the session and validates the body before calling api/controllers/communityController.ts. The controller uses a Drizzle transaction to save the membership and its activity together. The page calls refresh() to update Home and the community grid.

For a new feature such as messages, start with src/features/messages/ and a MessagesPage in src/pages/. Register its URL in App.tsx. Add a route and controller under api only when the feature needs server data. Put a component in ui once more than one feature shares it.

## Checks and limits

- npm test runs API and filtering tests. These tests do not change any database records.
- npm run check type-checks browser and API code.
- npm run build checks types and builds the React assets in dist. npm start serves that build locally with the same API and database.
- To check the complete flow, open Explore, choose Eidolon, register a test account, join the community and check Home. Save a profile bio and reload. Sign out and back in.
- Games and scores are sample data. No live game feeds, email verification or password reset are included.
- Keep the licensed source private. See CREDITS.md for media notes. The first scene frames a reference screenshot. Replace it with a cleared, high-resolution original before public release.
