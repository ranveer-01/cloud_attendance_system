# Service layer and Phase 2 AWS integration

UI calls use the services in `src/services`. The provider selects the implementations in `src/adapters/local` or `src/adapters/aws` based on `appConfig.dataProvider` in `src/config/appConfig.js`. UI components never read browser storage directly. `workspaceService.loadWorkspace(actor)` composes the domain reads and can be kept when the reads move to the API. Keep the service signatures asynchronous so loading, success and error states carry over.

## Service contracts

All methods except CSV export return promises. `actor` is the current account context. The AWS implementation should use a verified token as the identity source, with `actor` retained as UI context. Dates are UTC ISO 8601 strings unless otherwise specified.

| Service | Methods to implement in the AWS adapter |
| --- | --- |
| `authService` | `demoOptions()` (return an empty array for AWS), `currentUser()`, `login({email,password})`, `logout()`, `requestPasswordReset(email)`, `resetPassword({email,code,password})` |
| `userService` | `list(actor,{role}?)`, `save(actor,input)`, `setActive(actor,id,active)`, `updateProfile(actor,input)` |
| `courseService` | `list(actor)`, `save(actor,input)`, `setActive(actor,id,active)`, `listEnrollments(actor)`, `enroll(actor,{studentId,courseId})`, `removeEnrollment(actor,id)` |
| `sessionService` | `list(actor)`, `start(actor,{courseId,title})`, `renew(actor,sessionId)`, `end(actor,sessionId)` |
| `attendanceService` | `list(actor)`, `preview(actor,code)`, `confirm(actor,{code,method})` |
| `reportService` | `sessions(sessions,courseById)`, `students(rows)`, `sessionRoster(course,session,rows)`. The browser serializes the authorized rows already loaded by the UI. |

`currentUser()` returns an account or `null`. Authenticated login returns the account. `requestPasswordReset` returns an object with optional `demoCode`. Cognito can initiate its email flow and return an empty object. Read methods return arrays except `preview`, which returns `{ sessionId, title, course, courseCode, startedAt, expiresAt }`. Save methods return the updated entity. Auth logout, reset and enrollment removal report success by resolving. Reject failures with a user-readable error message.

## Models

- **User** `{ id, name, email, role, reference, department, active }`. Roles are `student`, `faculty` and `admin`. Map Cognito subject IDs and groups to this model. A user response carries profile fields only.
- **Course** `{ id, code, title, section, department, facultyId, location, description, term, active }`.
- **Enrollment** `{ id, courseId, studentId, enrolledAt, active }`.
- **Session** `{ id, courseId, facultyId, title, startedAt, endedAt, expiresAt, token, studentIds }`. Snapshot the eligible roster when the session opens. `endedAt` is null while open. Student queries return sessions for their own roster membership and omit `token` and `studentIds`.
- **Attendance** `{ id, sessionId, studentId, markedAt, method }`. A check-in is unique per session and student. The method is `qr` or `manual`. Absences are derived from completed session rosters and recorded check-ins.

Faculty reads are scoped to assigned courses, while students see their own history and course information. Faculty can enroll from the student directory. Course and account deactivation preserve historical attendance. The local provider supports one open session per faculty account and uses Web Locks when available to serialize writes across tabs.

## AWS implementation

1. **Cognito**. Implement `awsAuthAdapter.js` and map the authenticated identity to the account model. Assign roles through Cognito groups or trusted server-side claims. Integrate account provisioning and activation with the backend in `awsUserAdapter.js`.
2. **API Gateway and Lambda**. Add an authenticated HTTP client beneath the AWS adapters. Place course, roster, session and attendance reads and writes in the corresponding `awsUserAdapter.js`, `awsCourseAdapter.js`, `awsSessionAdapter.js` and `awsAttendanceAdapter.js` files. Authorize every request based on verified identity, role and course membership.
3. **DynamoDB**. Choose access patterns for course rosters, sessions by course, attendance by student and administrative reporting. Implement expiry using server time and use a conditional or transactional write for a single check-in per student and session. Recheck membership, expiry and duplicate attendance at confirmation. DynamoDB TTL can clean up expired code records after the fact.
4. **Client refresh**. The local provider subscribes to storage changes, and the app also refreshes after its own mutations. Implement polling or subscriptions in `services/provider.js` for cross-client attendance updates when moving to AWS.
5. **Configuration and hosting**. Copy `.env.example` to `.env.local` and fill the public region, pool, client ID and API base URL. All `VITE_*` values are visible in the client bundle. After implementing the adapters, set `VITE_DATA_PROVIDER=AWS`. Publish the build to an S3 origin behind CloudFront with HTTPS and configure SPA routing to serve `index.html` for application paths.

The current `aws*Adapter.js` modules define the Phase 2 method surface and return a configuration error if selected. The default provider is `LOCAL`.
