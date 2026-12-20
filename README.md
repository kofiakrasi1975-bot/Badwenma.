# Badwenma — Firebase-ready starter

## What's included
- `index.html` — the Badwenma interface.
- `firebase.js` — initialized with the Firebase web app configuration you supplied; exports Authentication, Firestore, and Storage instances.
- `package.json` — includes the Firebase SDK and Vite.

## Run locally
1. Install Node.js (which includes npm).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL Vite prints.

## Important
The Firebase connection is initialized, but the existing interface's sign-in, exam-sheet uploads, slide uploads, scanning, and quiz generation are not yet connected to live Firebase operations. Those features need to be wired up separately.

The Firebase web configuration is designed to be included in client-side code. Do not add a Firebase service-account JSON file, private key, or Admin SDK credentials to this project or a public GitHub repository. Also configure Firebase Authentication, Firestore, and Storage in the Firebase console and set appropriate security rules before using real learner data.
