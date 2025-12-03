import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { Collapsible } from '@/components/ui/collapsible';
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';
import {Link} from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { Calendar, DateData } from 'react-native-calendars';
import { Calendario } from "@/components/calendario"

interface MarkedDates {
  [date: string]: {
    selected?: boolean;
    marked?: boolean;
    selectedTextColor?: string;
    selectedColor?: string;
  };
}

export default function Lobby() {
  const params = useLocalSearchParams()
  
  const nombre = params.nom
  const dificultad = params.dif
  const [rutina, setRutina] = useState<number>(0) 
  const ronda = params.ronda ?? "0"
  const e = params.e ?? "0"
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [markedDates, setMarkedDates] = useState<MarkedDates>({});
  const [tiempoEjercicio, setTiempoEjercicio] = useState<number>(60)
  const [tiempoCambio, setTiempoCambio] = useState<number>(5)
  const [tiempoDescanso, setTiempoDescanso] = useState<number>(120)
  const [dia, setDia] = useState(1)
  const [fechaActual, setfechaActual] = useState('');

  useEffect(() => {
    const ahora = new Date();
    const dia = ahora.getDate();
    const mes = ahora.getMonth() + 1; 
    const anio = ahora.getFullYear();

    setfechaActual(`${anio}-${mes}-${dia}`);
  }, []);

  const onDayPress = (day: DateData) => {
    setSelectedDate(day.dateString);

    // Reiniciar los marcados, solo manteniendo la fecha recién seleccionada
    const newMarkedDates: MarkedDates = {};
    
    // Marcar la nueva fecha como seleccionada
    newMarkedDates[day.dateString] = {
      selected: true,
      selectedColor: '#1E90FF', // Un color azul
      selectedTextColor: 'white', // Texto blanco
    };
    
    setMarkedDates(newMarkedDates);
  };

  return (
    <View style={styles.container}>
      <View style={styles.izquierda}>
        <Collapsible title='calendario'>
          <Calendar
            onDayPress={onDayPress}
            current={new Date().toISOString().split("T")[0]}
            markedDates={markedDates}
            theme={{
              todayTextColor: "#00cc00",
              arrowColor: "#1E90FF",
              selectedDayTextColor: "white",
              textSectionTitleColor: "#b6c1cd",
            }}
          />
        </Collapsible>
        <Collapsible title='plan de entrenamiento'>
          <ThemedText>este entrenamiento se basa en bla bla bla</ThemedText>
          <ExternalLink href="https://www.youtube.com/watch?v=pZjlekeb2uY">
            <ThemedText type="link">video de la idea original</ThemedText>
          </ExternalLink>
        </Collapsible>
        <Collapsible title='configuracion'>
          <View style={styles.configuracionTiempo}>
            <ThemedText style={styles.tiempoTexto}>Tiempo de ejercicio:</ThemedText>
            <TextInput
              style={styles.tiempo}
              keyboardType="numeric"
              onChangeText={(text) => setTiempoEjercicio(Number(text))}
              value={tiempoEjercicio.toString()}
            />
          </View>
          
          <View style={styles.configuracionTiempo}>
            <ThemedText style={styles.tiempoTexto}>Tiempo de cambio:</ThemedText>
            <TextInput 
              style={styles.tiempo}
              keyboardType="numeric"
              onChangeText={(text) => setTiempoCambio(Number(text))}
              value={tiempoCambio.toString()}
            />
          </View>
          
          <View style={styles.configuracionTiempo}>
            <ThemedText style={styles.tiempoTexto}>Tiempo de descanso:</ThemedText>
            <TextInput 
              style={styles.tiempo}
              keyboardType="numeric"
              onChangeText={(text) => setTiempoDescanso(Number(text))}
              value={tiempoDescanso.toString()}
            />
          </View>
          
        </Collapsible>
        <Text>{`fecha de inicio: ${fechaActual}`}</Text>
        <Text >{`dia: ${dia}`}</Text>

        <View>
          <Button title="A" onPress={() => setRutina(0)}/>
          <Button title='B' onPress={() => setRutina(1)}/>
        </View>

        <Link style={styles.comenzar} href={`/rutina?rut=${rutina}&eje=${tiempoEjercicio}&cam=${tiempoCambio}&des=${tiempoDescanso}`}>
          <Link.Trigger >
            comenzar
          </Link.Trigger>
        </Link>
      </View>
      <Calendario f={fechaActual} r={ronda} e={e}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 1,
    backgroundColor: 'lightgray', 
    padding: 10
  },
  izquierda: {
    width: '65%',
    marginRight: 20
  },
  configuracionTiempo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 2
  },
  tiempoTexto: {
    marginRight: 5,
    marginTop: 8
  },
  tiempo: {
    width: 50,
    borderWidth: 2,
  },
  comenzar: {
    borderWidth: 2,
    width: "40%"
  }
});