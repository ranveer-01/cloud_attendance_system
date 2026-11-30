# Rollcall project guide

Rollcall is the Cloud-Based Smart Attendance Management System for the UCS531 Cloud Computing project at Thapar University. Faculty open attendance sessions, students check in, and administrators manage accounts, courses, and enrollments. The dashboard turns those records into attendance summaries, alerts, and CSV reports.

Phase 1 is a working React frontend with backend logic simulated in the browser. The browser runs the same kinds of checks a backend would perform, including role checks, session expiry, roster membership, and duplicate detection. It saves demo records to LocalStorage. Vite serves the frontend files during development. A separate AWS backend is planned for Phase 2, and the project already contains the service interfaces and adapter files it will use.

The repository includes the original requirements for the attendance workflow and the role-based interface. [Project brief](../prompt.txt) · [Design brief](../design.txt)

## Contents

1. [How the frontend and data layer connect](#how-the-frontend-and-data-layer-connect)
2. [Frontend startup, routing, and state](#frontend-startup-routing-and-state)
3. [Services and local persistence](#services-and-local-persistence)
4. [Data models and demo records](#data-models-and-demo-records)
5. [Accounts, roles, courses, and enrollments](#accounts-roles-courses-and-enrollments)
6. [QR attendance from start to finish](#qr-attendance-from-start-to-finish)
7. [Reports, analytics, and CSV exports](#reports-analytics-and-csv-exports)
8. [Browser integrations and UI behavior](#browser-integrations-and-ui-behavior)
9. [Deploy Rollcall on Amazon EC2 from VS Code](#deploy-rollcall-on-amazon-ec2-from-vs-code)
10. [How an AWS backend would connect](#how-an-aws-backend-would-connect)
11. [Running and verifying the project](#running-and-verifying-the-project)
12. [Where to change things](#where-to-change-things)

## How the frontend and data layer connect

The **frontend** is the React app that renders pages, reads form inputs, and shows results. A **service** exposes an action the frontend can ask for, such as opening a session. An **adapter** is the implementation of that action for a particular data provider. In the demo, local adapters read and write browser storage. For the planned backend, AWS adapters would obtain identity from Cognito and send requests to the attendance API.

```mermaid
flowchart TD
    Person["Faculty, student, or administrator"] --> Page["React page or form"]
    Page --> Service["Service method"]
    Service --> Provider{"Configured data provider"}
    Provider -->|"LOCAL in Phase 1"| Local["Local adapter and business rules"]
    Local --> Storage[("LocalStorage workspace")]
    Local --> SignIn[("SessionStorage sign-in")]
    Provider -->|"AWS in Phase 2"| Aws["AWS adapter"]
    Aws -.->|"Planned"| Cloud["Cognito and attendance API"]
    Storage --> Events["Workspace change notification"]
    Events --> Page
```

For example, the Start attendance form calls `sessionService.start(user, { courseId, title })`. The service exports the selected adapter, so in Phase 1 the call goes to `localSessionAdapter.start`. That adapter checks the course and roster, writes the session, and returns the created record. The page uses the returned session ID to navigate to the QR screen. The form only depends on the method signature and result. [Start attendance page](../src/pages/faculty/FacultySessions.jsx) · [Session service](../src/services/sessionService.js) · [Local session adapter](../src/adapters/local/localSessionAdapter.js)

The adapters return promises to give the frontend a consistent way to wait for success or handle errors. That interface already fits the asynchronous requests an AWS adapter will need. The selected provider comes from `VITE_DATA_PROVIDER` and defaults to `LOCAL`. [App configuration](../src/config/appConfig.js) · [Provider selection](../src/services/provider.js)

## Frontend startup, routing, and state

### Startup and page layout

1. `index.html` defines the root element and loads `src/main.jsx` as a JavaScript module.
2. `main.jsx` mounts React in `StrictMode` and imports the base, public, and workspace stylesheets.
3. `BrowserRouter` matches the URL. `AppProvider` supplies account state, refresh signals, and notifications to the routed pages.
4. A protected route passes through `RequireRole` before rendering the shared `DashboardLayout` and the selected page. The layout provides a role-specific sidebar, breadcrumb, account menu, and a mobile navigation drawer. React Router's `Outlet` renders the current workspace page inside that layout.

[HTML entry point](../index.html) · [React entry point](../src/main.jsx) · [Routes](../src/routes/AppRoutes.jsx) · [Dashboard layout](../src/layouts/DashboardLayout.jsx)

### Route directory

A path segment that begins with `:` is a record ID. The two session detail routes for faculty serve different tasks. `/faculty/sessions/:id` displays or controls the QR session. `/faculty/records/:id` shows the attendance roster and export for that session.

| Access | Route | What it displays |
| --- | --- | --- |
| Public | `/` | Landing page with interactive faculty and student previews and links to demo sign-in. |
| Public | `/login` | Sign-in form and demo account shortcuts. A `?role=faculty`, `?role=student`, or `?role=admin` query can prefill the form. |
| Public | `/forgot-password` | Requests a local reset code and accepts a replacement password. |
| Faculty | `/faculty` | Active course count, unique enrolled students, completed sessions, average attendance, recent records, and the shortcut to open or resume attendance. |
| Faculty | `/faculty/courses` | Course catalog with search, status filtering, and course creation. |
| Faculty | `/faculty/courses/:id` | Course details, roster, session history, editing, enrollment, and archive or restore actions. |
| Faculty | `/faculty/students` | Search and filter students in the instructor's courses and add enrollments. |
| Faculty | `/faculty/sessions/new` | Choose a course and title, then start a session or return to an existing one. |
| Faculty | `/faculty/sessions/:id` | QR image, session code, countdown, live check-in count, code renewal, and session closure. |
| Faculty | `/faculty/records` | Search and filter sessions, open a roster, or export the matching sessions. |
| Faculty | `/faculty/records/:id` | Per-student attendance status, check-in times and methods, and roster export. |
| Faculty | `/faculty/analytics` | Course filters, 4-, 6-, and 8-week trends, student attendance rates, and CSV export. |
| Faculty | `/faculty/profile` | View and update the signed-in profile. |
| Student | `/student` | Overall and course attendance, low-attendance warnings, recent records, and a scanner shortcut. |
| Student | `/student/courses` | Course enrollments, instructors, and course attendance rates. |
| Student | `/student/scanner` | Scan a QR code or enter a code, preview the session, and confirm attendance. |
| Student | `/student/history` | Search attendance history and filter by course or attendance status. |
| Student | `/student/history/:id` | The student's status, class date, check-in time and method, and instructor for one session. |
| Student | `/student/profile` | View and update the signed-in profile. |
| Administrator | `/admin` | Counts of active students, active faculty, active courses, and attendance sessions, plus attendance and directory shortcuts. |
| Administrator | `/admin/students` | Search and manage student profiles and sign-in access. |
| Administrator | `/admin/faculty` | Search and manage faculty profiles and sign-in access. |
| Administrator | `/admin/courses` | Create, edit, archive, and restore courses and assign faculty. |
| Administrator | `/admin/enrollments` | Add or remove student-course enrollments and filter the roster directory. |
| Administrator | `/admin/system` | Course-level and university-wide attendance, session activity, and weekly trends. |
| Administrator | `/admin/accounts` | Manage accounts across roles and filter the directory by role or status. |
| Administrator | `/admin/profile` | View and update the signed-in profile. |

The route guard shows a loading state while account restoration runs. A signed-out visit to a protected URL goes to sign-in with the requested path saved in router state. A matching login resumes that path. An authenticated account opening another role's route is redirected to its own dashboard. An unmatched URL displays a page with a link back home. [Route definitions](../src/routes/AppRoutes.jsx) · [Authentication pages](../src/pages/public/AuthPages.jsx)

### Account state, page data, and form actions

| State | Owner | How it changes |
| --- | --- | --- |
| Account, readiness, and auth errors | `AppProvider` | Calls `authService.currentUser()` on initial load and after workspace invalidation. A successful sign-in sets the returned account. Signing out clears it. |
| Workspace data | `useWorkspace` | Requests data for the current account ID and revision. It calls `loadWorkspace` and passes the result to `attendanceView` to build summaries and lookups. |
| Search, filters, and form values | Individual pages and editors | Most controls use React state or form fields. Links can carry a course filter in `?course=...` or enable only low-attendance rows in `?risk=low`. |
| Form progress and feedback | `useAction` and `AppProvider` | The hook sets a busy state, awaits the action, and keeps the error available to the form. A successful mutation can refresh workspace data and show a dismissible toast. |

`loadWorkspace({ id })` reads users, courses, enrollments, sessions, and attendance in parallel through the corresponding service methods. It sorts sessions by `startedAt` from newest to oldest. Each adapter scopes its results before the page receives them. The page can then search, filter, and summarize those in-memory arrays. For example, the search helper trims the input and compares lowercase text against selected fields. [App provider](../src/context/AppContext.jsx) · [Workspace hook](../src/hooks/useWorkspace.js) · [Action hook](../src/hooks/useAction.js) · [Workspace service](../src/services/workspaceService.js) · [Formatting and search helpers](../src/utils/format.js)

## Services and local persistence

### Service interfaces

The first five services use the selected provider. `workspaceService` coordinates the reads and `reportService` formats the rows the UI already received. For operations that take an `actor`, the local adapter looks up that account by ID in the stored workspace before evaluating its active status, role, and resource access.

| Service | Methods | Responsibility |
| --- | --- | --- |
| `authService` | `demoOptions()`, `currentUser()`, `login(...)`, `logout()`, `requestPasswordReset(email)`, `resetPassword(...)` | Sign-in, sign-out, recovery, and restoring a session. |
| `userService` | `list(actor, options)`, `save(actor, input)`, `setActive(actor, id, active)`, `updateProfile(actor, input)` | List visible accounts, manage academic directory records, and update the signed-in profile. |
| `courseService` | `list(actor)`, `save(actor, input)`, `setActive(actor, id, active)`, `listEnrollments(actor)`, `enroll(actor, input)`, `removeEnrollment(actor, id)` | Course catalog, faculty assignment, and enrollment changes. |
| `sessionService` | `list(actor)`, `start(actor, input)`, `renew(actor, id)`, `end(actor, id)` | Session records and temporary codes. |
| `attendanceService` | `list(actor)`, `preview(actor, code)`, `confirm(actor, input)` | Attendance reads, code validation, and check-in writes. |
| `workspaceService` | `loadWorkspace(actor)` | Join the results of the domain reads into one object for page consumption. |
| `reportService` | `sessions(...)`, `students(...)`, `sessionRoster(...)` | Format and download the selected rows as CSV in the browser. |

[Service modules](../src/services) · [Local role checks](../src/adapters/local/access.js) · [Full adapter contracts](aws-integration.md#service-contracts)

### Browser storage and refresh

| Storage | Key | What it holds |
| --- | --- | --- |
| LocalStorage | `rollcall.workspace.v1` | One serialized JSON object with users, courses, enrollments, sessions, attendance, demo passwords, and reset codes. Tabs on the same browser origin and profile share the workspace. |
| SessionStorage | `rollcall.account.v1` | The ID of the signed-in account for that tab's browser session. This lets the faculty and student demo sessions run side by side. |

`readWorkspace()` parses the stored JSON or calls `createMockData()` on the first workspace read. `updateWorkspace(mutate)` reads the latest workspace, runs the mutation, then serializes the full object on success. If validation throws, execution skips the save. It uses a Web Lock named after the workspace key when the browser provides Web Locks, so concurrent writes from participating tabs run sequentially. The fallback runs the update directly and has no cross-tab locking. [Local storage implementation](../src/adapters/local/localStore.js)

After a successful save, the originating tab receives the app's `rollcall:workspace-change` event. Other same-origin tabs receive the browser's `storage` event for the workspace key. The provider subscribes to both and increments its `revision`. That prompts the affected page to reload its scoped data and the app to refresh the current account. This is how a student's check-in updates the faculty counter even though the workflows run in different tabs. [Workspace subscription](../src/adapters/local/localStore.js) · [App provider](../src/context/AppContext.jsx) · [Workspace hook](../src/hooks/useWorkspace.js)

An origin is the combination of scheme, host, and port. For instance, `http://localhost:5173` and `http://127.0.0.1:5173` have separate copies of the demo workspace. Another browser profile or device also has its own storage. Clearing this site's browser storage discards local changes and allows the next workspace read to recreate the seed. [Two-tab demo instructions](../README.md#try-a-qr-check-in)

## Data models and demo records

### Records and relationships

| Model | Fields | How it connects |
| --- | --- | --- |
| User | `id`, `name`, `email`, `role`, `reference`, `department`, `active` | A faculty user owns courses, a student user joins courses through enrollments, and an administrator manages the directory. `reference` is the roll number or staff ID. |
| Course | `id`, `code`, `title`, `section`, `department`, `facultyId`, `location`, `description`, `term`, `active` | `facultyId` points to a faculty user. A course can have many enrollments and sessions. |
| Enrollment | `id`, `courseId`, `studentId`, `enrolledAt`, `active` | Links one student to one course. Many students can enroll in a class, and one student can enroll in many classes. |
| Session | `id`, `courseId`, `facultyId`, `title`, `startedAt`, `endedAt`, `expiresAt`, `token`, `studentIds` | Belongs to a course and records the faculty account that opened it. `studentIds` is the roster snapshot at the time of creation. |
| Attendance | `id`, `sessionId`, `studentId`, `markedAt`, `method` | One successful check-in for one student in one session. The method is `qr` or `manual`. |

```mermaid
erDiagram
    USER ||--o{ COURSE : teaches
    USER ||--o{ ENROLLMENT : enrolls
    COURSE ||--o{ ENROLLMENT : has
    USER ||--o{ SESSION : opens
    COURSE ||--o{ SESSION : has
    SESSION ||--o{ ATTENDANCE : records
    USER ||--o{ ATTENDANCE : checks_in
```

The diagram uses `USER` for both faculty and students. The adapter enforces the role on each relationship. The roster snapshot is stored as an array on the session, which lets earlier classes keep their original expected attendees even if the current enrollment changes. An attendance row represents presence. Pending and absent statuses are derived later from the roster and session state.

Domain timestamps such as `startedAt` and `markedAt` use UTC ISO 8601 strings. The date and time helpers display them using the browser's local timezone with the `en-IN` locale. The demo reset expiry is a numeric timestamp in milliseconds. The separate `passwords` and `resets` maps are keyed by user ID. The React account object comes from `users` and omits those maps. [Seed records](../src/data/mockData.js) · [Attendance calculations](../src/utils/attendance.js) · [Formatting helpers](../src/utils/format.js)

### Fresh demo workspace

The seed contains 32 students, two faculty users, one administrator, and 40 completed sessions. The three published demo accounts start with passwords. An administrator can set a password for another account through its edit form. The dates are generated relative to the first workspace load, so the historical trend has data near the time the demo is created.

| Course | Section | Faculty |
| --- | --- | --- |
| UCS531 Cloud Computing | COE 4A | Dr. Meera Kapoor |
| UCS503 Database Management Systems | COE 4B | Dr. Meera Kapoor |
| UCS510 Operating Systems | COE 4A | Dr. Meera Kapoor |
| UTA013 Mathematics | COE 4C | Dr. Raghav Menon |

Each course starts with ten completed sessions. Ranveer Singh's initial history includes 32 check-ins across 40 sessions, which gives him 80% overall attendance. His Operating Systems rate is 6 out of 10, so the dashboard flags that course at 60% even though his overall rate is above 75%. [Demo data generator](../src/data/mockData.js)

## Accounts, roles, courses, and enrollments

### Sign-in and password reset

1. The public sign-in form collects email and password. The demo buttons fill the fields from presets returned by `authService.demoOptions()`.
2. `localAuthAdapter.login` trims and lowercases the email, then finds an active account and compares the password with the stored demo value.
3. On success it stores the account ID in SessionStorage and returns the user to `AppProvider`. On reload, `currentUser()` rechecks the stored ID against the active accounts. If the account is missing or deactivated, it removes that sign-in entry.
4. The sign-out action removes the SessionStorage account ID. The saved demo records remain in LocalStorage between sign-ins.

The reset form requests a code for an active account. The adapter generates a random UUID and sets a 15-minute deadline. The UI fills the returned demo code directly in the reset form. On submission the adapter checks the code, the deadline, and the minimum password length of eight characters, then updates the password and removes the reset entry. The demo account shortcuts still fill the original seeded values, so type the updated password after a local reset. [Sign-in and password reset pages](../src/pages/public/AuthPages.jsx) · [Local auth adapter](../src/adapters/local/localAuthAdapter.js)

### Role and data access

There are two checks in the demo. The router decides which workspace can open. The local adapters decide which operations and records a given active account can access.

| Role | Read scope | Main changes |
| --- | --- | --- |
| Faculty | Assigned courses and their enrollments, sessions, and check-ins. The student directory is available to choose students for enrollments. | Create and edit owned courses, manage their rosters, open and control their own sessions, and edit their profile. |
| Student | Own enrollments and associated courses, including historical links, plus the assigned instructor profiles. The session list includes only sessions whose snapshot contains the student and omits the QR token and roster array. Attendance reads are limited to the student's records. | Preview and confirm their check-in and edit their profile. |
| Administrator | All accounts, courses, enrollments, sessions, and attendance for reporting. | Create and update accounts, activate or deactivate accounts, assign faculty, manage courses and enrollments, and edit their profile. |

Role checks use the stored account record, and faculty course changes require the relevant faculty ID to match. The local store holds demo credentials, role data, and attendance in the browser, so use sample data. The deployed backend must make its own decisions from verified user identity and server-side records. [Role and course checks](../src/adapters/local/access.js) · [User adapter](../src/adapters/local/localUserAdapter.js) · [Session adapter](../src/adapters/local/localSessionAdapter.js)

### Management operations

- **Accounts.** Administrators can create student, faculty, and administrator records and edit account details. Email addresses and roll numbers or staff IDs must be unique. An account keeps its assigned role when edited. Deactivating an account removes its sign-in access while preserving its history. Deactivating a faculty account also ends any open sessions that faculty user started and clears their codes. The signed-in administrator cannot deactivate their own account. [Account forms](../src/components/editors.jsx) · [User adapter](../src/adapters/local/localUserAdapter.js)
- **Profiles.** All three roles share one profile page. The account can edit its name, email, department or programme, and optionally replace its password. The page displays the role and roll number or staff ID as read-only account information. [Profile page](../src/pages/Profile.jsx)
- **Courses.** Faculty create courses assigned to themselves and manage the courses they own. Administrators choose the faculty assignment. The adapter normalizes course codes to uppercase and rejects a duplicate code-section pair. Any open attendance session must end before the course can be archived or reassigned. Archiving sets `active` to false and preserves prior sessions. [Course pages](../src/pages/faculty/FacultyCourses.jsx) · [Course adapter](../src/adapters/local/localCourseAdapter.js)
- **Enrollments.** The course must be active and the selected student must be active. The adapter rejects duplicate active enrollment. Removal sets `active` to false. Re-enrolling the same student in the same course reactivates the existing link and updates `enrolledAt`. Sessions that already opened keep their original roster snapshots. [Enrollment editor](../src/components/editors.jsx) · [Course adapter](../src/adapters/local/localCourseAdapter.js)

## QR attendance from start to finish

### Faculty starts a session

1. The faculty page lists active courses in that instructor's workspace. The form shows the number of eligible enrolled students for the selected course and sends the course ID and title to `sessionService.start`.
2. The adapter checks that the actor is active faculty, owns the active course, has no other open session, and has at least one active student with an active enrollment. It copies those student IDs to the new session.
3. The adapter generates a session ID, a start timestamp, and a code in the format `RC-XXXXX-XXXXX`. It uses browser cryptographic randomness and checks the new code against codes currently stored on sessions.
4. The adapter sets `expiresAt` to the current browser time plus 60 seconds and saves the session with `endedAt: null`. The page opens `/faculty/sessions/:id` and renders the code as a QR image and copyable text.

The QR contains the temporary session code as its payload. The course and session details come from the stored workspace when the student previews that code. The QR screen recalculates remaining time from `expiresAt` at 250 ms intervals. Code expiry prevents check-ins while the class session remains open. **Generate new QR code** replaces its token and deadline and preserves the session ID, roster, and existing check-ins. **End session** sets `endedAt` and clears the token. [Faculty session screens](../src/pages/faculty/FacultySessions.jsx) · [Local session adapter](../src/adapters/local/localSessionAdapter.js)

### Student previews and confirms

1. The student opens **Scan QR code**. Camera mode decodes the QR to a string. The manual form accepts the same string as a session code. Both call `attendanceService.preview(user, code)`.
2. The adapter trims the code and converts it to uppercase. It verifies the expected format, finds an open session with that code, checks the deadline, checks the student against the saved roster, and checks for a prior attendance record.
3. A valid preview shows the course code and title, session title, and start time. The student selects **Confirm attendance** to submit the code and method.
4. The confirmation repeats validation against the data read at write time. This handles a code that expires or is renewed between preview and confirmation. A success creates one record with ID `sessionId-studentId`, the check-in timestamp, and the method.
5. The student can follow the link to the new history detail. Workspace change events cause the faculty tab to reload and show the updated check-in count and roster.

```mermaid
sequenceDiagram
    actor F as Faculty tab
    participant S as Session service and local adapter
    participant W as Local workspace
    actor T as Student tab
    participant A as Attendance service and local adapter

    F->>S: Start session with course and title
    S->>W: Save roster snapshot and expiring token
    S-->>F: Return session ID and token
    F-->>T: Share QR image or session code
    T->>A: Preview code
    A->>W: Read session, roster, and existing check-ins
    A-->>T: Return session details
    T->>A: Confirm code and method
    A->>W: Revalidate and save one check-in
    W-->>F: Trigger refresh through storage event
    A-->>T: Return the saved attendance record
```

A student can see a successful check-in in their history while a session is still open. Someone who has yet to check in appears as **Pending** in the faculty roster. After closure, that roster shows **Absent** for snapshot members without a check-in. Students absent from the original snapshot are outside that session's attendance calculation. [Student scanner](../src/pages/student/Scanner.jsx) · [Attendance adapter](../src/adapters/local/localAttendanceAdapter.js) · [Roster and history calculations](../src/utils/attendance.js)

### Camera and manual entry

The scanner starts the camera only after the student selects **Enable camera**. It prefers a rear-facing camera and releases the stream after scanning, stopping, or leaving the scanner. The camera needs a secure origin such as localhost or HTTPS and browser permission. The app displays a message if permission is denied or the browser cannot start the scanner. The session-code form works in those cases.

Camera decoding only reads the payload. In Phase 1, the receiving tab must also have access to the workspace that issued that token. The simplest end-to-end demo is to sign in as faculty and student in two tabs on the same origin and copy the session code. A camera on a separate device can read an image, while attendance validation across devices requires shared server-side session data. [Scanner page](../src/pages/student/Scanner.jsx) · [QR library decoder](../src/browser/decoder.js) · [Browser decoder fallback](../src/browser/offline/decoder.js)

## Reports, analytics, and CSV exports

### How attendance is calculated

`attendanceView` builds lookups for courses and users, groups check-ins by session and student, and derives view data. This keeps stored records focused on durable facts. Percentages, warnings, roster statuses, and current enrollment totals are calculated on each workspace load.

| View | Numerator and denominator |
| --- | --- |
| One session | Recorded check-ins divided by the size of the saved session roster. Open rosters separately show remaining students as pending. |
| Faculty or institution-wide average | Total check-ins across the included completed sessions divided by total expected check-ins across those session rosters. A larger roster contributes more to the result. |
| Student attendance | Completed sessions in which that student was on the roster, plus any active session they already checked into. A completed session without a check-in counts as absent. A pending open session stays out of the rate. |
| Student course attendance | The same personal history calculation filtered to one course. |
| Weekly chart point | Check-ins and expected check-ins summed over completed sessions that started within that week. |

The calculation multiplies the ratio by 100 and rounds to one decimal place. A zero denominator produces `null`, shown as a dash. The low-attendance check uses rates strictly below 75%, and the faculty low-attendance list is built from current active enrollments. Students can still review historical courses and records after an enrollment becomes inactive. [Attendance calculations](../src/utils/attendance.js) · [Student views](../src/pages/student/StudentPages.jsx) · [Faculty analytics](../src/pages/faculty/FacultyReports.jsx)

The trend groups sessions into Monday-to-Sunday weeks using the browser's local calendar and includes the current week. The 4-, 6-, and 8-week selector changes the chart buckets. Course selection changes the sessions passed in. The average above the graph summarizes all completed sessions supplied to the panel for the current course selection. A week with no eligible sessions has no plotted attendance value. The admin system overview uses the same trend component and shows figures per course. [Trend panel](../src/components/attendance.jsx) · [Date bucketing](../src/utils/attendance.js) · [Admin system overview](../src/pages/admin/AdminPages.jsx)

### What a CSV contains

Faculty can export the currently filtered rows from three views.

| View | Output |
| --- | --- |
| Attendance records | `rollcall-attendance-sessions.csv` with course, session, date, time, present count, roster size, rate, and session status. |
| Session roster | A file named using the course code and session ID prefix, with student names, roll numbers, statuses, check-in times, and methods. |
| Attendance analytics | `rollcall-student-attendance.csv` with student names, roll numbers, present counts, eligible session totals, and rates. |

`reportService` wraps values in quotes, doubles embedded quotes, and prefixes values that could be interpreted as formulas with an apostrophe. It adds a UTF-8 byte-order mark and uses CRLF row separators. The browser creates the download from a Blob and releases its temporary URL after starting the download. [CSV implementation](../src/services/reportService.js)

## Browser integrations and UI behavior

The app uses React, React Router DOM, Vite, JavaScript, and CSS. Vite aliases let pages reference a purpose-specific module while the current installation selects a library or a built-in fallback. This is independent of the `LOCAL` and `AWS` data provider setting.

| Interface | Library when installed | Built-in fallback |
| --- | --- | --- |
| `rollcall-icons` | Lucide React | Local SVG icon components. |
| `rollcall-chart` | Recharts | SVG trend lines and grid plus HTML markers, labels, and tooltips. |
| `rollcall-qr` | `qrcode.react` | Bundled QR encoder and HTML canvas rendering. |
| `rollcall-decoder` | `qr-scanner` | Browser `BarcodeDetector` and `getUserMedia()` when QR detection is available. |

The chart paths share the same computed weekly points. Recharts manages tick density and chart sizing. In the fallback, the date labels sit in a separate grid row below the plot and align with the point positions. Focus or hover exposes the selected value, with horizontal bounds and vertical placement calculated to keep the tooltip in the plot. The bundled QR encoder's notice is included with the public static files. [Vite aliases](../vite.config.js) · [Recharts implementation](../src/browser/AttendanceChart.jsx) · [Fallback chart](../src/browser/offline/AttendanceChart.jsx) · [Workspace styles](../src/styles/workspace.css) · [Third-party notices](../public/third-party-licenses.txt)

Shared components handle branding, labels, buttons, tables, status badges, empty states, and error messages. Course and account forms use the same field patterns and native modal dialogs. Attendance status has a text label in addition to its color. Tables can scroll horizontally on narrow screens, the dashboard sidebar becomes a drawer, and the alert and toast components expose feedback to assistive technology. [UI components](../src/components/ui.jsx) · [Editors](../src/components/editors.jsx) · [Base styles](../src/styles/base.css) · [Dashboard layout](../src/layouts/DashboardLayout.jsx)

## Deploy Rollcall on Amazon EC2 from VS Code

Amazon EC2 is the Linux server that hosts this deployment. Build the project on your Windows computer using VS Code, use SSH to connect to EC2, and let Nginx serve the built application. The build includes the public pages, all three role workspaces, QR attendance, charts, and CSV exports. Keep `VITE_DATA_PROVIDER=LOCAL` so the current demo can run with its browser-based login and attendance data. The [AWS backend plan](#how-an-aws-backend-would-connect) covers the additional work for shared accounts and attendance across devices.

### 1. Check costs and launch the server

1. In **Billing and Cost Management**, check your AWS account plan, Free Tier eligibility, remaining credits, and their expiration dates. Check the EC2 instance type, EBS storage, and public IPv4 costs in your chosen region. A **Zero spend budget** or a small budget with email alerts can help you track costs. Charges on a paid plan can continue after a budget alert.
2. In **EC2 → Instances → Launch instances**, name the server `rollcall-demo` and choose **Ubuntu Server 24.04 LTS**, 64-bit x86, as the image. Pick a small instance type that your AWS console identifies as eligible for your account's allowance or credits. Check the launch estimate and keep only the storage you need for the demo.
3. Create an SSH key pair and download the `.pem` file. Save it as `rollcall-ec2.pem` in your Windows user's `.ssh` folder, outside the project. Treat the key as private and keep it in a file readable only by your Windows account.
4. Use a public subnet with an internet gateway. Enable an auto-assigned public IPv4 address for SSH, and confirm the VPC has DNS hostnames enabled so EC2 assigns a public hostname. For the instance security group, allow inbound **SSH (TCP 22)** from **My IP**. The public HTTPS option below adds a separate HTTP origin rule.
5. Once the instance is running and passes its status checks, copy its **Public IPv4 DNS** name from the EC2 console. An auto-assigned public address can change after a stop and start. Update the hostname in your SSH config and any CloudFront origin that uses it if that happens.

[AWS Free Tier](https://aws.amazon.com/free/) · [EC2 launch guide](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html) · [EC2 pricing](https://aws.amazon.com/ec2/pricing/on-demand/) · [EBS pricing](https://aws.amazon.com/ebs/pricing/) · [Public IPv4 pricing](https://aws.amazon.com/vpc/pricing/) · [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create.html)

### 2. Connect to EC2 with VS Code Remote SSH

Install the Microsoft **Remote - SSH** extension in VS Code and make sure Windows **OpenSSH Client** is available. In the Command Palette, run **Remote-SSH: Open SSH Configuration File** and open your Windows user's `.ssh/config`. Add this entry and replace `YOUR_EC2_PUBLIC_DNS` with the hostname copied from EC2.

```ssh-config
Host rollcall-ec2
    HostName YOUR_EC2_PUBLIC_DNS
    User ubuntu
    IdentityFile ~/.ssh/rollcall-ec2.pem
    IdentitiesOnly yes
```

Test it in a **local** VS Code PowerShell terminal.

```powershell
ssh rollcall-ec2
```

Compare the SSH fingerprint with the one in the instance's EC2 system log before accepting the first connection. Type `exit` to return to Windows. In the Command Palette, choose **Remote-SSH: Connect to Host**, select `rollcall-ec2`, and choose **Linux** if VS Code asks for the platform. In the remote window, open `/home/ubuntu` and start a terminal. Keep your local VS Code window open for building and uploading. Commands in the remote window run on Ubuntu, while commands in the local window run on Windows. [VS Code Remote SSH](https://code.visualstudio.com/docs/remote/ssh) · [Connecting to EC2 with SSH](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-ssh.html)

### 3. Build and upload the application

Open the project folder in the **local** VS Code window. Use its PowerShell terminal with Node.js 20 or newer and npm installed.

```powershell
npm.cmd install
if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
$env:VITE_DATA_PROVIDER = 'LOCAL'
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Rollcall build failed.' }
npm.cmd run preview
```

Open the preview address printed by Vite and check that you can sign in. Stop the preview with **Ctrl+C**. Archive the contents of `dist/`, with `index.html` and `assets/` at the archive root, and upload the archive to the EC2 user's home directory.

```powershell
tar.exe -czf .\rollcall-dist.tar.gz -C .\dist .
tar.exe -tzf .\rollcall-dist.tar.gz
scp .\rollcall-dist.tar.gz rollcall-ec2:/home/ubuntu/rollcall-dist.tar.gz
```

`scp` uses the same SSH key and host alias as VS Code. Keep the archive local to your deployment workflow. The server receives the compiled application, and Nginx serves it directly. [Project scripts](../package.json) · [Local setup](../README.md#run-locally)

### 4. Configure Nginx on the server

Run the following in the **remote** VS Code terminal. Install Nginx, unpack the build into a new release directory, and point Nginx's web root at it after checking the archive. Run these lines in the same terminal so the `release` variable stays available.

```bash
sudo apt update
sudo apt install -y nginx
sudo install -d -m 0755 /var/www/rollcall/releases
release="$(sudo mktemp -d /var/www/rollcall/releases/release-XXXXXXXX)"
sudo tar --no-same-owner -xzf "$HOME/rollcall-dist.tar.gz" -C "$release" &&
  sudo chmod -R a+rX "$release" &&
  sudo test -s "$release/index.html" &&
  sudo test -d "$release/assets" &&
  sudo ln -sfn "$release" /var/www/rollcall/current
```

Set up the Nginx site on this dedicated Ubuntu instance. The fallback sends routes such as `/faculty/analytics` to React Router. Missing files under `/assets/` return a file error, which helps distinguish an incomplete upload from a routing problem.

```bash
sudo tee /etc/nginx/sites-available/rollcall >/dev/null <<'NGINX'
server {
    listen 80 default_server;
    server_name _;
    root /var/www/rollcall/current;
    index index.html;

    location /assets/ {
        try_files $uri =404;
    }

    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
NGINX

sudo ln -sfn /etc/nginx/sites-available/rollcall /etc/nginx/sites-enabled/rollcall
if [ -L /etc/nginx/sites-enabled/default ]; then
    sudo unlink /etc/nginx/sites-enabled/default
fi
sudo nginx -t &&
  sudo systemctl enable --now nginx &&
  sudo systemctl reload nginx
```

Verify that Nginx responds on the server. Both requests should return HTTP 200.

```bash
curl -fsSI http://127.0.0.1/
curl -fsSI http://127.0.0.1/faculty/analytics
```

Nginx stays available when you close VS Code and starts automatically when the instance boots. [Nginx route fallback reference](https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files)

### 5. Open the full demo in a secure browser context

Rollcall uses secure-context browser APIs for new record IDs, camera access, and copying session codes. A browser treats localhost as a trustworthy origin. Use either the private tunnel or the public HTTPS option for a full test.

**Private test on your computer.** In a separate **local** PowerShell terminal, run the following command and leave it open.

```powershell
ssh -N -L 127.0.0.1:8080:127.0.0.1:80 rollcall-ec2
```

Open [http://localhost:8080](http://localhost:8080). The browser connects to the local SSH port, and SSH forwards the request to Nginx on EC2. In VS Code you can also forward remote port `80` from the **Ports** panel and open the local address it displays. This path uses only the SSH security group rule. [VS Code port forwarding](https://code.visualstudio.com/docs/remote/ssh#_forwarding-a-port-on-your-remote-host)

**Public HTTPS link for a class submission.** If your AWS account supports CloudFront, create a distribution using the EC2 public DNS name as a **custom origin**. Use **HTTP only** on origin port `80` for this static Nginx origin and **Redirect HTTP to HTTPS** for viewers. Add an inbound HTTP rule for TCP `80` to the instance security group with the AWS-managed prefix list `com.amazonaws.global.cloudfront.origin-facing` as its source. Verify the prefix list is available in your region and fits the security group's rule quota. Keep SSH scoped to your own IP.

Use the default `cloudfront.net` domain. Nginx handles the React route fallback, so use the normal default behavior with a cache policy such as **CachingDisabled** for the class demo. Open the HTTPS URL after the distribution deploys. Review the distribution's pricing plan or credits before creating it. CloudFront provides HTTPS to the browser, and the distribution retrieves the static build from EC2. [CloudFront custom origins](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistS3AndCustomOrigins.html) · [Restricting EC2 origin traffic](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/LocationsOfEdgeServers.html) · [CloudFront pricing](https://aws.amazon.com/cloudfront/pricing/)

### 6. Test, update, and troubleshoot the deployment

1. Open the deployed address, sign in as each role, and refresh `/faculty/analytics` or another deep link. If the dashboard loads, test a chart range and a CSV export.
2. Open the same hosted address in two tabs of the same browser profile. Sign in as faculty and student, start a session, copy or scan its code, and confirm the check-in. End the session and verify the roster. A camera still needs permission and browser support. Different addresses, ports, browser profiles, or devices have separate demo records. [Two-tab check-in instructions](../README.md#try-a-qr-check-in)
3. To publish changes, rebuild and upload in the local window, then repeat the release extraction and link switch in the remote window. Keep the previous release directory if you want a rollback. Point `/var/www/rollcall/current` back to that directory to restore it.

| Symptom | What to check |
| --- | --- |
| SSH times out | Check that EC2 is running, its current public hostname is correct, and TCP 22 is allowed from your current public IP. |
| SSH says `Permission denied (publickey)` | Check the `ubuntu` username, the private key selected at launch, and its Windows file permissions. |
| Nginx shows its welcome page | Check the `rollcall` site symlink, the active web-root symlink, and the output of `sudo nginx -t`. |
| Refreshing a dashboard path returns 404 | Check the `try_files` fallback and reload Nginx after editing the site configuration. |
| Assets are missing or the page is blank | Check that the release contains `index.html` and `assets/` at the same level. Inspect the browser's Network tab and `sudo tail -n 50 /var/log/nginx/error.log`. |
| New records or scanner actions fail on an HTTP EC2 address | Open the HTTPS CloudFront address or the localhost address through SSH forwarding, then check the browser's camera permission. |
| CloudFront cannot reach EC2 | Check the EC2 origin hostname, inbound TCP 80 source, and Nginx status on the server. |

When the demo is finished, review your AWS usage. For permanent cleanup, disable and delete the CloudFront distribution if you created one, then terminate the EC2 instance and check for any retained EBS volumes, snapshots, or allocated public IPs. Stopping an instance keeps its attached storage. [EC2 instance termination](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html)

## How an AWS backend would connect

### Planned connection

The current AWS adapter files define the supported method names and return a Phase 2 configuration error when called. Selecting `AWS` starts using those adapters and requires their implementation to run the app against a real backend. The plan keeps the existing React routes and form calls while changing how identity, records, and updates are provided. The diagram below shows S3 as the frontend origin in the Phase 2 plan. The EC2 deployment can also continue serving the frontend, with Nginx as the CloudFront origin and the browser calling the same backend API. [AWS adapter files](../src/adapters/aws) · [Phase 2 AWS guide](aws-integration.md)

```mermaid
flowchart LR
    Browser["Browser running Rollcall"]
    CDN["CloudFront"]
    Site[("S3 frontend build")]
    Identity["Amazon Cognito"]
    Gateway["API Gateway"]
    Compute["Lambda"]
    Database[("DynamoDB")]

    Browser -->|"Load app and static assets over HTTPS"| CDN
    CDN -->|"Fetch build files"| Site
    Browser -->|"Sign in and recover account"| Identity
    Browser -->|"Send JSON and an access token"| Gateway
    Gateway -->|"Invoke verified requests"| Compute
    Compute -->|"Read and write attendance records"| Database
```

| AWS service | What it would provide |
| --- | --- |
| Cognito | Sign-in, token issuance, account recovery, and role claims or groups. `awsAuthAdapter` would map the signed-in identity to the existing account model. |
| API Gateway | HTTPS API entry point and authentication integration. The frontend's AWS adapters would translate service calls into API requests. |
| Lambda | Server-side action handlers for directory changes, sessions, QR preview and confirmation, and attendance queries. Each handler would check verified identity and resource permissions. |
| DynamoDB | Shared storage for users, courses, enrollments, sessions, and check-ins. Students and faculty can then use different devices against the same records. |
| S3 and CloudFront | Hosting and delivery of the static Vite build over HTTPS. Direct URLs such as `/faculty/analytics` would need an appropriate single-page application fallback. |

### Example API mapping for Phase 2

These are illustrative routes for implementing the existing service interface. In the current app the calls go directly to JavaScript adapters in the browser.

| UI action or service method | Example future request | Expected response |
| --- | --- | --- |
| Load visible courses | `GET /courses` | Courses the verified account is allowed to see. |
| Open a session | `POST /sessions` with `courseId` and `title` | New session ID, timestamps, and faculty QR token. |
| Generate a fresh code | `POST /sessions/{id}/renew` | Existing session with the replacement token and deadline. |
| Preview a code | `POST /attendance/preview` with `code` | Session details and expiry for an eligible student. |
| Confirm attendance | `POST /attendance/confirm` with `code` and `method` | The saved attendance record. |
| End attendance | `POST /sessions/{id}/end` | Completed session with its end time. |

For example, the future attendance endpoint would receive the check-in request below with an authentication token on the request. The service would obtain `studentId` from verified identity and use server time to check the code. Its write would enforce one record per session and student so repeated or simultaneous requests cannot create extra attendance entries.

```json
{
  "code": "RC-7FJZT-8KMNP",
  "method": "manual"
}
```

The server would keep an authoritative roster snapshot, enforce role and course permissions on each read and write, and check active status, code validity, expiry, roster membership, and duplication before accepting a check-in. Expiry needs to be enforced at request time even if DynamoDB TTL is used later to remove old entries. Attendance errors should be mapped to messages the existing forms can display. A polling or subscription implementation would replace browser storage events for updates across devices. The UI's post-mutation refresh already gives the initiating device a way to reload the data. [AWS validation and refresh plan](aws-integration.md#aws-implementation)

### Configuration for the future integration

| Variable | Meaning |
| --- | --- |
| `VITE_DATA_PROVIDER` | `LOCAL` for the browser demo. Set `AWS` after implementing the AWS adapters and configuring the services. |
| `VITE_AWS_REGION` | Region for the AWS resources. |
| `VITE_COGNITO_USER_POOL_ID` | User pool identifier for authentication. |
| `VITE_COGNITO_CLIENT_ID` | Public application client identifier. |
| `VITE_ATTENDANCE_API_URL` | Base URL for the future attendance API. |

The names are listed in `.env.example` and read by the app and cloud config modules. Vite exposes `VITE_*` values to frontend code. Keep private credentials and secrets with the deployed backend. [Environment template](../.env.example) · [App configuration](../src/config/appConfig.js) · [Cloud configuration](../src/config/cloudConfig.js)

## Running and verifying the project

From the project directory with Node.js 20 or newer and npm installed, run the following commands.

```sh
npm install
npm run dev
```

Open the address printed by Vite, usually `http://localhost:5173`. The sign-in page can fill the demo credentials for each role.

| Role | Demo email | Demo password |
| --- | --- | --- |
| Faculty | faculty@demo.com | faculty123 |
| Student | student@demo.com | student123 |
| Administrator | admin@demo.com | admin123 |

For a complete demo, sign in as faculty and open a session for **UCS531 Cloud Computing**. Sign in as the student in a second tab with the same host and port. Copy the session code, preview it in the student scanner, and confirm. In the faculty tab, verify the check-in count and close the session. Open **Attendance records** to see the final roster and export it. Log in as administrator to review the attendance and session in **System overview**. [Setup and demo instructions](../README.md)

| Command | Result |
| --- | --- |
| `npm run dev` | Runs the Vite development server and serves the React application. |
| `npm run build` | Bundles the frontend and writes the generated static assets to `dist/`. |
| `npm run preview` | Serves the built site locally after a build. |
| `npm test` | Runs the Node.js service tests using in-memory browser storage and a simulated lock queue. |

The test suite checks all three logins and invalid credentials, sign-out, QR expiry and renewal, a duplicate check-in race, roster status after closure, enrollment management and access restrictions, one-time password resets, and CSV serialization. The checks call the same service methods used by the pages. Physical camera behavior and responsive rendering can be exercised in a browser using the demo workflow above. [Package scripts](../package.json) · [Service test suite](../test/workspace.test.js)

## Where to change things

| Change | Files to start with |
| --- | --- |
| Add a page or change who can open it | [Route definitions](../src/routes/AppRoutes.jsx) and [dashboard navigation](../src/layouts/DashboardLayout.jsx). |
| Change the login or password-reset experience | [Authentication pages](../src/pages/public/AuthPages.jsx), [app provider](../src/context/AppContext.jsx), and [local auth adapter](../src/adapters/local/localAuthAdapter.js). |
| Change the QR lifetime or low-attendance threshold | [Application settings](../src/config/appConfig.js). Session enforcement lives in the [session adapter](../src/adapters/local/localSessionAdapter.js) and [attendance adapter](../src/adapters/local/localAttendanceAdapter.js). |
| Change chart layout or attendance math | [Shared trend panel](../src/components/attendance.jsx), [workspace styles](../src/styles/workspace.css), and [attendance calculations](../src/utils/attendance.js). |
| Change course, account, or enrollment rules | [Local adapters](../src/adapters/local) and [shared editors](../src/components/editors.jsx). |
| Change demo accounts or example attendance | [Mock data](../src/data/mockData.js). Seed edits take effect the next time an empty workspace is initialized. |
| Change a CSV's columns or formatting | [Report service](../src/services/reportService.js). |
| Connect hosted authentication and data | [AWS adapter modules](../src/adapters/aws), [provider selection](../src/services/provider.js), and the [Phase 2 AWS guide](aws-integration.md). |
