# Agri Nexus - Frontend (Firebase Auth demo)

This is a minimal React + Vite example showing Firebase Authentication with a Firestore-based role system.

Setup
- Copy `src/auth/firebaseConfig.example.js` to `src/auth/firebaseConfig.js` and fill with your Firebase project config (from Firebase console).
- Enable Email/Password sign-in in Firebase Authentication.
- Allow Firestore read/write for authenticated users or set up rules appropriately for the `roles` collection.

Install & run

```bash
cd frontend
npm install
npm run dev
```

Notes
- On registration a document is written to `roles/{uid}` with shape { role: 'user' } or the chosen role.
- This is a simple demo. For production, use Firebase Custom Claims for secure role enforcement in rules.
