import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Link } from 'expo-router';
import { Button } from 'react-native';

export default function Inicio() {
  const [nombre, setNombre] = useState<string>("")
  const [dificultad, setDificultad] = useState<number>()
  return (
    <View style={styles.container}>
      <Text style={styles.title}>escribi el nombre de tu rutina, selecciona la difucultad y creala</Text>
      <TextInput 
        style={styles.nombre}
        onChangeText={setNombre}
        value={nombre}
        placeholder='ingresar nombre'
        multiline={false}
      />
      <View style={styles.dificultad}>
        <Button title="facil" onPress={() => setDificultad(0)}/>
        <Button title='dificil' onPress={() => setDificultad(1)}/>
      </View>
      
      <Link href={`/lobby?nom=${nombre}&dif=${dificultad}`}>
        <Link.Trigger>crear rutina</Link.Trigger>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa todo el espacio disponible
    backgroundColor: '#fff',
    alignItems: 'center', // Centra horizontalmente
    justifyContent: 'center', // Centra verticalmente
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  nombre: {
    borderWidth: 1,
  },
  dificultad: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});