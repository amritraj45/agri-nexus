# Firebase Admin helper

Usage

1. Copy your service account JSON (the content you provided) into this folder as `serviceAccountKey.json`.
2. Install dependencies and run the set-claim script:

```bash
cd node/firebase-admin
npm install
node setCustomClaim.js <uid> <role>
```

This will set a custom claim `role` on the user. After setting claims, the user needs to re-authenticate in the client to pick up the new claims.

Security: Do NOT commit `serviceAccountKey.json` to source control.
