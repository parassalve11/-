# Swasthya

Swasthya now has a simple two-app structure:

```text
Swassthya/
├── frontend/                 Next.js + React (JavaScript/JSX)
│   ├── app/                  Next.js App Router entry
│   └── src/                  UI, screens, state, and API helpers
└── backend/                  Node.js + Express + MongoDB
    ├── src/controllers/      Request handling
    ├── src/middleware/       Authentication and upload validation
    ├── src/models/           Mongoose models
    ├── src/routes/           Express routes
    ├── src/services/         UploadThing, OCR, AI, and notifications
    └── src/config/           Environment validation
```

The source uses `.jsx` in the frontend and `.js` in the backend. There is no
TypeScript application source and no separate shared workspace.

## Run locally

Requirements:

- Node.js 20.19 or newer
- MongoDB running locally, or a MongoDB Atlas connection string
- An UploadThing account and token for file/photo uploads

From the project root, install everything once:

```powershell
npm install
```

Create the environment files:

```powershell
if (-not (Test-Path frontend/.env.local)) { Copy-Item frontend/.env.example frontend/.env.local }
if (-not (Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
```

Open `backend/.env` and set these two values:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/swasthya
UPLOADTHING_TOKEN=your_uploadthing_token
```

Because medical reports are uploaded with `acl: "private"`, enable per-request ACL
overrides for the UploadThing app and allow private files. The backend stores the
UploadThing file key and URL in MongoDB through Mongoose; report contents are not
stored in MongoDB.

Start the frontend and backend together:

```powershell
npm run dev
```

Then open:

- Frontend: `http://localhost:3000`
- Backend health check: `http://localhost:4000/api/health`

When `OTP_PROVIDER=mock`, development login accepts OTP `123456`. Set
`OTP_PROVIDER=twilio` to send and verify real SMS codes through Twilio Verify.

## Twilio Verify OTP setup

