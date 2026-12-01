import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { auth, db } from '../../services/firebaseConfig';
import { styles } from './styles';
// import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
// import { doc, setDoc } from 'firebase/firestore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isMaker, setIsMaker] = useState(false);

  const handleLogin = () => {
    // signInWithEmailAndPassword(auth, email, password).then(() => alert("Bem-vindo!")).catch(err => alert(err.message));
  };

  const handleSignUp = async () => {
    // try {
    //   const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    //   const user = userCredential.user;

    //   // Salva no Firestore se o usuário é Maker ou Cliente
    //   await setDoc(doc(db, "users", user.uid), {
    //     email: user.email,
    //     isMaker: isMaker,
    //     createdAt: new Date()
    //   });

    //   alert("Conta criada com sucesso!");
    // } catch (err: any) {
    //   alert(err.message);
    // }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Molda Auth</Text>
      <TextInput placeholder="Email" style={styles.input} onChangeText={setEmail} />
      <TextInput placeholder="Senha" style={styles.input} secureTextEntry onChangeText={setPassword} />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleSignUp}>
        <Text style={styles.linkText}>Não tem conta? Cadastre-se como {isMaker ? 'Maker' : 'Cliente'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsMaker(!isMaker)}>
        <Text style={{ marginTop: 10, color: 'blue' }}>Alternar para modo {isMaker ? 'Cliente' : 'Maker'}</Text>
      </TouchableOpacity>
    </View>
  );
}