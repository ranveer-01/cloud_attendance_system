# Rollcall

Rollcall is the Phase 1 frontend for the Cloud-Based Smart Attendance Management System, a UCS531 Cloud Computing project at Thapar University. Faculty take attendance with temporary QR codes, students check in and review their records, and administrators manage the academic directory. The demo runs locally using sample data.

## Workspaces

| Role | Dashboard | Features |
| --- | --- | --- |
| Faculty | `/faculty` | Manage courses and rosters, open QR sessions, search and filter records, review 4-, 6-, and 8-week attendance trends, identify students below 75%, and export CSV reports. |
| Student | `/student` | Check in by camera or session code, view overall and per-course attendance, review session details and low-attendance warnings, and update your profile. |
| Administrator | `/admin` | Manage student and faculty accounts, courses, and enrollments. Review university-wide attendance and session activity. |

## Run locally

Install Node.js 20 or newer with npm. Run these commands from the project directory.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). The default `LOCAL` data provider works without an environment file or cloud account.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Write the production build to `dist/`. |
| `npm run preview` | Serve the production build locally after building it. |
| `npm test` | Run the service tests for sign-in, session expiry and renewal, duplicate check-ins, account and enrollment management, password reset, and CSV formatting. |

## Demo accounts

| Workspace | Email | Password |
| --- | --- | --- |
| Faculty | faculty@demo.com | faculty123 |
| Student | student@demo.com | student123 |
| Administrator | admin@demo.com | admin123 |

Use the demo account buttons on the sign-in page to fill these credentials. **Forgot password?** displays a short-lived reset code directly in the demo form.

## Try a QR check-in

1. Sign in as faculty and choose **Start attendance**. Select **UCS531 · Cloud Computing** and enter a title.
2. Open `/login?role=student` in a second tab using the same browser profile, host, and port. Sign in with the student demo account.
3. Open **Scan QR code**. To check in within the same browser, copy the session code from the faculty tab, paste it into the student tab, and select **Check session code**. With a compatible camera setup, select **Enable camera** and scan the faculty QR.
4. Review the session details and select **Confirm attendance**. The new record appears in the student’s attendance history, and the faculty check-in count updates.
5. After 60 seconds, use **Generate new QR code** for a fresh check-in window on the same session. When finished, select **End session**. Students on the session roster without a check-in appear as absent.

The camera needs permission and a secure origin such as localhost or HTTPS. QR validation uses the session data stored in that browser. Scanning a code on a second device requires shared backend storage, so use the two-tab session-code flow for this demo.

## Demo data and dependencies

LocalStorage saves courses, accounts, enrollments, and attendance across refreshes for the same browser origin. SessionStorage keeps each tab’s sign-in separate. Clearing the site’s browser storage removes local demo changes and restores the seeded records on the next sign-in. Use sample records for this demo. Production use requires server-side authentication and attendance validation.

The app uses React, React Router, Vite, JavaScript, and CSS. Lucide React, Recharts, `qrcode.react`, and `qr-scanner` load when installed. The app includes local fallbacks for icons, charts, and QR generation. The camera fallback uses the browser’s `BarcodeDetector` when it supports QR codes. If your setup skipped the optional packages, install them when npm is available and restart Vite.

```sh
npm install --save-optional "lucide-react@^0.468.0" "recharts@^2.15.4" "qrcode.react@^4.2.0" "qr-scanner@^1.4.2"
```

## Project structure

For a walkthrough of the frontend, local data layer, attendance flows, and planned backend, see the [Rollcall project guide](docs/project-guide.md).

| Directory | Responsibility |
| --- | --- |
| `src/pages`, `src/layouts`, `src/routes` | Public pages, role workspaces and guarded routing |
| `src/components`, `src/styles` | Shared UI and responsive design system |
| `src/context`, `src/hooks` | Current user, loading states, invalidation and feedback |
| `src/services` | Async service contracts, workspace data loading and CSV export |
| `src/adapters/local`, `src/data` | Local authentication, authorization checks, storage and demo fixtures |
| `src/adapters/aws`, `src/config` | Provider selection, Phase 2 adapter modules and environment settings |
| `src/browser` | QR rendering, camera decoding, chart and icon integrations |

## Phase 2 AWS integration

The workspaces call a shared service layer. `VITE_DATA_PROVIDER` defaults to `LOCAL`, and the AWS adapter modules define the service methods for the future integration. See the data models, Cognito and API Gateway integration, DynamoDB storage, and S3 and CloudFront hosting plan in the [Phase 2 AWS guide](docs/aws-integration.md).
