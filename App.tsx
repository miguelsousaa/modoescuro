import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Switch, 
  SafeAreaView, 
  StatusBar, 
  TextInput, 
  Button,
  Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [darkTema, setDarkTema] = useState(false);
  const [nome, setNome] = useState('');

  useEffect(() => {
    carregarTema();
    carregarNome();
  }, []);

  const carregarTema = async () => {
    try {
      const stored = await AsyncStorage.getItem('@theme');
      if (stored !== null) {
        setDarkTema(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Erro ao carregar tema:', error);
    }
  };

  const carregarNome = async () => {
    try {
      const nomeSalvo = await AsyncStorage.getItem('@nome');
      if (nomeSalvo !== null) {
        setNome(nomeSalvo);
      }
    } catch (error) {
      console.log('Erro ao carregar nome:', error);
    }
  };

  const salvarTema = async (isDark: boolean) => {
    try {
      await AsyncStorage.setItem('@theme', JSON.stringify(isDark));
    } catch (error) {
      console.log('Erro ao salvar tema:', error);
    }
  };

  const salvarNome = async () => {
    try {
      await AsyncStorage.setItem('@nome', nome);
      Alert.alert('Sucesso', 'Seu nome foi salvo!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o seu nome.');
      console.log('Erro ao salvar nome:', error);
    }
  };

  const trocarTema = () => {
    const novoTema = !darkTema;
    setDarkTema(novoTema);
    salvarTema(novoTema);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkTema ? '#121212' : '#f2f2f2',
      alignItems: 'center',
      paddingTop: 40,
    },
    temaContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '90%',
      marginBottom: 20,
    },
    temaText: {
      fontSize: 16,
      color: darkTema ? '#fff' : '#000',
    },
    titulo: {
      fontSize: 24,
      fontWeight: 'bold',
      color: darkTema ? '#fff' : '#000',
      marginBottom: 20,
    },
    inputNome: {
      width: '90%',
      height: 50,
      borderWidth: 1,
      borderColor: darkTema ? '#555' : '#ccc',
      borderRadius: 8,
      paddingHorizontal: 15,
      fontSize: 16,
      color: darkTema ? '#fff' : '#000',
      backgroundColor: darkTema ? '#333' : '#fff',
      marginBottom: 15,
    },
    buttonContainer: {
      width: '90%',
    }
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: darkTema ? '#121212' : '#f2f2f2' }}>
      <StatusBar barStyle={darkTema ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <View style={styles.temaContainer}>
          <Text style={styles.temaText}>{darkTema ? 'Modo Escuro' : 'Modo Claro'}</Text>
          <Switch value={darkTema} onValueChange={trocarTema} />
        </View>

        <Text style={styles.titulo}>Minhas Notas</Text>

        <TextInput
          style={styles.inputNome}
          placeholder="Qual o seu nome?"
          placeholderTextColor={darkTema ? '#888' : '#999'}
          value={nome}
          onChangeText={setNome}
        />
        
        <View style={styles.buttonContainer}>
          <Button
            title="Salvar Nome"
            onPress={salvarNome}
            color={darkTema ? '#007AFF' : '#007AFF'}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}