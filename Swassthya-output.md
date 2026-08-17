# 📁 PROJECT EXPORT FOR LLMs

## 📊 Project Information

- **Project Name**: `Swassthya`
- **Generated On**: 2026-08-09 16:37:21 (Asia/Calcutta / GMT+06:30)
- **Total Files Processed**: 78
- **Export Tool**: Easy Whole Project to Single Text File for LLMs v1.1.0
- **Tool Author**: Jota / José Guilherme Pandolfi

### ⚙️ Export Configuration

| Setting | Value |
|---------|-------|
| Language | `en` |
| Max File Size | `1 MB` |
| Include Hidden Files | `false` |
| Output Format | `both` |

## 🌳 Project Structure

```
├── 📁 backend/
│   ├── 📁 docs/
│   │   └── 📁 openapi/
│   │       └── 📄 lims-v1.yaml (6.91 KB)
│   ├── 📁 scripts/
│   │   ├── 📄 create-lab-partner.js (1.72 KB)
│   │   └── 📄 ocr-smoke.js (914 B)
│   ├── 📁 src/
│   │   ├── 📁 config/
│   │   │   └── 📄 env.js (4.18 KB)
│   │   ├── 📁 controllers/
│   │   │   ├── 📄 admin.controller.js (2.3 KB)
│   │   │   ├── 📄 auth.controller.js (1.69 KB)
│   │   │   ├── 📄 internal.controller.js (718 B)
│   │   │   ├── 📄 lims.controller.js (6.81 KB)
│   │   │   ├── 📄 report.controller.js (2.91 KB)
│   │   │   └── 📄 user.controller.js (2.05 KB)
│   │   ├── 📁 lib/
│   │   │   ├── 📄 app-error.js (277 B)
│   │   │   ├── 📄 jwt.js (1.06 KB)
│   │   │   ├── 📄 lims-credentials.js (1.83 KB)
│   │   │   ├── 📄 phone.js (686 B)
│   │   │   └── 📄 pii-crypto.js (2.12 KB)
│   │   ├── 📁 middleware/
│   │   │   ├── 📄 auth.js (1.57 KB)
│   │   │   ├── 📄 error-handler.js (2.03 KB)
│   │   │   ├── 📄 lims-auth.js (923 B)
│   │   │   └── 📄 report-upload.js (918 B)
│   │   ├── 📁 models/
│   │   │   ├── 📄 AuditLog.js (1.06 KB)
│   │   │   ├── 📄 LabPartner.js (784 B)
│   │   │   ├── 📄 Report.js (2.6 KB)
│   │   │   └── 📄 User.js (1.85 KB)
│   │   ├── 📁 routes/
│   │   │   ├── 📄 admin.js (590 B)
│   │   │   ├── 📄 auth.js (227 B)
│   │   │   ├── 📄 internal.js (206 B)
│   │   │   ├── 📄 lims.js (698 B)
│   │   │   ├── 📄 reports.js (543 B)
│   │   │   └── 📄 users.js (329 B)
│   │   ├── 📁 services/
│   │   │   ├── 📄 admin-reports.js (5.09 KB)
│   │   │   ├── 📄 audit.js (766 B)
│   │   │   ├── 📄 document-preparation.js (1.74 KB)
│   │   │   ├── 📄 follow-up.js (428 B)
│   │   │   ├── 📄 lims-webhooks.js (9.09 KB)
│   │   │   ├── 📄 medical-ai.js (9.14 KB)
│   │   │   ├── 📄 medical-safety.js (4.32 KB)
│   │   │   ├── 📄 medical-schemas.js (1.21 KB)
│   │   │   ├── 📄 notifications.js (3.81 KB)
│   │   │   ├── 📄 ocr.js (5.05 KB)
│   │   │   ├── 📄 otp.js (1.6 KB)
│   │   │   ├── 📄 reminders.js (1.37 KB)
│   │   │   ├── 📄 report-file.js (2 KB)
│   │   │   ├── 📄 report-pipeline.js (5.25 KB)
│   │   │   └── 📄 storage.js (2.31 KB)
│   │   ├── 📁 shared/
│   │   │   ├── 📄 contracts.js (248 B)
│   │   │   ├── 📄 index.js (62 B)
│   │   │   └── 📄 medical.js (453 B)
│   │   ├── 📄 app.js (1.23 KB)
│   │   └── 📄 index.js (1.17 KB)
│   ├── 📄 eng.traineddata (4.96 MB)
│   └── 📄 package.json (844 B)
├── 📁 frontend/
│   ├── 📁 app/
│   │   ├── 📄 globals.css (405 B)
│   │   ├── 📄 layout.jsx (279 B)
│   │   └── 📄 page.jsx (351 B)
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📄 Brand.jsx (441 B)
│   │   │   └── 📄 Disclaimer.jsx (267 B)
│   │   ├── 📁 features/
│   │   │   └── 📁 reports/
│   │   │       ├── 📄 report-ui.js (906 B)
│   │   │       ├── 📄 ReportDetailPanel.jsx (7.05 KB)
│   │   │       ├── 📄 ReportList.jsx (2.19 KB)
│   │   │       └── 📄 UploadReportPanel.jsx (4.15 KB)
│   │   ├── 📁 lib/
│   │   │   ├── 📁 shared/
│   │   │   │   ├── 📄 contracts.js (248 B)
│   │   │   │   ├── 📄 index.js (62 B)
│   │   │   │   └── 📄 medical.js (453 B)
│   │   │   └── 📄 api.js (3.16 KB)
│   │   ├── 📁 screens/
│   │   │   ├── 📄 AdminDashboardPage.jsx (15.43 KB)
│   │   │   ├── 📄 DashboardPage.jsx (5.35 KB)
│   │   │   ├── 📄 LoginPage.jsx (4.79 KB)
│   │   │   └── 📄 OnboardingPage.jsx (5.47 KB)
│   │   ├── 📄 App.jsx (2.54 KB)
│   │   ├── 📄 Application.jsx (484 B)
│   │   ├── 📄 hooks.js (199 B)
│   │   └── 📄 store.js (1.38 KB)
│   ├── 📄 next.config.mjs (77 B)
│   ├── 📄 package.json (511 B)
│   └── 📄 postcss.config.mjs (70 B)
├── 📄 package-lock.json (98.64 KB)
├── 📄 package.json (783 B)
└── 📄 README.md (2.93 KB)
```

## 📑 Table of Contents

**Project Files:**

