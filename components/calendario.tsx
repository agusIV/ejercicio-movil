import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import dayjs from 'dayjs';
import localeData from 'dayjs/plugin/localeData';

import 'dayjs/locale/es'; // Importar el idioma español
dayjs.extend(localeData);
dayjs.locale('es');

interface CalendarioProps {
  f: string;
  r: string | string[]
  e: string | string[]
}

interface RutinaEstructura {
  id: number;
  hoy: boolean
  semana: number;
  nombre: string;
  fecha: string;
  estado: string
  ronda: string | string[]
  ejercicio: string | string[]
}

export const Calendario: React.FC<CalendarioProps> = ({f, r, e}) => {
  let dia = dayjs().add(0, 'day').format('D/MM')
  
  const calendario: RutinaEstructura[] = Array.from({ length: 14 }, (_, i) => {
    let fechaInicio = dayjs(f).add(i, "day");
    let est: string
    if (i === 0 || 4 === i || i === 9) est = "CIRCUITO A"
    else if(i === 2 || i === 7 || i === 11) est = " CIRCUITO B"
    else est = "DESCANSO"
    const item: RutinaEstructura = {
      id: i + 1,            
      hoy: false,
      semana: Math.floor(i / 7) + 1,
      nombre: fechaInicio.format('dddd'), 
      fecha: fechaInicio.format('D/MM'),
      estado: est,
      ronda: r,
      ejercicio: e
    };
    return item;
  });

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>
        progreso
      </Text>
      <ScrollView style={styles.scrollArea}>
      {calendario.map((item, i) => { return(  
        <View key={item.id}>
          {i===0 && (
            <Text style={styles.semana}>semana 1</Text>
          )}
          {i===7 &&(
            <Text style={styles.semana}>semana 2</Text>
          )}  
          <View style={item.fecha == dia ? styles.hoy : styles.item}>
            <Text>
              {item.nombre}
            </Text>
            <Text>
              {item.fecha} 
            </Text>
            <Text>
              {item.estado}
            </Text>
            <Text>
              ronda: {item.ronda}/3
            </Text>
            <Text>
              ejercicio: {item.ejercicio}/16
            </Text>
          </View>
        </View>
      )})}
    </ScrollView>
    </View>
    
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: '30%'
  }, 
  scrollArea: {
    flex: 1, 
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  semana: {
    fontSize: 18,
    marginVertical: 5,
  },
  item: { 
    borderWidth: 1,
    borderColor: 'black', 
    width: "100%",
    aspectRatio: 1/2
  },
  hoy: { 
    borderWidth: 1,
    borderColor: 'red', 
    width: "100%",
    aspectRatio: 1/2,
  },
});