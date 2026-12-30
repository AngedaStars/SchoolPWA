<p align="center"><img src="docs/icon-192.png" alt="Angeda Stars crest" width="88" height="88"></p>

# Angeda Stars Nursery & Primary School

**School portal · Nakawuka, Wakiso · [GitHub Pages](https://angedastars.github.io/SchoolPWA/)**

Teachers, families and school staff use the portal for attendance, academic records, fees, school notices and events. Each person signs in with an individual school account. Access depends on their role and the classes or children linked to them.

The browser app runs from the `docs` folder. It connects to the school’s existing Supabase project and needs an internet connection. The browser app needs no build step or package installation. Account memory and quick sign-in depend on the matching school service release.

## Publish the portal

This repository is public. Only **`docs/`** is published as the website. Use a dedicated, school-approved HTTPS address for real records. Keep private configuration, backups and school records outside this repository.

| Deployment setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework | None |
| Root directory | Repository root |
| Build command | None, or `exit 0` if required |
| Published directory | `docs` |
| Environment variables | None |
| Start page | `index.html` |

For [Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/), grant access to this repository only and select the [static site settings](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) above. The [headers file](https://developers.cloudflare.com/pages/configuration/headers/) is in `docs/_headers`. Check that the production host applies the headers and serves `sw.js` as JavaScript and `app.webmanifest` as a web manifest.

The hosted sign-in page and the two campus photographs can be public even when the repository is private. Confirm approval before publishing. The app uses a Supabase publishable key. Never put a server key, password, database dump, login sheet, backup or pupil file in the repository.

### Automatic updates

GitHub Pages publishes the `docs` folder from `main` over HTTPS. Run the checks below before pushing. After a push, open [Actions](https://github.com/AngedaStars/SchoolPWA/actions) and check that the Pages deployment succeeded for the expected commit. To roll back, revert the release commit and push the revert to `main`. This publishes the browser app only. Database and server changes require a separate release.

Installed browsers check for the latest page at launch. When the portal remains open, it checks for a new service worker while visible and online. A new version can refresh an untouched sign-in screen. Finish and save any work before reopening the app if an update arrives while you are signed in.

Use **Need help? → Check connection** to test the GitHub Pages site without signing in. [GitHub advises against using Pages for password transactions](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). Use the school’s production host for sign-in and school records. Each web address has its own installation and notification permissions.

## Keep data use low

- Returning to the dashboard or Communications checks for changes at most once a minute while online. Open forms and searches are left alone. To refresh immediately, select **Settings → Refresh records** in the open session. Reloading the browser ends the session and requires a fresh sign-in.
- The portal leaves portraits out of the initial register download. Open a record and select **Show photo** when you need to see one. The browser reduces the size of new portraits before upload.
- The web host serves campus images, the crest, icons and the typeface. Keep these assets in `docs` so the portal can load them directly.
- A full export can transfer substantially more data than a normal refresh. Only take a backup when needed under the school’s backup policy. Store it securely outside the repository.

## School accounts

1. On the approved production host, open **Need help? → Check connection**, then sign in and check the school profile, term and classes. You can add an authenticator under **Settings → Two-step verification**. The session ends after 20 minutes of inactivity. Always sign out on a shared device.
2. Verify the member’s identity, email ownership and access to the requested records. Within 30 minutes of signing in, the administrator can open **Settings → Manage access → Create member**. For an existing confirmed sign-in, use **Grant access**. A register entry alone does not provide access.
3. Check the role, classes, subjects and linked children. Select **Review access**. For a new sign-in, choose **Generate a unique password automatically** or **Choose a password myself**. Give the member their password privately while the result is visible. It cannot be retrieved later.
4. Members can choose **Settings → Change password** at any time. Replace temporary passwords promptly. The app requires at least six characters for teachers and pupils and twelve for other roles. [Supabase password rules](https://supabase.com/docs/guides/auth/password-security) may require more.
5. After checking identity, an administrator can select **Reset password** beside an eligible active account in **Manage access**. This ends previous school sessions and disconnects the member’s phone alerts. Two-step verification stays in place. Contact the project owner for lost authenticators or administrator and director recovery.

### Member sign-in

Students sign in with the student ID on their linked record and their password. An administrator can check the ID under **Students**. If the ID changes, give the student the new ID before they sign in again. Staff and parents can use their school sign-in ID, registered phone number or existing email with their usual password.

Two-step verification is optional by default for every role. A code is required once you have enabled it or if the school specifically requires it for your account. During setup, enter the long private key in your authenticator app. In the portal, type or paste the current six-digit code from that app. Spaces and hyphens are accepted. Keep your setup key private. To stop using a voluntary authenticator, sign in, select **Settings → Two-step verification → Turn off**, and verify with the next code from your app. Sign in again with your password. If you lose the authenticator, ask the school office for identity-checked recovery.

In **Settings → Manage access**, an administrator can look up an ID and use **Sign-in details** to change it or register a phone number. Verify the number belongs to one person. Leave shared numbers blank and clear old numbers when they change. The portal accepts local Ugandan and international formats. A contact number on a school record does not automatically become a sign-in number.

When creating an adult account, leave the ID blank to assign one automatically. Give the member their ID privately. An account still needs its own confirmed email for Supabase Auth. Keep the sign-in service, its private database and credentials outside this repository.

The portal has no public registration form. Review [Supabase sign-up settings](https://supabase.com/docs/guides/auth/general-configuration) separately and keep email confirmation enabled. If using email recovery outside the portal, verify [email delivery](https://supabase.com/docs/guides/auth/auth-smtp) and [approved redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls).

### Teaching assignments and reports

Under **Settings → Manage access**, select the teacher, choose each class and tick the subjects taught in that class. Without a selected subject, the teacher cannot enter marks. Teaching assignments do not automatically include new subjects.

For class teacher printing, use one active teaching record in **Teachers & staff** with the same verified email as the account. In **Classes**, choose that staff member as **Class teacher**. The account must also have access to that class. Confirm the assignment before sharing access. Duplicate email matches disable teacher printing until corrected.

**Academics → Report cards** opens the selected pupil’s full card. Teachers can see cards for pupils in their assigned classes. Only the assigned class teacher gets the teacher print action, which checks the assignment again. Existing school leadership and family permissions still apply. The school crest appears behind printed documents. For official reports choose **Settings → Data management → Show official register only** before printing on A4.

### Using Academics

- **Marks → Enter marks** uses the current school term. Choose a class, stream, subject and set. Search by name or ID. Switching the set or search keeps edits in the sheet. Select **Save marks** to save all edited learners. Leave missing marks blank. A zero counts as a score.
- **Marks → View marks**, **Missing marks** and **Subject marksheet** show saved scores and gaps. Select a period, individual assessment, midterm average or final average. Use **Performance** to compare subject means, grades, streams, divisions and trends. The historic view shows learners with saved results. Teacher analysis covers assigned subjects.
- Use **Classes** or **Teaching → Class teachers** to assign a teacher and group streams. For example, give Primary 5 East and Primary 5 West the same class level of Primary 5 and separate stream names. Class names remain unique. Use **All streams** for comparisons.
- **Marks → Considered sets** shows the three school exams. Enter Assessment One, Assessment Two and End of Term out of 100. Midterm uses the first two marks. The final report averages all three equally and rounds each subject once to one decimal place. The report total adds those displayed averages. The overall percentage divides that total by the subject count. Incomplete results stay pending. An older combined CA remains visible in mark entry for reference. Fill both assessment fields from the original registers. Terms with explicitly saved older rules retain their calculation.
- **Grading rules** uses the school report scale, beginning with D1 at 80 and D2 at 75. Division analysis applies only to four complete subjects. The administrator or director must enter four increasing maximum aggregates and an approval reference to enable it. Ranking stays separate.
- Under **Report cards**, choose **End of term**, **Midterm** or **Report comments**. Class teachers and leaders can record comments. The headteacher, administrator or director can enter the headteacher comment. Choose **Dates** to add term dates for the current session. Enter a pay code and LIN in the student record if available. Print one learner or a class after reviewing the results.
- Under **Nursery**, choose **Assessment** to record observations by learning area, **Evaluation** to enter overall comments or **Nursery reports** to print. Define the learning areas in each class's subjects and assign these to teachers. The descriptive levels are Emerging, Developing, Secure and Extending. Unassessed areas can remain blank. These levels do not affect primary grades or ranks.

### Personal passkeys and attendance

1. Set up a fingerprint, face or screen lock on a personal device. Sign in with your school password. Within ten minutes, choose **Fingerprint & face sign-in** in your account menu, or open **Settings → Set up or manage passkeys**. Select **This device**, name it, confirm only you can unlock it, then choose **Register passkey**. Follow the prompt. Other passkey options can be used where supported. Keep your password for recovery. To remove a lost device, open the same menu and choose **Remove** beside its name.
2. Choose **Sign in with a passkey** in a compatible browser. The device or passkey provider verifies a face, fingerprint or screen lock. The school service stores the public credential, its name and usage information. It receives no face or fingerprint scan. An enabled authenticator still applies. Passkeys are specific to the site address.
3. On today's class or staff register, select **Open check-in**. Show the eight-character code only in the room. Each learner or staff member signs in on their own device, chooses **Check in** on Home and verifies their own passkey. The code expires in five minutes. Opening a new code replaces the previous one. A different authorised staff member must open the register for your own check-in. Staff need one active staff record matching the verified account email.
4. Refresh the register and check physical attendance. The code and passkey verify the account, not physical presence. Existing marks are preserved. Record late arrivals, corrections and attendance for people without devices manually. Never pass a shared fingerprint scanner around a class for passkey registration.

## School review and approval

Public applications are available from **Apply for admission**. In the school profile, set **Online admissions** to **Paused** to stop intake. Review guardian details, supporting documents and class placement in **Students → Applications** before admitting a pupil. A submission creates a pending application only. The form shows the names of real classes. Check that these names do not contain personal information. Keep real submissions on an approved production origin.

We recommend two-step verification for anyone who can access confidential records. In **Manage access**, leave **Require an authenticator for this account** unchecked for optional setup. Clearing the checkbox keeps an already verified authenticator active. Verify the project owner's recovery arrangements before rolling out staff access. Never share an account to complete an approval.

- A different director reviews fee relief and reversals. If only one director is available, an administrator or bursar should submit requests.
- Payroll needs a preparer, an independent director and a separate paying bursar. A purchase needs four distinct people to request, approve, receive and record payment. Verify approved rates and opening balances independently. The portal records payments already made.
- **Academics → Syllabus** tracks targets against completed lesson plans. Configure assessment types and grading before marks are recorded. Rankings start off. Only an administrator or director can enable them with an approval reference.
- **Director’s overview** displays filtered school totals. Compare the results with the registers and export to Excel, CSV or print. The overview uses the official register only.
- Review guardian links before posting to the family inbox. SMS and email are drafts. Send urgent messages using the school's established emergency procedure as well.

This release depends on the matching private database changes and admissions service. A change of host requires updating and testing allowed origins in the school services, installation links and phone subscriptions. Follow [GitHub's security guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) before handling passwords or pupil information.

## Phone alerts

Install the app from the approved HTTPS address and open it from its icon. On iPhone or iPad, use Safari → Share → Add to Home Screen on iOS or iPadOS 16.4 or later. On each personal device, sign in and choose **Settings → Phone alerts → Enable phone alerts**, then allow notifications. Closing the app or an idle timeout leaves alerts on. To disconnect a device, turn alerts off or sign out manually while online.

An administrator can open **Communications → Noticeboard**, choose a group and audience, then save a notice. To alert phones, open the saved notice, review the recipients and choose **Send phone alert → Send now**. The lock screen shows a general message. Members open the noticeboard to read the announcement.

Choose **Check delivery** to read the latest counts without sending another alert. Acceptance by a provider does not tell you whether someone saw a notification. Delivery depends on connectivity, browser support and phone settings. Providers can retain an accepted alert for up to three days while a device is offline. If attempts remain queued or failed, retry the same notice later. The service skips subscriptions already accepted for that revision. Verify delivery on real devices before relying on this channel.

## Test accounts

**Settings → Manage access** lists all school users. To remove an individual from the initial group of 10 learners, 5 parents and 5 teachers, sign in as administrator and choose **Delete user**. Review the linked records and type `DELETE` to confirm. Use **Suspend access** instead to block sign-in temporarily. Access changes need a sign-in within the past 30 minutes.

Deleting a learner removes their results, attendance and linked entries. Siblings keep their marks. A parent without any remaining children is suspended. Removing a parent leaves student records and their separately recorded emergency contacts in place. Removing a teacher unassigns classes and clears the associated timetable entries. Classes and results are retained. Deletion ends school access and leaves the underlying authentication identity and audit history in place.

For the initial accounts, use **Academics → Report cards** or **Performance** and select Primary 1 to Primary 5, Term 3 of 2026. Their generated marks are available to administrators and directors, plus linked accounts within their permissions. These logins remain isolated from the official register. For notifications, choose **Restricted register only** to reach this group. The official backup, director’s overview and school finance totals exclude their data.

## Angeda StarBot

Choose the star in the bottom-right corner on the welcome page or inside your account. Ask about admission, sign-in, report cards or a study topic. For example, ask “How is a final average calculated?” and follow up with “72, 84 and 90”. Keep personal and school records out of chat.

- **Chat settings** lets you choose brief replies or steps, clear the conversation and manage optional account memory. When enabled, the school stores a reply preference and up to six recent topic labels. Choose **Forget topics and turn off** to erase them and clear the chat. Signing out, switching accounts or leaving the page clears the local conversation.
- The guide loads on demand. It learns to match questions to curated public examples in **docs/assistant.js**. Update those examples and the reviewed answers together when school guidance changes. New topic IDs must be allowed by the private preferences service. Never include personal records in the guide or tests.
- The guide, calculator and built-in study examples work without AI. For wider questions, open **Chat settings → Free AI on this device** and select **Compact** (about 274 MB) or **Plus** (about 494 MB). Use Wi-Fi if possible. Each browser stores its own files. Use **Remove downloads** to clear them. If the browser removes them, you can download again.
- These optional models use the device CPU through WebAssembly. They need a compatible modern browser and enough memory and storage. Older devices can still use the guide. The built-in browser language model is also available on supported devices. No subscription or paid AI service is required. Answers can be inaccurate, especially for complex questions or recent events.
- Questions and replies stay in the browser. Only general questions and up to three recent general exchanges go to the local model. It has no access to school records. Downloading files contacts jsDelivr and Hugging Face, which receive ordinary connection information. The downloader accepts fixed file commands only. The model runs in a separate sandbox with external network connections blocked. Keep the pinned file sizes, hashes and licence notices up to date when changing model files. Run the offline checks and verify installation and a general question on representative devices before a wider rollout.

## Maintaining the release

The school’s Supabase service handles sign-in, school records, permissions and phone alerts. Keep server code and credentials outside this browser repository. The sign-in page starts fetching the school workspace when you use the sign-in form. The service worker reuses versioned public files from the browser cache, handles generic alerts and opens the noticeboard. It does not cache authentication responses or school records.

When updating a GitHub repository manually, keep `docs` and `tools` at the top level alongside this README, `.gitignore` and `.gitattributes`. Review the changed files before committing. Keep the file names and capitalisation unchanged.

Maintainers can use Node.js 20 or later for the following offline checks. Run them from the repository root after editing assets. No dependencies are required.

```sh
node tools/refresh-assets.cjs
node --check docs/app.js
node --check docs/modules.js
node --check docs/assistant.js
node --check docs/sw.js
node tools/check-loading.cjs
node tools/check-directory.cjs
node tools/check-signin.cjs
node tools/check-passkeys.cjs
node tools/check-biometric.cjs
node tools/check-assistant.cjs
node tools/check-learning.cjs
node tools/check-quick.cjs
node tools/check-privacy.cjs
node tools/check-portable.cjs
node tools/check-exams.cjs
node tools/check-three-sets.cjs
node tools/check-reports.cjs
node tools/check-pages.cjs docs
```

Commit the updated integrity hashes, stylesheet and worker version with the source changes. Check the published address and refresh an existing installation. Review [third-party licence notices](docs/licenses.txt) before distributing a copy.
