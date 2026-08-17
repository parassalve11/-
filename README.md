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
