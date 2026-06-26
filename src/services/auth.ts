import { auth, firestore, Collections } from './firebase';
import { User, UserRole } from '../types';

export async function signUp(
  email: string,
  password: string,
  name: string,
  phone: string,
  role: UserRole,
): Promise<User> {
  const credential = await auth().createUserWithEmailAndPassword(email, password);
  const uid = credential.user.uid;

  const user: User = {
    uid,
    email,
    name,
    phone,
    role,
    createdAt: new Date(),
  };

  await firestore().collection(Collections.USERS).doc(uid).set(user);
  return user;
}

export async function signIn(email: string, password: string) {
  return auth().signInWithEmailAndPassword(email, password);
}

export async function signOut() {
  return auth().signOut();
}

export async function fetchUserProfile(uid: string): Promise<User | null> {
  const doc = await firestore().collection(Collections.USERS).doc(uid).get();
  return doc.exists ? (doc.data() as User) : null;
}

export async function updateUserProfile(uid: string, data: Partial<User>) {
  return firestore().collection(Collections.USERS).doc(uid).update(data);
}
