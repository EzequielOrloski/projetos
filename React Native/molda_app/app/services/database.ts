import { db, storage } from '../services/firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const uploadOrder = async (uri: string, userId: string, makerId: string) => {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    const storageRef = ref(storage, `orders/${Date.now()}.stl`);
    await uploadBytes(storageRef, blob);
    const downloadURL = await getDownloadURL(storageRef);

    const docRef = await addDoc(collection(db, "orders"), {
      clientId: userId,
      makerId: makerId,
      stlUrl: downloadURL,
      status: "pending",
      createdAt: serverTimestamp(),
      price: 45.00
    });

    console.log("Pedido criado com ID: ", docRef.id);
  } catch (e) {
    console.error("Erro ao salvar: ", e);
  }
};