1. Create or sign in to your account at the [Twilio Console](https://console.twilio.com/).
2. From the Console home page, copy the **Account SID** (`AC...`). For local testing,
   you can also reveal and copy the **Auth Token**.
3. Open **Verify → Services**, create a service named `Swasthya`, and copy its
   **Service SID** (`VA...`). One service handles all OTP requests.
4. For production, open **Account → API keys & tokens**, create a **Standard API
   Key**, and save both its SID (`SK...`) and secret. The secret is shown only once.
5. Add one of the following credential configurations to `backend/.env`.

Local testing with the Auth Token:

```dotenv
OTP_PROVIDER=twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_VERIFY_SERVICE_SID=VAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Production with an API key:

```dotenv
OTP_PROVIDER=twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_API_KEY_SID=SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_API_KEY_SECRET=your_api_key_secret
TWILIO_VERIFY_SERVICE_SID=VAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Restart the backend after changing `.env`. Enter phone numbers in E.164 format,
for example `+919876543210`. On a Twilio trial account, Twilio only sends OTPs to
recipient phone numbers you have verified in the Console.

## Useful commands

```powershell
npm run dev:frontend    # Next.js only
npm run dev:backend     # Express only
npm run build           # Production frontend build
npm run check           # Frontend build plus backend syntax check
```

For production, configure the real JWT/encryption keys and any real OTP, OCR, AI,
email, or notification providers listed in `backend/.env.example`.

## Upload flow

1. Next.js sends one PDF, JPEG, or PNG file to the authenticated Express endpoint.
2. Multer holds at most 10 MB in memory and the backend verifies the real file signature.
3. The backend uploads the validated file to private UploadThing storage.
4. Mongoose stores the returned UploadThing key, URL, MIME type, owner, and processing status.
5. The existing OCR/AI pipeline reads the file through a short-lived signed UploadThing URL.

Amazon S3 credentials, SDKs, storage modes, and signed-upload endpoints are no longer
part of the application.

## Deploy only the backend on Render

This repository is a monorepo, so create a **Web Service** for the existing
repository and point Render at only the backend folder:

| Render setting | Value |
| --- | --- |
| Runtime | Node |
| Root Directory | `backend` |
| Build Command | `npm install --include=optional` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |
| Environment variable | `NODE_VERSION=20.19.6` |

Do not set `PORT`; Render provides it. The root directory is important: build and
start commands then run from `backend`, and frontend-only commits do not redeploy
the API. Use `npm install --include=optional` for the current repository instead
of the root workspace lockfile because the OCR/PDF canvas dependency is native and
Render builds on Linux.

Add all production secrets from `backend/.env.example` in Render's Environment
page. At minimum, the current production validation requires MongoDB Atlas,
UploadThing, real Twilio OTP/SMS, OpenAI, SMTP, the application security keys, and
the cron/LIMS signing secrets listed in the example file.
Set `CLIENT_URL` to the frontend's exact deployed origin, without a trailing slash.
Render supplies `NODE_ENV=production` and `PORT`.

Because Render sets `NODE_ENV=production`, `assertRuntimeConfiguration()` in
`backend/src/config/env.js` refuses to boot until every one of those secrets is
present, and the deploy fails with `Production configuration is incomplete: …`
naming what is missing. For a first smoke-test deploy that runs on the mock OTP,
OCR, AI, and email providers, add `NODE_ENV=development` to the Render
environment; swap it back to `production` once the real provider credentials are
in place.

After the first deploy:

1. Copy the service's outbound CIDR ranges from **Connect > Outbound** and allow
   them in MongoDB Atlas Network Access.
2. Confirm `https://YOUR-SERVICE.onrender.com/api/health` returns `status: "ok"`.
3. Set the frontend build variable to
   `NEXT_PUBLIC_API_URL=https://YOUR-SERVICE.onrender.com/api`, then rebuild the
   frontend.

The free Render web-service tier sleeps when idle and blocks outbound SMTP ports,
so use it only for a demo. Report OCR and in-process reminder jobs are better suited
to a paid instance for production.

## Deploy only the frontend on Vercel

The same monorepo problem is solved the same way: create a Vercel project from
this repository and set **Root Directory** to `frontend` in Project Settings >
General. Vercel then auto-detects Next.js, and only the app under `frontend/`
is built and served.

| Vercel setting | Value |
| --- | --- |
| Framework Preset | Next.js (auto-detected) |
| Root Directory | `frontend` |
| Install Command | `npm install --workspace frontend --include-workspace-root` |
| Build Command | `next build` (default) |
| Output Directory | default — do not override |

Override the Install Command. Vercel keeps "Include files outside the Root
Directory" on for monorepos and installs from the root `package-lock.json`,
which pulls the root package plus both workspaces: 390 packages, including the
backend's native
OCR and PDF dependencies (`@napi-rs/canvas`, `tesseract.js`, `pdfjs-dist`,
`@google-cloud/vision`). Filtering to the frontend workspace installs 117
packages instead and skips every native build.

`frontend/.env` is git-ignored, so it never reaches Vercel. Add the API origin
under Settings > Environment Variables for the Production, Preview, and
Development environments:

```
NEXT_PUBLIC_API_URL=https://YOUR-SERVICE.onrender.com/api
```

Include the `/api` suffix — `frontend/src/lib/api.js` appends paths like
`/auth/send-otp` directly to this value. `NEXT_PUBLIC_*` variables are inlined at
build time, not read at runtime, so changing this value requires a redeploy. The
variable also has a `http://localhost:4000/api` fallback in code: if you forget
to set it, the build still succeeds and the deployed site silently calls
localhost.

Two things to know about CORS. `backend/src/app.js` passes a single origin to
`cors()`, so only the exact value of the API's `CLIENT_URL` is allowed. Set it to
the production domain, without a trailing slash. Vercel preview deployments get
unique URLs that will therefore fail CORS — either test previews against a
separate API instance, or widen the backend to accept an origin list.

The app is a client-only shell (`app/page.jsx` loads `Application` with
`ssr: false`), so `/` prerenders as static content and is served from the CDN
with no serverless function in the request path.
