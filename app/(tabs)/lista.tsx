import React from 'react';
import { StyleSheet, Text, TextInput, View, FlatList } from 'react-native';

interface ItemProps {
  titulo: string;
}

const DATOS = [
  { id: '1', titulo: 'Manzana' },
  { id: '2', titulo: 'Banana' },
  { id: '3', titulo: 'Naranja' },
  { id: '4', titulo: 'Uva' },
  { id: '5', titulo: 'Fresa' },
];

const Item: React.FC<ItemProps> = ({ titulo }) => (
  <View>
    <Text style={styles.title}>{titulo}</Text>
  </View>
);

export default function Lista() {
  return (
    <View style={styles.container}>
      <FlatList
        data={DATOS}
        renderItem={({item}) => <Item titulo={item.titulo} />}
        keyExtractor={item => item.id}
      />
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
    borderColor: "black",
    backgroundColor: "red"
  },
});