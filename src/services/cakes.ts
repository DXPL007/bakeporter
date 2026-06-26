import { firestore, Collections } from './firebase';
import { Cake } from '../types';

export async function fetchCakes(): Promise<Cake[]> {
  const snap = await firestore()
    .collection(Collections.CAKES)
    .where('available', '==', true)
    .get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Cake));
}

export async function fetchCakeById(id: string): Promise<Cake | null> {
  const doc = await firestore().collection(Collections.CAKES).doc(id).get();
  return doc.exists ? ({ id: doc.id, ...doc.data() } as Cake) : null;
}

export async function createCake(cake: Omit<Cake, 'id'>): Promise<string> {
  const ref = await firestore().collection(Collections.CAKES).add(cake);
  return ref.id;
}

export async function updateCake(id: string, data: Partial<Cake>) {
  return firestore().collection(Collections.CAKES).doc(id).update(data);
}

export async function deleteCake(id: string) {
  return firestore().collection(Collections.CAKES).doc(id).delete();
}
