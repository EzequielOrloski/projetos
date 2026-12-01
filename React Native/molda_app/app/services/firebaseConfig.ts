import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "molda-app.firebaseapp.com",
  projectId: "molda-app",
  storageBucket: "molda-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "molda-app-c9d05"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);


// service cloud.firestore {
//   match /databases/{database}/documents {
    
//     // Regras para a coleção de Pedidos (Orders)
//     match /orders/{orderId} {
//       // Permite criar se estiver logado
//       allow create: if request.auth != null;
      
//       // Só pode ler se for o dono do pedido (cliente) ou o maker designado
//       allow read: if request.auth != null && 
//         (request.auth.uid == resource.data.clientId || request.auth.uid == resource.data.makerId);
      
//       // Só o Maker pode atualizar o status do pedido
//       allow update: if request.auth != null && request.auth.uid == resource.data.makerId;
//     }

//     // Regras para o Perfil dos Makers
//     match /makers/{makerId} {
//       allow read: if true; // Todos podem ver os makers no marketplace
//       allow write: if request.auth != null && request.auth.uid == makerId; // Só o dono edita seu perfil
//     }
//   }
// }

// service firebase.storage {
//   match /b/{bucket}/o {
//     match /orders/{allPaths=**} {
//       // Permite ler apenas se estiver autenticado
//       allow read, write: if request.auth != null;
//     }
//   }
// }