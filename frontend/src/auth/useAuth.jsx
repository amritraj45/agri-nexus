import React, { createContext, useContext, useEffect, useState } from 'react'
import { auth, db } from './firebase'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  getIdTokenResult
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async (u)=>{
      setUser(u)
      if(u){
        // Prefer custom claim `role` from ID token (more secure). Fallback to Firestore `roles/{uid}`.
        try{
          const tokenRes = await getIdTokenResult(u)
          const claimsRole = tokenRes?.claims?.role
          if(claimsRole){
            setRole(claimsRole)
          } else {
            const d = await getDoc(doc(db, 'roles', u.uid))
            if(d.exists()) setRole(d.data().role)
            else setRole('user')
          }
        }catch(err){
          const d = await getDoc(doc(db, 'roles', u.uid))
          if(d.exists()) setRole(d.data().role)
          else setRole('user')
        }
      } else {
        setRole(null)
      }
      setLoading(false)
    })
    return ()=>unsub()
  },[])

  async function register(email, password, extra={}){
    const cred = await createUserWithEmailAndPassword(auth, email, password)
  // default role: user. Do NOT allow clients to assign 'admin' role during registration.
  let roleToSet = extra.role || 'user'
  if(roleToSet === 'admin') roleToSet = 'user'
  await setDoc(doc(db, 'roles', cred.user.uid), { role: roleToSet })
    return cred
  }

  function login(email, password){
    return signInWithEmailAndPassword(auth, email, password)
  }

  function logout(){
    return signOut(auth)
  }

  return (
    <AuthContext.Provider value={{user, role, loading, register, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}
