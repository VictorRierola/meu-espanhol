/** Única parte que conhece o Firebase. Só entra na versão web, num arquivo à parte. */
import { initializeApp } from "firebase/app";
import { EmailAuthProvider, browserLocalPersistence, connectAuthEmulator, createUserWithEmailAndPassword, deleteUser, indexedDBLocalPersistence, initializeAuth, onAuthStateChanged, reauthenticateWithCredential, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updatePassword, updateProfile, verifyBeforeUpdateEmail } from "firebase/auth";
import { connectFirestoreEmulator, deleteDoc, doc, getFirestore, runTransaction, serverTimestamp } from "firebase/firestore/lite";

const { emulator, ...config } = __CLOUD__;
const app = initializeApp(config);
const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
auth.languageCode = "pt-BR";
const db = getFirestore(app);
if (emulator) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8085); }

const ref = (uid) => doc(db, "users", uid);
const again = (password) => reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, password));
const view = (u) => u && { uid: u.uid, email: u.email, name: u.displayName || "", verified: u.emailVerified };

export const watch = (fn) => onAuthStateChanged(auth, (u) => fn(view(u)));
export const current = () => view(auth.currentUser);
export async function register(name, email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  if (name) await updateProfile(user, { displayName: name }).catch(() => {});
  await sendEmailVerification(user).catch(() => {});
  return view(user);
}
/** Nunca dizer se foi o e-mail ou a senha que falhou: isso revelaria quem tem conta. */
export async function login(email, password) {
  try { return view((await signInWithEmailAndPassword(auth, email, password)).user); }
  catch (e) { throw /wrong-password|user-not-found|invalid-login/.test(e.code) ? Object.assign(new Error("credencial"), { code: "auth/invalid-credential" }) : e; }
}
export const logout = () => signOut(auth);
export const recover = (email) => sendPasswordResetEmail(auth, email);
export const verify = () => sendEmailVerification(auth.currentUser);
export async function refresh() { await auth.currentUser?.reload(); return current(); }
export async function rename(name) { await updateProfile(auth.currentUser, { displayName: name }); return current(); }
export async function changePassword(old, next) { await again(old); await updatePassword(auth.currentUser, next); }
export async function changeEmail(password, email) { await again(password); await verifyBeforeUpdateEmail(auth.currentUser, email); }
/** Primeiro os dados, depois a conta: assim nada fica órfão no banco. */
export async function remove(password) { await again(password); await deleteDoc(ref(auth.currentUser.uid)); await deleteUser(auth.currentUser); }

/** decide(remoto | null) devolve { rev, progress, drafts } para gravar, ou null para só ler. */
export const transact = (uid, decide) => runTransaction(db, async (t) => {
  const snap = await t.get(ref(uid));
  const next = decide(snap.exists() ? snap.data() : null);
  if (next) t.set(ref(uid), { v: 1, ...next, updatedAt: serverTimestamp() });
});
