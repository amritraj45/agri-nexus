/**
 * Usage:
 * 1. Save your service account JSON to ./serviceAccountKey.json (DO NOT commit to git).
 * 2. Run: node setCustomClaim.js <uid> <role>
 * e.g: node setCustomClaim.js 123abc admin
 */

const admin = require('firebase-admin')
const fs = require('fs')
const path = require('path')

const keyPath = path.join(__dirname, 'serviceAccountKey.json')
if(!fs.existsSync(keyPath)){
  console.error('Missing serviceAccountKey.json in this folder. Copy your JSON there.')
  process.exit(1)
}

const serviceAccount = require(keyPath)

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
})

const [,, uid, role] = process.argv
if(!uid || !role){
  console.error('Usage: node setCustomClaim.js <uid> <role>')
  process.exit(1)
}

admin.auth().setCustomUserClaims(uid, { role })
  .then(()=>console.log(`Set role=${role} for uid=${uid}`))
  .catch(err=>{ console.error(err); process.exit(1) })
