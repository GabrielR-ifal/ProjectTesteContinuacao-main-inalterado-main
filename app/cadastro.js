import { Text, SafeAreaView, StyleSheet, View, TextInput, Alert, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { auth } from '../firebase.config';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from 'expo-router';

export default function Cadastro() {
    const [isFocusedName, setIsFocusedName] = useState(false);
    const [isFocusedUsuario, setIsFocusedUsuario] = useState(false);
    const [isFocusedPassword, setIsFocusedPassword] = useState(false);
    const [isFocusedRepetirPassword, setIsFocusedRepetirPassword] = useState(false);
    const [IsFocusedDisturbio, setIsFocusedDisturbio] = useState(false);
    const [IsFocusedGenero, setIsFocusedGenero] = useState(false);
    const [IsFocusedEmail, setIsFocusedEmail] = useState(false);

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [repetirSenha, setRepetirSenha] = useState('');
    const router = useRouter();

    const validarSenha = (senha1, senha2) => {
      var validada = false;
      if(senha1 !== senha2){
          Alert.alert('Senhas divergentes', 'As duas senhas estão com conteúdos diferentes. Para realizar o cadastro, é preciso que elas sejam iguais.');
      } else if(senha1.length < 6) {
          Alert.alert('Senha fraca', 'A senha deve ter no mínimo 6 caracteres.');
      } else {
          validada = true;
      }
      return validada;
    }
    const handleCadastrar = async () => {
      try {
          const validada = validarSenha(senha, repetirSenha);
          if(validada) {
              await createUserWithEmailAndPassword(auth, email, senha);
              router.replace('/home');
          }
          router.push('/cadastro')
      } catch (error) {
          console.error(error.code);
          console.error(error.message);
      }
    }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.paragraph}>
        Tela Cadastro
      </Text>
      <View>
        <View style={styles.div}>
          <TextInput 
                  style={styles.textinput}
                  placeholder={isFocusedName ? '' : "Nome completo"}
                  placeholderTextColor="black"
                  onFocus={() => setIsFocusedName(true)}
                  onBlur={() => setIsFocusedName(false)}
                />
          <TextInput
                  style={styles.textinput}
                  placeholder={isFocusedUsuario ? '' : "Usuário"}
                  placeholderTextColor="black"
                  onFocus={() => setIsFocusedUsuario(true)}
                  onBlur={() => setIsFocusedUsuario(false)}
                />
          <TextInput
                  style={styles.textinput}
                  placeholder={IsFocusedEmail ? '' : "E-mail"}
                  value={email} 
                  onChangeText={setEmail}
                  placeholderTextColor="black"
                  onFocus={() => setIsFocusedEmail(true)}
                  onBlur={() => setIsFocusedEmail(false)}
                />
          <TextInput
                  style={styles.textinput}
                  placeholder={isFocusedPassword ? '' : "Senha"}
                  secureTextEntry
                  value={senha} 
                  onChangeText={setSenha}
                  placeholderTextColor="black"
                  onFocus={() => setIsFocusedPassword(true)}
                  onBlur={() => setIsFocusedPassword(false)}
                />
          <TextInput
                  style={styles.textinput}
                  placeholder={isFocusedRepetirPassword ? '' : "Repetir Senha"}
                  secureTextEntry
                  value={repetirSenha} 
                  onChangeText={setRepetirSenha}
                  placeholderTextColor="black"
                  onFocus={() => setIsFocusedRepetirPassword(true)}
                  onBlur={() => setIsFocusedRepetirPassword(false)}
                />
          <TextInput
                  style={styles.textinput}
                  placeholder={IsFocusedDisturbio ? '' : "Distúrbio"}
                  placeholderTextColor="black"
                  onFocus={() => setIsFocusedDisturbio(true)}
                  onBlur={() => setIsFocusedDisturbio(false)}
                />
          <TextInput
                  style={styles.textinput}
                  placeholder={IsFocusedGenero ? '' : "Gênero"}
                  placeholderTextColor="black"
                  onFocus={() => setIsFocusedGenero(true)}
                  onBlur={() => setIsFocusedGenero(false)}
                />
        </View>

         <View style={styles.diventrar}>
            <TouchableOpacity onPress={handleCadastrar} style={styles.cadastroButton}>
                <Text style={styles.cadastroButtonText}>Cadastrar</Text>
            </TouchableOpacity>
          </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cadastroButton: {
    backgroundColor: '#2e003e',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 24,
    marginTop: 20,
  },
  cadastroButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 25,
    height: 35,
  },
  container: {
    flex: 1,
    justifyContent: 'top',
    backgroundColor: 'white',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  textinput: {
    backgroundColor: 'lightgray',
    width: 250,
    alignItems: 'center',
    // height: 26,
    paddingLeft: 10,
    fontWeight: 'bold'
  },
  div: {
    display: 'flex',
    gap: 30,
    paddingLeft: 70, 
  }
});