- [📄 backend/docs/openapi/lims-v1.yaml](#📄-backend-docs-openapi-lims-v1-yaml)
- [📄 backend/scripts/create-lab-partner.js](#📄-backend-scripts-create-lab-partner-js)
- [📄 backend/scripts/ocr-smoke.js](#📄-backend-scripts-ocr-smoke-js)
- [📄 backend/src/config/env.js](#📄-backend-src-config-env-js)
- [📄 backend/src/controllers/admin.controller.js](#📄-backend-src-controllers-admin-controller-js)
- [📄 backend/src/controllers/auth.controller.js](#📄-backend-src-controllers-auth-controller-js)
- [📄 backend/src/controllers/internal.controller.js](#📄-backend-src-controllers-internal-controller-js)
- [📄 backend/src/controllers/lims.controller.js](#📄-backend-src-controllers-lims-controller-js)
- [📄 backend/src/controllers/report.controller.js](#📄-backend-src-controllers-report-controller-js)
- [📄 backend/src/controllers/user.controller.js](#📄-backend-src-controllers-user-controller-js)
- [📄 backend/src/lib/app-error.js](#📄-backend-src-lib-app-error-js)
- [📄 backend/src/lib/jwt.js](#📄-backend-src-lib-jwt-js)
- [📄 backend/src/lib/lims-credentials.js](#📄-backend-src-lib-lims-credentials-js)
- [📄 backend/src/lib/phone.js](#📄-backend-src-lib-phone-js)
- [📄 backend/src/lib/pii-crypto.js](#📄-backend-src-lib-pii-crypto-js)
- [📄 backend/src/middleware/auth.js](#📄-backend-src-middleware-auth-js)
- [📄 backend/src/middleware/error-handler.js](#📄-backend-src-middleware-error-handler-js)
- [📄 backend/src/middleware/lims-auth.js](#📄-backend-src-middleware-lims-auth-js)
- [📄 backend/src/middleware/report-upload.js](#📄-backend-src-middleware-report-upload-js)
- [📄 backend/src/models/AuditLog.js](#📄-backend-src-models-auditlog-js)
- [📄 backend/src/models/LabPartner.js](#📄-backend-src-models-labpartner-js)
- [📄 backend/src/models/Report.js](#📄-backend-src-models-report-js)
- [📄 backend/src/models/User.js](#📄-backend-src-models-user-js)
- [📄 backend/src/routes/admin.js](#📄-backend-src-routes-admin-js)
- [📄 backend/src/routes/auth.js](#📄-backend-src-routes-auth-js)
- [📄 backend/src/routes/internal.js](#📄-backend-src-routes-internal-js)
- [📄 backend/src/routes/lims.js](#📄-backend-src-routes-lims-js)
- [📄 backend/src/routes/reports.js](#📄-backend-src-routes-reports-js)
- [📄 backend/src/routes/users.js](#📄-backend-src-routes-users-js)
- [📄 backend/src/services/admin-reports.js](#📄-backend-src-services-admin-reports-js)
- [📄 backend/src/services/audit.js](#📄-backend-src-services-audit-js)
- [📄 backend/src/services/document-preparation.js](#📄-backend-src-services-document-preparation-js)
- [📄 backend/src/services/follow-up.js](#📄-backend-src-services-follow-up-js)
- [📄 backend/src/services/lims-webhooks.js](#📄-backend-src-services-lims-webhooks-js)
- [📄 backend/src/services/medical-ai.js](#📄-backend-src-services-medical-ai-js)
- [📄 backend/src/services/medical-safety.js](#📄-backend-src-services-medical-safety-js)
- [📄 backend/src/services/medical-schemas.js](#📄-backend-src-services-medical-schemas-js)
- [📄 backend/src/services/notifications.js](#📄-backend-src-services-notifications-js)
- [📄 backend/src/services/ocr.js](#📄-backend-src-services-ocr-js)
- [📄 backend/src/services/otp.js](#📄-backend-src-services-otp-js)
- [📄 backend/src/services/reminders.js](#📄-backend-src-services-reminders-js)
- [📄 backend/src/services/report-file.js](#📄-backend-src-services-report-file-js)
- [📄 backend/src/services/report-pipeline.js](#📄-backend-src-services-report-pipeline-js)
- [📄 backend/src/services/storage.js](#📄-backend-src-services-storage-js)
- [📄 backend/src/shared/contracts.js](#📄-backend-src-shared-contracts-js)
- [📄 backend/src/shared/index.js](#📄-backend-src-shared-index-js)
- [📄 backend/src/shared/medical.js](#📄-backend-src-shared-medical-js)
- [📄 backend/src/app.js](#📄-backend-src-app-js)
- [📄 backend/src/index.js](#📄-backend-src-index-js)
- [📄 backend/package.json](#📄-backend-package-json)
- [📄 frontend/app/globals.css](#📄-frontend-app-globals-css)
- [📄 frontend/app/layout.jsx](#📄-frontend-app-layout-jsx)
- [📄 frontend/app/page.jsx](#📄-frontend-app-page-jsx)
- [📄 frontend/src/components/Brand.jsx](#📄-frontend-src-components-brand-jsx)
- [📄 frontend/src/components/Disclaimer.jsx](#📄-frontend-src-components-disclaimer-jsx)
- [📄 frontend/src/features/reports/report-ui.js](#📄-frontend-src-features-reports-report-ui-js)
- [📄 frontend/src/features/reports/ReportDetailPanel.jsx](#📄-frontend-src-features-reports-reportdetailpanel-jsx)
- [📄 frontend/src/features/reports/ReportList.jsx](#📄-frontend-src-features-reports-reportlist-jsx)
- [📄 frontend/src/features/reports/UploadReportPanel.jsx](#📄-frontend-src-features-reports-uploadreportpanel-jsx)
- [📄 frontend/src/lib/shared/contracts.js](#📄-frontend-src-lib-shared-contracts-js)
- [📄 frontend/src/lib/shared/index.js](#📄-frontend-src-lib-shared-index-js)
- [📄 frontend/src/lib/shared/medical.js](#📄-frontend-src-lib-shared-medical-js)
- [📄 frontend/src/lib/api.js](#📄-frontend-src-lib-api-js)
- [📄 frontend/src/screens/AdminDashboardPage.jsx](#📄-frontend-src-screens-admindashboardpage-jsx)
- [📄 frontend/src/screens/DashboardPage.jsx](#📄-frontend-src-screens-dashboardpage-jsx)
- [📄 frontend/src/screens/LoginPage.jsx](#📄-frontend-src-screens-loginpage-jsx)
- [📄 frontend/src/screens/OnboardingPage.jsx](#📄-frontend-src-screens-onboardingpage-jsx)
- [📄 frontend/src/App.jsx](#📄-frontend-src-app-jsx)
- [📄 frontend/src/Application.jsx](#📄-frontend-src-application-jsx)
- [📄 frontend/src/hooks.js](#📄-frontend-src-hooks-js)
- [📄 frontend/src/store.js](#📄-frontend-src-store-js)
- [📄 frontend/package.json](#📄-frontend-package-json)
- [📄 package-lock.json](#📄-package-lock-json)
- [📄 package.json](#📄-package-json)
- [📄 README.md](#📄-readme-md)

---

## 📈 Project Statistics

| Metric | Count |
|--------|-------|
| Total Files | 78 |
| Total Directories | 22 |
| Text Files | 75 |
| Binary Files | 3 |
| Total Size | 5.22 MB |

### 📄 File Types Distribution

| Extension | Count |
|-----------|-------|
| `.js` | 55 |
| `.jsx` | 13 |
| `.json` | 4 |
| `.mjs` | 2 |
| `.yaml` | 1 |
| `.traineddata` | 1 |
| `.css` | 1 |
| `.md` | 1 |

## 💻 File Code Contents

### <a id="📄-backend-docs-openapi-lims-v1-yaml"></a>📄 `backend/docs/openapi/lims-v1.yaml`

**File Info:**
- **Size**: 6.91 KB
- **Extension**: `.yaml`
- **Language**: `yaml`
- **Location**: `backend/docs/openapi/lims-v1.yaml`
- **Relative Path**: `backend/docs/openapi`
- **Created**: 2026-08-09 15:39:51 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-07-29 16:56:24 (Asia/Calcutta / GMT+06:30)
- **MD5**: `6dd95116ea600f6e41e89cb4e250641b`
- **SHA256**: `9ef4eb4a7c13576a3c81b70d78ceb33b8d059fb0c74673c9179b4db348ee54d7`
- **Encoding**: ASCII

**File code content:**

```yaml
openapi: 3.1.0
info:
  title: Swasthya LIMS/HMIS API
  version: 1.0.0
  license:
    name: Proprietary
    identifier: LicenseRef-Proprietary
  description: |
    Submit consented pathology reports for processing and retrieve privacy-limited status.
    API keys and webhook signing secrets are partner-specific and must be stored as secrets.
servers:
  - url: /api/lims/v1
    description: Current Swasthya API host
tags:
  - name: Reports
    description: Partner report submission and status operations.
security:
  - ApiKeyAuth: []
paths:
  /reports:
    post:
      tags: [Reports]
      operationId: submitReport
      summary: Submit a pathology report
      description: |
        The partner asserts that explicit AI-processing consent was collected from the patient.
        `externalReportId` is an idempotency key scoped to the authenticated partner.
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              required: [file, metadata]
              properties:
                file:
                  type: string
                  format: binary
                  description: PDF, JPEG, or PNG, maximum 10 MB.
                metadata:
                  type: string
                  contentMediaType: application/json
                  description: JSON-serialized LimsSubmissionMetadata.
                  examples:
                    - '{"externalReportId":"LAB-2026-0001","externalPatientId":"PAT-100","reportType":"Complete Blood Count","patient":{"phone":"+919876543210","name":"Synthetic Patient","email":"synthetic@example.test","age":42,"gender":"female"},"consent":{"obtained":true,"obtainedAt":"2026-07-29T10:30:00.000Z","noticeVersion":"lab-ai-consent-v1"}}'
      responses:
        '202':
          description: Accepted for processing.
          headers:
            Location:
              schema:
                type: string
              description: Relative status resource URL.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/LimsReportResponse'
        '200':
          description: Existing report returned for a repeated externalReportId.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/LimsReportResponse'
        '400':
          $ref: '#/components/responses/BadRequest'
        '401':
          $ref: '#/components/responses/Unauthorized'
  /reports/{reportId}/status:
    get:
      tags: [Reports]
      operationId: getReportStatus
      summary: Get processing and webhook status
      parameters:
        - name: reportId
          in: path
          required: true
          schema:
            type: string
            pattern: '^[a-fA-F0-9]{24}$'
      responses:
        '200':
          description: Partner-owned report status.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/LimsReportResponse'
        '401':
          $ref: '#/components/responses/Unauthorized'
        '404':
          description: Report does not exist or belongs to another partner.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ApiError'
webhooks:
  reportProcessingResult:
    post:
      operationId: receiveReportProcessingResult
      summary: Processing completion callback
      description: |
        Sent to the registered partner webhook URL. Verify
        `X-Swasthya-Signature` as HMAC-SHA256 over
        `<X-Swasthya-Timestamp>.<raw request body>`. Reject stale timestamps and deduplicate
        using `X-Swasthya-Event-Id`.
      parameters:
        - name: X-Swasthya-Event-Id
          in: header
          required: true
          schema:
            type: string
            format: uuid
        - name: X-Swasthya-Timestamp
          in: header
          required: true
          schema:
            type: string
        - name: X-Swasthya-Signature
          in: header
          required: true
          schema:
            type: string
            pattern: '^sha256=[a-f0-9]{64}$'
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/WebhookEvent'
      responses:
        '204':
          description: Event accepted.
components:
  securitySchemes:
    ApiKeyAuth:
      type: apiKey
      in: header
      name: X-API-Key
  responses:
    BadRequest:
      description: Invalid metadata or file.
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ApiError'
    Unauthorized:
      description: Missing, invalid, or inactive API key.
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/ApiError'
  schemas:
    ApiError:
      type: object
      required: [error]
      properties:
        error:
          type: object
          required: [code, message]
          properties:
            code:
              type: string
            message:
              type: string
            details: {}
    LimsReportResponse:
      type: object
      required: [report]
      properties:
        report:
          $ref: '#/components/schemas/LimsReportStatus'
    LimsReportStatus:
      type: object
      required:
        - reportId
        - externalReportId
        - processingStatus
        - hasCriticalValues
        - webhook
      properties:
        reportId:
          type: string
        externalReportId:
          type: [string, 'null']
        processingStatus:
          type: string
          enum: [uploaded, processing, completed, failed]
        reportType:
          type: [string, 'null']
        clinicalStatus:
          type: [string, 'null']
          enum: [Normal, Borderline, Critical, null]
        hasCriticalValues:
          type: boolean
        nextFollowUpDate:
          type: [string, 'null']
          format: date-time
        processingCompletedAt:
          type: [string, 'null']
          format: date-time
        errorCode:
          type: [string, 'null']
        disclaimer:
          type: [string, 'null']
        webhook:
          type: object
          required: [status, attempts, deliveredAt]
          properties:
            status:
              type: string
              enum: [not_applicable, pending, sending, delivered, failed]
            attempts:
              type: integer
              minimum: 0
            deliveredAt:
              type: [string, 'null']
              format: date-time
    WebhookEvent:
      type: object
      required: [id, type, createdAt, data]
      properties:
        id:
          type: string
          format: uuid
        type:
          type: string
          enum: [report.processing.completed, report.processing.failed]
        createdAt:
          type: string
          format: date-time
        data:
          $ref: '#/components/schemas/LimsReportStatus'

```

---

### <a id="📄-backend-scripts-create-lab-partner-js"></a>📄 `backend/scripts/create-lab-partner.js`

**File Info:**
- **Size**: 1.72 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/scripts/create-lab-partner.js`
- **Relative Path**: `backend/scripts`
- **Created**: 2026-08-09 15:40:32 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:40:32 (Asia/Calcutta / GMT+06:30)
- **MD5**: `b3c6d079f837da295a1802b3e156d6c2`
- **SHA256**: `f04f156d1d52583f86881c197bfab1f9e83dfdc1ce6a77edb2b55516cd874919`
- **Encoding**: ASCII

**File code content:**

```javascript
import "dotenv/config";
import mongoose from "mongoose";
import { env } from "../src/config/env.js";
import {
  generateLimsApiKey,
  hashLimsApiKey,
  limsApiKeyPrefix,
  webhookSecretForPartner
} from "../src/lib/lims-credentials.js";
import {
  LAB_PARTNER_TIERS,
  LabPartnerModel
} from "../src/models/LabPartner.js";
import { assertSafeWebhookUrl } from "../src/services/lims-webhooks.js";
async function createPartner() {
  const labName = process.env.LAB_PARTNER_NAME?.trim();
  const webhookUrl = process.env.LAB_PARTNER_WEBHOOK_URL?.trim() || null;
  const tier = process.env.LAB_PARTNER_TIER?.trim() || "basic";
  if (!labName || labName.length > 150) {
    throw new Error("LAB_PARTNER_NAME is required and must be at most 150 characters");
  }
  if (!LAB_PARTNER_TIERS.includes(tier)) {
    throw new Error(`LAB_PARTNER_TIER must be one of: ${LAB_PARTNER_TIERS.join(", ")}`);
  }
  if (webhookUrl) await assertSafeWebhookUrl(webhookUrl);
  await mongoose.connect(env.MONGODB_URI);
  const apiKey = generateLimsApiKey();
  const partner = await LabPartnerModel.create({
    labName,
    apiKeyHash: hashLimsApiKey(apiKey),
    apiKeyPrefix: limsApiKeyPrefix(apiKey),
    webhookUrl,
    subscriptionTier: tier
  });
  console.log(
    JSON.stringify(
      {
        partnerId: partner.id,
        labName: partner.labName,
        apiKey,
        webhookSigningSecret: webhookSecretForPartner(partner.id),
        message: "Store both credentials now. The API key is hashed and cannot be retrieved later."
      },
      null,
      2
    )
  );
}
createPartner().catch((error) => {
  console.error(error instanceof Error ? error.message : "Partner creation failed");
  process.exitCode = 1;
}).finally(async () => {
  await mongoose.disconnect();
});

```

---

### <a id="📄-backend-scripts-ocr-smoke-js"></a>📄 `backend/scripts/ocr-smoke.js`

**File Info:**
- **Size**: 914 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/scripts/ocr-smoke.js`
- **Relative Path**: `backend/scripts`
- **Created**: 2026-08-09 15:40:33 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:40:33 (Asia/Calcutta / GMT+06:30)
- **MD5**: `e81055794674c9bab58ed3b235fc0a3f`
- **SHA256**: `d1d93d274ab876d042afcb51aba46f0a3b0e40e03cf65bd45b7e0ac718fa42e0`
- **Encoding**: ASCII

**File code content:**

```javascript
import { createCanvas } from "@napi-rs/canvas";
import { createWorker } from "tesseract.js";
const canvas = createCanvas(1200, 500);
const context = canvas.getContext("2d");
context.fillStyle = "#ffffff";
context.fillRect(0, 0, canvas.width, canvas.height);
context.fillStyle = "#000000";
context.font = "bold 52px Arial";
context.fillText("SYNTHETIC PATHOLOGY REPORT", 50, 90);
context.font = "44px Arial";
context.fillText("Glucose 430 mg/dL", 50, 190);
context.fillText("Reference range 70 - 99", 50, 270);
const worker = await createWorker("eng");
try {
  const result = await worker.recognize(canvas.toBuffer("image/png"));
  if (!/glucose/i.test(result.data.text) || !/430/.test(result.data.text)) {
    throw new Error("Tesseract did not recover the expected synthetic report values");
  }
  console.info("Tesseract synthetic pathology report smoke test passed.");
} finally {
  await worker.terminate();
}

```

---

### <a id="📄-backend-src-config-env-js"></a>📄 `backend/src/config/env.js`

**File Info:**
- **Size**: 4.18 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/config/env.js`
- **Relative Path**: `backend/src/config`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:46:51 (Asia/Calcutta / GMT+06:30)
- **MD5**: `b293f7af67b0744d3f842d7e5634620d`
- **SHA256**: `51d8e2ca40e690636b3425362ded339e8962321a3041cc7ade5b90ac75323737`
- **Encoding**: ASCII

**File code content:**

```javascript
import { z } from "zod";
const optionalString = z.preprocess(
  (value) => value === "" ? void 0 : value,
  z.string().optional()
);
const booleanFromString = z.preprocess((value) => {
  if (value === "true") return true;
  if (value === "false") return false;
  return value;
}, z.boolean());
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4e3),
  CLIENT_URL: z.string().url().default("http://localhost:3000"),
  MONGODB_URI: z.string().min(1).default("mongodb://localhost:27017/swasthya"),
  JWT_SECRET: optionalString,
  JWT_EXPIRES_IN: z.string().default("7d"),
  PII_ENCRYPTION_KEY: optionalString,
  PII_SIGNING_KEY: optionalString,
  OTP_PROVIDER: z.enum(["twilio", "mock"]).default("mock"),
  MOCK_OTP_CODE: z.string().regex(/^\d{4,10}$/).default("123456"),
  TWILIO_ACCOUNT_SID: optionalString,
  TWILIO_AUTH_TOKEN: optionalString,
  TWILIO_VERIFY_SERVICE_SID: optionalString,
  TWILIO_PHONE_NUMBER: optionalString,
  OCR_PROVIDER: z.enum(["auto", "google", "tesseract", "mock"]).default("auto"),
  GOOGLE_CLOUD_PROJECT_ID: optionalString,
  GOOGLE_APPLICATION_CREDENTIALS: optionalString,
  OCR_MAX_PDF_PAGES: z.coerce.number().int().min(1).max(25).default(10),
  AI_PROVIDER: z.enum(["openai", "mock"]).default("mock"),
  OPENAI_API_KEY: optionalString,
  OPENAI_INTERPRETATION_MODEL: z.string().default("gpt-4o"),
  OPENAI_PARSING_MODEL: z.string().default("gpt-4o-mini"),
  AI_MAX_OCR_CHARS: z.coerce.number().int().min(1e4).max(5e5).default(12e4),
  PROCESS_REPORTS_INLINE: booleanFromString.default(false),
  UPLOADTHING_TOKEN: optionalString,
  UPLOADTHING_FILE_URL_TTL_SECONDS: z.coerce.number().int().min(60).max(604800).default(300),
  NOTIFICATION_PROVIDER: z.enum(["twilio", "mock"]).default("mock"),
  EMAIL_PROVIDER: z.enum(["smtp", "mock"]).default("mock"),
  SMTP_HOST: optionalString,
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_SECURE: booleanFromString.default(false),
  SMTP_USER: optionalString,
  SMTP_PASSWORD: optionalString,
  EMAIL_FROM: optionalString,
  REMINDER_CRON_ENABLED: booleanFromString.default(true),
  REMINDER_CRON_SCHEDULE: z.string().default("0 9 * * *"),
  CRON_SECRET: optionalString,
  LIMS_API_KEY_PEPPER: optionalString,
  LIMS_WEBHOOK_SIGNING_SECRET: optionalString,
  LIMS_WEBHOOK_CRON_ENABLED: booleanFromString.default(true),
  LIMS_WEBHOOK_CRON_SCHEDULE: z.string().default("* * * * *"),
  LIMS_WEBHOOK_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(20).default(5)
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Invalid server configuration: ${z.prettifyError(parsed.error)}`);
}
const env = parsed.data;
function assertRuntimeConfiguration() {
  if (env.NODE_ENV !== "production") {
    return;
  }
  const missing = [];
  for (const key of ["JWT_SECRET", "PII_ENCRYPTION_KEY", "PII_SIGNING_KEY"]) {
    if (!env[key]) {
      missing.push(key);
    }
  }
  if (env.OTP_PROVIDER !== "twilio") {
    missing.push("OTP_PROVIDER=twilio");
  }
  for (const key of [
    "TWILIO_ACCOUNT_SID",
    "TWILIO_AUTH_TOKEN",
    "TWILIO_VERIFY_SERVICE_SID"
  ]) {
    if (!env[key]) {
      missing.push(key);
    }
  }
  if (!env.UPLOADTHING_TOKEN) {
    missing.push("UPLOADTHING_TOKEN");
  }
  if (env.OCR_PROVIDER === "mock") {
    missing.push("OCR_PROVIDER=auto|google|tesseract");
  }
  if (env.AI_PROVIDER !== "openai" || !env.OPENAI_API_KEY) {
    missing.push("AI_PROVIDER=openai and OPENAI_API_KEY");
  }
  if (env.NOTIFICATION_PROVIDER !== "twilio" || !env.TWILIO_PHONE_NUMBER) {
    missing.push("NOTIFICATION_PROVIDER=twilio and TWILIO_PHONE_NUMBER");
  }
  if (env.EMAIL_PROVIDER !== "smtp" || !env.SMTP_HOST || !env.EMAIL_FROM) {
    missing.push("EMAIL_PROVIDER=smtp, SMTP_HOST, and EMAIL_FROM");
  }
  if (!env.CRON_SECRET) {
    missing.push("CRON_SECRET");
  }
  if (!env.LIMS_API_KEY_PEPPER) {
    missing.push("LIMS_API_KEY_PEPPER");
  }
  if (!env.LIMS_WEBHOOK_SIGNING_SECRET) {
    missing.push("LIMS_WEBHOOK_SIGNING_SECRET");
  }
  if (missing.length > 0) {
    throw new Error(`Production configuration is incomplete: ${missing.join(", ")}`);
  }
}
export {
  assertRuntimeConfiguration,
  env
};

```

---

### <a id="📄-backend-src-controllers-admin-controller-js"></a>📄 `backend/src/controllers/admin.controller.js`

**File Info:**
- **Size**: 2.3 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/controllers/admin.controller.js`
- **Relative Path**: `backend/src/controllers`
- **Created**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **MD5**: `aeee8db220ce32873c8b050c386a5612`
- **SHA256**: `1143203d09945efb308dc48f957bcd5d964e269df23426ebe39987a6f0b2c425`
- **Encoding**: ASCII

**File code content:**

```javascript
import { z } from "zod";

import {
  adminReportsToCsv,
  countAdminReports,
  getAdminAnalytics,
  getAdminReportRows,
} from "../services/admin-reports.js";

const optionalDate = z
  .string()
  .date()
  .optional()
  .transform((value) => (value ? new Date(`${value}T00:00:00.000Z`) : undefined));

const reportQuerySchema = z.object({
  reportType: z.string().trim().max(100).optional(),
  processingStatus: z.enum(["uploaded", "processing", "completed", "failed"]).optional(),
  aiStatus: z.enum(["Normal", "Borderline", "Critical"]).optional(),
  critical: z
    .enum(["true", "false"])
    .optional()
    .transform((value) => (value === undefined ? undefined : value === "true")),
  from: optionalDate,
  to: optionalDate,
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

const exportQuerySchema = reportQuerySchema.omit({ page: true, pageSize: true });

function toFilter(query) {
  const to = query.to ? new Date(query.to) : undefined;
  if (to) to.setUTCHours(23, 59, 59, 999);

  return {
    reportType: query.reportType,
    processingStatus: query.processingStatus,
    aiStatus: query.aiStatus,
    critical: query.critical,
    from: query.from,
    to,
  };
}

export async function getAnalytics(_request, response) {
  response.json({ analytics: await getAdminAnalytics() });
}

export async function getReports(request, response) {
  const query = reportQuerySchema.parse(request.query);
  const filter = toFilter(query);
  const skip = (query.page - 1) * query.pageSize;
  const [reports, totalItems] = await Promise.all([
    getAdminReportRows(filter, { skip, limit: query.pageSize }),
    countAdminReports(filter),
  ]);

  response.json({
    reports,
    pagination: {
      page: query.page,
      pageSize: query.pageSize,
      totalItems,
      totalPages: Math.ceil(totalItems / query.pageSize),
    },
  });
}

export async function exportReportsCsv(request, response) {
  const query = exportQuerySchema.parse(request.query);
  const reports = await getAdminReportRows(toFilter(query), { limit: 10_000 });
  const timestamp = new Date().toISOString().slice(0, 10);

  response
    .type("text/csv")
    .header("Content-Disposition", `attachment; filename="swasthya-reports-${timestamp}.csv"`)
    .send(`\uFEFF${adminReportsToCsv(reports)}`);
}

```

---

### <a id="📄-backend-src-controllers-auth-controller-js"></a>📄 `backend/src/controllers/auth.controller.js`

**File Info:**
- **Size**: 1.69 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/controllers/auth.controller.js`
- **Relative Path**: `backend/src/controllers`
- **Created**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **MD5**: `d9b85e2b9361f4c13e7cb584417b535a`
- **SHA256**: `064c5621a4f9d3a959227207b2c8089fe97070d9cdf5f7c38aa4a1795b7892ee`
- **Encoding**: ASCII

**File code content:**

```javascript
import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { signAccessToken } from "../lib/jwt.js";
import { createBlindIndex, encryptPii } from "../lib/pii-crypto.js";
import { normalizePhone } from "../lib/phone.js";
import { toPublicUser, UserModel } from "../models/User.js";
import { getOtpService } from "../services/otp.js";

const phoneSchema = z.object({
  phone: z.string().min(8).max(20),
});

const verifySchema = phoneSchema.extend({
  otp: z.string().regex(/^\d{4,10}$/),
});

export async function sendOtp(request, response) {
  const { phone: phoneInput } = phoneSchema.parse(request.body);
  const phone = normalizePhone(phoneInput);

  await getOtpService().send(phone);

  response.status(202).json({
    message: "If the number can receive verification messages, an OTP has been sent.",
  });
}

export async function verifyOtp(request, response) {
  const { phone: phoneInput, otp } = verifySchema.parse(request.body);
  const phone = normalizePhone(phoneInput);
  const approved = await getOtpService().verify(phone, otp);

  if (!approved) {
    throw new AppError(401, "INVALID_OTP", "The verification code is invalid or expired.");
  }

  const phoneHash = createBlindIndex(phone);
  let user = await UserModel.findOne({ phoneHash }).select(
    "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted",
  );

  if (!user) {
    user = await UserModel.create({
      phoneEncrypted: encryptPii(phone),
      phoneHash,
    });
  }

  const token = await signAccessToken({ userId: user.id, role: user.role });
  const publicUser = toPublicUser(user);

  response.json({
    token,
    user: publicUser,
    needsOnboarding: !publicUser.name || !publicUser.consentGiven,
  });
}

```

---

### <a id="📄-backend-src-controllers-internal-controller-js"></a>📄 `backend/src/controllers/internal.controller.js`

**File Info:**
- **Size**: 718 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/controllers/internal.controller.js`
- **Relative Path**: `backend/src/controllers`
- **Created**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **MD5**: `0286dbd90542683cf9b3f057ccf9cbaa`
- **SHA256**: `8e65367f9498512ff3c06eb1fc514a9c8dbe2afb7cd835857d39415910038077`
- **Encoding**: ASCII

**File code content:**

```javascript
import { timingSafeEqual } from "node:crypto";

import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { runDueReminders } from "../services/reminders.js";

function secretMatches(provided) {
  if (!env.CRON_SECRET || !provided) return false;
  const expected = Buffer.from(env.CRON_SECRET);
  const received = Buffer.from(provided);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function runReminderCron(request, response) {
  if (!secretMatches(request.header("x-cron-secret"))) {
    throw new AppError(401, "INVALID_CRON_SECRET", "The cron request is not authorized.");
  }

  response.json(await runDueReminders());
}

```

---

### <a id="📄-backend-src-controllers-lims-controller-js"></a>📄 `backend/src/controllers/lims.controller.js`

**File Info:**
- **Size**: 6.81 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/controllers/lims.controller.js`
- **Relative Path**: `backend/src/controllers`
- **Created**: 2026-08-09 15:48:46 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:46 (Asia/Calcutta / GMT+06:30)
- **MD5**: `fa7407322a396f128bdc3ee42a361082`
- **SHA256**: `1e3b6c5dbfbcf70c8974169f5b29baa689307a5b783e4ad9942c69ec47306dd7`
- **Encoding**: ASCII

**File code content:**

```javascript
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { Types } from "mongoose";
import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { createBlindIndex, encryptPii } from "../lib/pii-crypto.js";
import { normalizePhone } from "../lib/phone.js";
import { ReportModel } from "../models/Report.js";
import { UserModel } from "../models/User.js";
import { extensionForMimeType, validateReportBytes } from "../services/report-file.js";
import { triggerReportProcessing } from "../services/report-pipeline.js";
import { toLimsReportStatus } from "../services/lims-webhooks.js";
import { getStorageService } from "../services/storage.js";

const openApiPath = fileURLToPath(new URL("../../docs/openapi/lims-v1.yaml", import.meta.url));

const metadataSchema = z
  .object({
    externalReportId: z.string().trim().min(1).max(100),
    externalPatientId: z.string().trim().min(1).max(100).optional(),
    reportType: z.string().trim().min(1).max(100).optional(),
    patient: z.object({
      phone: z.string().min(8).max(20),
      name: z.string().trim().min(2).max(100),
      email: z.string().trim().email().max(254).optional(),
      age: z.number().int().min(0).max(125),
      gender: z.enum(["male", "female", "other"]),
    }),
    consent: z.object({
      obtained: z.literal(true),
      obtainedAt: z.string().datetime(),
      noticeVersion: z.string().trim().min(1).max(50),
    }),
  })
  .strict()
  .superRefine((metadata, context) => {
    if (new Date(metadata.consent.obtainedAt).getTime() > Date.now() + 5 * 60_000) {
      context.addIssue({
        code: "custom",
        path: ["consent", "obtainedAt"],
        message: "Consent timestamp cannot be in the future.",
      });
    }
  });

function parseMetadata(value) {
  if (typeof value !== "string") {
    throw new AppError(
      400,
      "LIMS_METADATA_REQUIRED",
      "Add the JSON metadata object as a multipart field.",
    );
  }

  try {
    return metadataSchema.parse(JSON.parse(value));
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new AppError(400, "INVALID_LIMS_METADATA", "The metadata field is not valid JSON.");
    }
    throw error;
  }
}

async function resolvePatient(metadata, partnerId) {
  const phone = normalizePhone(metadata.patient.phone);
  const phoneHash = createBlindIndex(phone);
  let user = await UserModel.findOne({ phoneHash }).select(
    "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted",
  );

  if (!user) {
    try {
      user = await UserModel.create({
        phoneEncrypted: encryptPii(phone),
        phoneHash,
        nameEncrypted: encryptPii(metadata.patient.name),
        emailEncrypted: metadata.patient.email
          ? encryptPii(metadata.patient.email.toLowerCase())
          : null,
        age: metadata.patient.age,
        gender: metadata.patient.gender,
        role: "patient",
        consentGiven: true,
        consentTimestamp: new Date(metadata.consent.obtainedAt),
        consentSource: "lims_partner",
        consentNoticeVersion: metadata.consent.noticeVersion,
        labPartnerId: partnerId,
      });
    } catch (error) {
      if (error && typeof error === "object" && error.code === 11000) {
        user = await UserModel.findOne({ phoneHash }).select(
          "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted",
        );
      } else {
        throw error;
      }
    }
  }

  if (!user || user.role !== "patient") {
    throw new AppError(
      409,
      "PATIENT_ACCOUNT_REQUIRED",
      "The supplied phone number is not associated with a patient account.",
    );
  }

  if (!user.nameEncrypted) user.nameEncrypted = encryptPii(metadata.patient.name);
  if (!user.emailEncrypted && metadata.patient.email) {
    user.emailEncrypted = encryptPii(metadata.patient.email.toLowerCase());
  }
  user.age ??= metadata.patient.age;
  user.gender ??= metadata.patient.gender;
  user.labPartnerId ??= new Types.ObjectId(partnerId);

  if (!user.consentGiven) {
    user.consentGiven = true;
    user.consentTimestamp = new Date(metadata.consent.obtainedAt);
    user.consentSource = "lims_partner";
    user.consentNoticeVersion = metadata.consent.noticeVersion;
  }

  await user.save();
  return user;
}

function limsReportKey(partnerId, mimeType) {
  const date = new Date();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `reports/lims/${partnerId}/${date.getUTCFullYear()}/${month}/${randomUUID()}.${extensionForMimeType(mimeType)}`;
}

export function getLimsOpenApi(_request, response) {
  response.sendFile(openApiPath);
}

export async function submitLimsReport(request, response) {
  if (!request.file) {
    throw new AppError(400, "FILE_REQUIRED", "Attach one pathology report file.");
  }

  const metadata = parseMetadata(request.body.metadata);
  const partnerId = request.limsPartner.partnerId;
  const externalReportIdHash = createBlindIndex(`${partnerId}:${metadata.externalReportId}`);
  const existing = await ReportModel.findOne({
    labPartnerId: partnerId,
    externalReportIdHash,
  }).select("+externalReportIdEncrypted");

  if (existing) {
    response.json({ report: toLimsReportStatus(existing) });
    return;
  }

  const mimeType = validateReportBytes(request.file.buffer, request.file.mimetype);
  const patient = await resolvePatient(metadata, partnerId);
  const stored = await getStorageService().store(
    limsReportKey(partnerId, mimeType),
    request.file.buffer,
    mimeType,
    patient.id,
  );
  const webhookConfigured = request.limsPartner.webhookConfigured;
  const report = await ReportModel.create({
    userId: patient._id,
    labPartnerId: partnerId,
    externalReportIdHash,
    externalReportIdEncrypted: encryptPii(metadata.externalReportId),
    externalPatientIdEncrypted: metadata.externalPatientId
      ? encryptPii(metadata.externalPatientId)
      : null,
    fileKey: stored.key,
    fileUrl: stored.url,
    mimeType,
    sizeBytes: stored.sizeBytes,
    reportType: metadata.reportType ?? null,
    processingStatus: "uploaded",
    webhookEventId: randomUUID(),
    webhookStatus: webhookConfigured ? "pending" : "not_applicable",
    webhookNextAttemptAt: webhookConfigured ? new Date() : null,
  });

  await triggerReportProcessing(report.id);
  const current =
    (await ReportModel.findById(report._id).select("+externalReportIdEncrypted")) ?? report;
  response
    .status(202)
    .location(`/api/lims/v1/reports/${report.id}/status`)
    .json({ report: toLimsReportStatus(current) });
}

export async function getLimsReportStatus(request, response) {
  const report = await ReportModel.findOne({
    _id: request.params.id,
    labPartnerId: request.limsPartner.partnerId,
  }).select("+externalReportIdEncrypted");

  if (!report) {
    throw new AppError(404, "LIMS_REPORT_NOT_FOUND", "The partner report was not found.");
  }

  response.json({ report: toLimsReportStatus(report) });
}

```

---

### <a id="📄-backend-src-controllers-report-controller-js"></a>📄 `backend/src/controllers/report.controller.js`

**File Info:**
- **Size**: 2.91 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/controllers/report.controller.js`
- **Relative Path**: `backend/src/controllers`
- **Created**: 2026-08-09 15:48:14 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:14 (Asia/Calcutta / GMT+06:30)
- **MD5**: `03f200a5ad144026b1aad9703affda29`
- **SHA256**: `6e8c688cc7eacce6fbededcd2191f6284441927da4a0daa4230db5551b4b2962`
- **Encoding**: ASCII

**File code content:**

```javascript
import { randomUUID } from "node:crypto";

import { AppError } from "../lib/app-error.js";
import { ReportModel } from "../models/Report.js";
import { extensionForMimeType, validateReportBytes } from "../services/report-file.js";
import { decryptMedicalData, triggerReportProcessing } from "../services/report-pipeline.js";
import { getStorageService } from "../services/storage.js";

function reportKey(userId, mimeType) {
  const date = new Date();
  const datePath = [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
  ].join("/");
  return `reports/${userId}/${datePath}/${randomUUID()}.${extensionForMimeType(mimeType)}`;
}

function toReportListItem(report) {
  return {
    id: report.id,
    reportType: report.reportType ?? null,
    mimeType: report.mimeType,
    sizeBytes: report.sizeBytes,
    processingStatus: report.processingStatus,
    aiStatus: report.aiStatus ?? null,
    hasCriticalValues: report.hasCriticalValues,
    nextFollowUpDate: report.nextFollowUpDate?.toISOString() ?? null,
    createdAt: report.createdAt.toISOString(),
  };
}

function toReportDetail(report) {
  const medicalData = report.medicalDataEncrypted
    ? decryptMedicalData(report.medicalDataEncrypted)
    : null;

  return {
    ...toReportListItem(report),
    parsedData: medicalData
      ? { header: medicalData.header, parameters: medicalData.parameters }
      : null,
    aiSummary: medicalData?.aiSummary ?? null,
    pipelineErrorCode: report.pipelineErrorCode ?? null,
  };
}

export async function uploadReport(request, response) {
  if (!request.file) {
    throw new AppError(400, "FILE_REQUIRED", "Attach one pathology report file.");
  }

  const mimeType = validateReportBytes(request.file.buffer, request.file.mimetype);
  const key = reportKey(request.auth.userId, mimeType);
  const stored = await getStorageService().store(
    key,
    request.file.buffer,
    mimeType,
    request.auth.userId,
  );
  const report = await ReportModel.create({
    userId: request.auth.userId,
    fileKey: stored.key,
    fileUrl: stored.url,
    mimeType,
    sizeBytes: stored.sizeBytes,
    processingStatus: "uploaded",
  });

  await triggerReportProcessing(report.id);
  const current =
    (await ReportModel.findById(report._id).select("+medicalDataEncrypted")) ?? report;
  response.status(201).json({ report: toReportListItem(current) });
}

export async function listReports(request, response) {
  const reports = await ReportModel.find({ userId: request.auth.userId })
    .sort({ createdAt: -1 })
    .limit(100);
  response.json({ reports: reports.map(toReportListItem) });
}

export async function getReport(request, response) {
  const report = await ReportModel.findOne({
    _id: request.params.id,
    userId: request.auth.userId,
  }).select("+medicalDataEncrypted");

  if (!report) {
    throw new AppError(404, "REPORT_NOT_FOUND", "The report was not found.");
  }

  response.json({ report: toReportDetail(report) });
}

```

---

### <a id="📄-backend-src-controllers-user-controller-js"></a>📄 `backend/src/controllers/user.controller.js`

**File Info:**
- **Size**: 2.05 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/controllers/user.controller.js`
- **Relative Path**: `backend/src/controllers`
- **Created**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:13 (Asia/Calcutta / GMT+06:30)
- **MD5**: `92387fb81fd4463529d65a58f35aea2f`
- **SHA256**: `4eff29d95fe86eb2c9fc82e05d34ecdc5375ec3d91e31efffe8bd35be602e14b`
- **Encoding**: ASCII

**File code content:**

```javascript
import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { encryptPii } from "../lib/pii-crypto.js";
import { toPublicUser, UserModel } from "../models/User.js";

const profileUpdateSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    email: z.string().trim().email().max(254).nullable().optional(),
    age: z.number().int().min(0).max(125).optional(),
    gender: z.enum(["male", "female", "other"]).optional(),
    consentGiven: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one profile field is required.",
  });

export async function getCurrentUser(request, response) {
  const user = await findCurrentUser(request.auth.userId);
  response.json({ user: toPublicUser(user) });
}

export async function updateCurrentUser(request, response) {
  const changes = profileUpdateSchema.parse(request.body);
  const user = await findCurrentUser(request.auth.userId);

  if (changes.name !== undefined) user.nameEncrypted = encryptPii(changes.name);
  if (changes.email !== undefined) {
    user.emailEncrypted = changes.email ? encryptPii(changes.email.toLowerCase()) : null;
  }
  if (changes.age !== undefined) user.age = changes.age;
  if (changes.gender !== undefined) user.gender = changes.gender;

  if (changes.consentGiven !== undefined) {
    if (changes.consentGiven && !user.consentGiven) {
      user.consentTimestamp = new Date();
      user.consentSource = "patient";
      user.consentNoticeVersion = "direct-v1";
    }
    if (!changes.consentGiven) {
      user.consentTimestamp = null;
      user.consentSource = null;
      user.consentNoticeVersion = null;
    }
    user.consentGiven = changes.consentGiven;
  }

  await user.save();
  response.json({ user: toPublicUser(user) });
}

async function findCurrentUser(userId) {
  const user = await UserModel.findById(userId).select(
    "+phoneEncrypted +nameEncrypted +emailEncrypted",
  );

  if (!user) {
    throw new AppError(404, "USER_NOT_FOUND", "The user account was not found.");
  }

  return user;
}

```

---

### <a id="📄-backend-src-lib-app-error-js"></a>📄 `backend/src/lib/app-error.js`

**File Info:**
- **Size**: 277 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/lib/app-error.js`
- **Relative Path**: `backend/src/lib`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `e0e9becfaf0f463690ba2e10512fa8cb`
- **SHA256**: `10ab17b6ef97aed2953b24466ba023ad9ee14909a78326da607c5129d9830725`
- **Encoding**: ASCII

**File code content:**

```javascript
class AppError extends Error {
  constructor(statusCode, code, message, details) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.name = "AppError";
  }
  statusCode;
  code;
  details;
}
export {
  AppError
};

```

---

### <a id="📄-backend-src-lib-jwt-js"></a>📄 `backend/src/lib/jwt.js`

**File Info:**
- **Size**: 1.06 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/lib/jwt.js`
- **Relative Path**: `backend/src/lib`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `6ccdcac4c599298803214e5a9f3b7d8c`
- **SHA256**: `4bb11ccbb7193e777d031f60cb6cc0a24d4c6abb049dcf4a37bdab21de4d9d12`
- **Encoding**: ASCII

**File code content:**

```javascript
import { SignJWT, jwtVerify } from "jose";
import { env } from "../config/env.js";
const DEVELOPMENT_JWT_SECRET = "swasthya-development-jwt-secret-change-me";
function secret() {
  const value = env.JWT_SECRET ?? (env.NODE_ENV === "production" ? void 0 : DEVELOPMENT_JWT_SECRET);
  if (!value || value.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters");
  }
  return new TextEncoder().encode(value);
}
async function signAccessToken(claims) {
  return new SignJWT({ role: claims.role }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setSubject(claims.userId).setIssuedAt().setExpirationTime(env.JWT_EXPIRES_IN).sign(secret());
}
async function verifyAccessToken(token) {
  const { payload } = await jwtVerify(token, secret(), {
    algorithms: ["HS256"]
  });
  if (typeof payload.sub !== "string" || !["patient", "admin", "lab_partner"].includes(String(payload.role))) {
    throw new Error("Token is missing required claims");
  }
  return {
    userId: payload.sub,
    role: payload.role
  };
}
export {
  signAccessToken,
  verifyAccessToken
};

```

---

### <a id="📄-backend-src-lib-lims-credentials-js"></a>📄 `backend/src/lib/lims-credentials.js`

**File Info:**
- **Size**: 1.83 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/lib/lims-credentials.js`
- **Relative Path**: `backend/src/lib`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `22dddf879eacffa80702303737ef2b21`
- **SHA256**: `52e37b17b07f74ac549824284bf0635498c249f463c4ed2645d8a96162ea3f46`
- **Encoding**: ASCII

**File code content:**

```javascript
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { env } from "../config/env.js";
const DEVELOPMENT_API_KEY_PEPPER = "swasthya-development-lims-api-key-pepper";
const DEVELOPMENT_WEBHOOK_SECRET = "swasthya-development-webhook-signing-secret";
function productionRequiredSecret(configured, developmentValue, variableName) {
  if (configured) return configured;
  if (env.NODE_ENV === "production") {
    throw new Error(`${variableName} is required in production`);
  }
  return developmentValue;
}
function apiKeyPepper() {
  return productionRequiredSecret(
    env.LIMS_API_KEY_PEPPER,
    DEVELOPMENT_API_KEY_PEPPER,
    "LIMS_API_KEY_PEPPER"
  );
}
function webhookMasterSecret() {
  return productionRequiredSecret(
    env.LIMS_WEBHOOK_SIGNING_SECRET,
    DEVELOPMENT_WEBHOOK_SECRET,
    "LIMS_WEBHOOK_SIGNING_SECRET"
  );
}
function generateLimsApiKey() {
  return `swasthya_lims_${randomBytes(32).toString("base64url")}`;
}
function hashLimsApiKey(apiKey) {
  return createHmac("sha256", apiKeyPepper()).update(apiKey).digest("hex");
}
function limsApiKeyPrefix(apiKey) {
  return apiKey.slice(0, 22);
}
function webhookSecretForPartner(partnerId) {
  return createHmac("sha256", webhookMasterSecret()).update(`partner:${partnerId}`).digest("base64url");
}
function signWebhookPayload(secret, timestamp, body) {
  return `sha256=${createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex")}`;
}
function verifyWebhookSignature(secret, timestamp, body, signature) {
  const expected = Buffer.from(signWebhookPayload(secret, timestamp, body));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
export {
  generateLimsApiKey,
  hashLimsApiKey,
  limsApiKeyPrefix,
  signWebhookPayload,
  verifyWebhookSignature,
  webhookSecretForPartner
};

```

---

### <a id="📄-backend-src-lib-phone-js"></a>📄 `backend/src/lib/phone.js`

**File Info:**
- **Size**: 686 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/lib/phone.js`
- **Relative Path**: `backend/src/lib`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `1c983a4bffa5cf8ce5c221e481f8c0ae`
- **SHA256**: `b33e5df7d04b890d838978d58f55c53fdf6ebed9b89e43a392557ff1ffea54d2`
- **Encoding**: ASCII

**File code content:**

```javascript
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { AppError } from "./app-error.js";
function normalizePhone(phoneInput) {
  const parsedPhone = parsePhoneNumberFromString(phoneInput.trim(), "IN");
  if (!parsedPhone?.isValid()) {
    throw new AppError(400, "INVALID_PHONE", "Enter a valid phone number including country code.");
  }
  return parsedPhone.number;
}
function maskPhone(phone) {
  const visibleDigits = phone.slice(-4);
  return `${phone.slice(0, Math.min(3, phone.length - 4))}${"\u2022".repeat(
    Math.max(0, phone.length - visibleDigits.length - Math.min(3, phone.length - 4))
  )}${visibleDigits}`;
}
export {
  maskPhone,
  normalizePhone
};

```

---

### <a id="📄-backend-src-lib-pii-crypto-js"></a>📄 `backend/src/lib/pii-crypto.js`

**File Info:**
- **Size**: 2.12 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/lib/pii-crypto.js`
- **Relative Path**: `backend/src/lib`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `291356b56e8d095cd7fd226902362512`
- **SHA256**: `ac5f56af9a556429d87f909b6bf1a3df7cb5ec44a2655fc71e9ff2b1c5762e38`
- **Encoding**: ASCII

**File code content:**

```javascript
import { createCipheriv, createDecipheriv, createHmac, createHash, randomBytes } from "node:crypto";
import { env } from "../config/env.js";
const DEVELOPMENT_ENCRYPTION_SEED = "swasthya-development-encryption-key";
const DEVELOPMENT_SIGNING_SEED = "swasthya-development-signing-key";
function decodeKey(value, developmentSeed, variableName) {
  if (!value) {
    if (env.NODE_ENV === "production") {
      throw new Error(`${variableName} is required in production`);
    }
    return createHash("sha256").update(developmentSeed).digest();
  }
  const decoded = Buffer.from(value, "base64");
  if (decoded.length !== 32) {
    throw new Error(`${variableName} must be a base64-encoded 32-byte key`);
  }
  return decoded;
}
function encryptionKey() {
  return decodeKey(env.PII_ENCRYPTION_KEY, DEVELOPMENT_ENCRYPTION_SEED, "PII_ENCRYPTION_KEY");
}
function signingKey() {
  return decodeKey(env.PII_SIGNING_KEY, DEVELOPMENT_SIGNING_SEED, "PII_SIGNING_KEY");
}
function encryptPii(plainText) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const authenticationTag = cipher.getAuthTag();
  return [
    "v1",
    iv.toString("base64url"),
    authenticationTag.toString("base64url"),
    ciphertext.toString("base64url")
  ].join(".");
}
function decryptPii(payload) {
  const [version, ivValue, authenticationTagValue, ciphertextValue] = payload.split(".");
  if (version !== "v1" || !ivValue || !authenticationTagValue || ciphertextValue === void 0) {
    throw new Error("Encrypted PII payload has an unsupported format");
  }
  const decipher = createDecipheriv(
    "aes-256-gcm",
    encryptionKey(),
    Buffer.from(ivValue, "base64url")
  );
  decipher.setAuthTag(Buffer.from(authenticationTagValue, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(ciphertextValue, "base64url")),
    decipher.final()
  ]).toString("utf8");
}
function createBlindIndex(value) {
  return createHmac("sha256", signingKey()).update(value).digest("hex");
}
export {
  createBlindIndex,
  decryptPii,
  encryptPii
};

```

---

### <a id="📄-backend-src-middleware-auth-js"></a>📄 `backend/src/middleware/auth.js`

**File Info:**
- **Size**: 1.57 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/middleware/auth.js`
- **Relative Path**: `backend/src/middleware`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `678397ba6ff81d5d6e8c397fc52f4b15`
- **SHA256**: `94f2cb84256c0c8aa4f560eb0795a64f487ad102b447312c2b8be385473b08d4`
- **Encoding**: ASCII

**File code content:**

```javascript
import { AppError } from "../lib/app-error.js";
import { verifyAccessToken } from "../lib/jwt.js";
import { UserModel } from "../models/User.js";
async function requireAuth(request, _response, next) {
  const authorization = request.header("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return next(new AppError(401, "AUTH_REQUIRED", "Authentication is required."));
  }
  let claims;
  try {
    claims = await verifyAccessToken(authorization.slice("Bearer ".length));
  } catch {
    return next(new AppError(401, "INVALID_SESSION", "Your session is invalid or expired."));
  }
  const user = await UserModel.findById(claims.userId).select("_id role consentGiven").lean();
  if (!user || user.role !== claims.role) {
    return next(new AppError(401, "INVALID_SESSION", "Your session is no longer valid."));
  }
  request.auth = {
    userId: String(user._id),
    role: user.role,
    consentGiven: user.consentGiven
  };
  return next();
}
function requireRole(...allowedRoles) {
  return (request, _response, next) => {
    if (!request.auth || !allowedRoles.includes(request.auth.role)) {
      return next(new AppError(403, "FORBIDDEN", "You do not have permission for this action."));
    }
    return next();
  };
}
function requireConsent(request, _response, next) {
  if (!request.auth?.consentGiven) {
    return next(
      new AppError(
        403,
        "CONSENT_REQUIRED",
        "Consent to AI-based health-report analysis is required before uploading a report."
      )
    );
  }
  return next();
}
export {
  requireAuth,
  requireConsent,
  requireRole
};

```

---

### <a id="📄-backend-src-middleware-error-handler-js"></a>📄 `backend/src/middleware/error-handler.js`

**File Info:**
- **Size**: 2.03 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/middleware/error-handler.js`
- **Relative Path**: `backend/src/middleware`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `dce1b4db0eea50819c9317a52aa245d2`
- **SHA256**: `11cdce8f1c59b310b10946d0430e06ab598cdc3d4a9cf2a095d1b469a45c919b`
- **Encoding**: ASCII

**File code content:**

```javascript
import multer from "multer";
import { ZodError } from "zod";
import { AppError } from "../lib/app-error.js";
const notFoundHandler = (_request, _response, next) => {
  next(new AppError(404, "NOT_FOUND", "The requested resource was not found."));
};
const errorHandler = (error, _request, response, _next) => {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      error: {
        code: error.code,
        message: error.message,
        ...error.details === void 0 ? {} : { details: error.details }
      }
    });
    return;
  }
  if (error instanceof ZodError) {
    response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "The request contains invalid data.",
        details: error.flatten()
      }
    });
    return;
  }
  if (error instanceof multer.MulterError) {
    const isTooLarge = error.code === "LIMIT_FILE_SIZE";
    response.status(400).json({
      error: {
        code: isTooLarge ? "FILE_TOO_LARGE" : "UPLOAD_ERROR",
        message: isTooLarge ? "Reports must be 10 MB or smaller." : "The report upload could not be accepted."
      }
    });
    return;
  }
  if (error && typeof error === "object" && "name" in error && error.name === "CastError") {
    response.status(400).json({
      error: {
        code: "INVALID_ID",
        message: "The supplied resource identifier is invalid."
      }
    });
    return;
  }
  if (error && typeof error === "object" && "code" in error && error.code === 11e3) {
    response.status(409).json({
      error: {
        code: "CONFLICT",
        message: "A resource with these details already exists."
      }
    });
    return;
  }
  console.error("Unhandled request error", {
    name: error instanceof Error ? error.name : "UnknownError",
    code: error && typeof error === "object" && "code" in error ? String(error.code) : "UNCLASSIFIED"
  });
  response.status(500).json({
    error: {
      code: "INTERNAL_ERROR",
      message: "An unexpected error occurred."
    }
  });
};
export {
  errorHandler,
  notFoundHandler
};

```

---

### <a id="📄-backend-src-middleware-lims-auth-js"></a>📄 `backend/src/middleware/lims-auth.js`

**File Info:**
- **Size**: 923 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/middleware/lims-auth.js`
- **Relative Path**: `backend/src/middleware`
- **Created**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:54 (Asia/Calcutta / GMT+06:30)
- **MD5**: `dd75a62e69d4de2ae4489f3bbd6678a7`
- **SHA256**: `2b985c7fe5228ae0b27629ed5e5bda125303054f7cf813595d557b745393a529`
- **Encoding**: ASCII

**File code content:**

```javascript
import { hashLimsApiKey } from "../lib/lims-credentials.js";
import { AppError } from "../lib/app-error.js";
import { LabPartnerModel } from "../models/LabPartner.js";
async function requireLimsApiKey(request, _response, next) {
  const apiKey = request.header("x-api-key");
  if (!apiKey || apiKey.length < 32 || apiKey.length > 200) {
    return next(new AppError(401, "LIMS_AUTH_REQUIRED", "A valid LIMS API key is required."));
  }
  const partner = await LabPartnerModel.findOne({
    apiKeyHash: hashLimsApiKey(apiKey),
    active: true
  }).select("+apiKeyHash");
  if (!partner) {
    return next(new AppError(401, "INVALID_LIMS_API_KEY", "The LIMS API key is invalid."));
  }
  request.limsPartner = {
    partnerId: partner.id,
    labName: partner.labName,
    subscriptionTier: partner.subscriptionTier,
    webhookConfigured: Boolean(partner.webhookUrl)
  };
  return next();
}
export {
  requireLimsApiKey
};

```

---

### <a id="📄-backend-src-middleware-report-upload-js"></a>📄 `backend/src/middleware/report-upload.js`

**File Info:**
- **Size**: 918 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/middleware/report-upload.js`
- **Relative Path**: `backend/src/middleware`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:46:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `00b1486a4b5aefa2f8e1eb96b16d4768`
- **SHA256**: `687ceb7b87b53b047a652369592f60adb8e92a5e33577b190b4e326bd48c8e5f`
- **Encoding**: ASCII

**File code content:**

```javascript
import { ALLOWED_REPORT_MIME_TYPES } from "../shared/index.js";
import multer from "multer";
import { AppError } from "../lib/app-error.js";
const MAX_REPORT_SIZE_BYTES = 10 * 1024 * 1024;
function createReportUpload(fieldLimit) {
  return multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: MAX_REPORT_SIZE_BYTES,
      files: 1,
      fields: fieldLimit
    },
    fileFilter: (_request, file, callback) => {
      if (!ALLOWED_REPORT_MIME_TYPES.includes(file.mimetype)) {
        callback(
          new AppError(
            400,
            "UNSUPPORTED_FILE_TYPE",
            "Only PDF, JPEG, and PNG pathology reports are accepted."
          )
        );
        return;
      }
      callback(null, true);
    }
  });
}
const reportUpload = createReportUpload(5);
const limsReportUpload = createReportUpload(2);
export {
  MAX_REPORT_SIZE_BYTES,
  limsReportUpload,
  reportUpload
};

```

---

### <a id="📄-backend-src-models-auditlog-js"></a>📄 `backend/src/models/AuditLog.js`

**File Info:**
- **Size**: 1.06 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/models/AuditLog.js`
- **Relative Path**: `backend/src/models`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **MD5**: `081120eafca558e4c3feca3bb44eca70`
- **SHA256**: `ac7aaa74ceb7c73e1c919a0fafb0f62109ec33b7ba3c696a6432da611afbca2b`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Schema, model } from "mongoose";
const auditLogSchema = new Schema(
  {
    reportId: { type: Schema.Types.ObjectId, ref: "Report", required: true, index: true },
    action: {
      type: String,
      enum: [
        "OCR_EXTRACTION",
        "AI_HEADER_PARSING",
        "AI_PARAMETER_PARSING",
        "AI_INTERPRETATION",
        "CRITICAL_NOTIFICATION",
        "FOLLOW_UP_REMINDER",
        "LIMS_WEBHOOK_DELIVERY",
        "DATA_DELETE"
      ],
      required: true,
      index: true
    },
    requestHash: { type: String, required: true },
    provider: { type: String, required: true },
    model: { type: String, default: null },
    outcome: { type: String, enum: ["success", "failure"], required: true },
    responseSnapshotEncrypted: { type: String, required: true, select: false },
    timestamp: { type: Date, default: Date.now, immutable: true, index: true }
  },
  {
    versionKey: false,
    timestamps: false
  }
);
auditLogSchema.index({ reportId: 1, timestamp: -1 });
const AuditLogModel = model("AuditLog", auditLogSchema);
export {
  AuditLogModel
};

```

---

### <a id="📄-backend-src-models-labpartner-js"></a>📄 `backend/src/models/LabPartner.js`

**File Info:**
- **Size**: 784 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/models/LabPartner.js`
- **Relative Path**: `backend/src/models`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **MD5**: `a158ba68b4f6c7711417174a1cc72b58`
- **SHA256**: `3c83d51b6ca061be9a639baa04a16d07d970953654468d699976af6b9c79b7d1`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Schema, model } from "mongoose";
const LAB_PARTNER_TIERS = ["basic", "pro", "enterprise"];
const labPartnerSchema = new Schema(
  {
    labName: { type: String, required: true, trim: true, maxlength: 150 },
    apiKeyHash: { type: String, required: true, unique: true, select: false },
    apiKeyPrefix: { type: String, required: true, index: true },
    webhookUrl: { type: String, default: null },
    subscriptionTier: {
      type: String,
      enum: LAB_PARTNER_TIERS,
      required: true,
      default: "basic"
    },
    active: { type: Boolean, required: true, default: true, index: true }
  },
  {
    timestamps: true,
    versionKey: false
  }
);
const LabPartnerModel = model("LabPartner", labPartnerSchema);
export {
  LAB_PARTNER_TIERS,
  LabPartnerModel
};

```

---

### <a id="📄-backend-src-models-report-js"></a>📄 `backend/src/models/Report.js`

**File Info:**
- **Size**: 2.6 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/models/Report.js`
- **Relative Path**: `backend/src/models`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **MD5**: `9871b716aed358b4d2a32745f8b0c8bd`
- **SHA256**: `cee785fc594afed022ab27b3549e05a89b5594515943e47bfd20d96684c41c44`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Schema, model } from "mongoose";
const reportSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    labPartnerId: { type: Schema.Types.ObjectId, ref: "LabPartner", default: null, index: true },
    externalReportIdHash: { type: String, default: null, select: false },
    externalReportIdEncrypted: { type: String, default: null, select: false },
    externalPatientIdEncrypted: { type: String, default: null, select: false },
    fileKey: { type: String, required: true, unique: true },
    fileUrl: { type: String, required: true },
    mimeType: {
      type: String,
      enum: ["application/pdf", "image/jpeg", "image/png"],
      required: true
    },
    sizeBytes: { type: Number, required: true, min: 1, max: 10 * 1024 * 1024 },
    reportType: { type: String, default: null },
    processingStatus: {
      type: String,
      enum: ["uploaded", "processing", "completed", "failed"],
      default: "uploaded",
      required: true
    },
    ocrTextEncrypted: { type: String, default: null, select: false },
    medicalDataEncrypted: { type: String, default: null, select: false },
    aiStatus: {
      type: String,
      enum: ["Normal", "Borderline", "Critical"],
      default: null,
      index: true
    },
    hasCriticalValues: { type: Boolean, default: false, index: true },
    pipelineErrorCode: { type: String, default: null },
    nextFollowUpDate: { type: Date, default: null },
    reminderSent: { type: Boolean, default: false },
    criticalAlertSent: { type: Boolean, default: false },
    processingStartedAt: { type: Date, default: null },
    processingCompletedAt: { type: Date, default: null },
    webhookEventId: { type: String, default: null },
    webhookStatus: {
      type: String,
      enum: ["not_applicable", "pending", "sending", "delivered", "failed"],
      default: "not_applicable",
      required: true,
      index: true
    },
    webhookAttempts: { type: Number, default: 0, required: true, min: 0 },
    webhookLastAttemptAt: { type: Date, default: null },
    webhookNextAttemptAt: { type: Date, default: null },
    webhookDeliveredAt: { type: Date, default: null },
    webhookLastErrorCode: { type: String, default: null }
  },
  {
    timestamps: true,
    versionKey: false
  }
);
reportSchema.index({ userId: 1, createdAt: -1 });
reportSchema.index(
  { labPartnerId: 1, externalReportIdHash: 1 },
  {
    unique: true,
    partialFilterExpression: {
      labPartnerId: { $type: "objectId" },
      externalReportIdHash: { $type: "string" }
    }
  }
);
const ReportModel = model("Report", reportSchema);
export {
  ReportModel
};

```

---

### <a id="📄-backend-src-models-user-js"></a>📄 `backend/src/models/User.js`

**File Info:**
- **Size**: 1.85 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/models/User.js`
- **Relative Path**: `backend/src/models`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **MD5**: `a87422a918f1b7faa743e8894edbdbc0`
- **SHA256**: `164bf90f08d66f98e80b84c7b76190ffedfd602465f6147a88c19231ab46885c`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Schema, model } from "mongoose";
import { decryptPii } from "../lib/pii-crypto.js";
import { maskPhone } from "../lib/phone.js";
const userSchema = new Schema(
  {
    phoneEncrypted: { type: String, required: true, select: false },
    phoneHash: { type: String, required: true, unique: true, index: true, select: false },
    nameEncrypted: { type: String, default: null, select: false },
    emailEncrypted: { type: String, default: null, select: false },
    age: { type: Number, min: 0, max: 125, default: null },
    gender: { type: String, enum: ["male", "female", "other"], default: null },
    role: {
      type: String,
      enum: ["patient", "admin", "lab_partner"],
      default: "patient",
      required: true
    },
    consentGiven: { type: Boolean, default: false, required: true },
    consentTimestamp: { type: Date, default: null },
    consentSource: {
      type: String,
      enum: ["patient", "lims_partner"],
      default: null
    },
    consentNoticeVersion: { type: String, default: null, maxlength: 50 },
    labPartnerId: { type: Schema.Types.ObjectId, ref: "LabPartner", default: null }
  },
  {
    timestamps: true,
    versionKey: false
  }
);
const UserModel = model("User", userSchema);
function toPublicUser(user) {
  if (!user.phoneEncrypted) {
    throw new Error("phoneEncrypted must be selected before serializing a user");
  }
  return {
    id: user.id,
    phoneMasked: maskPhone(decryptPii(user.phoneEncrypted)),
    name: user.nameEncrypted ? decryptPii(user.nameEncrypted) : null,
    email: user.emailEncrypted ? decryptPii(user.emailEncrypted) : null,
    age: user.age ?? null,
    gender: user.gender ?? null,
    role: user.role,
    consentGiven: user.consentGiven,
    consentTimestamp: user.consentTimestamp?.toISOString() ?? null,
    createdAt: user.createdAt.toISOString()
  };
}
export {
  UserModel,
  toPublicUser
};

```

---

### <a id="📄-backend-src-routes-admin-js"></a>📄 `backend/src/routes/admin.js`

**File Info:**
- **Size**: 590 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/routes/admin.js`
- **Relative Path**: `backend/src/routes`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:14 (Asia/Calcutta / GMT+06:30)
- **MD5**: `0c3190d0c369fed3a150f3298dcaadd1`
- **SHA256**: `fb8f3c4a422cc557310633680e6e75f42e007fe9b5829350e6fb389373d8e842`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Router } from "express";

import {
  exportReportsCsv,
  getAnalytics,
  getReports,
} from "../controllers/admin.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use((_request, response, next) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Pragma", "no-cache");
  next();
});
adminRouter.use(requireAuth, requireRole("admin"));
adminRouter.get("/analytics", getAnalytics);
adminRouter.get("/reports", getReports);
adminRouter.get("/reports.csv", exportReportsCsv);

```

---

### <a id="📄-backend-src-routes-auth-js"></a>📄 `backend/src/routes/auth.js`

**File Info:**
- **Size**: 227 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/routes/auth.js`
- **Relative Path**: `backend/src/routes`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:14 (Asia/Calcutta / GMT+06:30)
- **MD5**: `e0b80feeba9cec10d9784d3a286b3b03`
- **SHA256**: `cd5c00cd276124913442ecdeb9beeafe4fd08deff2a66d5219f99c477304d7a5`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Router } from "express";

import { sendOtp, verifyOtp } from "../controllers/auth.controller.js";

export const authRouter = Router();

authRouter.post("/send-otp", sendOtp);
authRouter.post("/verify-otp", verifyOtp);

```

---

### <a id="📄-backend-src-routes-internal-js"></a>📄 `backend/src/routes/internal.js`

**File Info:**
- **Size**: 206 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/routes/internal.js`
- **Relative Path**: `backend/src/routes`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:14 (Asia/Calcutta / GMT+06:30)
- **MD5**: `fc5c4435e452652a4b954ac894cd5455`
- **SHA256**: `8687cc2ebc0d363bd03f82aef04b641ddf7096ec93987dd0d5942391b4cb5e1e`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Router } from "express";

import { runReminderCron } from "../controllers/internal.controller.js";

export const internalRouter = Router();

internalRouter.post("/reminder-cron", runReminderCron);

```

---

### <a id="📄-backend-src-routes-lims-js"></a>📄 `backend/src/routes/lims.js`

**File Info:**
- **Size**: 698 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/routes/lims.js`
- **Relative Path**: `backend/src/routes`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:46 (Asia/Calcutta / GMT+06:30)
- **MD5**: `67f4a8a8a9479854bc3901e3c0cf5f77`
- **SHA256**: `efb61e508c1c218566b3da3ca79f8480bbbecbd4364be8e0e1af3c6e4b6b47b6`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Router } from "express";

import {
  getLimsOpenApi,
  getLimsReportStatus,
  submitLimsReport,
} from "../controllers/lims.controller.js";
import { requireLimsApiKey } from "../middleware/lims-auth.js";
import { limsReportUpload } from "../middleware/report-upload.js";

export const limsRouter = Router();

limsRouter.get("/openapi.yaml", getLimsOpenApi);
limsRouter.use((_request, response, next) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Pragma", "no-cache");
  next();
});
limsRouter.use(requireLimsApiKey);
limsRouter.post("/reports", limsReportUpload.single("file"), submitLimsReport);
limsRouter.get("/reports/:id/status", getLimsReportStatus);

```

---

### <a id="📄-backend-src-routes-reports-js"></a>📄 `backend/src/routes/reports.js`

**File Info:**
- **Size**: 543 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/routes/reports.js`
- **Relative Path**: `backend/src/routes`
- **Created**: 2026-08-09 15:39:55 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:14 (Asia/Calcutta / GMT+06:30)
- **MD5**: `0162b678f616c33496caaf4b72f599da`
- **SHA256**: `6f92e574ae57a0f4b878f827f26e9b8188ac79039bc05d38718a42ebdfd2da74`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Router } from "express";

import { getReport, listReports, uploadReport } from "../controllers/report.controller.js";
import { requireAuth, requireConsent, requireRole } from "../middleware/auth.js";
import { reportUpload } from "../middleware/report-upload.js";

export const reportsRouter = Router();

reportsRouter.use(requireAuth, requireRole("patient", "admin"));
reportsRouter.post("/upload", requireConsent, reportUpload.single("file"), uploadReport);
reportsRouter.get("/", listReports);
reportsRouter.get("/:id", getReport);

```

---

### <a id="📄-backend-src-routes-users-js"></a>📄 `backend/src/routes/users.js`

**File Info:**
- **Size**: 329 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/routes/users.js`
- **Relative Path**: `backend/src/routes`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:48:14 (Asia/Calcutta / GMT+06:30)
- **MD5**: `9b16f9f4bb043d3154a3f79d647ef94b`
- **SHA256**: `b1d03f75bd570f6e7617c57fb26cb6d1e3df8f48613db0d8d03ed1159e59323d`
- **Encoding**: ASCII

**File code content:**

```javascript
import { Router } from "express";

import { getCurrentUser, updateCurrentUser } from "../controllers/user.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const usersRouter = Router();

usersRouter.use(requireAuth);
usersRouter.get("/me", getCurrentUser);
usersRouter.patch("/me", updateCurrentUser);

```

---

### <a id="📄-backend-src-services-admin-reports-js"></a>📄 `backend/src/services/admin-reports.js`

**File Info:**
- **Size**: 5.09 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/admin-reports.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `5ff2baf9bc8ce0d8c977a09193b9eac2`
- **SHA256**: `d42c269ed757e6b5ce54daa975f261d9f7a92f7dc295b54b43bebde5b4a02ad3`
- **Encoding**: ASCII

**File code content:**

```javascript
import { ReportModel } from "../models/Report.js";
import { toPublicUser, UserModel } from "../models/User.js";
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function buildReportFilter(input) {
  const filter = {};
  if (input.reportType) {
    filter.reportType = {
      $regex: escapeRegExp(input.reportType),
      $options: "i"
    };
  }
  if (input.processingStatus) filter.processingStatus = input.processingStatus;
  if (input.aiStatus) filter.aiStatus = input.aiStatus;
  if (input.critical !== void 0) filter.hasCriticalValues = input.critical;
  if (input.from || input.to) {
    filter.createdAt = {
      ...input.from ? { $gte: input.from } : {},
      ...input.to ? { $lte: input.to } : {}
    };
  }
  return filter;
}
async function getAdminAnalytics() {
  const [result] = await ReportModel.aggregate([
    {
      $facet: {
        summary: [
          {
            $group: {
              _id: null,
              totalReports: { $sum: 1 },
              completedReports: {
                $sum: { $cond: [{ $eq: ["$processingStatus", "completed"] }, 1, 0] }
              },
              criticalReports: {
                $sum: { $cond: ["$hasCriticalValues", 1, 0] }
              },
              patients: { $addToSet: "$userId" }
            }
          },
          {
            $project: {
              _id: 0,
              totalReports: 1,
              completedReports: 1,
              criticalReports: 1,
              uniquePatients: { $size: "$patients" }
            }
          }
        ],
        byReportType: [
          { $group: { _id: { $ifNull: ["$reportType", "Unclassified"] }, count: { $sum: 1 } } },
          { $sort: { count: -1, _id: 1 } },
          { $limit: 12 }
        ],
        byMonth: [
          {
            $group: {
              _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
              count: { $sum: 1 },
              criticalCount: { $sum: { $cond: ["$hasCriticalValues", 1, 0] } }
            }
          },
          { $sort: { _id: -1 } },
          { $limit: 24 },
          { $sort: { _id: 1 } }
        ],
        byStatus: [
          {
            $group: {
              _id: { $ifNull: ["$aiStatus", "Pending"] },
              count: { $sum: 1 }
            }
          },
          { $sort: { count: -1 } }
        ]
      }
    }
  ]);
  const summary = result?.summary[0] ?? {
    totalReports: 0,
    completedReports: 0,
    criticalReports: 0,
    uniquePatients: 0
  };
  return {
    summary,
    byReportType: result?.byReportType.map((item) => ({
      reportType: item._id ?? "Unclassified",
      count: item.count
    })) ?? [],
    byMonth: result?.byMonth.map((item) => ({
      month: item._id,
      count: item.count,
      criticalCount: item.criticalCount
    })) ?? [],
    byStatus: result?.byStatus.map((item) => ({
      status: item._id ?? "Pending",
      count: item.count
    })) ?? []
  };
}
async function getAdminReportRows(input, options) {
  const reports = await ReportModel.find(buildReportFilter(input)).sort({ createdAt: -1 }).skip(options.skip ?? 0).limit(options.limit);
  const patientIds = [...new Set(reports.map((report) => String(report.userId)))];
  const patients = await UserModel.find({ _id: { $in: patientIds } }).select(
    "+phoneEncrypted +nameEncrypted"
  );
  const patientById = new Map(patients.map((patient) => [patient.id, toPublicUser(patient)]));
  return reports.map((report) => toAdminReportListItem(report, patientById));
}
function toAdminReportListItem(report, patientById) {
  const patient = patientById.get(String(report.userId));
  return {
    id: report.id,
    patient: {
      id: String(report.userId),
      name: patient?.name ?? null,
      phoneMasked: patient?.phoneMasked ?? "Unavailable"
    },
    reportType: report.reportType ?? null,
    processingStatus: report.processingStatus,
    aiStatus: report.aiStatus ?? null,
    hasCriticalValues: report.hasCriticalValues,
    nextFollowUpDate: report.nextFollowUpDate?.toISOString() ?? null,
    createdAt: report.createdAt.toISOString()
  };
}
async function countAdminReports(input) {
  return ReportModel.countDocuments(buildReportFilter(input));
}
function escapeCsvCell(value) {
  const raw = value === null || value === void 0 ? "" : String(value);
  const formulaSafe = /^[\t\r=+\-@]/.test(raw.trimStart()) ? `	${raw}` : raw;
  return `"${formulaSafe.replaceAll('"', '""')}"`;
}
function adminReportsToCsv(reports) {
  const header = [
    "Report ID",
    "Patient ID",
    "Patient name",
    "Phone",
    "Report type",
    "AI status",
    "Processing status",
    "Critical",
    "Created at",
    "Follow-up date"
  ];
  const body = reports.map((report) => [
    report.id,
    report.patient.id,
    report.patient.name,
    report.patient.phoneMasked,
    report.reportType,
    report.aiStatus,
    report.processingStatus,
    report.hasCriticalValues,
    report.createdAt,
    report.nextFollowUpDate
  ]);
  return [header, ...body].map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");
}
export {
  adminReportsToCsv,
  countAdminReports,
  escapeCsvCell,
  getAdminAnalytics,
  getAdminReportRows
};

```

---

### <a id="📄-backend-src-services-audit-js"></a>📄 `backend/src/services/audit.js`

**File Info:**
- **Size**: 766 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/audit.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `85b8e73aa60d5640ee613d8256e9c1b3`
- **SHA256**: `ad194b1665c73ee31d49eb800ab99c87b11dc1fdb1275a2d833c3c21cab6b992`
- **Encoding**: ASCII

**File code content:**

```javascript
import { createHash } from "node:crypto";
import { encryptPii } from "../lib/pii-crypto.js";
import { AuditLogModel } from "../models/AuditLog.js";
function limitedSnapshot(value) {
  const serialized = JSON.stringify(value);
  return serialized.length > 1e5 ? `${serialized.slice(0, 1e5)}\u2026[truncated]` : serialized;
}
async function createAuditEvent(input) {
  const requestHash = createHash("sha256").update(input.requestInput).digest("hex");
  await AuditLogModel.create({
    reportId: input.reportId,
    action: input.action,
    requestHash,
    provider: input.provider,
    model: input.model ?? null,
    outcome: input.outcome,
    responseSnapshotEncrypted: encryptPii(limitedSnapshot(input.responseSnapshot))
  });
}
export {
  createAuditEvent
};

```

---

### <a id="📄-backend-src-services-document-preparation-js"></a>📄 `backend/src/services/document-preparation.js`

**File Info:**
- **Size**: 1.74 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/document-preparation.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `2783000cea325c3b927a705915d09e66`
- **SHA256**: `b62fd4e6f8c9c6129cc3e20a32a3555912d1c21fb2c35ec37e4c3c1b2c56c99e`
- **Encoding**: ASCII

**File code content:**

```javascript
import { pdf as renderPdf } from "pdf-to-img";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
function pageText(items) {
  return items.map(
    (item) => item && typeof item === "object" && "str" in item && typeof item.str === "string" ? item.str : ""
  ).filter(Boolean).join(" ");
}
async function prepareDocument(bytes, contentType) {
  if (contentType !== "application/pdf") {
    return {
      embeddedText: null,
      pageImages: [bytes]
    };
  }
  const loadingTask = getDocument({
    data: Uint8Array.from(bytes),
    useSystemFonts: true,
    isEvalSupported: false
  });
  const pdf = await loadingTask.promise;
  if (pdf.numPages > env.OCR_MAX_PDF_PAGES) {
    await pdf.destroy();
    throw new AppError(
      400,
      "PDF_PAGE_LIMIT_EXCEEDED",
      `PDF reports may contain at most ${env.OCR_MAX_PDF_PAGES} pages.`
    );
  }
  const embeddedPages = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    embeddedPages.push(pageText(content.items));
  }
  const embeddedText = embeddedPages.join("\n\n").trim();
  if (embeddedText.replace(/\s/g, "").length >= 40) {
    await pdf.destroy();
    return {
      embeddedText,
      pageImages: []
    };
  }
  const pageImages = [];
  await pdf.destroy();
  const renderedDocument = await renderPdf(bytes, {
    scale: 2,
    docInitParams: { isEvalSupported: false }
  });
  for await (const pageImage of renderedDocument) {
    pageImages.push(pageImage);
  }
  await renderedDocument.destroy();
  return {
    embeddedText: null,
    pageImages
  };
}
export {
  prepareDocument
};

```

---

### <a id="📄-backend-src-services-follow-up-js"></a>📄 `backend/src/services/follow-up.js`

**File Info:**
- **Size**: 428 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/follow-up.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `901953d6f3af740fc765c64dfbd4c18f`
- **SHA256**: `b015f6731a63369c016d3991b8505fa2bdf0da47a66e558d0877fa8c8385af5e`
- **Encoding**: ASCII

**File code content:**

```javascript
function calculateFollowUpDate(status, parameters, fromDate = /* @__PURE__ */ new Date()) {
  if (status === "Normal") {
    return null;
  }
  const days = status === "Critical" ? 30 : parameters.some((parameter) => /\bhba1c\b/i.test(parameter.name)) ? 90 : 90;
  const followUpDate = new Date(fromDate);
  followUpDate.setUTCDate(followUpDate.getUTCDate() + days);
  return followUpDate;
}
export {
  calculateFollowUpDate
};

```

---

### <a id="📄-backend-src-services-lims-webhooks-js"></a>📄 `backend/src/services/lims-webhooks.js`

**File Info:**
- **Size**: 9.09 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/lims-webhooks.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:46:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `9942a59d20b7ec93fca0c4af0ae4fe0e`
- **SHA256**: `5552fc5d190a8f657c043d6436911f430b3005c3caabc03323127ba9ee304fcd`
- **Encoding**: ASCII

**File code content:**

```javascript
import { MEDICAL_DISCLAIMER } from "../shared/index.js";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import cron from "node-cron";
import { env } from "../config/env.js";
import { decryptPii } from "../lib/pii-crypto.js";
import { signWebhookPayload, webhookSecretForPartner } from "../lib/lims-credentials.js";
import { LabPartnerModel } from "../models/LabPartner.js";
import { ReportModel } from "../models/Report.js";
import { createAuditEvent } from "./audit.js";
const DELIVERY_TIMEOUT_MS = 1e4;
const RETRY_DELAYS_MS = [6e4, 5 * 6e4, 30 * 6e4, 2 * 60 * 6e4];
function isPrivateIpv4(address) {
  const parts = address.split(".").map(Number);
  const [first, second] = parts;
  if (parts.length !== 4 || first === void 0 || second === void 0) return true;
  return first === 0 || first === 10 || first === 127 || first === 100 && second >= 64 && second <= 127 || first === 169 && second === 254 || first === 172 && second >= 16 && second <= 31 || first === 192 && second === 168 || first === 192 && second === 0 || first === 192 && second === 2 || first === 198 && (second === 18 || second === 19 || second === 51) || first === 203 && second === 0 || first >= 224;
}
function isPrivateNetworkAddress(address) {
  const normalized = address.toLowerCase();
  if (isIP(normalized) === 4) return isPrivateIpv4(normalized);
  if (isIP(normalized) !== 6) return true;
  if (normalized.startsWith("::ffff:")) {
    return isPrivateIpv4(normalized.slice("::ffff:".length));
  }
  return normalized === "::" || normalized === "::1" || normalized.startsWith("fc") || normalized.startsWith("fd") || /^fe[89ab]/.test(normalized);
}
async function assertSafeWebhookUrl(value, resolver = (hostname) => lookup(hostname, { all: true })) {
  if (value.length > 2048) throw new Error("WEBHOOK_URL_TOO_LONG");
  const url = new URL(value);
  if (url.username || url.password) throw new Error("WEBHOOK_URL_CREDENTIALS_FORBIDDEN");
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("WEBHOOK_PROTOCOL_FORBIDDEN");
  if (env.NODE_ENV === "production" && url.protocol !== "https:") {
    throw new Error("WEBHOOK_HTTPS_REQUIRED");
  }
  const developmentLoopback = env.NODE_ENV !== "production" && ["localhost", "127.0.0.1", "::1"].includes(url.hostname.toLowerCase());
  if (developmentLoopback) return url;
  const addresses = isIP(url.hostname) ? [{ address: url.hostname, family: isIP(url.hostname) }] : await resolver(url.hostname);
  if (addresses.length === 0 || addresses.some((entry) => isPrivateNetworkAddress(entry.address))) {
    throw new Error("WEBHOOK_PRIVATE_NETWORK_FORBIDDEN");
  }
  return url;
}
function toLimsReportStatus(report) {
  const externalReportId = report.externalReportIdEncrypted ? decryptPii(report.externalReportIdEncrypted) : null;
  return {
    reportId: report.id,
    externalReportId,
    processingStatus: report.processingStatus,
    reportType: report.reportType ?? null,
    clinicalStatus: report.aiStatus ?? null,
    hasCriticalValues: report.hasCriticalValues,
    nextFollowUpDate: report.nextFollowUpDate?.toISOString() ?? null,
    processingCompletedAt: report.processingCompletedAt?.toISOString() ?? null,
    errorCode: report.pipelineErrorCode ?? null,
    webhook: {
      status: report.webhookStatus,
      attempts: report.webhookAttempts,
      deliveredAt: report.webhookDeliveredAt?.toISOString() ?? null
    },
    disclaimer: report.processingStatus === "completed" ? MEDICAL_DISCLAIMER : null
  };
}
function webhookEvent(report) {
  return {
    id: report.webhookEventId,
    type: report.processingStatus === "completed" ? "report.processing.completed" : "report.processing.failed",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    data: toLimsReportStatus(report)
  };
}
let webhookFetch = fetch;
function setWebhookFetchForTests(value) {
  if (env.NODE_ENV !== "test") throw new Error("Webhook fetch injection is test-only");
  webhookFetch = value;
}
function retryAt(attempts) {
  const delay = RETRY_DELAYS_MS[Math.min(attempts - 1, RETRY_DELAYS_MS.length - 1)] ?? RETRY_DELAYS_MS.at(-1);
  return new Date(Date.now() + delay);
}
async function deliverReportWebhook(reportId) {
  const now = /* @__PURE__ */ new Date();
  const staleSending = new Date(now.getTime() - 5 * 6e4);
  const report = await ReportModel.findOneAndUpdate(
    {
      _id: reportId,
      labPartnerId: { $ne: null },
      processingStatus: { $in: ["completed", "failed"] },
      webhookAttempts: { $lt: env.LIMS_WEBHOOK_MAX_ATTEMPTS },
      $or: [
        {
          webhookStatus: { $in: ["pending", "failed"] },
          webhookNextAttemptAt: { $lte: now }
        },
        {
          webhookStatus: "sending",
          webhookLastAttemptAt: { $lte: staleSending }
        }
      ]
    },
    {
      $set: {
        webhookStatus: "sending",
        webhookLastAttemptAt: now,
        webhookLastErrorCode: null
      },
      $inc: { webhookAttempts: 1 }
    },
    { new: true }
  ).select("+externalReportIdEncrypted");
  if (!report?.labPartnerId) return false;
  const partner = await LabPartnerModel.findById(report.labPartnerId);
  if (!partner?.active || !partner.webhookUrl) {
    await ReportModel.updateOne(
      { _id: report._id, webhookStatus: "sending" },
      {
        $set: {
          webhookStatus: "not_applicable",
          webhookNextAttemptAt: null,
          webhookLastErrorCode: partner?.active ? "WEBHOOK_NOT_CONFIGURED" : "PARTNER_INACTIVE"
        }
      }
    );
    return false;
  }
  const event = webhookEvent(report);
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1e3).toString();
  let outcome = "failure";
  let responseCode = "NETWORK_ERROR";
  try {
    const url = await assertSafeWebhookUrl(partner.webhookUrl);
    const response = await webhookFetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Swasthya-LIMS-Webhook/1.0",
        "X-Swasthya-Event-Id": report.webhookEventId ?? "",
        "X-Swasthya-Timestamp": timestamp,
        "X-Swasthya-Signature": signWebhookPayload(
          webhookSecretForPartner(partner.id),
          timestamp,
          body
        )
      },
      body,
      redirect: "error",
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS)
    });
    if (!response.ok) {
      responseCode = `HTTP_${response.status}`;
      throw new Error(responseCode);
    }
    outcome = "success";
    responseCode = `HTTP_${response.status}`;
    await ReportModel.updateOne(
      { _id: report._id, webhookStatus: "sending" },
      {
        $set: {
          webhookStatus: "delivered",
          webhookDeliveredAt: /* @__PURE__ */ new Date(),
          webhookNextAttemptAt: null,
          webhookLastErrorCode: null
        }
      }
    );
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("WEBHOOK_")) {
      responseCode = error.message;
    }
    await ReportModel.updateOne(
      { _id: report._id, webhookStatus: "sending" },
      {
        $set: {
          webhookStatus: "failed",
          webhookNextAttemptAt: report.webhookAttempts < env.LIMS_WEBHOOK_MAX_ATTEMPTS ? retryAt(report.webhookAttempts) : null,
          webhookLastErrorCode: responseCode
        }
      }
    );
  }
  await createAuditEvent({
    reportId: report.id,
    action: "LIMS_WEBHOOK_DELIVERY",
    requestInput: body,
    provider: "partner-webhook",
    outcome,
    responseSnapshot: {
      eventId: report.webhookEventId,
      attempt: report.webhookAttempts,
      responseCode
    }
  }).catch(() => {
    console.error("LIMS webhook audit write failed", { reportId: report.id });
  });
  return outcome === "success";
}
function scheduleReportWebhookDelivery(reportId) {
  setImmediate(() => {
    void deliverReportWebhook(reportId).catch(() => {
      console.error("LIMS webhook delivery failed", { reportId });
    });
  });
}
async function runDueWebhookDeliveries(now = /* @__PURE__ */ new Date()) {
  const reports = await ReportModel.find({
    labPartnerId: { $ne: null },
    processingStatus: { $in: ["completed", "failed"] },
    webhookStatus: { $in: ["pending", "failed"] },
    webhookAttempts: { $lt: env.LIMS_WEBHOOK_MAX_ATTEMPTS },
    webhookNextAttemptAt: { $lte: now }
  }).select("_id").limit(100);
  const results = await Promise.allSettled(
    reports.map((report) => deliverReportWebhook(report.id))
  );
  return {
    scanned: reports.length,
    delivered: results.filter((result) => result.status === "fulfilled" && result.value).length,
    failed: results.filter((result) => result.status === "rejected" || !result.value).length
  };
}
let webhookTask = null;
function startWebhookDeliveryCron() {
  if (!env.LIMS_WEBHOOK_CRON_ENABLED || webhookTask) return webhookTask;
  webhookTask = cron.schedule(
    env.LIMS_WEBHOOK_CRON_SCHEDULE,
    () => {
      void runDueWebhookDeliveries().catch(() => {
        console.error("LIMS webhook retry cron failed");
      });
    },
    { timezone: "Asia/Kolkata" }
  );
  return webhookTask;
}
export {
  assertSafeWebhookUrl,
  deliverReportWebhook,
  isPrivateNetworkAddress,
  runDueWebhookDeliveries,
  scheduleReportWebhookDelivery,
  setWebhookFetchForTests,
  startWebhookDeliveryCron,
  toLimsReportStatus
};

```

---

### <a id="📄-backend-src-services-medical-ai-js"></a>📄 `backend/src/services/medical-ai.js`

**File Info:**
- **Size**: 9.14 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/medical-ai.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `eb519c90571040ca20cfcc92ea1ef54d`
- **SHA256**: `59bc1be305413e047c42ef7596e2034a9190f93ad3f8a012739389bc8a842d35`
- **Encoding**: ASCII

**File code content:**

```javascript
import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { createAuditEvent } from "./audit.js";
import {
  interpretationSchema,
  labParameterSchema,
  parsedHeaderSchema,
  parsedParametersSchema
} from "./medical-schemas.js";
const HEADER_SYSTEM_PROMPT = `Extract only pathology report header and footer metadata.
Return null for fields that are absent. Do not infer a person's identity or demographics.
Use an ISO-8601 date when the report date is unambiguous.`;
const PARAMETERS_SYSTEM_PROMPT = `Extract pathology test rows from OCR text.
Return numeric results only when a numeric value is explicitly present.
Keep the printed unit and reference range. Classify the printed result as normal, low, high, or critical, but do not invent missing ranges.`;
const INTERPRETATION_SYSTEM_PROMPT = `You are a compassionate, cautious medical explainer, not a prescribing doctor.
Produce a plain-language explanation of 4-6 sentences and concise guidance across all six requested systems.
Rules:
- Never name a specific prescription drug or provide a dosage.
- Never tell the patient to start, stop, increase, or decrease medication.
- Give only general lifestyle and dietary principles.
- Defer actionable medical decisions to a licensed practitioner.
- If any input parameter is critical, clearly instruct the patient to seek immediate medical attention.
- Do not include a legal disclaimer; the backend appends the exact required text.`;
class OpenAiMedicalService {
  interpretationModel = env.OPENAI_INTERPRETATION_MODEL;
  client;
  constructor() {
    if (!env.OPENAI_API_KEY) {
      throw new AppError(
        503,
        "OPENAI_NOT_CONFIGURED",
        "OPENAI_API_KEY is required when AI_PROVIDER=openai."
      );
    }
    this.client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  }
  async structuredOutput(reportId, action, model, schemaName, schema, systemPrompt, userPrompt) {
    let finalError;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const response = await this.client.responses.create({
          model,
          input: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          text: {
            format: {
              type: "json_schema",
              name: schemaName,
              strict: true,
              schema: z.toJSONSchema(schema, { target: "draft-7" })
            }
          }
        });
        const parsed = schema.parse(JSON.parse(response.output_text));
        await createAuditEvent({
          reportId,
          action,
          requestInput: userPrompt,
          provider: "openai",
          model,
          outcome: "success",
          responseSnapshot: {
            requestId: response._request_id,
            attempt,
            output: parsed
          }
        });
        return parsed;
      } catch (error) {
        finalError = error;
        await createAuditEvent({
          reportId,
          action,
          requestInput: userPrompt,
          provider: "openai",
          model,
          outcome: "failure",
          responseSnapshot: {
            attempt,
            errorName: error instanceof Error ? error.name : "UnknownError"
          }
        });
      }
    }
    throw new AppError(
      502,
      "AI_STRUCTURED_OUTPUT_FAILED",
      "The medical explanation could not be generated safely.",
      finalError instanceof Error ? { errorName: finalError.name } : void 0
    );
  }
  parseHeader(reportId, ocrText) {
    return this.structuredOutput(
      reportId,
      "AI_HEADER_PARSING",
      env.OPENAI_PARSING_MODEL,
      "pathology_report_header",
      parsedHeaderSchema,
      HEADER_SYSTEM_PROMPT,
      ocrText
    );
  }
  async parseParameters(reportId, ocrText) {
    const output = await this.structuredOutput(
      reportId,
      "AI_PARAMETER_PARSING",
      env.OPENAI_PARSING_MODEL,
      "pathology_parameters",
      parsedParametersSchema,
      PARAMETERS_SYSTEM_PROMPT,
      ocrText
    );
    return output.parameters;
  }
  interpret(reportId, context) {
    return this.structuredOutput(
      reportId,
      "AI_INTERPRETATION",
      env.OPENAI_INTERPRETATION_MODEL,
      "pathology_interpretation",
      interpretationSchema,
      INTERPRETATION_SYSTEM_PROMPT,
      JSON.stringify(context)
    );
  }
}
function findField(text, label) {
  const match = text.match(new RegExp(`${label}\\s*[:|-]\\s*([^\\n\\r]+)`, "i"));
  return match?.[1]?.trim() ?? null;
}
function inferredReportType(text) {
  if (/hba1c|glucose|blood sugar/i.test(text)) return "Diabetes Profile";
  if (/cholesterol|triglyceride|hdl|ldl/i.test(text)) return "Lipid Profile";
  if (/bilirubin|sgot|sgpt|alt|ast/i.test(text)) return "Liver Profile";
  if (/creatinine|urea|egfr/i.test(text)) return "Kidney Profile";
  if (/ha?emoglobin|platelet|wbc|rbc/i.test(text)) return "Complete Blood Count";
  return "Pathology Report";
}
class MockMedicalService {
  interpretationModel = "deterministic-medical-mock";
  async parseHeader(reportId, ocrText) {
    const ageText = findField(ocrText, "Age");
    const genderText = findField(ocrText, "Gender")?.toLowerCase();
    const output = parsedHeaderSchema.parse({
      patientName: findField(ocrText, "(?:Patient Name|Name)"),
      age: ageText ? Number.parseInt(ageText, 10) : null,
      gender: ["male", "female", "other"].includes(genderText ?? "") ? genderText : null,
      labName: findField(ocrText, "Lab"),
      reportDate: findField(ocrText, "(?:Report Date|Date)"),
      reportType: inferredReportType(ocrText)
    });
    await createAuditEvent({
      reportId,
      action: "AI_HEADER_PARSING",
      requestInput: ocrText,
      provider: "mock-ai",
      model: env.OPENAI_PARSING_MODEL,
      outcome: "success",
      responseSnapshot: output
    });
    return output;
  }
  async parseParameters(reportId, ocrText) {
    const parameters = [];
    for (const line of ocrText.split(/\r?\n/)) {
      const parts = line.split(/\s*\|\s*/);
      if (parts.length < 2) continue;
      const value = Number(parts[1]);
      if (!Number.isFinite(value)) continue;
      parameters.push(
        labParameterSchema.parse({
          name: parts[0]?.trim(),
          value,
          unit: parts[2]?.trim() || null,
          referenceRange: parts[3]?.trim() || null,
          flag: parts[4]?.trim().toLowerCase() || "normal"
        })
      );
    }
    const output = parsedParametersSchema.parse({ parameters });
    await createAuditEvent({
      reportId,
      action: "AI_PARAMETER_PARSING",
      requestInput: ocrText,
      provider: "mock-ai",
      model: env.OPENAI_PARSING_MODEL,
      outcome: "success",
      responseSnapshot: output
    });
    return output.parameters;
  }
  async interpret(reportId, context) {
    const status = context.deterministicStatus;
    const guidance = {
      ayurveda: "Discuss balanced meals, sleep, and an appropriate daily routine with a qualified Ayurveda practitioner. Avoid unsupervised remedies.",
      naturopathy: "Support general health with balanced nutrition, hydration, sleep, and suitable movement. Seek professional advice before restrictive practices.",
      unani: "A qualified Unani practitioner can discuss general dietary and lifestyle principles in the context of your history. Avoid self-treatment.",
      siddha: "Seek individualized dietary and lifestyle guidance from a qualified Siddha practitioner. Avoid unsupervised medicinal preparations.",
      homeopathy: "Consult a qualified practitioner if you choose this system, while continuing evidence-based medical evaluation. Do not delay necessary care.",
      allopathy: "Review the complete report with a licensed medical practitioner. Follow-up tests and treatment decisions require clinical context."
    };
    const criticalSentence = status === "Critical" ? " One or more values may be dangerous, so seek immediate medical attention." : "";
    const output = interpretationSchema.parse({
      explanation: `This report is classified as ${status.toLowerCase()} based on the extracted laboratory ranges.${criticalSentence} The result should be reviewed together with symptoms, medical history, and the original report. A certified practitioner can decide whether further assessment is needed.`,
      status,
      pathyGuidance: guidance
    });
    await createAuditEvent({
      reportId,
      action: "AI_INTERPRETATION",
      requestInput: JSON.stringify(context),
      provider: "mock-ai",
      model: this.interpretationModel,
      outcome: "success",
      responseSnapshot: output
    });
    return output;
  }
}
let medicalAiService;
function getMedicalAiService() {
  if (!medicalAiService) {
    if (env.AI_PROVIDER === "mock") {
      if (env.NODE_ENV === "production") {
        throw new Error("Mock AI cannot run in production");
      }
      medicalAiService = new MockMedicalService();
    } else {
      medicalAiService = new OpenAiMedicalService();
    }
  }
  return medicalAiService;
}
function setMedicalAiServiceForTests(service) {
  if (env.NODE_ENV !== "test") throw new Error("Medical AI injection is test-only");
  medicalAiService = service;
}
export {
  getMedicalAiService,
  setMedicalAiServiceForTests
};

```

---

### <a id="📄-backend-src-services-medical-safety-js"></a>📄 `backend/src/services/medical-safety.js`

**File Info:**
- **Size**: 4.32 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/medical-safety.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `9935c0a4ea4295d44ada43d69387edc0`
- **SHA256**: `d2a7e2c172a95bfb1b1db9430eb09aee42478c1befd2fe79f00b7542969d9859`
- **Encoding**: UTF-8

**File code content:**

```javascript
const CRITICAL_RULES = [
  {
    matches: /\b(glucose|blood sugar)\b/i,
    unit: /mg\/?dL/i,
    isCritical: (v) => v <= 40 || v >= 400
  },
  { matches: /\bpotassium\b/i, isCritical: (v) => v < 2.5 || v > 6.5 },
  { matches: /\bsodium\b/i, isCritical: (v) => v < 120 || v > 160 },
  { matches: /\b(ha?emoglobin|hgb)\b/i, isCritical: (v) => v < 6.5 || v > 20 },
  { matches: /\bplatelets?\b/i, isCritical: (v) => v < 2e4 || v > 1e6 },
  { matches: /\bcreatinine\b/i, unit: /mg\/?dL/i, isCritical: (v) => v >= 10 },
  { matches: /\bhba1c\b/i, isCritical: (v) => v >= 14 }
];
function rangeFlag(value, referenceRange) {
  if (!referenceRange) {
    return null;
  }
  const numbers = referenceRange.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  if (numbers.length >= 2) {
    const [minimum, maximum] = numbers;
    if (minimum !== void 0 && value < minimum) return "low";
    if (maximum !== void 0 && value > maximum) return "high";
    return "normal";
  }
  if (/^[<≤]/.test(referenceRange.trim()) && numbers[0] !== void 0) {
    return value <= numbers[0] ? "normal" : "high";
  }
  if (/^[>≥]/.test(referenceRange.trim()) && numbers[0] !== void 0) {
    return value >= numbers[0] ? "normal" : "low";
  }
  return null;
}
function determineParameterFlag(parameter) {
  const criticalRule = CRITICAL_RULES.find(
    (rule) => rule.matches.test(parameter.name) && (!rule.unit || rule.unit.test(parameter.unit ?? "")) && rule.isCritical(parameter.value)
  );
  if (criticalRule) {
    return "critical";
  }
  return rangeFlag(parameter.value, parameter.referenceRange) ?? parameter.flag;
}
function enforceDeterministicFlags(parameters) {
  return parameters.map((parameter) => ({
    ...parameter,
    flag: determineParameterFlag(parameter)
  }));
}
function statusFromParameters(parameters) {
  if (parameters.some((parameter) => parameter.flag === "critical")) return "Critical";
  if (parameters.some((parameter) => parameter.flag === "low" || parameter.flag === "high")) {
    return "Borderline";
  }
  return "Normal";
}
const UNSAFE_OUTPUT_PATTERNS = [
  /\b\d+(?:\.\d+)?\s*(?:mg|mcg|µg|g|ml|mL|tablet(?:s)?|capsule(?:s)?)\b/i,
  /\b(?:start|stop|discontinue|increase|decrease|take|use)\b.{0,30}\bmedicat(?:ion|ions|e)\b/i,
  /\b(?:metformin|insulin|atorvastatin|rosuvastatin|amlodipine|telmisartan|losartan|warfarin|aspirin|levothyroxine|prednisone|azithromycin|amoxicillin)\b/i
];
function containsUnsafeMedicalAdvice(value) {
  const combined = [value.explanation, ...Object.values(value.pathyGuidance)].join("\n");
  return UNSAFE_OUTPUT_PATTERNS.some((pattern) => pattern.test(combined));
}
function safeFallbackGuidance(status) {
  const urgent = status === "Critical" ? " One or more results may be in a dangerous range. Seek immediate medical attention." : "";
  return {
    explanation: `Your report has been classified as ${status.toLowerCase()} based on the available laboratory values.${urgent} A qualified medical practitioner should review the complete report alongside your symptoms and history. Avoid making medication changes based on this summary.`,
    pathyGuidance: {
      ayurveda: "Discuss constitution-appropriate food, sleep, and daily-routine principles with a qualified Ayurveda practitioner. Do not use herbs or remedies without checking for interactions.",
      naturopathy: "Focus on balanced meals, hydration, restorative sleep, and suitable activity after professional review. Avoid restrictive diets or intensive practices without supervision.",
      unani: "A qualified Unani practitioner may discuss general diet and lifestyle principles after reviewing your full health history. Avoid self-treatment with medicinal preparations.",
      siddha: "Seek individualized lifestyle and dietary guidance from a qualified Siddha practitioner. Do not begin mineral, herbal, or other preparations without professional oversight.",
      homeopathy: "If you choose this system, consult a qualified practitioner and continue evidence-based medical evaluation. Do not delay urgent or necessary conventional care.",
      allopathy: "Arrange review with a licensed medical practitioner who can interpret the results in clinical context. Follow-up testing or treatment decisions require that professional assessment."
    }
  };
}
export {
  containsUnsafeMedicalAdvice,
  determineParameterFlag,
  enforceDeterministicFlags,
  safeFallbackGuidance,
  statusFromParameters
};

```

---

### <a id="📄-backend-src-services-medical-schemas-js"></a>📄 `backend/src/services/medical-schemas.js`

**File Info:**
- **Size**: 1.21 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/medical-schemas.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `d331f746ac6debb9cc4231456f964a0d`
- **SHA256**: `f3f8b2e604ae1c38e7ad9982a061f0d3cdcee792a45ea80f87dcbac3b1b8175b`
- **Encoding**: ASCII

**File code content:**

```javascript
import { z } from "zod";
const parsedHeaderSchema = z.object({
  patientName: z.string().max(200).nullable(),
  age: z.number().int().min(0).max(125).nullable(),
  gender: z.enum(["male", "female", "other"]).nullable(),
  labName: z.string().max(300).nullable(),
  reportDate: z.string().max(40).nullable(),
  reportType: z.string().max(120).nullable()
});
const labParameterSchema = z.object({
  name: z.string().min(1).max(200),
  value: z.number(),
  unit: z.string().max(50).nullable(),
  referenceRange: z.string().max(100).nullable(),
  flag: z.enum(["normal", "low", "high", "critical"])
});
const parsedParametersSchema = z.object({
  parameters: z.array(labParameterSchema).max(300)
});
const interpretationSchema = z.object({
  explanation: z.string().min(20).max(4e3),
  status: z.enum(["Normal", "Borderline", "Critical"]),
  pathyGuidance: z.object({
    ayurveda: z.string().min(10).max(1500),
    naturopathy: z.string().min(10).max(1500),
    unani: z.string().min(10).max(1500),
    siddha: z.string().min(10).max(1500),
    homeopathy: z.string().min(10).max(1500),
    allopathy: z.string().min(10).max(1500)
  })
});
export {
  interpretationSchema,
  labParameterSchema,
  parsedHeaderSchema,
  parsedParametersSchema
};

```

---

### <a id="📄-backend-src-services-notifications-js"></a>📄 `backend/src/services/notifications.js`

**File Info:**
- **Size**: 3.81 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/notifications.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `a6acac7ff41f23d8cdeb024f52486662`
- **SHA256**: `ace54e8eb9136aa4720321a83c2eecf6fb4427edbf5070af7911dd885053368c`
- **Encoding**: ASCII

**File code content:**

```javascript
import nodemailer from "nodemailer";
import twilio from "twilio";
import { env } from "../config/env.js";
import { decryptPii } from "../lib/pii-crypto.js";
import { ReportModel } from "../models/Report.js";
import { UserModel } from "../models/User.js";
import { createAuditEvent } from "./audit.js";
class ProviderNotificationGateway {
  twilioClient = env.NOTIFICATION_PROVIDER === "twilio" && env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN ? twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN) : null;
  mailTransport = env.EMAIL_PROVIDER === "smtp" && env.SMTP_HOST ? nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    ...env.SMTP_USER && env.SMTP_PASSWORD ? { auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } } : {}
  }) : null;
  async sendSms(phone, message) {
    if (env.NOTIFICATION_PROVIDER === "mock") {
      if (env.NODE_ENV === "production") throw new Error("Mock SMS is disabled in production");
      return;
    }
    if (!this.twilioClient || !env.TWILIO_PHONE_NUMBER) {
      throw new Error("Twilio messaging is not configured");
    }
    await this.twilioClient.messages.create({
      to: phone,
      from: env.TWILIO_PHONE_NUMBER,
      body: message
    });
  }
  async sendEmail(email, subject, message) {
    if (env.EMAIL_PROVIDER === "mock") {
      if (env.NODE_ENV === "production") throw new Error("Mock email is disabled in production");
      return;
    }
    if (!this.mailTransport || !env.EMAIL_FROM) {
      throw new Error("SMTP email is not configured");
    }
    await this.mailTransport.sendMail({
      from: env.EMAIL_FROM,
      to: email,
      subject,
      text: message
    });
  }
}
let notificationGateway = new ProviderNotificationGateway();
function setNotificationGatewayForTests(gateway) {
  if (env.NODE_ENV !== "test") throw new Error("Notification gateway injection is test-only");
  notificationGateway = gateway;
}
async function notifyReportOwner(reportId, kind) {
  const report = await ReportModel.findById(reportId).select(
    "_id userId nextFollowUpDate aiStatus"
  );
  if (!report) return false;
  const user = await UserModel.findById(report.userId).select("+phoneEncrypted +emailEncrypted");
  if (!user?.phoneEncrypted) return false;
  const isCritical = kind === "critical";
  const subject = isCritical ? "Urgent: review your Swasthya report" : "Your follow-up test is due soon";
  const message = isCritical ? "Swasthya detected a potentially critical result. Seek immediate medical attention and have the original report reviewed by a certified medical practitioner." : `Your Swasthya follow-up test is due${report.nextFollowUpDate ? ` around ${report.nextFollowUpDate.toISOString().slice(0, 10)}` : " soon"}. Please arrange it with a certified medical practitioner.`;
  const channelResults = {};
  try {
    await notificationGateway.sendSms(decryptPii(user.phoneEncrypted), message);
    channelResults.sms = "sent";
  } catch {
    channelResults.sms = "failed";
  }
  if (user.emailEncrypted) {
    try {
      await notificationGateway.sendEmail(decryptPii(user.emailEncrypted), subject, message);
      channelResults.email = "sent";
    } catch {
      channelResults.email = "failed";
    }
  }
  const delivered = Object.values(channelResults).includes("sent");
  await createAuditEvent({
    reportId,
    action: isCritical ? "CRITICAL_NOTIFICATION" : "FOLLOW_UP_REMINDER",
    requestInput: kind,
    provider: "notification-service",
    outcome: delivered ? "success" : "failure",
    responseSnapshot: { channels: channelResults }
  });
  return delivered;
}
function sendCriticalAlert(reportId) {
  return notifyReportOwner(reportId, "critical");
}
function sendFollowUpReminder(reportId) {
  return notifyReportOwner(reportId, "reminder");
}
export {
  sendCriticalAlert,
  sendFollowUpReminder,
  setNotificationGatewayForTests
};

```

---

### <a id="📄-backend-src-services-ocr-js"></a>📄 `backend/src/services/ocr.js`

**File Info:**
- **Size**: 5.05 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/ocr.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:56 (Asia/Calcutta / GMT+06:30)
- **MD5**: `081b47de77a56064f32224fd3b71126b`
- **SHA256**: `47bd8a02ce53fed635616dd77a3e294b9b3e2b476765cc59da399fc36f173263`
- **Encoding**: ASCII

**File code content:**

```javascript
import vision from "@google-cloud/vision";
import { createWorker } from "tesseract.js";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { createAuditEvent } from "./audit.js";
import { prepareDocument } from "./document-preparation.js";
class GoogleVisionOcrProvider {
  name = "google-vision";
  model = "document-text-detection";
  client = new vision.ImageAnnotatorClient({
    ...env.GOOGLE_CLOUD_PROJECT_ID ? { projectId: env.GOOGLE_CLOUD_PROJECT_ID } : {}
  });
  async extract(pageImages) {
    const pageTexts = [];
    for (const image of pageImages) {
      const [result] = await this.client.documentTextDetection({
        image: { content: Buffer.from(image) }
      });
      const text = result.fullTextAnnotation?.text ?? result.textAnnotations?.[0]?.description ?? "";
      pageTexts.push(text);
    }
    return pageTexts.join("\n\n").trim();
  }
}
class TesseractOcrProvider {
  name = "tesseract";
  model = "tesseract-eng";
  workerPromise = null;
  queue = Promise.resolve();
  getWorker() {
    this.workerPromise ??= createWorker("eng");
    return this.workerPromise;
  }
  async extract(pageImages) {
    const run = this.queue.then(async () => {
      const worker = await this.getWorker();
      const pageTexts = [];
      for (const image of pageImages) {
        const result = await worker.recognize(Buffer.from(image));
        pageTexts.push(result.data.text);
      }
      return pageTexts.join("\n\n").trim();
    });
    this.queue = run.catch(() => void 0);
    return run;
  }
  async terminate() {
    if (this.workerPromise) {
      const worker = await this.workerPromise;
      await worker.terminate();
      this.workerPromise = null;
    }
  }
}
class MockOcrProvider {
  name = "mock-ocr";
  model = "synthetic-text";
  async extract(pageImages) {
    return pageImages.map((image) => Buffer.from(image).toString("utf8")).join("\n\n").trim();
  }
}
function configuredProviders() {
  if (env.OCR_PROVIDER === "mock") {
    if (env.NODE_ENV === "production") {
      throw new Error("Mock OCR cannot run in production");
    }
    return [new MockOcrProvider()];
  }
  if (env.OCR_PROVIDER === "tesseract") {
    return [new TesseractOcrProvider()];
  }
  if (env.OCR_PROVIDER === "google") {
    return [new GoogleVisionOcrProvider(), new TesseractOcrProvider()];
  }
  const googleConfigured = Boolean(
    env.GOOGLE_APPLICATION_CREDENTIALS || env.GOOGLE_CLOUD_PROJECT_ID
  );
  return googleConfigured ? [new GoogleVisionOcrProvider(), new TesseractOcrProvider()] : [new TesseractOcrProvider()];
}
class OcrService {
  constructor(providers = configuredProviders(), auditWriter = createAuditEvent) {
    this.providers = providers;
    this.auditWriter = auditWriter;
  }
  providers;
  auditWriter;
  async extract(reportId, bytes, contentType) {
    const prepared = await prepareDocument(bytes, contentType);
    if (prepared.embeddedText) {
      await this.auditWriter({
        reportId,
        action: "OCR_EXTRACTION",
        requestInput: bytes,
        provider: "pdf-text-layer",
        model: "pdfjs",
        outcome: "success",
        responseSnapshot: { text: prepared.embeddedText }
      });
      return {
        text: prepared.embeddedText,
        provider: "pdf-text-layer",
        model: "pdfjs"
      };
    }
    for (const [index, provider] of this.providers.entries()) {
      try {
        const text = await provider.extract(prepared.pageImages);
        if (text.replace(/\s/g, "").length < 10) {
          throw new Error("OCR returned insufficient text");
        }
        await this.auditWriter({
          reportId,
          action: "OCR_EXTRACTION",
          requestInput: bytes,
          provider: provider.name,
          model: provider.model,
          outcome: "success",
          responseSnapshot: { text }
        });
        return { text, provider: provider.name, model: provider.model };
      } catch (error) {
        await this.auditWriter({
          reportId,
          action: "OCR_EXTRACTION",
          requestInput: bytes,
          provider: provider.name,
          model: provider.model,
          outcome: "failure",
          responseSnapshot: {
            errorName: error instanceof Error ? error.name : "UnknownError"
          }
        });
        if (index === this.providers.length - 1) {
          throw new AppError(
            502,
            "OCR_EXTRACTION_FAILED",
            "The report text could not be extracted."
          );
        }
      }
    }
    throw new AppError(502, "OCR_EXTRACTION_FAILED", "The report text could not be extracted.");
  }
  async terminate() {
    await Promise.all(this.providers.map((provider) => provider.terminate?.()));
  }
}
let ocrService;
function getOcrService() {
  ocrService ??= new OcrService();
  return ocrService;
}
function setOcrServiceForTests(service) {
  if (env.NODE_ENV !== "test") throw new Error("OCR injection is test-only");
  ocrService = service;
}
async function stopOcrService() {
  await ocrService?.terminate();
  ocrService = void 0;
}
export {
  OcrService,
  getOcrService,
  setOcrServiceForTests,
  stopOcrService
};

```

---

### <a id="📄-backend-src-services-otp-js"></a>📄 `backend/src/services/otp.js`

**File Info:**
- **Size**: 1.6 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/otp.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **MD5**: `cfa3b8dc8fa6b827dab2fb57b9cbf631`
- **SHA256**: `4e035358a17139547050577cff41a3215f7afc69ac7bd4949181014155ab4cf2`
- **Encoding**: ASCII

**File code content:**

```javascript
import twilio from "twilio";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
class TwilioVerifyService {
  client;
  constructor() {
    if (!env.TWILIO_ACCOUNT_SID || !env.TWILIO_AUTH_TOKEN || !env.TWILIO_VERIFY_SERVICE_SID) {
      throw new AppError(
        503,
        "OTP_PROVIDER_NOT_CONFIGURED",
        "OTP delivery is not configured. Add the Twilio Verify credentials."
      );
    }
    this.client = twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);
  }
  async send(phone) {
    await this.client.verify.v2.services(env.TWILIO_VERIFY_SERVICE_SID).verifications.create({ to: phone, channel: "sms" });
  }
  async verify(phone, code) {
    const result = await this.client.verify.v2.services(env.TWILIO_VERIFY_SERVICE_SID).verificationChecks.create({ to: phone, code });
    return result.status === "approved" && result.valid;
  }
}
class MockOtpService {
  pending = /* @__PURE__ */ new Map();
  async send(phone) {
    this.pending.set(phone, Date.now() + 10 * 60 * 1e3);
  }
  async verify(phone, code) {
    const expiresAt = this.pending.get(phone);
    this.pending.delete(phone);
    return Boolean(expiresAt && expiresAt > Date.now() && code === env.MOCK_OTP_CODE);
  }
}
let otpService;
function getOtpService() {
  if (otpService) {
    return otpService;
  }
  if (env.OTP_PROVIDER === "mock") {
    if (env.NODE_ENV === "production") {
      throw new Error("The mock OTP provider cannot run in production");
    }
    otpService = new MockOtpService();
  } else {
    otpService = new TwilioVerifyService();
  }
  return otpService;
}
export {
  getOtpService
};

```

---

### <a id="📄-backend-src-services-reminders-js"></a>📄 `backend/src/services/reminders.js`

**File Info:**
- **Size**: 1.37 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/reminders.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **MD5**: `9d43cce630cd21b0bd427d6e45706274`
- **SHA256**: `94b31a1238b90fd4f12609c142a56b47fa45b81f09741d24ce3ece7324316b5c`
- **Encoding**: ASCII

**File code content:**

```javascript
import cron from "node-cron";
import { env } from "../config/env.js";
import { ReportModel } from "../models/Report.js";
import { sendFollowUpReminder } from "./notifications.js";
async function runDueReminders(now = /* @__PURE__ */ new Date()) {
  const dueBy = new Date(now);
  dueBy.setUTCDate(dueBy.getUTCDate() + 3);
  const dueReports = await ReportModel.find({
    nextFollowUpDate: { $ne: null, $lte: dueBy },
    reminderSent: false,
    aiStatus: { $in: ["Borderline", "Critical"] },
    processingStatus: "completed"
  }).select("_id").limit(500);
  let sent = 0;
  let failed = 0;
  for (const report of dueReports) {
    const delivered = await sendFollowUpReminder(report.id);
    if (delivered) {
      await ReportModel.updateOne(
        { _id: report._id, reminderSent: false },
        { $set: { reminderSent: true } }
      );
      sent += 1;
    } else {
      failed += 1;
    }
  }
  return { scanned: dueReports.length, sent, failed };
}
let reminderTask = null;
function startReminderCron() {
  if (!env.REMINDER_CRON_ENABLED || reminderTask) {
    return reminderTask;
  }
  reminderTask = cron.schedule(
    env.REMINDER_CRON_SCHEDULE,
    () => {
      void runDueReminders().catch(() => {
        console.error("Reminder cron run failed");
      });
    },
    { timezone: "Asia/Kolkata" }
  );
  return reminderTask;
}
export {
  runDueReminders,
  startReminderCron
};

```

---

### <a id="📄-backend-src-services-report-file-js"></a>📄 `backend/src/services/report-file.js`

**File Info:**
- **Size**: 2 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/report-file.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:46:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `bdb735ce7d3c392c3d61b0bafd57b693`
- **SHA256**: `e518a00eec95733ab7eb63c80f673ab0dad477786e4d3fbd435dbd4b0588da0f`
- **Encoding**: ASCII

**File code content:**

```javascript
import { ALLOWED_REPORT_MIME_TYPES } from "../shared/index.js";
import { AppError } from "../lib/app-error.js";
import { MAX_REPORT_SIZE_BYTES } from "../middleware/report-upload.js";
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
function detectReportMimeType(bytes) {
  const buffer = Buffer.from(bytes);
  if (buffer.length >= 5 && buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return "application/pdf";
  }
  if (buffer.length >= 3 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) {
    return "image/jpeg";
  }
  if (buffer.length >= PNG_SIGNATURE.length && buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return "image/png";
  }
  return null;
}
function validateReportBytes(bytes, declaredMimeType) {
  if (bytes.byteLength === 0) {
    throw new AppError(400, "EMPTY_FILE", "The uploaded report is empty.");
  }
  if (bytes.byteLength > MAX_REPORT_SIZE_BYTES) {
    throw new AppError(400, "FILE_TOO_LARGE", "Reports must be 10 MB or smaller.");
  }
  const detectedMimeType = detectReportMimeType(bytes);
  if (!detectedMimeType || detectedMimeType !== declaredMimeType) {
    throw new AppError(
      400,
      "FILE_SIGNATURE_MISMATCH",
      "The file contents do not match an accepted PDF, JPEG, or PNG format."
    );
  }
  return detectedMimeType;
}
function validateReportMetadata(mimeType, sizeBytes) {
  if (!ALLOWED_REPORT_MIME_TYPES.includes(mimeType)) {
    throw new AppError(
      400,
      "UNSUPPORTED_FILE_TYPE",
      "Only PDF, JPEG, and PNG pathology reports are accepted."
    );
  }
  if (!Number.isInteger(sizeBytes) || sizeBytes < 1 || sizeBytes > MAX_REPORT_SIZE_BYTES) {
    throw new AppError(400, "INVALID_FILE_SIZE", "Report size must be between 1 byte and 10 MB.");
  }
  return mimeType;
}
function extensionForMimeType(mimeType) {
  return {
    "application/pdf": "pdf",
    "image/jpeg": "jpg",
    "image/png": "png"
  }[mimeType];
}
export {
  detectReportMimeType,
  extensionForMimeType,
  validateReportBytes,
  validateReportMetadata
};

```

---

### <a id="📄-backend-src-services-report-pipeline-js"></a>📄 `backend/src/services/report-pipeline.js`

**File Info:**
- **Size**: 5.25 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/report-pipeline.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:57:46 (Asia/Calcutta / GMT+06:30)
- **MD5**: `c71ef1c6d1580d92e207a3eb553991b3`
- **SHA256**: `a07496365b8a998a5f68ea6f35f788bdf47df71ae731f2cc85ac31f2d4caf9e1`
- **Encoding**: ASCII

**File code content:**

```javascript
import {
  MEDICAL_DISCLAIMER
} from "../shared/index.js";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { decryptPii, encryptPii } from "../lib/pii-crypto.js";
import { ReportModel } from "../models/Report.js";
import { calculateFollowUpDate } from "./follow-up.js";
import { scheduleReportWebhookDelivery } from "./lims-webhooks.js";
import { getMedicalAiService } from "./medical-ai.js";
import {
  containsUnsafeMedicalAdvice,
  enforceDeterministicFlags,
  safeFallbackGuidance,
  statusFromParameters
} from "./medical-safety.js";
import { sendCriticalAlert } from "./notifications.js";
import { getStorageService } from "./storage.js";
function buildAiSummary(status, interpretation, modelUsed, generatedAt = /* @__PURE__ */ new Date()) {
  let explanation = interpretation.explanation;
  if (status === "Critical" && !/seek immediate medical attention/i.test(explanation)) {
    explanation = `Seek immediate medical attention. ${explanation}`;
  }
  return {
    explanation,
    status,
    disclaimer: MEDICAL_DISCLAIMER,
    pathyGuidance: interpretation.pathyGuidance,
    modelUsed,
    generatedAt: generatedAt.toISOString()
  };
}
async function processReport(reportId) {
  const report = await ReportModel.findOneAndUpdate(
    {
      _id: reportId,
      processingStatus: { $in: ["uploaded", "failed"] }
    },
    {
      $set: {
        processingStatus: "processing",
        processingStartedAt: /* @__PURE__ */ new Date(),
        processingCompletedAt: null,
        pipelineErrorCode: null
      }
    },
    { new: true }
  );
  if (!report) {
    return;
  }
  try {
    const storedFile = await getStorageService().read(report.fileKey, report.mimeType);
    const { getOcrService } = await import("./ocr.js");
    const ocr = await getOcrService().extract(report.id, storedFile.bytes, storedFile.contentType);
    if (ocr.text.length > env.AI_MAX_OCR_CHARS) {
      throw new AppError(
        422,
        "OCR_TEXT_LIMIT_EXCEEDED",
        "The extracted report text is too large to process safely."
      );
    }
    report.ocrTextEncrypted = encryptPii(ocr.text);
    const aiService = getMedicalAiService();
    const [header, extractedParameters] = await Promise.all([
      aiService.parseHeader(report.id, ocr.text),
      aiService.parseParameters(report.id, ocr.text)
    ]);
    if (extractedParameters.length === 0) {
      throw new AppError(
        422,
        "NO_LAB_PARAMETERS_FOUND",
        "No laboratory parameters could be identified in the report."
      );
    }
    const parameters = enforceDeterministicFlags(extractedParameters);
    const status = statusFromParameters(parameters);
    let interpretation = await aiService.interpret(report.id, {
      patientContext: {
        age: header.age,
        gender: header.gender,
        reportType: header.reportType
      },
      parameters,
      deterministicStatus: status
    });
    if (containsUnsafeMedicalAdvice(interpretation)) {
      interpretation = await aiService.interpret(report.id, {
        patientContext: {
          age: header.age,
          gender: header.gender,
          reportType: header.reportType
        },
        parameters,
        deterministicStatus: status
      });
    }
    const safeInterpretation = containsUnsafeMedicalAdvice(interpretation) ? safeFallbackGuidance(status) : interpretation;
    const aiSummary = buildAiSummary(status, safeInterpretation, aiService.interpretationModel);
    const medicalData = { header, parameters, aiSummary };
    const hasCriticalValues = status === "Critical";
    report.reportType = header.reportType ?? report.reportType ?? "Pathology Report";
    report.medicalDataEncrypted = encryptPii(JSON.stringify(medicalData));
    report.aiStatus = status;
    report.hasCriticalValues = hasCriticalValues;
    report.nextFollowUpDate = calculateFollowUpDate(status, parameters);
    report.processingStatus = "completed";
    report.processingCompletedAt = /* @__PURE__ */ new Date();
    report.pipelineErrorCode = null;
    await report.save();
    if (hasCriticalValues && !report.criticalAlertSent) {
      const delivered = await sendCriticalAlert(report.id);
      if (delivered) {
        await ReportModel.updateOne(
          { _id: report._id, criticalAlertSent: false },
          { $set: { criticalAlertSent: true } }
        );
      }
    }
    if (report.labPartnerId) {
      scheduleReportWebhookDelivery(report.id);
    }
  } catch (error) {
    await ReportModel.updateOne(
      { _id: report._id },
      {
        $set: {
          processingStatus: "failed",
          processingCompletedAt: /* @__PURE__ */ new Date(),
          pipelineErrorCode: error instanceof AppError ? error.code : "REPORT_PIPELINE_FAILED"
        }
      }
    );
    if (report.labPartnerId) {
      scheduleReportWebhookDelivery(report.id);
    }
    throw error;
  }
}
async function triggerReportProcessing(reportId) {
  if (env.PROCESS_REPORTS_INLINE) {
    await processReport(reportId);
    return;
  }
  setImmediate(() => {
    void processReport(reportId).catch(() => {
      console.error("Report processing failed", { reportId });
    });
  });
}
function decryptMedicalData(encrypted) {
  return JSON.parse(decryptPii(encrypted));
}
export {
  buildAiSummary,
  decryptMedicalData,
  processReport,
  triggerReportProcessing
};

```

---

### <a id="📄-backend-src-services-storage-js"></a>📄 `backend/src/services/storage.js`

**File Info:**
- **Size**: 2.31 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/services/storage.js`
- **Relative Path**: `backend/src/services`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:46:51 (Asia/Calcutta / GMT+06:30)
- **MD5**: `4176fe02a849bd24eef9bd0ef560c5b7`
- **SHA256**: `3650fe97a1e7c0d75a119ad183e64e0bf95a069174c71b5a367f81e5a24efbdd`
- **Encoding**: ASCII

**File code content:**

```javascript
import path from "node:path";
import { UTApi, UTFile } from "uploadthing/server";

import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { ALLOWED_REPORT_MIME_TYPES } from "../shared/index.js";

class UploadThingStorageService {
  constructor() {
    if (!env.UPLOADTHING_TOKEN) {
      throw new AppError(
        503,
        "STORAGE_NOT_CONFIGURED",
        "Add UPLOADTHING_TOKEN to backend/.env before uploading files.",
      );
    }

    this.client = new UTApi({ token: env.UPLOADTHING_TOKEN });
  }

  async store(key, bytes, contentType, _userId) {
    const file = new UTFile([bytes], path.basename(key), {
      type: contentType,
      customId: key,
    });
    const result = await this.client.uploadFiles(file, {
      acl: "private",
      contentDisposition: "attachment",
    });

    if (result.error || !result.data) {
      throw new AppError(
        502,
        "UPLOADTHING_UPLOAD_FAILED",
        result.error?.message ?? "UploadThing could not store the file.",
      );
    }

    return {
      key: result.data.key,
      url: result.data.ufsUrl,
      contentType,
      sizeBytes: result.data.size,
    };
  }

  async read(key, expectedContentType) {
    const { ufsUrl } = await this.client.generateSignedURL(key, {
      expiresIn: env.UPLOADTHING_FILE_URL_TTL_SECONDS,
    });
    const response = await fetch(ufsUrl);

    if (!response.ok) {
      throw new AppError(
        502,
        "UPLOADTHING_DOWNLOAD_FAILED",
        "The stored report could not be downloaded from UploadThing.",
      );
    }

    const responseType = response.headers.get("content-type")?.split(";")[0];
    const contentType = ALLOWED_REPORT_MIME_TYPES.includes(responseType)
      ? responseType
      : expectedContentType;

    if (!ALLOWED_REPORT_MIME_TYPES.includes(contentType)) {
      throw new AppError(400, "UNSUPPORTED_FILE_TYPE", "The stored report type is unsupported.");
    }

    return {
      bytes: new Uint8Array(await response.arrayBuffer()),
      contentType,
    };
  }
}

let storageService;

export function getStorageService() {
  storageService ??= new UploadThingStorageService();
  return storageService;
}

export function setStorageServiceForTests(service) {
  if (env.NODE_ENV !== "test") throw new Error("Storage injection is test-only");
  storageService = service;
}

```

---

### <a id="📄-backend-src-shared-contracts-js"></a>📄 `backend/src/shared/contracts.js`

**File Info:**
- **Size**: 248 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/shared/contracts.js`
- **Relative Path**: `backend/src/shared`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **MD5**: `2aeb8856bf96cfc16a1a46a0393160ac`
- **SHA256**: `e83260ab68808b2334b10e451309714abee4afec60e8d91829bde8258313e941`
- **Encoding**: ASCII

**File code content:**

```javascript
const USER_ROLES = ["patient", "admin", "lab_partner"];
const GENDERS = ["male", "female", "other"];
const ALLOWED_REPORT_MIME_TYPES = ["application/pdf", "image/jpeg", "image/png"];
export {
  ALLOWED_REPORT_MIME_TYPES,
  GENDERS,
  USER_ROLES
};

```

---

### <a id="📄-backend-src-shared-index-js"></a>📄 `backend/src/shared/index.js`

**File Info:**
- **Size**: 62 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/shared/index.js`
- **Relative Path**: `backend/src/shared`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **MD5**: `a20483508ed66d3cd1809b1d9bdd1364`
- **SHA256**: `37dbc820b480cd867156d6be45a68c2849216c236e1012456c4c0f48c0bbada2`
- **Encoding**: ASCII

**File code content:**

```javascript
export * from "./contracts.js";
export * from "./medical.js";

```

---

### <a id="📄-backend-src-shared-medical-js"></a>📄 `backend/src/shared/medical.js`

**File Info:**
- **Size**: 453 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/shared/medical.js`
- **Relative Path**: `backend/src/shared`
- **Created**: 2026-08-09 15:39:58 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:58 (Asia/Calcutta / GMT+06:30)
- **MD5**: `c3076196fb3bfd7b3956026af88dec64`
- **SHA256**: `6d81ab25c95816a083c56faa475df5057cdbf8832ba53a485e3037d3436f87de`
- **Encoding**: ASCII

**File code content:**

```javascript
const MEDICAL_DISCLAIMER = "Disclaimer: This AI analysis is for informational purposes only and complies with Indian Medical Council guidelines. It does not replace professional medical advice. Always consult a certified medical practitioner before making dietary or medical decisions.";
const MEDICAL_SYSTEMS = [
  "ayurveda",
  "naturopathy",
  "unani",
  "siddha",
  "homeopathy",
  "allopathy"
];
export {
  MEDICAL_DISCLAIMER,
  MEDICAL_SYSTEMS
};

```

---

### <a id="📄-backend-src-app-js"></a>📄 `backend/src/app.js`

**File Info:**
- **Size**: 1.23 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/app.js`
- **Relative Path**: `backend/src`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:46:51 (Asia/Calcutta / GMT+06:30)
- **MD5**: `23d5a3c2638c8e9690ca0fffdbda9197`
- **SHA256**: `a117c6b9c3ff43bedb70e88ae980f94018798521c7327f7440ac319c41ca3d5c`
- **Encoding**: ASCII

**File code content:**

```javascript
import { MEDICAL_DISCLAIMER } from "./shared/index.js";
import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { adminRouter } from "./routes/admin.js";
import { authRouter } from "./routes/auth.js";
import { internalRouter } from "./routes/internal.js";
import { limsRouter } from "./routes/lims.js";
import { reportsRouter } from "./routes/reports.js";
import { usersRouter } from "./routes/users.js";
function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(
    cors({
      origin: env.CLIENT_URL,
      credentials: true
    })
  );
  app.use(express.json({ limit: "1mb" }));
  app.get("/api/health", (_request, response) => {
    response.status(200).json({
      status: "ok",
      service: "swasthya-api",
      disclaimer: MEDICAL_DISCLAIMER
    });
  });
  app.use("/api/auth", authRouter);
  app.use("/api/users", usersRouter);
  app.use("/api/reports", reportsRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/lims/v1", limsRouter);
  app.use("/api/webhooks", internalRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
export {
  createApp
};

```

---

### <a id="📄-backend-src-index-js"></a>📄 `backend/src/index.js`

**File Info:**
- **Size**: 1.17 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `backend/src/index.js`
- **Relative Path**: `backend/src`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:57:46 (Asia/Calcutta / GMT+06:30)
- **MD5**: `64577efef59e668684860d0fdb16e88e`
- **SHA256**: `76497b2ba1b8ea39835d37a3886d2e9e6b651d23de602bf38cc8c362465a9cc2`
- **Encoding**: ASCII

**File code content:**

```javascript
import "dotenv/config";
import mongoose from "mongoose";
import { createApp } from "./app.js";
import { assertRuntimeConfiguration, env } from "./config/env.js";
import { startReminderCron } from "./services/reminders.js";
import { startWebhookDeliveryCron } from "./services/lims-webhooks.js";
async function startServer() {
  assertRuntimeConfiguration();
  await mongoose.connect(env.MONGODB_URI, {
    autoIndex: env.NODE_ENV !== "production"
  });
  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.info(`Swasthya API listening on http://localhost:${env.PORT}`);
  });
  const reminderTask = startReminderCron();
  const webhookTask = startWebhookDeliveryCron();
  const shutdown = async () => {
    reminderTask?.stop();
    webhookTask?.stop();
    server.close();
    const { stopOcrService } = await import("./services/ocr.js");
    await stopOcrService();
    await mongoose.disconnect();
  };
  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}
startServer().catch((error) => {
  console.error("Swasthya API failed to start", {
    name: error instanceof Error ? error.name : "UnknownError"
  });
  process.exitCode = 1;
});

```

---

### <a id="📄-backend-package-json"></a>📄 `backend/package.json`

**File Info:**
- **Size**: 844 B
- **Extension**: `.json`
- **Language**: `json`
- **Location**: `backend/package.json`
- **Relative Path**: `backend`
- **Created**: 2026-07-29 15:37:08 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:52:59 (Asia/Calcutta / GMT+06:30)
- **MD5**: `31efa19b7327dd90f8a1ce1c40ff3dde`
- **SHA256**: `089adb97cfef238e282bbf20d1a820019c6c72b36b33aa8d940f129b163fd599`
- **Encoding**: ASCII

**File code content:**

```json
{
  "name": "backend",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node --watch src/index.js",
    "start": "node src/index.js",
    "check": "node --check src/index.js",
    "test:ocr": "node scripts/ocr-smoke.js",
    "partner:create": "node scripts/create-lab-partner.js"
  },
  "dependencies": {
    "@google-cloud/vision": "^5.3.7",
    "@napi-rs/canvas": "^1.0.3",
    "cors": "^2.8.5",
    "dotenv": "^17.2.1",
    "express": "^5.1.0",
    "jose": "^6.2.4",
    "libphonenumber-js": "^1.13.9",
    "mongoose": "^8.16.5",
    "multer": "^2.2.0",
    "node-cron": "^4.6.0",
    "nodemailer": "^9.0.3",
    "openai": "^6.49.0",
    "pdf-to-img": "^6.2.0",
    "pdfjs-dist": "^5.6.205",
    "tesseract.js": "^7.0.0",
    "twilio": "^6.0.2",
    "uploadthing": "^7.7.4",
    "zod": "^4.0.14"
  }
}

```

---

## 🚫 Binary/Excluded Files

The following files were not included in the text content:

- `backend/eng.traineddata`

### <a id="📄-frontend-app-globals-css"></a>📄 `frontend/app/globals.css`

**File Info:**
- **Size**: 405 B
- **Extension**: `.css`
- **Language**: `css`
- **Location**: `frontend/app/globals.css`
- **Relative Path**: `frontend/app`
- **Created**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `10305162dbf1f6de6bf24ddaa64381b9`
- **SHA256**: `33a1a320cbcc4e8c6c112c4f78a11c149e14f8d61271ec187638f1183c47978b`
- **Encoding**: ASCII

**File code content:**

```css
@import "tailwindcss";

:root {
  color: #14332d;
  background: #f4faf7;
  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button,
input {
  font: inherit;
}

```

---

### <a id="📄-frontend-app-layout-jsx"></a>📄 `frontend/app/layout.jsx`

**File Info:**
- **Size**: 279 B
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/app/layout.jsx`
- **Relative Path**: `frontend/app`
- **Created**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `680758ac8f5eded998933e158cecccdc`
- **SHA256**: `ec22b9c9c7829394833a01679da8b1a648afe8c9f61e5cd48edddf56b85cf8ed`
- **Encoding**: ASCII

**File code content:**

```jsx
import "./globals.css";

export const metadata = {
  title: "Swasthya",
  description: "Secure, plain-language pathology report explanations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

```

---

### <a id="📄-frontend-app-page-jsx"></a>📄 `frontend/app/page.jsx`

**File Info:**
- **Size**: 351 B
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/app/page.jsx`
- **Relative Path**: `frontend/app`
- **Created**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `4a84dbea9771a01ef6bf5408baccc755`
- **SHA256**: `f768ba61453f6c4ea2b9f21f5d9bd6ce20164a33e7d479ab4110ab68fbd8c2b8`
- **Encoding**: UTF-8

**File code content:**

```jsx
"use client";

import dynamic from "next/dynamic";

const Application = dynamic(() => import("../src/Application"), {
  ssr: false,
  loading: () => (
    <main className="grid min-h-screen place-items-center bg-slate-50 text-slate-600">
      Loading Swasthya…
    </main>
  ),
});

export default function HomePage() {
  return <Application />;
}

```

---

### <a id="📄-frontend-src-components-brand-jsx"></a>📄 `frontend/src/components/Brand.jsx`

**File Info:**
- **Size**: 441 B
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/components/Brand.jsx`
- **Relative Path**: `frontend/src/components`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `f0470812d1bb175b786c09910da6e06f`
- **SHA256**: `107dd2e0ba53dbaf3bd2c5367e61058604e10b5f9d15252b173c945e9262ee6b`
- **Encoding**: ASCII

**File code content:**

```jsx
function Brand() {
  return <a className="inline-flex items-center gap-3 text-slate-950" href="/">
      <span className="grid size-10 place-items-center rounded-2xl bg-emerald-700 text-xl text-white">
        S
      </span>
      <span>
        <strong className="block text-lg leading-5">Swasthya</strong>
        <small className="text-xs text-slate-500">Reports made understandable</small>
      </span>
    </a>;
}
export {
  Brand
};

```

---

### <a id="📄-frontend-src-components-disclaimer-jsx"></a>📄 `frontend/src/components/Disclaimer.jsx`

**File Info:**
- **Size**: 267 B
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/components/Disclaimer.jsx`
- **Relative Path**: `frontend/src/components`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `39cf55e7c845840398f0fbd5b1dfccb6`
- **SHA256**: `eb56c0f8a179e258d100b078974136228965e6c1c76c10641de597c453aaa4e3`
- **Encoding**: ASCII

**File code content:**

```jsx
import { MEDICAL_DISCLAIMER } from "../lib/shared/index.js";
function Disclaimer() {
  return <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-950">
      {MEDICAL_DISCLAIMER}
    </aside>;
}
export {
  Disclaimer
};

```

---

### <a id="📄-frontend-src-features-reports-report-ui-js"></a>📄 `frontend/src/features/reports/report-ui.js`

**File Info:**
- **Size**: 906 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `frontend/src/features/reports/report-ui.js`
- **Relative Path**: `frontend/src/features/reports`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `43df727164663f0b15bdc79a8f295ff8`
- **SHA256**: `97933c854b5005e21bae998f69315ce6a7a4465b4c8789bd5b1f9fc6f43c655b`
- **Encoding**: ASCII

**File code content:**

```javascript
function formatBytes(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
function formatDate(value) {
  return value ? new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value)) : "Not available";
}
function processingStatusStyle(status) {
  return {
    uploaded: "bg-slate-100 text-slate-700",
    processing: "bg-sky-100 text-sky-800",
    completed: "bg-emerald-100 text-emerald-800",
    failed: "bg-red-100 text-red-800"
  }[status];
}
function medicalStatusStyle(status) {
  if (status === "Critical" || status === "critical") {
    return "bg-red-100 text-red-800";
  }
  if (status === "Borderline" || status === "low" || status === "high") {
    return "bg-amber-100 text-amber-900";
  }
  return "bg-emerald-100 text-emerald-800";
}
export {
  formatBytes,
  formatDate,
  medicalStatusStyle,
  processingStatusStyle
};

```

---

### <a id="📄-frontend-src-features-reports-reportdetailpanel-jsx"></a>📄 `frontend/src/features/reports/ReportDetailPanel.jsx`

**File Info:**
- **Size**: 7.05 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/features/reports/ReportDetailPanel.jsx`
- **Relative Path**: `frontend/src/features/reports`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `66611d92842324e9bf6b5f6b8941bd86`
- **SHA256**: `3816c5a19f42aac0585abc0826841a88033c3a8c7cfb623ed206d74de5def655`
- **Encoding**: ASCII

**File code content:**

```jsx
import { MEDICAL_SYSTEMS } from "../../lib/shared/index.js";
import { useState } from "react";
import { Disclaimer } from "../../components/Disclaimer";
import { formatDate, medicalStatusStyle } from "./report-ui";
const systemLabels = {
  ayurveda: "Ayurveda",
  naturopathy: "Naturopathy",
  unani: "Unani",
  siddha: "Siddha",
  homeopathy: "Homeopathy",
  allopathy: "Allopathy"
};
function ReportDetailPanel({ report, isLoading, isError, onClose }) {
  const [activeSystem, setActiveSystem] = useState("allopathy");
  return <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            Report analysis
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            {report?.reportType ?? "Preparing your report"}
          </h2>
          {report && <p className="mt-1 text-sm text-slate-500">{formatDate(report.createdAt)}</p>}
        </div>
        <button
    aria-label="Close report details"
    className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-100"
    onClick={onClose}
    type="button"
  >
          Close
        </button>
      </div>

      {report?.hasCriticalValues && <div
    className="mt-6 rounded-2xl border-2 border-red-500 bg-red-50 p-5 text-red-950 shadow-sm"
    role="alert"
  >
          <p className="text-lg font-bold">Seek immediate medical attention</p>
          <p className="mt-1 text-sm leading-6">
            One or more values may be in a dangerous range. Contact a certified medical practitioner
            urgently and use the original laboratory report for clinical decisions.
          </p>
        </div>}

      {isLoading && <p className="mt-6 text-sm text-slate-500">Loading secure analysis…</p>}
      {isError && <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-900" role="alert">
          This report analysis could not be loaded.
        </p>}
      {report && ["uploaded", "processing"].includes(report.processingStatus) && <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
          <p className="font-semibold">Analysis in progress</p>
          <p className="mt-1">OCR and the medical explanation are being prepared automatically.</p>
        </div>}
      {report?.processingStatus === "failed" && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <p className="font-semibold">We could not process this report safely.</p>
          <p className="mt-1">
            Reference: {report.pipelineErrorCode ?? "REPORT_PIPELINE_FAILED"}. Try a clearer scan or
            contact support.
          </p>
        </div>}

      {report?.aiSummary && <div className="mt-7 space-y-7">
          <section>
            <span
    className={`rounded-full px-3 py-1 text-xs font-bold ${medicalStatusStyle(report.aiSummary.status)}`}
  >
              Overall status: {report.aiSummary.status}
            </span>
            <p className="mt-4 leading-7 text-slate-700">{report.aiSummary.explanation}</p>
          </section>

          {report.parsedData && report.parsedData.parameters.length > 0 && <section>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">Report parameters</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Values extracted from the uploaded document.
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-400">
                  {report.parsedData.parameters.length} found
                </span>
              </div>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Parameter</th>
                      <th className="px-4 py-3 font-semibold">Value</th>
                      <th className="px-4 py-3 font-semibold">Reference</th>
                      <th className="px-4 py-3 font-semibold">Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {report.parsedData.parameters.map((parameter, index) => <tr key={`${parameter.name}-${index}`}>
                        <td className="px-4 py-3 font-medium text-slate-900">{parameter.name}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                          {parameter.value} {parameter.unit}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                          {parameter.referenceRange ?? "\u2014"}
                        </td>
                        <td className="px-4 py-3">
                          <span
    className={`rounded-full px-2 py-1 text-xs font-bold capitalize ${medicalStatusStyle(parameter.flag)}`}
  >
                            {parameter.flag}
                          </span>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
            </section>}

          <section>
            <h3 className="text-lg font-semibold text-slate-950">Guidance by medical system</h3>
            <p className="mt-1 text-sm text-slate-500">
              These perspectives are informational and are not prescriptions.
            </p>
            <div
    aria-label="Medical system guidance"
    className="mt-4 flex gap-2 overflow-x-auto border-b border-slate-200 pb-px"
    role="tablist"
  >
              {MEDICAL_SYSTEMS.map((system) => <button
    aria-controls={`guidance-${system}`}
    aria-selected={activeSystem === system}
    className={`whitespace-nowrap border-b-2 px-3 py-2 text-sm font-semibold ${activeSystem === system ? "border-emerald-700 text-emerald-800" : "border-transparent text-slate-500 hover:text-slate-800"}`}
    id={`tab-${system}`}
    key={system}
    onClick={() => setActiveSystem(system)}
    role="tab"
    type="button"
  >
                  {systemLabels[system]}
                </button>)}
            </div>
            <div
    aria-labelledby={`tab-${activeSystem}`}
    className="rounded-b-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-700"
    id={`guidance-${activeSystem}`}
    role="tabpanel"
  >
              {report.aiSummary.pathyGuidance[activeSystem]}
            </div>
          </section>

          {report.nextFollowUpDate && <p className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-950">
              <strong>Suggested follow-up:</strong> {formatDate(report.nextFollowUpDate)}
            </p>}

          <Disclaimer />
        </div>}
    </section>;
}
export {
  ReportDetailPanel
};

```

---

### <a id="📄-frontend-src-features-reports-reportlist-jsx"></a>📄 `frontend/src/features/reports/ReportList.jsx`

**File Info:**
- **Size**: 2.19 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/features/reports/ReportList.jsx`
- **Relative Path**: `frontend/src/features/reports`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `fe96a7bba0226ea26c1a4b1281b84187`
- **SHA256**: `c8404d9044b4295bbaaf9df14b8b32687f1bd4084a25140f17a1293e83dbb6fa`
- **Encoding**: UTF-8

**File code content:**

```jsx
import { formatBytes, formatDate, medicalStatusStyle, processingStatusStyle } from "./report-ui";
function ReportList({
  reports,
  isLoading,
  isError,
  selectedReportId,
  onSelect
}) {
  if (isLoading) {
    return <p className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-500">
        Loading reports…
      </p>;
  }
  if (isError) {
    return <p className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800" role="alert">
        Your report history could not be loaded. Please try again.
      </p>;
  }
  if (reports.length === 0) {
    return <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-9 text-center">
        <p className="font-semibold text-slate-800">No reports yet</p>
        <p className="mt-1 text-sm text-slate-500">Your first secure upload will appear here.</p>
      </div>;
  }
  return <div className="space-y-3">
      {reports.map((report) => <button
    className={`w-full rounded-2xl border bg-white p-5 text-left transition hover:border-emerald-300 hover:shadow-sm ${selectedReportId === report.id ? "border-emerald-500 ring-2 ring-emerald-100" : "border-slate-200"}`}
    key={report.id}
    onClick={() => onSelect(report.id)}
    type="button"
  >
          <span className="flex items-start justify-between gap-4">
            <span>
              <span className="block font-semibold text-slate-950">
                {report.reportType ?? "Pathology report"}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                {formatDate(report.createdAt)} · {formatBytes(report.sizeBytes)}
              </span>
            </span>
            <span className="flex flex-wrap justify-end gap-2">
              {report.aiStatus && <span
    className={`rounded-full px-2.5 py-1 text-xs font-bold ${medicalStatusStyle(report.aiStatus)}`}
  >
                  {report.aiStatus}
                </span>}
              <span
    className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${processingStatusStyle(report.processingStatus)}`}
  >
                {report.processingStatus}
              </span>
            </span>
          </span>
        </button>)}
    </div>;
}
export {
  ReportList
};

```

---

### <a id="📄-frontend-src-features-reports-uploadreportpanel-jsx"></a>📄 `frontend/src/features/reports/UploadReportPanel.jsx`

**File Info:**
- **Size**: 4.15 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/features/reports/UploadReportPanel.jsx`
- **Relative Path**: `frontend/src/features/reports`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `41912be2eeb04df461eb66ffcfea530f`
- **SHA256**: `bb37f70a547450bf0c6d5a15bf719a5cd48aab6f5caf6413d174d41dfd4f9ea5`
- **Encoding**: ASCII

**File code content:**

```jsx
import { useRef, useState } from "react";
import { formatBytes } from "./report-ui";
const ACCEPTED_TYPES = /* @__PURE__ */ new Set(["application/pdf", "image/jpeg", "image/png"]);
const MAX_FILE_SIZE = 10 * 1024 * 1024;
function UploadReportPanel({
  file,
  isUploading,
  progress,
  error,
  onFileChange,
  onSubmit
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  function acceptFile(candidate) {
    if (!candidate) return;
    onFileChange(candidate);
  }
  function dropFile(event) {
    event.preventDefault();
    setIsDragging(false);
    acceptFile(event.dataTransfer.files[0]);
  }
  const localWarning = file && !ACCEPTED_TYPES.has(file.type) ? "Choose a PDF, JPEG, or PNG file." : file && file.size > MAX_FILE_SIZE ? "This file is larger than 10 MB." : "";
  return <section className="overflow-hidden rounded-[2rem] bg-emerald-900 text-white shadow-xl shadow-emerald-950/10">
      <div className="p-7 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">New report</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Upload securely</h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-emerald-100">
          Add a pathology report and we’ll prepare a plain-language explanation. PDF, JPEG, or PNG;
          maximum 10 MB.
        </p>

        <form className="mt-7" onSubmit={onSubmit}>
          <div
    className={`rounded-2xl border-2 border-dashed p-7 text-center transition ${isDragging ? "border-white bg-emerald-700" : "border-emerald-500 bg-emerald-950/30"}`}
    onDragEnter={() => setIsDragging(true)}
    onDragLeave={() => setIsDragging(false)}
    onDragOver={(event) => event.preventDefault()}
    onDrop={dropFile}
  >
            <div
    aria-hidden
    className="mx-auto grid size-11 place-items-center rounded-full bg-white/10 text-xl"
  >
              ↑
            </div>
            <p className="mt-3 font-semibold">{file ? file.name : "Drop your report here"}</p>
            <p className="mt-1 text-xs text-emerald-200">
              {file ? formatBytes(file.size) : "or choose it from your device"}
            </p>
            <button
    className="mt-4 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20"
    onClick={() => inputRef.current?.click()}
    type="button"
  >
              Browse files
            </button>
            <input
    ref={inputRef}
    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
    className="sr-only"
    onChange={(event) => acceptFile(event.target.files?.[0])}
    type="file"
  />
          </div>

          {(error || localWarning) && <p
    className="mt-4 rounded-xl bg-red-950/50 px-4 py-3 text-sm text-red-100"
    role="alert"
  >
              {error || localWarning}
            </p>}

          {isUploading && <div className="mt-5" aria-live="polite">
              <div className="flex justify-between text-xs font-semibold text-emerald-100">
                <span>Encrypted upload in progress</span>
                <span>{progress}%</span>
              </div>
              <div
    aria-label={`Upload ${progress}% complete`}
    aria-valuemax={100}
    aria-valuemin={0}
    aria-valuenow={progress}
    className="mt-2 h-2 overflow-hidden rounded-full bg-emerald-950"
    role="progressbar"
  >
                <div
    className="h-full rounded-full bg-emerald-300 transition-[width]"
    style={{ width: `${progress}%` }}
  />
              </div>
            </div>}

          <button
    className="mt-5 w-full rounded-xl bg-white px-5 py-3 font-semibold text-emerald-950 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
    disabled={!file || Boolean(localWarning) || isUploading}
    type="submit"
  >
            {isUploading ? "Uploading securely\u2026" : "Upload report"}
          </button>
        </form>
      </div>
      <div className="border-t border-white/10 bg-emerald-950/30 px-7 py-4 text-xs leading-5 text-emerald-100 sm:px-9">
        Report text and medical explanations are encrypted at rest. Files are verified by content,
        not only by filename.
      </div>
    </section>;
}
export {
  UploadReportPanel
};

```

---

### <a id="📄-frontend-src-lib-shared-contracts-js"></a>📄 `frontend/src/lib/shared/contracts.js`

**File Info:**
- **Size**: 248 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `frontend/src/lib/shared/contracts.js`
- **Relative Path**: `frontend/src/lib/shared`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **MD5**: `2aeb8856bf96cfc16a1a46a0393160ac`
- **SHA256**: `e83260ab68808b2334b10e451309714abee4afec60e8d91829bde8258313e941`
- **Encoding**: ASCII

**File code content:**

```javascript
const USER_ROLES = ["patient", "admin", "lab_partner"];
const GENDERS = ["male", "female", "other"];
const ALLOWED_REPORT_MIME_TYPES = ["application/pdf", "image/jpeg", "image/png"];
export {
  ALLOWED_REPORT_MIME_TYPES,
  GENDERS,
  USER_ROLES
};

```

---

### <a id="📄-frontend-src-lib-shared-index-js"></a>📄 `frontend/src/lib/shared/index.js`

**File Info:**
- **Size**: 62 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `frontend/src/lib/shared/index.js`
- **Relative Path**: `frontend/src/lib/shared`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **MD5**: `a20483508ed66d3cd1809b1d9bdd1364`
- **SHA256**: `37dbc820b480cd867156d6be45a68c2849216c236e1012456c4c0f48c0bbada2`
- **Encoding**: ASCII

**File code content:**

```javascript
export * from "./contracts.js";
export * from "./medical.js";

```

---

### <a id="📄-frontend-src-lib-shared-medical-js"></a>📄 `frontend/src/lib/shared/medical.js`

**File Info:**
- **Size**: 453 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `frontend/src/lib/shared/medical.js`
- **Relative Path**: `frontend/src/lib/shared`
- **Created**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:57 (Asia/Calcutta / GMT+06:30)
- **MD5**: `c3076196fb3bfd7b3956026af88dec64`
- **SHA256**: `6d81ab25c95816a083c56faa475df5057cdbf8832ba53a485e3037d3436f87de`
- **Encoding**: ASCII

**File code content:**

```javascript
const MEDICAL_DISCLAIMER = "Disclaimer: This AI analysis is for informational purposes only and complies with Indian Medical Council guidelines. It does not replace professional medical advice. Always consult a certified medical practitioner before making dietary or medical decisions.";
const MEDICAL_SYSTEMS = [
  "ayurveda",
  "naturopathy",
  "unani",
  "siddha",
  "homeopathy",
  "allopathy"
];
export {
  MEDICAL_DISCLAIMER,
  MEDICAL_SYSTEMS
};

```

---

### <a id="📄-frontend-src-lib-api-js"></a>📄 `frontend/src/lib/api.js`

**File Info:**
- **Size**: 3.16 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `frontend/src/lib/api.js`
- **Relative Path**: `frontend/src/lib`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `4cedd976b6cc361b9f8f3d0bd2013fda`
- **SHA256**: `31ca5ef450091a753c20f62fb8c9a2f72448930dfaad85da2b4aad8304de90ab`
- **Encoding**: ASCII

**File code content:**

```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
    this.name = "ApiError";
  }
  status;
  code;
  details;
}
async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers);
  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }
  let body = options.body;
  if (body && !(body instanceof FormData) && !(body instanceof URLSearchParams)) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(body);
  }
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body
  });
  const responseBody = await response.json().catch(() => ({}));
  if (!response.ok) {
    const apiError = responseBody.error;
    throw new ApiError(
      response.status,
      apiError?.code ?? "REQUEST_FAILED",
      apiError?.message ?? "The request could not be completed.",
      apiError?.details
    );
  }
  return responseBody;
}
function uploadReportFile(file, token, onProgress) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    const body = new FormData();
    body.append("file", file);
    request.open("POST", `${API_BASE_URL}/reports/upload`);
    request.setRequestHeader("Authorization", `Bearer ${token}`);
    request.responseType = "json";
    request.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable) {
        onProgress(Math.min(100, Math.round(event.loaded / event.total * 100)));
      }
    });
    request.addEventListener("load", () => {
      const response = request.response ?? {};
      if (request.status >= 200 && request.status < 300) {
        onProgress(100);
        resolve(response);
        return;
      }
      const error = response.error;
      reject(
        new ApiError(
          request.status,
          error?.code ?? "UPLOAD_FAILED",
          error?.message ?? "The report could not be uploaded.",
          error?.details
        )
      );
    });
    request.addEventListener("error", () => {
      reject(new ApiError(0, "NETWORK_ERROR", "The upload could not reach the server."));
    });
    request.send(body);
  });
}
async function downloadApiFile(path, token) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(
      response.status,
      body.error?.code ?? "DOWNLOAD_FAILED",
      body.error?.message ?? "The file could not be downloaded.",
      body.error?.details
    );
  }
  const disposition = response.headers.get("content-disposition");
  const filename = disposition?.match(/filename="([^"]+)"/)?.[1] ?? "swasthya-reports.csv";
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
export {
  ApiError,
  apiRequest,
  downloadApiFile,
  uploadReportFile
};

```

---

### <a id="📄-frontend-src-screens-admindashboardpage-jsx"></a>📄 `frontend/src/screens/AdminDashboardPage.jsx`

**File Info:**
- **Size**: 15.43 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/screens/AdminDashboardPage.jsx`
- **Relative Path**: `frontend/src/screens`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **MD5**: `0e17655102a8dbdad8d03c3e2fbca78f`
- **SHA256**: `0fcdc12425a522dd5147f4037d2d9ef8a33dd270cd9a284a191bf767e64600e8`
- **Encoding**: ASCII

**File code content:**

```jsx
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Brand } from "../components/Brand";
import {
  formatDate,
  medicalStatusStyle,
  processingStatusStyle
} from "../features/reports/report-ui";
import { useAppDispatch } from "../hooks";
import { apiRequest, downloadApiFile } from "../lib/api";
import { signedOut } from "../store";
const emptyFilters = {
  reportType: "",
  aiStatus: "",
  processingStatus: "",
  critical: "",
  from: "",
  to: ""
};
const chartColors = ["#047857", "#0ea5e9", "#f59e0b", "#dc2626"];
function queryString(filters, page) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  if (page) {
    params.set("page", String(page));
    params.set("pageSize", "20");
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}
function AdminDashboardPage({ token, user }) {
  const dispatch = useAppDispatch();
  const [draftFilters, setDraftFilters] = useState(emptyFilters);
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [exportError, setExportError] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const analyticsQuery = useQuery({
    queryKey: ["admin-analytics", token],
    queryFn: () => apiRequest("/admin/analytics", {
      token
    })
  });
  const reportsQuery = useQuery({
    queryKey: ["admin-reports", token, filters, page],
    queryFn: () => apiRequest(`/admin/reports${queryString(filters, page)}`, { token })
  });
  function applyFilters(event) {
    event.preventDefault();
    setPage(1);
    setFilters(draftFilters);
  }
  async function exportReports() {
    setExportError("");
    setIsExporting(true);
    try {
      await downloadApiFile(`/admin/reports.csv${queryString(filters)}`, token);
    } catch (error) {
      setExportError(error instanceof Error ? error.message : "The CSV export failed.");
    } finally {
      setIsExporting(false);
    }
  }
  const analytics = analyticsQuery.data?.analytics;
  const summaryCards = [
    { label: "Total reports", value: analytics?.summary.totalReports ?? 0 },
    { label: "Completed", value: analytics?.summary.completedReports ?? 0 },
    { label: "Critical", value: analytics?.summary.criticalReports ?? 0 },
    { label: "Patients", value: analytics?.summary.uniquePatients ?? 0 }
  ];
  return <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Brand />
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-slate-600 sm:inline">
              Administrator · {user.name}
            </span>
            <button
    className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
    onClick={() => dispatch(signedOut())}
    type="button"
  >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-9">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Operations overview
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Admin analytics
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Aggregate trends and privacy-limited report metadata.
            </p>
          </div>
          <button
    className="rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60"
    disabled={isExporting}
    onClick={exportReports}
    type="button"
  >
            {isExporting ? "Preparing CSV\u2026" : "Export filtered CSV"}
          </button>
        </div>

        {exportError && <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-800" role="alert">
            {exportError}
          </p>}
        {analyticsQuery.isError && <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-900">
            Analytics could not be loaded.
          </p>}

        <section
    aria-label="Report totals"
    className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
  >
          {summaryCards.map((card) => <article
    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    key={card.label}
  >
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-950">
                {analyticsQuery.isLoading ? "\u2014" : card.value.toLocaleString("en-IN")}
              </p>
            </article>)}
        </section>

        <section className="mt-7 grid gap-6 xl:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
            <h2 className="font-semibold text-slate-950">Reports by month</h2>
            <p className="mt-1 text-xs text-slate-500">Total and critical reports over time</p>
            <div className="mt-5 h-72" aria-label="Monthly reports chart">
              <ResponsiveContainer height="100%" width="100%">
                <LineChart data={analytics?.byMonth ?? []}>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis dataKey="month" fontSize={12} tickLine={false} />
                  <YAxis allowDecimals={false} fontSize={12} tickLine={false} width={35} />
                  <Tooltip />
                  <Legend />
                  <Line dataKey="count" name="All reports" stroke="#047857" strokeWidth={3} />
                  <Line dataKey="criticalCount" name="Critical" stroke="#dc2626" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-950">Clinical status</h2>
            <p className="mt-1 text-xs text-slate-500">AI status distribution</p>
            <div className="mt-5 h-72" aria-label="Clinical status chart">
              <ResponsiveContainer height="100%" width="100%">
                <PieChart>
                  <Pie
    data={analytics?.byStatus ?? []}
    dataKey="count"
    innerRadius={55}
    nameKey="status"
    outerRadius={90}
    paddingAngle={2}
  >
                    {(analytics?.byStatus ?? []).map((item, index) => <Cell fill={chartColors[index % chartColors.length]} key={item.status} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-3">
            <h2 className="font-semibold text-slate-950">Reports by type</h2>
            <p className="mt-1 text-xs text-slate-500">Top report classifications</p>
            <div className="mt-5 h-72" aria-label="Reports by type chart">
              <ResponsiveContainer height="100%" width="100%">
                <BarChart data={analytics?.byReportType ?? []}>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis dataKey="reportType" fontSize={12} tickLine={false} />
                  <YAxis allowDecimals={false} fontSize={12} tickLine={false} width={35} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#047857" name="Reports" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </article>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-slate-950">Report registry</h2>
            <p className="mt-1 text-sm text-slate-500">
              Patient phone numbers remain masked; clinical payloads are excluded.
            </p>
            <form className="mt-5 grid gap-3 md:grid-cols-3 xl:grid-cols-6" onSubmit={applyFilters}>
              <label className="text-xs font-semibold text-slate-600">
                Report type
                <input
    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:ring-2 focus:ring-emerald-600"
    maxLength={100}
    onChange={(event) => setDraftFilters((current) => ({
      ...current,
      reportType: event.target.value
    }))}
    placeholder="e.g. CBC"
    value={draftFilters.reportType}
  />
              </label>
              <FilterSelect
    label="AI status"
    onChange={(value) => setDraftFilters((current) => ({ ...current, aiStatus: value }))}
    options={["Normal", "Borderline", "Critical"]}
    value={draftFilters.aiStatus}
  />
              <FilterSelect
    label="Processing"
    onChange={(value) => setDraftFilters((current) => ({ ...current, processingStatus: value }))}
    options={["uploaded", "processing", "completed", "failed"]}
    value={draftFilters.processingStatus}
  />
              <FilterSelect
    label="Critical flag"
    onChange={(value) => setDraftFilters((current) => ({ ...current, critical: value }))}
    options={["true", "false"]}
    value={draftFilters.critical}
  />
              <DateFilter
    label="From"
    onChange={(value) => setDraftFilters((current) => ({ ...current, from: value }))}
    value={draftFilters.from}
  />
              <DateFilter
    label="To"
    onChange={(value) => setDraftFilters((current) => ({ ...current, to: value }))}
    value={draftFilters.to}
  />
              <div className="flex gap-2 md:col-span-3 xl:col-span-6">
                <button
    className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
    type="submit"
  >
                  Apply filters
                </button>
                <button
    className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
    onClick={() => {
      setDraftFilters(emptyFilters);
      setFilters(emptyFilters);
      setPage(1);
    }}
    type="button"
  >
                  Clear
                </button>
              </div>
            </form>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Patient</th>
                  <th className="px-5 py-3 font-semibold">Report</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Processing</th>
                  <th className="px-5 py-3 font-semibold">Created</th>
                  <th className="px-5 py-3 font-semibold">Follow-up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportsQuery.data?.reports.map((report) => <tr key={report.id}>
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-900">
                        {report.patient.name ?? "Unnamed"}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{report.patient.phoneMasked}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {report.reportType ?? "Unclassified"}
                    </td>
                    <td className="px-5 py-4">
                      {report.aiStatus ? <span
    className={`rounded-full px-2.5 py-1 text-xs font-bold ${medicalStatusStyle(report.aiStatus)}`}
  >
                          {report.aiStatus}
                        </span> : <span className="text-slate-400">Pending</span>}
                    </td>
                    <td className="px-5 py-4">
                      <span
    className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${processingStatusStyle(report.processingStatus)}`}
  >
                        {report.processingStatus}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(report.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(report.nextFollowUpDate)}
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>

          {reportsQuery.isLoading && <p className="p-6 text-sm text-slate-500">Loading reports…</p>}
          {reportsQuery.isError && <p className="p-6 text-sm text-red-800" role="alert">
              The report registry could not be loaded.
            </p>}
          {reportsQuery.data?.reports.length === 0 && <p className="p-8 text-center text-sm text-slate-500">
              No reports match these filters.
            </p>}

          {reportsQuery.data && reportsQuery.data.pagination.totalPages > 1 && <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
              <span className="text-sm text-slate-500">
                Page {reportsQuery.data.pagination.page} of{" "}
                {reportsQuery.data.pagination.totalPages}
              </span>
              <div className="flex gap-2">
                <button
    className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold disabled:opacity-40"
    disabled={page === 1}
    onClick={() => setPage((current) => current - 1)}
    type="button"
  >
                  Previous
                </button>
                <button
    className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold disabled:opacity-40"
    disabled={page >= reportsQuery.data.pagination.totalPages}
    onClick={() => setPage((current) => current + 1)}
    type="button"
  >
                  Next
                </button>
              </div>
            </div>}
        </section>
      </div>
    </main>;
}
function FilterSelect({
  label,
  value,
  options,
  onChange
}) {
  return <label className="text-xs font-semibold text-slate-600">
      {label}
      <select
    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal capitalize outline-none focus:ring-2 focus:ring-emerald-600"
    onChange={(event) => onChange(event.target.value)}
    value={value}
  >
        <option value="">All</option>
        {options.map((option) => <option key={option} value={option}>
            {option}
          </option>)}
      </select>
    </label>;
}
function DateFilter({
  label,
  value,
  onChange
}) {
  return <label className="text-xs font-semibold text-slate-600">
      {label}
      <input
    className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:ring-2 focus:ring-emerald-600"
    onChange={(event) => onChange(event.target.value)}
    type="date"
    value={value}
  />
    </label>;
}
export {
  AdminDashboardPage
};

```

---

### <a id="📄-frontend-src-screens-dashboardpage-jsx"></a>📄 `frontend/src/screens/DashboardPage.jsx`

**File Info:**
- **Size**: 5.35 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/screens/DashboardPage.jsx`
- **Relative Path**: `frontend/src/screens`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **MD5**: `a178a9bdb01fcb307537a09fad539725`
- **SHA256**: `97671ceb3c8ecb89267246afb214c0feada6e70e7dfe902c15abfdeb12c9ba36`
- **Encoding**: ASCII

**File code content:**

```jsx
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Brand } from "../components/Brand";
import { Disclaimer } from "../components/Disclaimer";
import { ReportDetailPanel } from "../features/reports/ReportDetailPanel";
import { ReportList } from "../features/reports/ReportList";
import { UploadReportPanel } from "../features/reports/UploadReportPanel";
import { useAppDispatch } from "../hooks";
import { apiRequest, uploadReportFile } from "../lib/api";
import { signedOut } from "../store";
function DashboardPage({ token, user }) {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const [file, setFile] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedReportId, setSelectedReportId] = useState(null);
  const reportsQuery = useQuery({
    queryKey: ["reports", token],
    queryFn: () => apiRequest("/reports", {
      token
    }),
    refetchInterval: (query) => query.state.data?.reports.some(
      (report) => ["uploaded", "processing"].includes(report.processingStatus)
    ) ? 3e3 : false
  });
  const reportDetailQuery = useQuery({
    queryKey: ["report", token, selectedReportId],
    queryFn: () => apiRequest(`/reports/${selectedReportId}`, {
      token
    }),
    enabled: Boolean(selectedReportId),
    refetchInterval: (query) => ["uploaded", "processing"].includes(query.state.data?.report.processingStatus ?? "") ? 3e3 : false
  });
  const uploadMutation = useMutation({
    mutationFn: (selectedFile) => uploadReportFile(selectedFile, token, setUploadProgress),
    onSuccess: async (result) => {
      setFile(null);
      setUploadError("");
      setSelectedReportId(result.report.id);
      await queryClient.invalidateQueries({ queryKey: ["reports", token] });
    },
    onError: (error) => {
      setUploadError(error instanceof Error ? error.message : "The report could not be uploaded.");
    },
    onSettled: () => {
      window.setTimeout(() => setUploadProgress(0), 500);
    }
  });
  function uploadReport(event) {
    event.preventDefault();
    setUploadError("");
    setUploadProgress(0);
    if (!file) {
      setUploadError("Choose one PDF, JPEG, or PNG report.");
      return;
    }
    uploadMutation.mutate(file);
  }
  return <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Brand />
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-slate-600 sm:inline">
              Hello, {user.name?.split(" ")[0]}
            </span>
            <button
    className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
    onClick={() => dispatch(signedOut())}
    type="button"
  >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:py-10">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">
            Patient dashboard
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Your health reports, explained clearly
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Upload reports, follow their processing status, and review the extracted parameters
            alongside plain-language guidance.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-7 lg:sticky lg:top-6">
            <UploadReportPanel
    error={uploadError}
    file={file}
    isUploading={uploadMutation.isPending}
    onFileChange={(nextFile) => {
      setFile(nextFile);
      setUploadError("");
    }}
    onSubmit={uploadReport}
    progress={uploadProgress}
  />
            <Disclaimer />
          </div>

          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                  Your history
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                  Pathology reports
                </h2>
              </div>
              {reportsQuery.data && <span className="text-sm text-slate-500">
                  {reportsQuery.data.reports.length} report
                  {reportsQuery.data.reports.length === 1 ? "" : "s"}
                </span>}
            </div>

            <ReportList
    isError={reportsQuery.isError}
    isLoading={reportsQuery.isLoading}
    onSelect={setSelectedReportId}
    reports={reportsQuery.data?.reports ?? []}
    selectedReportId={selectedReportId}
  />

            {selectedReportId && <div className="mt-7">
                <ReportDetailPanel
    isError={reportDetailQuery.isError}
    isLoading={reportDetailQuery.isLoading}
    key={selectedReportId}
    onClose={() => setSelectedReportId(null)}
    report={reportDetailQuery.data?.report}
  />
              </div>}
          </div>
        </div>
      </div>
    </main>;
}
export {
  DashboardPage
};

```

---

### <a id="📄-frontend-src-screens-loginpage-jsx"></a>📄 `frontend/src/screens/LoginPage.jsx`

**File Info:**
- **Size**: 4.79 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/screens/LoginPage.jsx`
- **Relative Path**: `frontend/src/screens`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **MD5**: `29f6655fd3984a89de30212271105574`
- **SHA256**: `a5855ea1cfcdc9dc6330441e1ff68912e6381a50842b89bbb153b1468f298c0f`
- **Encoding**: ASCII

**File code content:**

```jsx
import { useState } from "react";
import { Brand } from "../components/Brand";
import { Disclaimer } from "../components/Disclaimer";
import { useAppDispatch } from "../hooks";
import { apiRequest } from "../lib/api";
import { sessionEstablished } from "../store";
function LoginPage() {
  const dispatch = useAppDispatch();
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  async function sendOtp(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await apiRequest("/auth/send-otp", {
        method: "POST",
        body: { phone }
      });
      setStep("otp");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not send the OTP.");
    } finally {
      setIsSubmitting(false);
    }
  }
  async function verifyOtp(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const result = await apiRequest("/auth/verify-otp", {
        method: "POST",
        body: { phone, otp }
      });
      dispatch(sessionEstablished({ token: result.token, user: result.user }));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not verify the OTP.");
    } finally {
      setIsSubmitting(false);
    }
  }
  return <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#d8f4e8,_transparent_36%),#f6faf8] px-5 py-10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="max-w-2xl">
          <Brand />
          <p className="mt-14 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Your report. Clearer.
          </p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
            Health information should not feel like a foreign language.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Upload pathology reports securely and receive cautious, plain-language explanations
            designed to support a conversation with your practitioner.
          </p>
        </section>

        <section className="rounded-[2rem] border border-white bg-white/90 p-7 shadow-xl shadow-emerald-950/5 backdrop-blur sm:p-9">
          <h2 className="text-2xl font-semibold text-slate-950">
            {step === "phone" ? "Sign in securely" : "Enter verification code"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {step === "phone" ? "We will send a one-time code to your mobile number." : `A one-time code was requested for ${phone}.`}
          </p>

          <form className="mt-7 space-y-5" onSubmit={step === "phone" ? sendOtp : verifyOtp}>
            {step === "phone" ? <label className="block text-sm font-medium text-slate-700">
                Mobile number
                <input
    autoComplete="tel"
    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none ring-emerald-600 transition focus:ring-2"
    onChange={(event) => setPhone(event.target.value)}
    placeholder="+91 98765 43210"
    required
    type="tel"
    value={phone}
  />
              </label> : <label className="block text-sm font-medium text-slate-700">
                One-time password
                <input
    autoComplete="one-time-code"
    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-center text-2xl tracking-[0.35em] outline-none ring-emerald-600 transition focus:ring-2"
    inputMode="numeric"
    maxLength={10}
    onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
    required
    value={otp}
  />
              </label>}

            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
                {error}
              </p>}

            <button
    className="w-full rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
    disabled={isSubmitting}
    type="submit"
  >
              {isSubmitting ? "Please wait\u2026" : step === "phone" ? "Send OTP" : "Verify and continue"}
            </button>

            {step === "otp" && <button
    className="w-full text-sm font-medium text-emerald-800"
    onClick={() => {
      setStep("phone");
      setOtp("");
      setError("");
    }}
    type="button"
  >
                Use a different number
              </button>}
          </form>

          <div className="mt-7">
            <Disclaimer />
          </div>
        </section>
      </div>
    </main>;
}
export {
  LoginPage
};

```

---

### <a id="📄-frontend-src-screens-onboardingpage-jsx"></a>📄 `frontend/src/screens/OnboardingPage.jsx`

**File Info:**
- **Size**: 5.47 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/screens/OnboardingPage.jsx`
- **Relative Path**: `frontend/src/screens`
- **Created**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:53 (Asia/Calcutta / GMT+06:30)
- **MD5**: `66d872ee6d717d9ca41e783d555f8945`
- **SHA256**: `a3040ff64a2526d6b000df166267ffb6aa64215095c9ee66d3b722ff4fc59810`
- **Encoding**: ASCII

**File code content:**

```jsx
import { useState } from "react";
import { Brand } from "../components/Brand";
import { Disclaimer } from "../components/Disclaimer";
import { useAppDispatch } from "../hooks";
import { apiRequest } from "../lib/api";
import { signedOut, userUpdated } from "../store";
function OnboardingPage({ token, user }) {
  const dispatch = useAppDispatch();
  const isPatient = user.role === "patient";
  const [name, setName] = useState(user.name ?? "");
  const [email, setEmail] = useState(user.email ?? "");
  const [age, setAge] = useState(user.age?.toString() ?? "");
  const [gender, setGender] = useState(user.gender ?? "");
  const [consentGiven, setConsentGiven] = useState(user.consentGiven);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  async function submitProfile(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const result = await apiRequest("/users/me", {
        method: "PATCH",
        token,
        body: isPatient ? {
          name,
          email: email || null,
          age: Number(age),
          gender,
          consentGiven
        } : {
          name,
          email: email || null
        }
      });
      dispatch(userUpdated(result.user));
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Could not save your profile."
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  return <main className="min-h-screen bg-slate-50 px-5 py-8">
      <header className="mx-auto flex max-w-5xl items-center justify-between">
        <Brand />
        <button
    className="text-sm font-medium text-slate-600"
    onClick={() => dispatch(signedOut())}
  >
          Sign out
        </button>
      </header>

      <section className="mx-auto mt-12 max-w-2xl rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
          One final step
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          Set up your {isPatient ? "patient" : "administrator"} profile
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          {isPatient ? "We collect only the details needed to interpret age- and gender-dependent reference ranges." : "Add the minimum details needed to identify your administrator account."}
        </p>

        <form className="mt-8 space-y-5" onSubmit={submitProfile}>
          <label className="block text-sm font-medium text-slate-700">
            Full name
            <input
    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-600"
    maxLength={100}
    onChange={(event) => setName(event.target.value)}
    required
    value={name}
  />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Email address <span className="font-normal text-slate-400">(optional)</span>
            <input
    autoComplete="email"
    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-600"
    maxLength={254}
    onChange={(event) => setEmail(event.target.value)}
    type="email"
    value={email}
  />
          </label>

          {isPatient && <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                Age
                <input
    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-600"
    max={125}
    min={0}
    onChange={(event) => setAge(event.target.value)}
    required
    type="number"
    value={age}
  />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Gender
                <select
    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-600"
    onChange={(event) => setGender(event.target.value)}
    required
    value={gender}
  >
                  <option disabled value="">
                    Select
                  </option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </label>
            </div>}

          {isPatient && <label className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
              <input
    checked={consentGiven}
    className="mt-1 size-4 accent-emerald-700"
    onChange={(event) => setConsentGiven(event.target.checked)}
    required
    type="checkbox"
  />
              <span>I consent to AI-based analysis of my uploaded health reports.</span>
            </label>}

          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
              {error}
            </p>}

          <button
    className="w-full rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
    disabled={isSubmitting || isPatient && !consentGiven}
    type="submit"
  >
            {isSubmitting ? "Saving\u2026" : "Continue to dashboard"}
          </button>
        </form>

        <div className="mt-7">
          <Disclaimer />
        </div>
      </section>
    </main>;
}
export {
  OnboardingPage
};

```

---

### <a id="📄-frontend-src-app-jsx"></a>📄 `frontend/src/App.jsx`

**File Info:**
- **Size**: 2.54 KB
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/App.jsx`
- **Relative Path**: `frontend/src`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:51:12 (Asia/Calcutta / GMT+06:30)
- **MD5**: `2e65cce2055dbe721191181a803eea9c`
- **SHA256**: `30aebcd1190d6707c5c2ed3e9c348dbab9071644508b915c8b0ab66977d8aa12`
- **Encoding**: ASCII

**File code content:**

```jsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect } from "react";
import { Brand } from "./components/Brand";
import { useAppDispatch, useAppSelector } from "./hooks";
import { ApiError, apiRequest } from "./lib/api";
import { DashboardPage } from "./screens/DashboardPage";
import { LoginPage } from "./screens/LoginPage";
import { OnboardingPage } from "./screens/OnboardingPage";
import { signedOut, userUpdated } from "./store";
const AdminDashboardPage = lazy(
  () => import("./screens/AdminDashboardPage").then((module) => ({
    default: module.AdminDashboardPage
  }))
);
function App() {
  const dispatch = useAppDispatch();
  const { token, user } = useAppSelector((state) => state.auth);
  const profileQuery = useQuery({
    queryKey: ["profile", token],
    queryFn: () => apiRequest("/users/me", {
      token
    }),
    enabled: Boolean(token),
    retry: false
  });
  useEffect(() => {
    if (profileQuery.data?.user) {
      dispatch(userUpdated(profileQuery.data.user));
    }
  }, [dispatch, profileQuery.data]);
  useEffect(() => {
    if (profileQuery.error instanceof ApiError && profileQuery.error.status === 401) {
      dispatch(signedOut());
    }
  }, [dispatch, profileQuery.error]);
  if (!token) {
    return <LoginPage />;
  }
  const currentUser = user ?? profileQuery.data?.user;
  if (!currentUser) {
    return <main className="grid min-h-screen place-items-center bg-slate-50 text-slate-600">
        Loading your secure session…
      </main>;
  }
  if (!currentUser.name || currentUser.role === "patient" && !currentUser.consentGiven) {
    return <OnboardingPage token={token} user={currentUser} />;
  }
  if (currentUser.role === "admin") {
    return <Suspense
      fallback={<main className="grid min-h-screen place-items-center bg-slate-50 text-slate-600">
            Loading admin analytics…
          </main>}
    >
        <AdminDashboardPage token={token} user={currentUser} />
      </Suspense>;
  }
  if (currentUser.role === "patient") {
    return <DashboardPage token={token} user={currentUser} />;
  }
  return <main className="grid min-h-screen place-items-center bg-slate-50 px-5 text-center text-slate-700">
      <div>
        <Brand />
        <p className="mt-5">The lab partner workspace is scheduled for Phase 8.</p>
        <button
    className="mt-5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold"
    onClick={() => dispatch(signedOut())}
    type="button"
  >
          Sign out
        </button>
      </div>
    </main>;
}
export {
  App
};

```

---

### <a id="📄-frontend-src-application-jsx"></a>📄 `frontend/src/Application.jsx`

**File Info:**
- **Size**: 484 B
- **Extension**: `.jsx`
- **Language**: `jsx`
- **Location**: `frontend/src/Application.jsx`
- **Relative Path**: `frontend/src`
- **Created**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `0f3e9d3bc50c582e0084832324740687`
- **SHA256**: `e6290ac5c1ea5f224954175dd08d0bd9a2508e33f93c740ba8248379b43f19c4`
- **Encoding**: ASCII

**File code content:**

```jsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Provider } from "react-redux";

import { App } from "./App";
import { store } from "./store";

export default function Application() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  );
}

```

---

### <a id="📄-frontend-src-hooks-js"></a>📄 `frontend/src/hooks.js`

**File Info:**
- **Size**: 199 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `frontend/src/hooks.js`
- **Relative Path**: `frontend/src`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **MD5**: `424845bb970bb9aa7bd6201fb4c13a98`
- **SHA256**: `222f450808dc08f59c0636803eb279aded913ada3017c069510e15f83c7e843c`
- **Encoding**: ASCII

**File code content:**

```javascript
import { useDispatch, useSelector } from "react-redux";
const useAppDispatch = useDispatch.withTypes();
const useAppSelector = useSelector.withTypes();
export {
  useAppDispatch,
  useAppSelector
};

```

---

### <a id="📄-frontend-src-store-js"></a>📄 `frontend/src/store.js`

**File Info:**
- **Size**: 1.38 KB
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `frontend/src/store.js`
- **Relative Path**: `frontend/src`
- **Created**: 2026-08-09 15:39:52 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:49 (Asia/Calcutta / GMT+06:30)
- **MD5**: `0a5b489471291ba528f265e35a28b350`
- **SHA256**: `8c83ff4e02b16db5644e636a9e955b2f8859fda299d917693c722fbec5daa615`
- **Encoding**: ASCII

**File code content:**

```javascript
import { configureStore, createSlice } from "@reduxjs/toolkit";
const STORAGE_KEY = "swasthya.session";
function loadSession() {
  if (typeof window === "undefined") {
    return { token: null, user: null };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { token: null, user: null };
    }
    const parsed = JSON.parse(stored);
    return {
      token: typeof parsed.token === "string" ? parsed.token : null,
      user: parsed.user ?? null
    };
  } catch {
    return { token: null, user: null };
  }
}
const authSlice = createSlice({
  name: "auth",
  initialState: loadSession(),
  reducers: {
    sessionEstablished(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    userUpdated(state, action) {
      state.user = action.payload;
    },
    signedOut(state) {
      state.token = null;
      state.user = null;
    }
  }
});
const { sessionEstablished, userUpdated, signedOut } = authSlice.actions;
const store = configureStore({
  reducer: {
    auth: authSlice.reducer
  }
});
store.subscribe(() => {
  if (typeof window === "undefined") return;

  const { auth } = store.getState();
  if (auth.token) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
});
export {
  sessionEstablished,
  signedOut,
  store,
  userUpdated
};

```

---

### <a id="📄-frontend-package-json"></a>📄 `frontend/package.json`

**File Info:**
- **Size**: 511 B
- **Extension**: `.json`
- **Language**: `json`
- **Location**: `frontend/package.json`
- **Relative Path**: `frontend`
- **Created**: 2026-07-29 15:37:08 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:05 (Asia/Calcutta / GMT+06:30)
- **MD5**: `545ea3f58c2a68a598308bbc833add6a`
- **SHA256**: `01d66961f4efd97b75c10cd75abd25c637c468134523857586051a9a262ca4ee`
- **Encoding**: ASCII

**File code content:**

```json
{
  "name": "frontend",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "check": "next build"
  },
  "dependencies": {
    "@reduxjs/toolkit": "^2.9.0",
    "@tanstack/react-query": "^5.85.5",
    "next": "^16.3.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-redux": "^9.2.0",
    "recharts": "^3.1.2"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.3",
    "tailwindcss": "^4.3.3"
  }
}

```

---

## 🚫 Binary/Excluded Files

The following files were not included in the text content:

- `frontend/next.config.mjs`
- `frontend/postcss.config.mjs`

### <a id="📄-package-lock-json"></a>📄 `package-lock.json`

**File Info:**
- **Size**: 98.64 KB
- **Extension**: `.json`
- **Language**: `json`
- **Location**: `package-lock.json`
- **Relative Path**: `root`
- **Created**: 2026-07-29 15:38:20 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 16:24:15 (Asia/Calcutta / GMT+06:30)
- **MD5**: `190c875a84e2004e68ef8f22c0b65ec0`
- **SHA256**: `5f60e96929b5d945716de95640e09ebffc0e44de46dbf4adc1904c846eb56428`
- **Encoding**: ASCII

**File code content:**

```json
{
  "name": "swasthya",
  "version": "0.1.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "swasthya",
      "version": "0.1.0",
      "workspaces": [
        "frontend",
        "backend"
      ],
      "devDependencies": {
        "concurrently": "^9.2.1"
      },
      "engines": {
        "node": ">=20.19.0",
        "npm": ">=10.0.0"
      }
    },
    "backend": {
      "version": "0.1.0",
      "dependencies": {
        "@google-cloud/vision": "^5.3.7",
        "@napi-rs/canvas": "^1.0.3",
        "cors": "^2.8.5",
        "dotenv": "^17.2.1",
        "express": "^5.1.0",
        "jose": "^6.2.4",
        "libphonenumber-js": "^1.13.9",
        "mongoose": "^8.16.5",
        "multer": "^2.2.0",
        "node-cron": "^4.6.0",
        "nodemailer": "^9.0.3",
        "openai": "^6.49.0",
        "pdf-to-img": "^6.2.0",
        "pdfjs-dist": "^5.6.205",
        "tesseract.js": "^7.0.0",
        "twilio": "^6.0.2",
        "uploadthing": "^7.7.4",
        "zod": "^4.0.14"
      }
    },
    "frontend": {
      "version": "0.1.0",
      "dependencies": {
        "@reduxjs/toolkit": "^2.9.0",
        "@tanstack/react-query": "^5.85.5",
        "next": "^16.3.0",
        "react": "^19.2.0",
        "react-dom": "^19.2.0",
        "react-redux": "^9.2.0",
        "recharts": "^3.1.2"
      },
      "devDependencies": {
        "@tailwindcss/postcss": "^4.3.3",
        "tailwindcss": "^4.3.3"
      }
    },
    "node_modules/@alloc/quick-lru": {
      "version": "5.2.0",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/@aws-sdk/core": {
      "version": "3.977.2",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/types": "^3.974.2",
        "@aws-sdk/xml-builder": "^3.972.37",
        "@aws/lambda-invoke-store": "^0.3.0",
        "@smithy/core": "^3.29.8",
        "@smithy/signature-v4": "^5.6.9",
        "@smithy/types": "^4.16.1",
        "bowser": "^2.11.0",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-env": {
      "version": "3.972.63",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-http": {
      "version": "3.972.65",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/fetch-http-handler": "^5.6.10",
        "@smithy/node-http-handler": "^4.9.10",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-ini": {
      "version": "3.973.8",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/credential-provider-env": "^3.972.63",
        "@aws-sdk/credential-provider-http": "^3.972.65",
        "@aws-sdk/credential-provider-login": "^3.972.70",
        "@aws-sdk/credential-provider-process": "^3.972.63",
        "@aws-sdk/credential-provider-sso": "^3.973.7",
        "@aws-sdk/credential-provider-web-identity": "^3.972.69",
        "@aws-sdk/nested-clients": "^3.997.37",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/credential-provider-imds": "^4.4.13",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-login": {
      "version": "3.972.70",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/nested-clients": "^3.997.37",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-node": {
      "version": "3.972.74",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/credential-provider-env": "^3.972.63",
        "@aws-sdk/credential-provider-http": "^3.972.65",
        "@aws-sdk/credential-provider-ini": "^3.973.8",
        "@aws-sdk/credential-provider-process": "^3.972.63",
        "@aws-sdk/credential-provider-sso": "^3.973.7",
        "@aws-sdk/credential-provider-web-identity": "^3.972.69",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/credential-provider-imds": "^4.4.13",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-process": {
      "version": "3.972.63",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-sso": {
      "version": "3.973.7",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/nested-clients": "^3.997.37",
        "@aws-sdk/token-providers": "3.1097.0",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/credential-provider-web-identity": {
      "version": "3.972.69",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/nested-clients": "^3.997.37",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/nested-clients": {
      "version": "3.997.37",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/signature-v4-multi-region": "^3.996.42",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/fetch-http-handler": "^5.6.10",
        "@smithy/node-http-handler": "^4.9.10",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/signature-v4-multi-region": {
      "version": "3.996.42",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/types": "^3.974.2",
        "@smithy/signature-v4": "^5.6.9",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/token-providers": {
      "version": "3.1097.0",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@aws-sdk/core": "^3.977.2",
        "@aws-sdk/nested-clients": "^3.997.37",
        "@aws-sdk/types": "^3.974.2",
        "@smithy/core": "^3.29.8",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/types": {
      "version": "3.974.2",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws-sdk/xml-builder": {
      "version": "3.972.37",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/@aws/lambda-invoke-store": {
      "version": "0.3.0",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/@effect/platform": {
      "version": "0.90.3",
      "license": "MIT",
      "dependencies": {
        "@opentelemetry/semantic-conventions": "^1.33.0",
        "find-my-way-ts": "^0.1.6",
        "msgpackr": "^1.11.4",
        "multipasta": "^0.2.7"
      },
      "peerDependencies": {
        "effect": "^3.17.7"
      }
    },
    "node_modules/@google-cloud/promisify": {
      "version": "5.1.0",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@google-cloud/vision": {
      "version": "5.3.7",
      "license": "Apache-2.0",
      "dependencies": {
        "@google-cloud/promisify": "^5.0.0",
        "google-gax": "^5.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@grpc/grpc-js": {
      "version": "1.14.4",
      "license": "Apache-2.0",
      "dependencies": {
        "@grpc/proto-loader": "^0.8.0",
        "@js-sdsl/ordered-map": "^4.4.2"
      },
      "engines": {
        "node": ">=12.10.0"
      }
    },
    "node_modules/@grpc/proto-loader": {
      "version": "0.8.1",
      "license": "Apache-2.0",
      "dependencies": {
        "lodash.camelcase": "^4.3.0",
        "long": "^5.0.0",
        "protobufjs": "^7.5.5",
        "yargs": "^17.7.2"
      },
      "bin": {
        "proto-loader-gen-types": "build/bin/proto-loader-gen-types.js"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/@img/colour": {
      "version": "1.1.0",
      "license": "MIT",
      "optional": true,
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@img/sharp-win32-x64": {
      "version": "0.35.3",
      "cpu": [
        "x64"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/remapping": {
      "version": "2.3.5",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.5",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.2",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.5.5",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/@js-sdsl/ordered-map": {
      "version": "4.4.2",
      "license": "MIT",
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/js-sdsl"
      }
    },
    "node_modules/@mongodb-js/saslprep": {
      "version": "1.4.13",
      "license": "MIT",
      "dependencies": {
        "sparse-bitfield": "^3.0.3"
      }
    },
    "node_modules/@msgpackr-extract/msgpackr-extract-win32-x64": {
      "version": "3.0.4",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@napi-rs/canvas": {
      "version": "1.0.3",
      "license": "MIT",
      "workspaces": [
        "e2e/*"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      },
      "optionalDependencies": {
        "@napi-rs/canvas-android-arm64": "1.0.3",
        "@napi-rs/canvas-darwin-arm64": "1.0.3",
        "@napi-rs/canvas-darwin-x64": "1.0.3",
        "@napi-rs/canvas-linux-arm-gnueabihf": "1.0.3",
        "@napi-rs/canvas-linux-arm64-gnu": "1.0.3",
        "@napi-rs/canvas-linux-arm64-musl": "1.0.3",
        "@napi-rs/canvas-linux-riscv64-gnu": "1.0.3",
        "@napi-rs/canvas-linux-x64-gnu": "1.0.3",
        "@napi-rs/canvas-linux-x64-musl": "1.0.3",
        "@napi-rs/canvas-win32-arm64-msvc": "1.0.3",
        "@napi-rs/canvas-win32-x64-msvc": "1.0.3"
      }
    },
    "node_modules/@napi-rs/canvas-win32-x64-msvc": {
      "version": "1.0.3",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/@next/env": {
      "version": "16.3.0",
      "license": "MIT"
    },
    "node_modules/@next/swc-win32-x64-msvc": {
      "version": "16.3.0",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/@opentelemetry/semantic-conventions": {
      "version": "1.43.0",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=14"
      }
    },
    "node_modules/@playwright/test": {
      "version": "1.62.0",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "playwright": "1.62.0"
      },
      "bin": {
        "playwright": "cli.js"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@protobufjs/aspromise": {
      "version": "1.1.2",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/base64": {
      "version": "1.1.2",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/codegen": {
      "version": "2.0.5",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/eventemitter": {
      "version": "1.1.1",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/fetch": {
      "version": "1.1.1",
      "license": "BSD-3-Clause",
      "dependencies": {
        "@protobufjs/aspromise": "^1.1.1"
      }
    },
    "node_modules/@protobufjs/float": {
      "version": "1.0.2",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/path": {
      "version": "1.1.2",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/pool": {
      "version": "1.1.0",
      "license": "BSD-3-Clause"
    },
    "node_modules/@protobufjs/utf8": {
      "version": "1.1.2",
      "license": "BSD-3-Clause"
    },
    "node_modules/@reduxjs/toolkit": {
      "version": "2.12.0",
      "license": "MIT",
      "dependencies": {
        "@standard-schema/spec": "^1.0.0",
        "@standard-schema/utils": "^0.3.0",
        "immer": "^11.0.0",
        "redux": "^5.0.1",
        "redux-thunk": "^3.1.0",
        "reselect": "^5.1.0"
      },
      "peerDependencies": {
        "react": "^16.9.0 || ^17.0.0 || ^18 || ^19",
        "react-redux": "^7.2.1 || ^8.1.3 || ^9.0.0"
      },
      "peerDependenciesMeta": {
        "react": {
          "optional": true
        },
        "react-redux": {
          "optional": true
        }
      }
    },
    "node_modules/@smithy/core": {
      "version": "3.31.1",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/@smithy/credential-provider-imds": {
      "version": "4.4.16",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@smithy/core": "^3.31.1",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/@smithy/fetch-http-handler": {
      "version": "5.6.13",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@smithy/core": "^3.31.1",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/@smithy/node-http-handler": {
      "version": "4.9.13",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@smithy/core": "^3.31.1",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/@smithy/signature-v4": {
      "version": "5.6.12",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "@smithy/core": "^3.31.1",
        "@smithy/types": "^4.16.1",
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/@smithy/types": {
      "version": "4.16.1",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "tslib": "^2.6.2"
      },
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/@standard-schema/spec": {
      "version": "1.1.0",
      "license": "MIT"
    },
    "node_modules/@standard-schema/utils": {
      "version": "0.3.0",
      "license": "MIT"
    },
    "node_modules/@swc/helpers": {
      "version": "0.5.15",
      "license": "Apache-2.0",
      "dependencies": {
        "tslib": "^2.8.0"
      }
    },
    "node_modules/@tailwindcss/node": {
      "version": "4.3.3",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/remapping": "^2.3.5",
        "enhanced-resolve": "^5.24.1",
        "jiti": "^2.7.0",
        "lightningcss": "1.32.0",
        "magic-string": "^0.30.21",
        "source-map-js": "^1.2.1",
        "tailwindcss": "4.3.3"
      }
    },
    "node_modules/@tailwindcss/oxide": {
      "version": "4.3.3",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 20"
      },
      "optionalDependencies": {
        "@tailwindcss/oxide-android-arm64": "4.3.3",
        "@tailwindcss/oxide-darwin-arm64": "4.3.3",
        "@tailwindcss/oxide-darwin-x64": "4.3.3",
        "@tailwindcss/oxide-freebsd-x64": "4.3.3",
        "@tailwindcss/oxide-linux-arm-gnueabihf": "4.3.3",
        "@tailwindcss/oxide-linux-arm64-gnu": "4.3.3",
        "@tailwindcss/oxide-linux-arm64-musl": "4.3.3",
        "@tailwindcss/oxide-linux-x64-gnu": "4.3.3",
        "@tailwindcss/oxide-linux-x64-musl": "4.3.3",
        "@tailwindcss/oxide-wasm32-wasi": "4.3.3",
        "@tailwindcss/oxide-win32-arm64-msvc": "4.3.3",
        "@tailwindcss/oxide-win32-x64-msvc": "4.3.3"
      }
    },
    "node_modules/@tailwindcss/oxide-win32-x64-msvc": {
      "version": "4.3.3",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 20"
      }
    },
    "node_modules/@tailwindcss/postcss": {
      "version": "4.3.3",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@alloc/quick-lru": "^5.2.0",
        "@tailwindcss/node": "4.3.3",
        "@tailwindcss/oxide": "4.3.3",
        "postcss": "^8.5.16",
        "tailwindcss": "4.3.3"
      }
    },
    "node_modules/@tanstack/query-core": {
      "version": "5.101.4",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/tannerlinsley"
      }
    },
    "node_modules/@tanstack/react-query": {
      "version": "5.101.4",
      "license": "MIT",
      "dependencies": {
        "@tanstack/query-core": "5.101.4"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/tannerlinsley"
      },
      "peerDependencies": {
        "react": "^18 || ^19"
      }
    },
    "node_modules/@types/d3-array": {
      "version": "3.2.2",
      "license": "MIT"
    },
    "node_modules/@types/d3-color": {
      "version": "3.1.3",
      "license": "MIT"
    },
    "node_modules/@types/d3-ease": {
      "version": "3.0.2",
      "license": "MIT"
    },
    "node_modules/@types/d3-interpolate": {
      "version": "3.0.4",
      "license": "MIT",
      "dependencies": {
        "@types/d3-color": "*"
      }
    },
    "node_modules/@types/d3-path": {
      "version": "3.1.1",
      "license": "MIT"
    },
    "node_modules/@types/d3-scale": {
      "version": "4.0.9",
      "license": "MIT",
      "dependencies": {
        "@types/d3-time": "*"
      }
    },
    "node_modules/@types/d3-shape": {
      "version": "3.1.8",
      "license": "MIT",
      "dependencies": {
        "@types/d3-path": "*"
      }
    },
    "node_modules/@types/d3-time": {
      "version": "3.0.4",
      "license": "MIT"
    },
    "node_modules/@types/d3-timer": {
      "version": "3.0.2",
      "license": "MIT"
    },
    "node_modules/@types/node": {
      "version": "24.13.3",
      "license": "MIT",
      "dependencies": {
        "undici-types": "~7.18.0"
      }
    },
    "node_modules/@types/react": {
      "version": "19.2.17",
      "license": "MIT",
      "optional": true,
      "peer": true,
      "dependencies": {
        "csstype": "^3.2.2"
      }
    },
    "node_modules/@types/use-sync-external-store": {
      "version": "0.0.6",
      "license": "MIT"
    },
    "node_modules/@types/webidl-conversions": {
      "version": "7.0.3",
      "license": "MIT"
    },
    "node_modules/@types/whatwg-url": {
      "version": "11.0.5",
      "license": "MIT",
      "dependencies": {
        "@types/webidl-conversions": "*"
      }
    },
    "node_modules/@uploadthing/mime-types": {
      "version": "0.3.6",
      "license": "MIT"
    },
    "node_modules/@uploadthing/shared": {
      "version": "7.1.10",
      "license": "MIT",
      "dependencies": {
        "@uploadthing/mime-types": "0.3.6",
        "effect": "3.17.7",
        "sqids": "^0.3.0"
      }
    },
    "node_modules/accepts": {
      "version": "2.0.0",
      "license": "MIT",
      "dependencies": {
        "mime-types": "^3.0.0",
        "negotiator": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/agent-base": {
      "version": "6.0.2",
      "license": "MIT",
      "dependencies": {
        "debug": "4"
      },
      "engines": {
        "node": ">= 6.0.0"
      }
    },
    "node_modules/ansi-styles": {
      "version": "4.3.0",
      "license": "MIT",
      "dependencies": {
        "color-convert": "^2.0.1"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/append-field": {
      "version": "1.0.0",
      "license": "MIT"
    },
    "node_modules/asynckit": {
      "version": "0.4.0",
      "license": "MIT"
    },
    "node_modules/axios": {
      "version": "1.18.1",
      "license": "MIT",
      "dependencies": {
        "follow-redirects": "^1.16.0",
        "form-data": "^4.0.5",
        "https-proxy-agent": "^5.0.1",
        "proxy-from-env": "^2.1.0"
      }
    },
    "node_modules/backend": {
      "resolved": "backend",
      "link": true
    },
    "node_modules/balanced-match": {
      "version": "4.0.4",
      "license": "MIT",
      "engines": {
        "node": "18 || 20 || >=22"
      }
    },
    "node_modules/base64-js": {
      "version": "1.5.1",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/baseline-browser-mapping": {
      "version": "2.11.6",
      "license": "Apache-2.0",
      "bin": {
        "baseline-browser-mapping": "dist/cli.cjs"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/bignumber.js": {
      "version": "9.3.1",
      "license": "MIT",
      "engines": {
        "node": "*"
      }
    },
    "node_modules/bmp-js": {
      "version": "0.1.0",
      "license": "MIT"
    },
    "node_modules/body-parser": {
      "version": "2.3.0",
      "license": "MIT",
      "dependencies": {
        "bytes": "^3.1.2",
        "content-type": "^2.0.0",
        "debug": "^4.4.3",
        "http-errors": "^2.0.1",
        "iconv-lite": "^0.7.2",
        "on-finished": "^2.4.1",
        "qs": "^6.15.2",
        "raw-body": "^3.0.2",
        "type-is": "^2.1.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/body-parser/node_modules/content-type": {
      "version": "2.0.0",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/bowser": {
      "version": "2.14.1",
      "license": "MIT",
      "optional": true,
      "peer": true
    },
    "node_modules/brace-expansion": {
      "version": "5.0.9",
      "resolved": "https://registry.npmjs.org/brace-expansion/-/brace-expansion-5.0.9.tgz",
      "integrity": "sha512-ScQ4IuvIEF1TMlP7Zt+vjJ//9zlPb2SDcxWxM3bk8s6t6GGdJ7KO1dCcTidOPJKePW30LE/2cT7wCyPho9/Wxg==",
      "license": "MIT",
      "dependencies": {
        "balanced-match": "^4.0.2"
      },
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/bson": {
      "version": "6.10.4",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=16.20.1"
      }
    },
    "node_modules/buffer-equal-constant-time": {
      "version": "1.0.1",
      "license": "BSD-3-Clause"
    },
    "node_modules/buffer-from": {
      "version": "1.1.2",
      "license": "MIT"
    },
    "node_modules/busboy": {
      "version": "1.6.0",
      "dependencies": {
        "streamsearch": "^1.1.0"
      },
      "engines": {
        "node": ">=10.16.0"
      }
    },
    "node_modules/bytes": {
      "version": "3.1.2",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/call-bind-apply-helpers": {
      "version": "1.0.2",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/call-bound": {
      "version": "1.0.4",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "get-intrinsic": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/caniuse-lite": {
      "version": "1.0.30001806",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/caniuse-lite"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "CC-BY-4.0"
    },
    "node_modules/chalk": {
      "version": "4.1.2",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.1.0",
        "supports-color": "^7.1.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/chalk?sponsor=1"
      }
    },
    "node_modules/client-only": {
      "version": "0.0.1",
      "license": "MIT"
    },
    "node_modules/cliui": {
      "version": "8.0.1",
      "license": "ISC",
      "dependencies": {
        "string-width": "^4.2.0",
        "strip-ansi": "^6.0.1",
        "wrap-ansi": "^7.0.0"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/cliui/node_modules/ansi-regex": {
      "version": "5.0.1",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/cliui/node_modules/emoji-regex": {
      "version": "8.0.0",
      "license": "MIT"
    },
    "node_modules/cliui/node_modules/is-fullwidth-code-point": {
      "version": "3.0.0",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/cliui/node_modules/string-width": {
      "version": "4.2.3",
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^8.0.0",
        "is-fullwidth-code-point": "^3.0.0",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/cliui/node_modules/strip-ansi": {
      "version": "6.0.1",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/cliui/node_modules/wrap-ansi": {
      "version": "7.0.0",
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.0.0",
        "string-width": "^4.1.0",
        "strip-ansi": "^6.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/wrap-ansi?sponsor=1"
      }
    },
    "node_modules/clsx": {
      "version": "2.1.1",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/color-convert": {
      "version": "2.0.1",
      "license": "MIT",
      "dependencies": {
        "color-name": "~1.1.4"
      },
      "engines": {
        "node": ">=7.0.0"
      }
    },
    "node_modules/color-name": {
      "version": "1.1.4",
      "license": "MIT"
    },
    "node_modules/combined-stream": {
      "version": "1.0.8",
      "license": "MIT",
      "dependencies": {
        "delayed-stream": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/concat-stream": {
      "version": "2.0.0",
      "engines": [
        "node >= 6.0"
      ],
      "license": "MIT",
      "dependencies": {
        "buffer-from": "^1.0.0",
        "inherits": "^2.0.3",
        "readable-stream": "^3.0.2",
        "typedarray": "^0.0.6"
      }
    },
    "node_modules/concurrently": {
      "version": "9.2.4",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "chalk": "4.1.2",
        "rxjs": "7.8.2",
        "shell-quote": "1.9.0",
        "supports-color": "8.1.1",
        "tree-kill": "1.2.2",
        "yargs": "17.7.2"
      },
      "bin": {
        "conc": "dist/bin/concurrently.js",
        "concurrently": "dist/bin/concurrently.js"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/open-cli-tools/concurrently?sponsor=1"
      }
    },
    "node_modules/concurrently/node_modules/ansi-regex": {
      "version": "5.0.1",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/concurrently/node_modules/emoji-regex": {
      "version": "8.0.0",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/concurrently/node_modules/is-fullwidth-code-point": {
      "version": "3.0.0",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/concurrently/node_modules/string-width": {
      "version": "4.2.3",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^8.0.0",
        "is-fullwidth-code-point": "^3.0.0",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/concurrently/node_modules/strip-ansi": {
      "version": "6.0.1",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/concurrently/node_modules/supports-color": {
      "version": "8.1.1",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/supports-color?sponsor=1"
      }
    },
    "node_modules/concurrently/node_modules/yargs": {
      "version": "17.7.2",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "cliui": "^8.0.1",
        "escalade": "^3.1.1",
        "get-caller-file": "^2.0.5",
        "require-directory": "^2.1.1",
        "string-width": "^4.2.3",
        "y18n": "^5.0.5",
        "yargs-parser": "^21.1.1"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/content-disposition": {
      "version": "1.1.0",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/content-type": {
      "version": "1.0.5",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/cookie": {
      "version": "0.7.2",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/cookie-signature": {
      "version": "1.2.2",
      "license": "MIT",
      "engines": {
        "node": ">=6.6.0"
      }
    },
    "node_modules/cors": {
      "version": "2.8.6",
      "license": "MIT",
      "dependencies": {
        "object-assign": "^4",
        "vary": "^1"
      },
      "engines": {
        "node": ">= 0.10"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/csstype": {
      "version": "3.2.3",
      "license": "MIT",
      "optional": true,
      "peer": true
    },
    "node_modules/d3-array": {
      "version": "3.2.4",
      "license": "ISC",
      "dependencies": {
        "internmap": "1 - 2"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-color": {
      "version": "3.1.0",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-ease": {
      "version": "3.0.1",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-format": {
      "version": "3.1.2",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-interpolate": {
      "version": "3.0.1",
      "license": "ISC",
      "dependencies": {
        "d3-color": "1 - 3"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-path": {
      "version": "3.1.0",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-scale": {
      "version": "4.0.2",
      "license": "ISC",
      "dependencies": {
        "d3-array": "2.10.0 - 3",
        "d3-format": "1 - 3",
        "d3-interpolate": "1.2.0 - 3",
        "d3-time": "2.1.1 - 3",
        "d3-time-format": "2 - 4"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-shape": {
      "version": "3.2.0",
      "license": "ISC",
      "dependencies": {
        "d3-path": "^3.1.0"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-time": {
      "version": "3.1.0",
      "license": "ISC",
      "dependencies": {
        "d3-array": "2 - 3"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-time-format": {
      "version": "4.1.0",
      "license": "ISC",
      "dependencies": {
        "d3-time": "1 - 3"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/d3-timer": {
      "version": "3.0.1",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/data-uri-to-buffer": {
      "version": "4.0.1",
      "license": "MIT",
      "engines": {
        "node": ">= 12"
      }
    },
    "node_modules/dayjs": {
      "version": "1.11.21",
      "license": "MIT"
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/decimal.js-light": {
      "version": "2.5.1",
      "license": "MIT"
    },
    "node_modules/delayed-stream": {
      "version": "1.0.0",
      "license": "MIT",
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/depd": {
      "version": "2.0.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "devOptional": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/dotenv": {
      "version": "17.4.2",
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://dotenvx.com"
      }
    },
    "node_modules/dunder-proto": {
      "version": "1.0.1",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.1",
        "es-errors": "^1.3.0",
        "gopd": "^1.2.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/duplexify": {
      "version": "4.1.3",
      "license": "MIT",
      "dependencies": {
        "end-of-stream": "^1.4.1",
        "inherits": "^2.0.3",
        "readable-stream": "^3.1.1",
        "stream-shift": "^1.0.2"
      }
    },
    "node_modules/ecdsa-sig-formatter": {
      "version": "1.0.11",
      "license": "Apache-2.0",
      "dependencies": {
        "safe-buffer": "^5.0.1"
      }
    },
    "node_modules/ee-first": {
      "version": "1.1.1",
      "license": "MIT"
    },
    "node_modules/effect": {
      "version": "3.17.7",
      "license": "MIT",
      "dependencies": {
        "@standard-schema/spec": "^1.0.0",
        "fast-check": "^3.23.1"
      }
    },
    "node_modules/encodeurl": {
      "version": "2.0.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/end-of-stream": {
      "version": "1.4.5",
      "license": "MIT",
      "dependencies": {
        "once": "^1.4.0"
      }
    },
    "node_modules/enhanced-resolve": {
      "version": "5.24.4",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "graceful-fs": "^4.2.4",
        "tapable": "^2.3.3"
      },
      "engines": {
        "node": ">=10.13.0"
      }
    },
    "node_modules/es-define-property": {
      "version": "1.0.1",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-errors": {
      "version": "1.3.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-object-atoms": {
      "version": "1.1.2",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-set-tostringtag": {
      "version": "2.1.0",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.6",
        "has-tostringtag": "^1.0.2",
        "hasown": "^2.0.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-toolkit": {
      "version": "1.50.0",
      "license": "MIT",
      "workspaces": [
        "docs",
        "benchmarks",
        "tests/types"
      ]
    },
    "node_modules/escalade": {
      "version": "3.2.0",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/escape-html": {
      "version": "1.0.3",
      "license": "MIT"
    },
    "node_modules/etag": {
      "version": "1.8.1",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/eventemitter3": {
      "version": "5.0.4",
      "license": "MIT"
    },
    "node_modules/express": {
      "version": "5.2.1",
      "license": "MIT",
      "dependencies": {
        "accepts": "^2.0.0",
        "body-parser": "^2.2.1",
        "content-disposition": "^1.0.0",
        "content-type": "^1.0.5",
        "cookie": "^0.7.1",
        "cookie-signature": "^1.2.1",
        "debug": "^4.4.0",
        "depd": "^2.0.0",
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "etag": "^1.8.1",
        "finalhandler": "^2.1.0",
        "fresh": "^2.0.0",
        "http-errors": "^2.0.0",
        "merge-descriptors": "^2.0.0",
        "mime-types": "^3.0.0",
        "on-finished": "^2.4.1",
        "once": "^1.4.0",
        "parseurl": "^1.3.3",
        "proxy-addr": "^2.0.7",
        "qs": "^6.14.0",
        "range-parser": "^1.2.1",
        "router": "^2.2.0",
        "send": "^1.1.0",
        "serve-static": "^2.2.0",
        "statuses": "^2.0.1",
        "type-is": "^2.0.1",
        "vary": "^1.1.2"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/extend": {
      "version": "3.0.2",
      "license": "MIT"
    },
    "node_modules/fast-check": {
      "version": "3.23.2",
      "funding": [
        {
          "type": "individual",
          "url": "https://github.com/sponsors/dubzzz"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/fast-check"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "pure-rand": "^6.1.0"
      },
      "engines": {
        "node": ">=8.0.0"
      }
    },
    "node_modules/fetch-blob": {
      "version": "3.2.0",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/jimmywarting"
        },
        {
          "type": "paypal",
          "url": "https://paypal.me/jimmywarting"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "node-domexception": "^1.0.0",
        "web-streams-polyfill": "^3.0.3"
      },
      "engines": {
        "node": "^12.20 || >= 14.13"
      }
    },
    "node_modules/finalhandler": {
      "version": "2.1.1",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.0",
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "on-finished": "^2.4.1",
        "parseurl": "^1.3.3",
        "statuses": "^2.0.1"
      },
      "engines": {
        "node": ">= 18.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/find-my-way-ts": {
      "version": "0.1.6",
      "license": "MIT"
    },
    "node_modules/follow-redirects": {
      "version": "1.16.0",
      "funding": [
        {
          "type": "individual",
          "url": "https://github.com/sponsors/RubenVerborgh"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=4.0"
      },
      "peerDependenciesMeta": {
        "debug": {
          "optional": true
        }
      }
    },
    "node_modules/form-data": {
      "version": "4.0.6",
      "license": "MIT",
      "dependencies": {
        "asynckit": "^0.4.0",
        "combined-stream": "^1.0.8",
        "es-set-tostringtag": "^2.1.0",
        "hasown": "^2.0.4",
        "mime-types": "^2.1.35"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/form-data/node_modules/mime-db": {
      "version": "1.52.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/form-data/node_modules/mime-types": {
      "version": "2.1.35",
      "license": "MIT",
      "dependencies": {
        "mime-db": "1.52.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/formdata-polyfill": {
      "version": "4.0.10",
      "license": "MIT",
      "dependencies": {
        "fetch-blob": "^3.1.2"
      },
      "engines": {
        "node": ">=12.20.0"
      }
    },
    "node_modules/forwarded": {
      "version": "0.2.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/fresh": {
      "version": "2.0.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/frontend": {
      "resolved": "frontend",
      "link": true
    },
    "node_modules/function-bind": {
      "version": "1.1.2",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/gaxios": {
      "version": "7.3.0",
      "license": "Apache-2.0",
      "dependencies": {
        "extend": "^3.0.2",
        "https-proxy-agent": "^7.0.1",
        "node-fetch": "^3.3.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/gaxios/node_modules/agent-base": {
      "version": "7.1.4",
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/gaxios/node_modules/https-proxy-agent": {
      "version": "7.0.6",
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.2",
        "debug": "4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/gcp-metadata": {
      "version": "5.3.0",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "gaxios": "^5.0.0",
        "json-bigint": "^1.0.0"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/gcp-metadata/node_modules/gaxios": {
      "version": "5.1.3",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "extend": "^3.0.2",
        "https-proxy-agent": "^5.0.0",
        "is-stream": "^2.0.0",
        "node-fetch": "^2.6.9"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/gcp-metadata/node_modules/node-fetch": {
      "version": "2.7.0",
      "license": "MIT",
      "optional": true,
      "peer": true,
      "dependencies": {
        "whatwg-url": "^5.0.0"
      },
      "engines": {
        "node": "4.x || >=6.0.0"
      },
      "peerDependencies": {
        "encoding": "^0.1.0"
      },
      "peerDependenciesMeta": {
        "encoding": {
          "optional": true
        }
      }
    },
    "node_modules/gcp-metadata/node_modules/tr46": {
      "version": "0.0.3",
      "license": "MIT",
      "optional": true,
      "peer": true
    },
    "node_modules/gcp-metadata/node_modules/webidl-conversions": {
      "version": "3.0.1",
      "license": "BSD-2-Clause",
      "optional": true,
      "peer": true
    },
    "node_modules/gcp-metadata/node_modules/whatwg-url": {
      "version": "5.0.0",
      "license": "MIT",
      "optional": true,
      "peer": true,
      "dependencies": {
        "tr46": "~0.0.3",
        "webidl-conversions": "^3.0.0"
      }
    },
    "node_modules/get-caller-file": {
      "version": "2.0.5",
      "license": "ISC",
      "engines": {
        "node": "6.* || 8.* || >= 10.*"
      }
    },
    "node_modules/get-intrinsic": {
      "version": "1.3.0",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "es-define-property": "^1.0.1",
        "es-errors": "^1.3.0",
        "es-object-atoms": "^1.1.1",
        "function-bind": "^1.1.2",
        "get-proto": "^1.0.1",
        "gopd": "^1.2.0",
        "has-symbols": "^1.1.0",
        "hasown": "^2.0.2",
        "math-intrinsics": "^1.1.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/get-proto": {
      "version": "1.0.1",
      "license": "MIT",
      "dependencies": {
        "dunder-proto": "^1.0.1",
        "es-object-atoms": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/glob": {
      "version": "13.0.6",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "minimatch": "^10.2.2",
        "minipass": "^7.1.3",
        "path-scurry": "^2.0.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/google-auth-library": {
      "version": "10.5.0",
      "license": "Apache-2.0",
      "dependencies": {
        "base64-js": "^1.3.0",
        "ecdsa-sig-formatter": "^1.0.11",
        "gaxios": "^7.0.0",
        "gcp-metadata": "^8.0.0",
        "google-logging-utils": "^1.0.0",
        "gtoken": "^8.0.0",
        "jws": "^4.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/google-auth-library/node_modules/agent-base": {
      "version": "7.1.4",
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/google-auth-library/node_modules/gaxios": {
      "version": "7.1.3",
      "license": "Apache-2.0",
      "dependencies": {
        "extend": "^3.0.2",
        "https-proxy-agent": "^7.0.1",
        "node-fetch": "^3.3.2",
        "rimraf": "^5.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/google-auth-library/node_modules/gcp-metadata": {
      "version": "8.1.4",
      "license": "Apache-2.0",
      "dependencies": {
        "gaxios": "7.1.3",
        "google-logging-utils": "1.1.3",
        "json-bigint": "^1.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/google-auth-library/node_modules/https-proxy-agent": {
      "version": "7.0.6",
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.2",
        "debug": "4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/google-gax": {
      "version": "5.0.8",
      "license": "Apache-2.0",
      "dependencies": {
        "@grpc/grpc-js": "^1.12.6",
        "@grpc/proto-loader": "^0.8.0",
        "duplexify": "^4.1.3",
        "google-auth-library": "10.5.0",
        "google-logging-utils": "1.1.3",
        "node-fetch": "^3.3.2",
        "object-hash": "^3.0.0",
        "proto3-json-serializer": "3.0.4",
        "protobufjs": "^7.5.4",
        "retry-request": "^8.0.2",
        "rimraf": "^5.0.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/google-logging-utils": {
      "version": "1.1.3",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=14"
      }
    },
    "node_modules/gopd": {
      "version": "1.2.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/graceful-fs": {
      "version": "4.2.11",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/gtoken": {
      "version": "8.0.0",
      "license": "MIT",
      "dependencies": {
        "gaxios": "^7.0.0",
        "jws": "^4.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/has-flag": {
      "version": "4.0.0",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/has-symbols": {
      "version": "1.1.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/has-tostringtag": {
      "version": "1.0.2",
      "license": "MIT",
      "dependencies": {
        "has-symbols": "^1.0.3"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/hasown": {
      "version": "2.0.4",
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/http-errors": {
      "version": "2.0.1",
      "license": "MIT",
      "dependencies": {
        "depd": "~2.0.0",
        "inherits": "~2.0.4",
        "setprototypeof": "~1.2.0",
        "statuses": "~2.0.2",
        "toidentifier": "~1.0.1"
      },
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/http-proxy-agent": {
      "version": "7.0.2",
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.0",
        "debug": "^4.3.4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/http-proxy-agent/node_modules/agent-base": {
      "version": "7.1.4",
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/https-proxy-agent": {
      "version": "5.0.1",
      "license": "MIT",
      "dependencies": {
        "agent-base": "6",
        "debug": "4"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/iconv-lite": {
      "version": "0.7.3",
      "license": "MIT",
      "dependencies": {
        "safer-buffer": ">= 2.1.2 < 3.0.0"
      },
      "engines": {
        "node": ">=0.10.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/idb-keyval": {
      "version": "6.3.0",
      "license": "Apache-2.0"
    },
    "node_modules/immer": {
      "version": "11.1.15",
      "license": "MIT",
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/immer"
      }
    },
    "node_modules/inherits": {
      "version": "2.0.4",
      "license": "ISC"
    },
    "node_modules/internmap": {
      "version": "2.0.3",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/ipaddr.js": {
      "version": "1.9.1",
      "license": "MIT",
      "engines": {
        "node": ">= 0.10"
      }
    },
    "node_modules/is-promise": {
      "version": "4.0.0",
      "license": "MIT"
    },
    "node_modules/is-stream": {
      "version": "2.0.1",
      "license": "MIT",
      "optional": true,
      "peer": true,
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-url": {
      "version": "1.2.4",
      "license": "MIT"
    },
    "node_modules/jiti": {
      "version": "2.7.0",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jiti": "lib/jiti-cli.mjs"
      }
    },
    "node_modules/jose": {
      "version": "6.2.4",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/panva"
      }
    },
    "node_modules/json-bigint": {
      "version": "1.0.0",
      "license": "MIT",
      "dependencies": {
        "bignumber.js": "^9.0.0"
      }
    },
    "node_modules/jsonwebtoken": {
      "version": "9.0.3",
      "license": "MIT",
      "dependencies": {
        "jws": "^4.0.1",
        "lodash.includes": "^4.3.0",
        "lodash.isboolean": "^3.0.3",
        "lodash.isinteger": "^4.0.4",
        "lodash.isnumber": "^3.0.3",
        "lodash.isplainobject": "^4.0.6",
        "lodash.isstring": "^4.0.1",
        "lodash.once": "^4.0.0",
        "ms": "^2.1.1",
        "semver": "^7.5.4"
      },
      "engines": {
        "node": ">=12",
        "npm": ">=6"
      }
    },
    "node_modules/jsonwebtoken/node_modules/semver": {
      "version": "7.8.5",
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/jwa": {
      "version": "2.0.1",
      "license": "MIT",
      "dependencies": {
        "buffer-equal-constant-time": "^1.0.1",
        "ecdsa-sig-formatter": "1.0.11",
        "safe-buffer": "^5.0.1"
      }
    },
    "node_modules/jws": {
      "version": "4.0.1",
      "license": "MIT",
      "dependencies": {
        "jwa": "^2.0.1",
        "safe-buffer": "^5.0.1"
      }
    },
    "node_modules/kareem": {
      "version": "2.6.3",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=12.0.0"
      }
    },
    "node_modules/libphonenumber-js": {
      "version": "1.13.9",
      "license": "MIT"
    },
    "node_modules/lightningcss": {
      "version": "1.32.0",
      "dev": true,
      "license": "MPL-2.0",
      "dependencies": {
        "detect-libc": "^2.0.3"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      },
      "optionalDependencies": {
        "lightningcss-android-arm64": "1.32.0",
        "lightningcss-darwin-arm64": "1.32.0",
        "lightningcss-darwin-x64": "1.32.0",
        "lightningcss-freebsd-x64": "1.32.0",
        "lightningcss-linux-arm-gnueabihf": "1.32.0",
        "lightningcss-linux-arm64-gnu": "1.32.0",
        "lightningcss-linux-arm64-musl": "1.32.0",
        "lightningcss-linux-x64-gnu": "1.32.0",
        "lightningcss-linux-x64-musl": "1.32.0",
        "lightningcss-win32-arm64-msvc": "1.32.0",
        "lightningcss-win32-x64-msvc": "1.32.0"
      }
    },
    "node_modules/lightningcss-win32-x64-msvc": {
      "version": "1.32.0",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lodash.camelcase": {
      "version": "4.3.0",
      "license": "MIT"
    },
    "node_modules/lodash.includes": {
      "version": "4.3.0",
      "license": "MIT"
    },
    "node_modules/lodash.isboolean": {
      "version": "3.0.3",
      "license": "MIT"
    },
    "node_modules/lodash.isinteger": {
      "version": "4.0.4",
      "license": "MIT"
    },
    "node_modules/lodash.isnumber": {
      "version": "3.0.3",
      "license": "MIT"
    },
    "node_modules/lodash.isplainobject": {
      "version": "4.0.6",
      "license": "MIT"
    },
    "node_modules/lodash.isstring": {
      "version": "4.0.1",
      "license": "MIT"
    },
    "node_modules/lodash.once": {
      "version": "4.1.1",
      "license": "MIT"
    },
    "node_modules/long": {
      "version": "5.3.2",
      "license": "Apache-2.0"
    },
    "node_modules/magic-string": {
      "version": "0.30.21",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.5"
      }
    },
    "node_modules/math-intrinsics": {
      "version": "1.1.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/media-typer": {
      "version": "1.1.1",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/memory-pager": {
      "version": "1.5.0",
      "license": "MIT"
    },
    "node_modules/merge-descriptors": {
      "version": "2.0.0",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/mime-db": {
      "version": "1.54.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/mime-types": {
      "version": "3.0.2",
      "license": "MIT",
      "dependencies": {
        "mime-db": "^1.54.0"
      },
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/minimatch": {
      "version": "10.2.6",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "brace-expansion": "^5.0.8"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/minipass": {
      "version": "7.1.3",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": ">=16 || 14 >=14.17"
      }
    },
    "node_modules/mongodb": {
      "version": "6.20.0",
      "license": "Apache-2.0",
      "dependencies": {
        "@mongodb-js/saslprep": "^1.3.0",
        "bson": "^6.10.4",
        "mongodb-connection-string-url": "^3.0.2"
      },
      "engines": {
        "node": ">=16.20.1"
      },
      "peerDependencies": {
        "@aws-sdk/credential-providers": "^3.188.0",
        "@mongodb-js/zstd": "^1.1.0 || ^2.0.0",
        "gcp-metadata": "^5.2.0",
        "kerberos": "^2.0.1",
        "mongodb-client-encryption": ">=6.0.0 <7",
        "snappy": "^7.3.2",
        "socks": "^2.7.1"
      },
      "peerDependenciesMeta": {
        "@aws-sdk/credential-providers": {
          "optional": true
        },
        "@mongodb-js/zstd": {
          "optional": true
        },
        "gcp-metadata": {
          "optional": true
        },
        "kerberos": {
          "optional": true
        },
        "mongodb-client-encryption": {
          "optional": true
        },
        "snappy": {
          "optional": true
        },
        "socks": {
          "optional": true
        }
      }
    },
    "node_modules/mongodb-connection-string-url": {
      "version": "3.0.2",
      "license": "Apache-2.0",
      "dependencies": {
        "@types/whatwg-url": "^11.0.2",
        "whatwg-url": "^14.1.0 || ^13.0.0"
      }
    },
    "node_modules/mongoose": {
      "version": "8.24.2",
      "license": "MIT",
      "dependencies": {
        "bson": "^6.10.4",
        "kareem": "2.6.3",
        "mongodb": "~6.20.0",
        "mpath": "0.9.0",
        "mquery": "5.0.0",
        "ms": "2.1.3",
        "sift": "17.1.3"
      },
      "engines": {
        "node": ">=16.20.1"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/mongoose"
      }
    },
    "node_modules/mpath": {
      "version": "0.9.0",
      "license": "MIT",
      "engines": {
        "node": ">=4.0.0"
      }
    },
    "node_modules/mquery": {
      "version": "5.0.0",
      "license": "MIT",
      "dependencies": {
        "debug": "4.x"
      },
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/ms": {
      "version": "2.1.3",
      "license": "MIT"
    },
    "node_modules/msgpackr": {
      "version": "1.12.1",
      "license": "MIT",
      "optionalDependencies": {
        "msgpackr-extract": "^3.0.2"
      }
    },
    "node_modules/msgpackr-extract": {
      "version": "3.0.4",
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "node-gyp-build-optional-packages": "5.2.2"
      },
      "bin": {
        "download-msgpackr-prebuilds": "bin/download-prebuilds.js"
      },
      "optionalDependencies": {
        "@msgpackr-extract/msgpackr-extract-darwin-arm64": "3.0.4",
        "@msgpackr-extract/msgpackr-extract-darwin-x64": "3.0.4",
        "@msgpackr-extract/msgpackr-extract-linux-arm": "3.0.4",
        "@msgpackr-extract/msgpackr-extract-linux-arm64": "3.0.4",
        "@msgpackr-extract/msgpackr-extract-linux-x64": "3.0.4",
        "@msgpackr-extract/msgpackr-extract-win32-x64": "3.0.4"
      }
    },
    "node_modules/multer": {
      "version": "2.2.0",
      "license": "MIT",
      "dependencies": {
        "append-field": "^1.0.0",
        "busboy": "^1.6.0",
        "concat-stream": "^2.0.0",
        "type-is": "^1.6.18"
      },
      "engines": {
        "node": ">= 10.16.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/multer/node_modules/media-typer": {
      "version": "0.3.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/multer/node_modules/mime-db": {
      "version": "1.52.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/multer/node_modules/mime-types": {
      "version": "2.1.35",
      "license": "MIT",
      "dependencies": {
        "mime-db": "1.52.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/multer/node_modules/type-is": {
      "version": "1.6.18",
      "license": "MIT",
      "dependencies": {
        "media-typer": "0.3.0",
        "mime-types": "~2.1.24"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/multipasta": {
      "version": "0.2.8",
      "license": "MIT"
    },
    "node_modules/nanoid": {
      "version": "3.3.18",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.18.tgz",
      "integrity": "sha512-DTg4MJbGMWkfi6VZFdNt2/caMbQy4Ou+Op/hJQvGEWcnVfoA1QA+xzRKAzw9jD6+GVOOeYr/mIcuDSdug6F6+w==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/negotiator": {
      "version": "1.0.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/next": {
      "version": "16.3.0",
      "license": "MIT",
      "dependencies": {
        "@next/env": "16.3.0",
        "@swc/helpers": "0.5.15",
        "baseline-browser-mapping": "^2.9.19",
        "caniuse-lite": "^1.0.30001579",
        "postcss": "8.5.23",
        "styled-jsx": "5.1.6"
      },
      "bin": {
        "next": "dist/bin/next"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "optionalDependencies": {
        "@next/swc-darwin-arm64": "16.3.0",
        "@next/swc-darwin-x64": "16.3.0",
        "@next/swc-linux-arm64-gnu": "16.3.0",
        "@next/swc-linux-arm64-musl": "16.3.0",
        "@next/swc-linux-x64-gnu": "16.3.0",
        "@next/swc-linux-x64-musl": "16.3.0",
        "@next/swc-win32-arm64-msvc": "16.3.0",
        "@next/swc-win32-x64-msvc": "16.3.0",
        "sharp": "^0.35.3"
      },
      "peerDependencies": {
        "@opentelemetry/api": "^1.1.0",
        "@playwright/test": "^1.51.1",
        "babel-plugin-react-compiler": "*",
        "react": "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0",
        "react-dom": "^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0",
        "sass": "^1.3.0"
      },
      "peerDependenciesMeta": {
        "@opentelemetry/api": {
          "optional": true
        },
        "@playwright/test": {
          "optional": true
        },
        "babel-plugin-react-compiler": {
          "optional": true
        },
        "sass": {
          "optional": true
        }
      }
    },
    "node_modules/next/node_modules/postcss": {
      "version": "8.5.23",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.16",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.2.1"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/node-cron": {
      "version": "4.6.0",
      "license": "ISC",
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/node-domexception": {
      "version": "1.0.0",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/jimmywarting"
        },
        {
          "type": "github",
          "url": "https://paypal.me/jimmywarting"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=10.5.0"
      }
    },
    "node_modules/node-fetch": {
      "version": "3.3.2",
      "license": "MIT",
      "dependencies": {
        "data-uri-to-buffer": "^4.0.0",
        "fetch-blob": "^3.1.4",
        "formdata-polyfill": "^4.0.10"
      },
      "engines": {
        "node": "^12.20.0 || ^14.13.1 || >=16.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/node-fetch"
      }
    },
    "node_modules/node-gyp-build-optional-packages": {
      "version": "5.2.2",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "detect-libc": "^2.0.1"
      },
      "bin": {
        "node-gyp-build-optional-packages": "bin.js",
        "node-gyp-build-optional-packages-optional": "optional.js",
        "node-gyp-build-optional-packages-test": "build-test.js"
      }
    },
    "node_modules/node-readable-to-web-readable-stream": {
      "version": "0.4.2",
      "license": "MIT",
      "optional": true
    },
    "node_modules/nodemailer": {
      "version": "9.0.3",
      "license": "MIT-0",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/object-assign": {
      "version": "4.1.1",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/object-hash": {
      "version": "3.0.0",
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/object-inspect": {
      "version": "1.13.4",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/on-finished": {
      "version": "2.4.1",
      "license": "MIT",
      "dependencies": {
        "ee-first": "1.1.1"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/once": {
      "version": "1.4.0",
      "license": "ISC",
      "dependencies": {
        "wrappy": "1"
      }
    },
    "node_modules/openai": {
      "version": "6.49.0",
      "license": "Apache-2.0",
      "peerDependencies": {
        "@aws-sdk/credential-provider-node": ">=3.972.0 <4",
        "@smithy/hash-node": ">=4.3.0 <5",
        "@smithy/signature-v4": ">=5.4.0 <6",
        "ws": "^8.18.0",
        "zod": "^3.25 || ^4.0"
      },
      "peerDependenciesMeta": {
        "@aws-sdk/credential-provider-node": {
          "optional": true
        },
        "@smithy/hash-node": {
          "optional": true
        },
        "@smithy/signature-v4": {
          "optional": true
        },
        "ws": {
          "optional": true
        },
        "zod": {
          "optional": true
        }
      }
    },
    "node_modules/opencollective-postinstall": {
      "version": "2.0.3",
      "license": "MIT",
      "bin": {
        "opencollective-postinstall": "index.js"
      }
    },
    "node_modules/package-json-from-dist": {
      "version": "1.0.1",
      "license": "BlueOak-1.0.0"
    },
    "node_modules/parseurl": {
      "version": "1.3.3",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/path-scurry": {
      "version": "2.0.2",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "lru-cache": "^11.0.0",
        "minipass": "^7.1.2"
      },
      "engines": {
        "node": "18 || 20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/path-scurry/node_modules/lru-cache": {
      "version": "11.5.2",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/path-to-regexp": {
      "version": "8.4.2",
      "license": "MIT",
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/pdf-to-img": {
      "version": "6.2.0",
      "license": "MIT",
      "dependencies": {
        "pdfjs-dist": "~5.6.205"
      },
      "bin": {
        "pdf2img": "bin/cli.mjs"
      },
      "engines": {
        "node": ">=20.19.0 || >=22.13.0 || >=24"
      }
    },
    "node_modules/pdfjs-dist": {
      "version": "5.6.205",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=20.19.0 || >=22.13.0 || >=24"
      },
      "optionalDependencies": {
        "@napi-rs/canvas": "^0.1.96",
        "node-readable-to-web-readable-stream": "^0.4.2"
      }
    },
    "node_modules/pdfjs-dist/node_modules/@napi-rs/canvas": {
      "version": "0.1.100",
      "license": "MIT",
      "optional": true,
      "workspaces": [
        "e2e/*"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      },
      "optionalDependencies": {
        "@napi-rs/canvas-android-arm64": "0.1.100",
        "@napi-rs/canvas-darwin-arm64": "0.1.100",
        "@napi-rs/canvas-darwin-x64": "0.1.100",
        "@napi-rs/canvas-linux-arm-gnueabihf": "0.1.100",
        "@napi-rs/canvas-linux-arm64-gnu": "0.1.100",
        "@napi-rs/canvas-linux-arm64-musl": "0.1.100",
        "@napi-rs/canvas-linux-riscv64-gnu": "0.1.100",
        "@napi-rs/canvas-linux-x64-gnu": "0.1.100",
        "@napi-rs/canvas-linux-x64-musl": "0.1.100",
        "@napi-rs/canvas-win32-arm64-msvc": "0.1.100",
        "@napi-rs/canvas-win32-x64-msvc": "0.1.100"
      }
    },
    "node_modules/pdfjs-dist/node_modules/@napi-rs/canvas-win32-x64-msvc": {
      "version": "0.1.100",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 10"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      }
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "license": "ISC"
    },
    "node_modules/playwright": {
      "version": "1.62.0",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "dependencies": {
        "playwright-core": "1.62.0"
      },
      "bin": {
        "playwright": "cli.js"
      },
      "engines": {
        "node": ">=20"
      },
      "optionalDependencies": {
        "fsevents": "2.3.2"
      }
    },
    "node_modules/playwright-core": {
      "version": "1.62.0",
      "license": "Apache-2.0",
      "optional": true,
      "peer": true,
      "bin": {
        "playwright-core": "cli.js"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.25",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.16",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.2.1"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/proto3-json-serializer": {
      "version": "3.0.4",
      "license": "Apache-2.0",
      "dependencies": {
        "protobufjs": "^7.4.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/protobufjs": {
      "version": "7.6.5",
      "hasInstallScript": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "@protobufjs/aspromise": "^1.1.2",
        "@protobufjs/base64": "^1.1.2",
        "@protobufjs/codegen": "^2.0.5",
        "@protobufjs/eventemitter": "^1.1.1",
        "@protobufjs/fetch": "^1.1.1",
        "@protobufjs/float": "^1.0.2",
        "@protobufjs/path": "^1.1.2",
        "@protobufjs/pool": "^1.1.0",
        "@protobufjs/utf8": "^1.1.1",
        "@types/node": ">=13.7.0",
        "long": "^5.3.2"
      },
      "engines": {
        "node": ">=12.0.0"
      }
    },
    "node_modules/proxy-addr": {
      "version": "2.0.7",
      "license": "MIT",
      "dependencies": {
        "forwarded": "0.2.0",
        "ipaddr.js": "1.9.1"
      },
      "engines": {
        "node": ">= 0.10"
      }
    },
    "node_modules/proxy-from-env": {
      "version": "2.1.0",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/punycode": {
      "version": "2.3.1",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/pure-rand": {
      "version": "6.1.0",
      "funding": [
        {
          "type": "individual",
          "url": "https://github.com/sponsors/dubzzz"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/fast-check"
        }
      ],
      "license": "MIT"
    },
    "node_modules/qs": {
      "version": "6.15.3",
      "license": "BSD-3-Clause",
      "dependencies": {
        "es-define-property": "^1.0.1",
        "side-channel": "^1.1.1"
      },
      "engines": {
        "node": ">=0.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/range-parser": {
      "version": "1.3.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/raw-body": {
      "version": "3.0.2",
      "license": "MIT",
      "dependencies": {
        "bytes": "~3.1.2",
        "http-errors": "~2.0.1",
        "iconv-lite": "~0.7.0",
        "unpipe": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.10"
      }
    },
    "node_modules/react": {
      "version": "19.2.8",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-dom": {
      "version": "19.2.8",
      "license": "MIT",
      "dependencies": {
        "scheduler": "^0.27.0"
      },
      "peerDependencies": {
        "react": "^19.2.8"
      }
    },
    "node_modules/react-is": {
      "version": "19.2.8",
      "license": "MIT",
      "peer": true
    },
    "node_modules/react-redux": {
      "version": "9.3.0",
      "license": "MIT",
      "dependencies": {
        "@types/use-sync-external-store": "^0.0.6",
        "use-sync-external-store": "^1.4.0"
      },
      "peerDependencies": {
        "@types/react": "^18.2.25 || ^19",
        "react": "^18.0 || ^19",
        "redux": "^5.0.0"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        },
        "redux": {
          "optional": true
        }
      }
    },
    "node_modules/readable-stream": {
      "version": "3.6.2",
      "license": "MIT",
      "dependencies": {
        "inherits": "^2.0.3",
        "string_decoder": "^1.1.1",
        "util-deprecate": "^1.0.1"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/recharts": {
      "version": "3.10.1",
      "license": "MIT",
      "workspaces": [
        "www"
      ],
      "dependencies": {
        "@reduxjs/toolkit": "^1.9.0 || 2.x.x",
        "clsx": "^2.1.1",
        "decimal.js-light": "^2.5.1",
        "es-toolkit": "^1.39.3",
        "eventemitter3": "^5.0.1",
        "immer": "^11.1.8",
        "react-redux": "8.x.x || 9.x.x",
        "reselect": "5.2.0",
        "tiny-invariant": "^1.3.3",
        "use-sync-external-store": "^1.2.2",
        "victory-vendor": "^37.0.2"
      },
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "react": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0",
        "react-dom": "^16.0.0 || ^17.0.0 || ^18.0.0 || ^19.0.0",
        "react-is": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      }
    },
    "node_modules/redux": {
      "version": "5.0.1",
      "license": "MIT"
    },
    "node_modules/redux-thunk": {
      "version": "3.1.0",
      "license": "MIT",
      "peerDependencies": {
        "redux": "^5.0.0"
      }
    },
    "node_modules/regenerator-runtime": {
      "version": "0.13.11",
      "license": "MIT"
    },
    "node_modules/require-directory": {
      "version": "2.1.1",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/reselect": {
      "version": "5.2.0",
      "license": "MIT"
    },
    "node_modules/retry-request": {
      "version": "8.0.4",
      "license": "MIT",
      "dependencies": {
        "extend": "^3.0.2",
        "teeny-request": "^10.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/rimraf": {
      "version": "6.1.3",
      "license": "BlueOak-1.0.0",
      "dependencies": {
        "glob": "^13.0.3",
        "package-json-from-dist": "^1.0.1"
      },
      "bin": {
        "rimraf": "dist/esm/bin.mjs"
      },
      "engines": {
        "node": "20 || >=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/router": {
      "version": "2.2.0",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.0",
        "depd": "^2.0.0",
        "is-promise": "^4.0.0",
        "parseurl": "^1.3.3",
        "path-to-regexp": "^8.0.0"
      },
      "engines": {
        "node": ">= 18"
      }
    },
    "node_modules/rxjs": {
      "version": "7.8.2",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "tslib": "^2.1.0"
      }
    },
    "node_modules/safe-buffer": {
      "version": "5.2.1",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/safer-buffer": {
      "version": "2.1.2",
      "license": "MIT"
    },
    "node_modules/scheduler": {
      "version": "0.27.0",
      "license": "MIT"
    },
    "node_modules/scmp": {
      "version": "2.1.0",
      "license": "BSD-3-Clause"
    },
    "node_modules/send": {
      "version": "1.2.1",
      "license": "MIT",
      "dependencies": {
        "debug": "^4.4.3",
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "etag": "^1.8.1",
        "fresh": "^2.0.0",
        "http-errors": "^2.0.1",
        "mime-types": "^3.0.2",
        "ms": "^2.1.3",
        "on-finished": "^2.4.1",
        "range-parser": "^1.2.1",
        "statuses": "^2.0.2"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/serve-static": {
      "version": "2.2.1",
      "license": "MIT",
      "dependencies": {
        "encodeurl": "^2.0.0",
        "escape-html": "^1.0.3",
        "parseurl": "^1.3.3",
        "send": "^1.2.0"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/setprototypeof": {
      "version": "1.2.0",
      "license": "ISC"
    },
    "node_modules/sharp": {
      "version": "0.35.3",
      "license": "Apache-2.0",
      "optional": true,
      "dependencies": {
        "@img/colour": "^1.1.0",
        "detect-libc": "^2.1.2",
        "semver": "^7.8.5"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-darwin-arm64": "0.35.3",
        "@img/sharp-darwin-x64": "0.35.3",
        "@img/sharp-freebsd-wasm32": "0.35.3",
        "@img/sharp-libvips-darwin-arm64": "1.3.2",
        "@img/sharp-libvips-darwin-x64": "1.3.2",
        "@img/sharp-libvips-linux-arm": "1.3.2",
        "@img/sharp-libvips-linux-arm64": "1.3.2",
        "@img/sharp-libvips-linux-ppc64": "1.3.2",
        "@img/sharp-libvips-linux-riscv64": "1.3.2",
        "@img/sharp-libvips-linux-s390x": "1.3.2",
        "@img/sharp-libvips-linux-x64": "1.3.2",
        "@img/sharp-libvips-linuxmusl-arm64": "1.3.2",
        "@img/sharp-libvips-linuxmusl-x64": "1.3.2",
        "@img/sharp-linux-arm": "0.35.3",
        "@img/sharp-linux-arm64": "0.35.3",
        "@img/sharp-linux-ppc64": "0.35.3",
        "@img/sharp-linux-riscv64": "0.35.3",
        "@img/sharp-linux-s390x": "0.35.3",
        "@img/sharp-linux-x64": "0.35.3",
        "@img/sharp-linuxmusl-arm64": "0.35.3",
        "@img/sharp-linuxmusl-x64": "0.35.3",
        "@img/sharp-webcontainers-wasm32": "0.35.3",
        "@img/sharp-win32-arm64": "0.35.3",
        "@img/sharp-win32-ia32": "0.35.3",
        "@img/sharp-win32-x64": "0.35.3"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        }
      }
    },
    "node_modules/sharp/node_modules/semver": {
      "version": "7.8.5",
      "license": "ISC",
      "optional": true,
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/shell-quote": {
      "version": "1.9.0",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel": {
      "version": "1.1.1",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4",
        "side-channel-list": "^1.0.1",
        "side-channel-map": "^1.0.1",
        "side-channel-weakmap": "^1.0.2"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-list": {
      "version": "1.0.1",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-map": {
      "version": "1.0.1",
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-weakmap": {
      "version": "1.0.2",
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3",
        "side-channel-map": "^1.0.1"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/sift": {
      "version": "17.1.3",
      "license": "MIT"
    },
    "node_modules/source-map-js": {
      "version": "1.2.1",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/sparse-bitfield": {
      "version": "3.0.3",
      "license": "MIT",
      "dependencies": {
        "memory-pager": "^1.0.2"
      }
    },
    "node_modules/sqids": {
      "version": "0.3.0",
      "license": "MIT"
    },
    "node_modules/statuses": {
      "version": "2.0.2",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/stream-events": {
      "version": "1.0.5",
      "license": "MIT",
      "dependencies": {
        "stubs": "^3.0.0"
      }
    },
    "node_modules/stream-shift": {
      "version": "1.0.3",
      "license": "MIT"
    },
    "node_modules/streamsearch": {
      "version": "1.1.0",
      "engines": {
        "node": ">=10.0.0"
      }
    },
    "node_modules/string_decoder": {
      "version": "1.3.0",
      "license": "MIT",
      "dependencies": {
        "safe-buffer": "~5.2.0"
      }
    },
    "node_modules/stubs": {
      "version": "3.0.0",
      "license": "MIT"
    },
    "node_modules/styled-jsx": {
      "version": "5.1.6",
      "license": "MIT",
      "dependencies": {
        "client-only": "0.0.1"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "peerDependencies": {
        "react": ">= 16.8.0 || 17.x.x || ^18.0.0-0 || ^19.0.0-0"
      },
      "peerDependenciesMeta": {
        "@babel/core": {
          "optional": true
        },
        "babel-plugin-macros": {
          "optional": true
        }
      }
    },
    "node_modules/supports-color": {
      "version": "7.2.0",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/tailwindcss": {
      "version": "4.3.3",
      "devOptional": true,
      "license": "MIT"
    },
    "node_modules/tapable": {
      "version": "2.3.3",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/webpack"
      }
    },
    "node_modules/teeny-request": {
      "version": "10.1.4",
      "license": "Apache-2.0",
      "dependencies": {
        "http-proxy-agent": "^7.0.0",
        "https-proxy-agent": "^7.0.1",
        "node-fetch": "^3.3.2",
        "stream-events": "^1.0.5"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/teeny-request/node_modules/agent-base": {
      "version": "7.1.4",
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/teeny-request/node_modules/https-proxy-agent": {
      "version": "7.0.6",
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.2",
        "debug": "4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/tesseract.js": {
      "version": "7.0.0",
      "hasInstallScript": true,
      "license": "Apache-2.0",
      "dependencies": {
        "bmp-js": "^0.1.0",
        "idb-keyval": "^6.2.0",
        "is-url": "^1.2.4",
        "node-fetch": "^2.6.9",
        "opencollective-postinstall": "^2.0.3",
        "regenerator-runtime": "^0.13.3",
        "tesseract.js-core": "^7.0.0",
        "wasm-feature-detect": "^1.8.0",
        "zlibjs": "^0.3.1"
      }
    },
    "node_modules/tesseract.js-core": {
      "version": "7.0.0",
      "license": "Apache-2.0"
    },
    "node_modules/tesseract.js/node_modules/node-fetch": {
      "version": "2.7.0",
      "license": "MIT",
      "dependencies": {
        "whatwg-url": "^5.0.0"
      },
      "engines": {
        "node": "4.x || >=6.0.0"
      },
      "peerDependencies": {
        "encoding": "^0.1.0"
      },
      "peerDependenciesMeta": {
        "encoding": {
          "optional": true
        }
      }
    },
    "node_modules/tesseract.js/node_modules/tr46": {
      "version": "0.0.3",
      "license": "MIT"
    },
    "node_modules/tesseract.js/node_modules/webidl-conversions": {
      "version": "3.0.1",
      "license": "BSD-2-Clause"
    },
    "node_modules/tesseract.js/node_modules/whatwg-url": {
      "version": "5.0.0",
      "license": "MIT",
      "dependencies": {
        "tr46": "~0.0.3",
        "webidl-conversions": "^3.0.0"
      }
    },
    "node_modules/tiny-invariant": {
      "version": "1.3.3",
      "license": "MIT"
    },
    "node_modules/toidentifier": {
      "version": "1.0.1",
      "license": "MIT",
      "engines": {
        "node": ">=0.6"
      }
    },
    "node_modules/tr46": {
      "version": "5.1.1",
      "license": "MIT",
      "dependencies": {
        "punycode": "^2.3.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/tree-kill": {
      "version": "1.2.2",
      "dev": true,
      "license": "MIT",
      "bin": {
        "tree-kill": "cli.js"
      }
    },
    "node_modules/tslib": {
      "version": "2.8.1",
      "license": "0BSD"
    },
    "node_modules/twilio": {
      "version": "6.0.2",
      "license": "MIT",
      "dependencies": {
        "axios": "^1.13.5",
        "dayjs": "^1.11.9",
        "https-proxy-agent": "^5.0.0",
        "jsonwebtoken": "^9.0.3",
        "qs": "^6.14.1",
        "scmp": "^2.1.0",
        "xmlbuilder": "^13.0.2"
      },
      "engines": {
        "node": ">=20.0.0"
      }
    },
    "node_modules/type-is": {
      "version": "2.1.0",
      "license": "MIT",
      "dependencies": {
        "content-type": "^2.0.0",
        "media-typer": "^1.1.0",
        "mime-types": "^3.0.0"
      },
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/type-is/node_modules/content-type": {
      "version": "2.0.0",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/typedarray": {
      "version": "0.0.6",
      "license": "MIT"
    },
    "node_modules/undici-types": {
      "version": "7.18.2",
      "license": "MIT"
    },
    "node_modules/unpipe": {
      "version": "1.0.0",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/uploadthing": {
      "version": "7.7.4",
      "license": "MIT",
      "dependencies": {
        "@effect/platform": "0.90.3",
        "@standard-schema/spec": "1.0.0-beta.4",
        "@uploadthing/mime-types": "0.3.6",
        "@uploadthing/shared": "7.1.10",
        "effect": "3.17.7"
      },
      "engines": {
        "node": ">=18.13.0"
      },
      "peerDependencies": {
        "express": "*",
        "h3": "*",
        "tailwindcss": "^3.0.0 || ^4.0.0-beta.0"
      },
      "peerDependenciesMeta": {
        "express": {
          "optional": true
        },
        "fastify": {
          "optional": true
        },
        "h3": {
          "optional": true
        },
        "next": {
          "optional": true
        },
        "tailwindcss": {
          "optional": true
        }
      }
    },
    "node_modules/uploadthing/node_modules/@standard-schema/spec": {
      "version": "1.0.0-beta.4",
      "license": "MIT"
    },
    "node_modules/use-sync-external-store": {
      "version": "1.6.0",
      "license": "MIT",
      "peerDependencies": {
        "react": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      }
    },
    "node_modules/util-deprecate": {
      "version": "1.0.2",
      "license": "MIT"
    },
    "node_modules/vary": {
      "version": "1.1.2",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/victory-vendor": {
      "version": "37.3.6",
      "license": "MIT AND ISC",
      "dependencies": {
        "@types/d3-array": "^3.0.3",
        "@types/d3-ease": "^3.0.0",
        "@types/d3-interpolate": "^3.0.1",
        "@types/d3-scale": "^4.0.2",
        "@types/d3-shape": "^3.1.0",
        "@types/d3-time": "^3.0.0",
        "@types/d3-timer": "^3.0.0",
        "d3-array": "^3.1.6",
        "d3-ease": "^3.0.1",
        "d3-interpolate": "^3.0.1",
        "d3-scale": "^4.0.2",
        "d3-shape": "^3.1.0",
        "d3-time": "^3.0.0",
        "d3-timer": "^3.0.1"
      }
    },
    "node_modules/wasm-feature-detect": {
      "version": "1.8.0",
      "license": "Apache-2.0"
    },
    "node_modules/web-streams-polyfill": {
      "version": "3.3.3",
      "license": "MIT",
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/webidl-conversions": {
      "version": "7.0.0",
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/whatwg-url": {
      "version": "14.2.0",
      "license": "MIT",
      "dependencies": {
        "tr46": "^5.1.0",
        "webidl-conversions": "^7.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/wrappy": {
      "version": "1.0.2",
      "license": "ISC"
    },
    "node_modules/ws": {
      "version": "8.21.1",
      "license": "MIT",
      "optional": true,
      "peer": true,
      "engines": {
        "node": ">=10.0.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": ">=5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/xmlbuilder": {
      "version": "13.0.2",
      "license": "MIT",
      "engines": {
        "node": ">=6.0"
      }
    },
    "node_modules/y18n": {
      "version": "5.0.8",
      "license": "ISC",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/yargs": {
      "version": "17.7.3",
      "license": "MIT",
      "dependencies": {
        "cliui": "^8.0.1",
        "escalade": "^3.1.1",
        "get-caller-file": "^2.0.5",
        "require-directory": "^2.1.1",
        "string-width": "^4.2.3",
        "y18n": "^5.0.5",
        "yargs-parser": "^21.1.1"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/yargs-parser": {
      "version": "21.1.1",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/yargs/node_modules/ansi-regex": {
      "version": "5.0.1",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/yargs/node_modules/emoji-regex": {
      "version": "8.0.0",
      "license": "MIT"
    },
    "node_modules/yargs/node_modules/is-fullwidth-code-point": {
      "version": "3.0.0",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/yargs/node_modules/string-width": {
      "version": "4.2.3",
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^8.0.0",
        "is-fullwidth-code-point": "^3.0.0",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/yargs/node_modules/strip-ansi": {
      "version": "6.0.1",
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/zlibjs": {
      "version": "0.3.1",
      "license": "MIT",
      "engines": {
        "node": "*"
      }
    },
    "node_modules/zod": {
      "version": "4.4.3",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/colinhacks"
      }
    }
  }
}

```

---

### <a id="📄-package-json"></a>📄 `package.json`

**File Info:**
- **Size**: 783 B
- **Extension**: `.json`
- **Language**: `json`
- **Location**: `package.json`
- **Relative Path**: `root`
- **Created**: 2026-07-29 15:37:07 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 15:42:05 (Asia/Calcutta / GMT+06:30)
- **MD5**: `23b4884aa0b1310d2f7c2fae868a11c7`
- **SHA256**: `96f07445cf29a8c3f9f839eb22ef2295d866d3ef9a267a7efa6044363843d635`
- **Encoding**: ASCII

**File code content:**

```json
{
  "name": "swasthya",
  "version": "0.1.0",
  "private": true,
  "description": "Swasthya health report platform",
  "workspaces": [
    "frontend",
    "backend"
  ],
  "scripts": {
    "dev": "concurrently -n frontend,backend -c cyan,green \"npm run dev --workspace frontend\" \"npm run dev --workspace backend\"",
    "dev:frontend": "npm run dev --workspace frontend",
    "dev:backend": "npm run dev --workspace backend",
    "build": "npm run build --workspace frontend",
    "check": "npm run check --workspaces --if-present",
    "start:frontend": "npm run start --workspace frontend",
    "start:backend": "npm run start --workspace backend"
  },
  "engines": {
    "node": ">=20.19.0",
    "npm": ">=10.0.0"
  },
  "devDependencies": {
    "concurrently": "^9.2.1"
  }
}

```

---

### <a id="📄-readme-md"></a>📄 `README.md`

**File Info:**
- **Size**: 2.93 KB
- **Extension**: `.md`
- **Language**: `text`
- **Location**: `README.md`
- **Relative Path**: `root`
- **Created**: 2026-07-29 15:37:08 (Asia/Calcutta / GMT+06:30)
- **Modified**: 2026-08-09 16:01:01 (Asia/Calcutta / GMT+06:30)
- **MD5**: `fa7c7f66f0120d49b509613c16d7272e`
- **SHA256**: `8cb63767e6f892dad3b186a5cb7be34e4f0111ac1a5ea8467ece0b00e6378147`
- **Encoding**: UTF-8

**File code content:**

````markdown
# Swasthya

Swasthya now has a simple two-app structure:

~~~~text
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
~~~~

The source uses `.jsx` in the frontend and `.js` in the backend. There is no
TypeScript application source and no separate shared workspace.

## Run locally

Requirements:

- Node.js 20.19 or newer
- MongoDB running locally, or a MongoDB Atlas connection string
- An UploadThing account and token for file/photo uploads

From the project root, install everything once:

~~~~powershell
npm install
~~~~

Create the environment files:

~~~~powershell
if (-not (Test-Path frontend/.env.local)) { Copy-Item frontend/.env.example frontend/.env.local }
if (-not (Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
~~~~

Open `backend/.env` and set these two values:

~~~~dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/swasthya
UPLOADTHING_TOKEN=your_uploadthing_token
~~~~

Because medical reports are uploaded with `acl: "private"`, enable per-request ACL
overrides for the UploadThing app and allow private files. The backend stores the
UploadThing file key and URL in MongoDB through Mongoose; report contents are not
stored in MongoDB.

Start the frontend and backend together:

~~~~powershell
npm run dev
~~~~

Then open:

- Frontend: `http://localhost:3000`
- Backend health check: `http://localhost:4000/api/health`

Development login uses the mock OTP `123456`. You can change it with
`MOCK_OTP_CODE` in `backend/.env`.

## Useful commands

~~~~powershell
npm run dev:frontend    # Next.js only
npm run dev:backend     # Express only
npm run build           # Production frontend build
npm run check           # Frontend build plus backend syntax check
~~~~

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

````

---

