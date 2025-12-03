import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';

export default  function Rutina() {
  const ejercicios = [
    [
      require(`@/assets/images/a-1-1 facil.gif`), 
      require(`@/assets/images/a-1-2.gif`), 
      require(`@/assets/images/a-1-3.gif`), 
      require(`@/assets/images/a-2-1.gif`),
      require(`@/assets/images/a-2-2.gif`),
      require(`@/assets/images/a-2-3.gif`),
      require(`@/assets/images/a-3-1.gif`),
      require(`@/assets/images/a-3-2.gif`),
      require(`@/assets/images/a-3-3.gif`),
      require(`@/assets/images/a-4-1 facil.gif`),
      require(`@/assets/images/a-4-2.gif`),
      require(`@/assets/images/a-4-3.gif`),
      require(`@/assets/images/a-5-1.gif`),
      require(`@/assets/images/a-5-2.gif`),
      require(`@/assets/images/a-5-3.gif`),
      require(`@/assets/images/a-6.gif`),
    ],[
      require(`@/assets/images/b-1-1.gif`), 
      require(`@/assets/images/b-1-2.gif`), 
      require(`@/assets/images/b-1-3.gif`), 
      require(`@/assets/images/b-2-1-facil.gif`),
      require(`@/assets/images/b-2-2-facil.gif`),
      require(`@/assets/images/b-2-3.gif`),
      require(`@/assets/images/b-3-1.gif`),
      require(`@/assets/images/b-3-2.gif`),
      require(`@/assets/images/b-3-3.gif`),
      require(`@/assets/images/b-4-1-facil.gif`),
      require(`@/assets/images/b-4-2.gif`),
      require(`@/assets/images/b-4-3.gif`),
      require(`@/assets/images/b-5-1.gif`),
      require(`@/assets/images/b-5-2.gif`),
      require(`@/assets/images/b-5-3.gif`),
      require(`@/assets/images/b-6.gif`),
    ]
  ]
  const params = useLocalSearchParams()
  const rutina = parseInt(params.rut as string, 10);
  const [ejercicio, setEjercicio] = useState(ejercicios[rutina][0])
  const tiempoEjercicio = parseInt(params.eje as string, 10);
  const tiempoCambio = parseInt(params.cam as string, 10);
  const tiempoDescanso = parseInt(params.des as string, 10);
  const [ronda, setRonda] = useState(1)
  const [seccion, setSeccion] = useState("cambio")
  const [tiempoRestante, setTiempoRestante] = useState(tiempoCambio);
  const [corriendo, setcorriendo] = useState(false);
  const [e, setE] = useState(0)
  const [comentarios, setComentarios] = useState("preparados...")
  // Usamos useRef para mantener una referencia mutable al ID del intervalo
  const intervalRef = useRef(0); 
  
  const pausaIniciar = () => {
    setcorriendo(prev => !prev);
  };
  const reiniciar = () => {
    // 1. Limpiar cualquier intervalo activo
    if (intervalRef.current) {
        clearInterval(intervalRef.current);
    }
    // 2. Reiniciar el estado
    setcorriendo(false);
    let seccionActual = seccion
    if (seccionActual == "ejercitando") setTiempoRestante(tiempoEjercicio);
    if (seccionActual == "cambio") setTiempoRestante(tiempoCambio)
    if (seccionActual == "descanso") setTiempoRestante(tiempoDescanso)
  };

  const cambio = (direccion: number) => {
    let ejActual = e
    if (ejActual == 0 && direccion == -1) return 
    if (ejActual == 15){
      let r = ronda
      if (r == 3){
        setComentarios("fin")
        setcorriendo(false)
        return
      }
      r++
      setRonda(r)
      ejActual = 0
      setSeccion("descanso")
      setTiempoRestante(tiempoDescanso)
      setComentarios("tiempo!!")
    }else {
      ejActual = ejActual + direccion
      setSeccion("cambio")
      setComentarios("preparados")
      setTiempoRestante(tiempoCambio);
      
    }
    setEjercicio(ejercicios[rutina][ejActual])
    setE(ejActual)
  }

  const anterior = () => {
    cambio(-1)
    setcorriendo(false);
  }
  const siguiente = () => {
   cambio(1)
   setcorriendo(false)
  }

  useEffect(() => {
    if (corriendo && tiempoRestante > 0) {
      // Inicia el intervalo y guarda su ID en la referencia
      intervalRef.current = setInterval(() => {
        setTiempoRestante(prevTime => prevTime - 1);
      }, 1000);
    } else if (tiempoRestante === 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      let seccionActual = seccion
      if (seccionActual == "ejercitando" || seccionActual == "descanso"){
        cambio(1)
      }else{
        setComentarios("ya!!")
        setTiempoRestante(tiempoEjercicio)
        seccionActual = "ejercitando"
        setSeccion(seccionActual)
      }
    }

    // Función de limpieza del useEffect
    // Esto es crucial para evitar pérdidas de memoria y errores
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [corriendo, tiempoRestante, seccion, tiempoEjercicio]); // Dependencias: se re-ejecuta cuando cambian

  // Función para formatear el tiempo a MM:SS
  const formato = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    
    // Agrega un cero inicial si es necesario (ej. 5 -> 05)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Text>{seccion}</Text>
      <Text>{`ronda ${ronda}/3`}</Text>
      <Text>{`${e}/16`}</Text>
      <Text style={styles.timer}>
        {formato(tiempoRestante)}
      </Text>
      <Text style={styles.comentarios}>{comentarios}</Text>
      <Image style={styles.ejercicio}
        source={ejercicio}
      />
      <View style={styles.botones}>
        <Button 
          title='ant'
          onPress={anterior}
          disabled={comentarios == "fin"}
        />
        <View style={{ width: 10 }} /> 
        <Button 
          title={corriendo ? "Pausar" : "Iniciar"} 
          onPress={pausaIniciar} 
          disabled={comentarios == "fin"}
        />
        <View style={{ width: 10 }} /> 
        <Button 
          title="Reiniciar" 
          onPress={reiniciar} 
          color="#841584" // Un color diferente para el reiniciar
          disabled={comentarios == "fin"}
        />
        <View style={{ width: 10 }} /> 
        <Button 
          title='sig'
          onPress={siguiente}
          disabled={comentarios == "fin"}
        />
      </View>
      <Link href={`/lobby?rut=${rutina}&ron=${ronda}&e=${e}`} dismissTo>
        <ThemedText type="link">Finalizar</ThemedText>
      </Link>
      <Text style={styles.descripcion}>descripcion del circuito</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  timer: {
    fontSize: 80,
    fontWeight: '300',
    marginBottom: 10,
    color: '#333',
  },
  comentarios: {
    fontSize: 40,
    marginBottom: 20
  },
  ejercicio: {
    width: "100%",
    maxWidth: 1000,
    aspectRatio: 1.8/1,
    marginBottom: 40
  },
  botones: {
    flexDirection: 'row',
    width: '60%',
    justifyContent: 'space-around',
    marginBottom: 40
  },
  descripcion:{
    fontSize: 30,
  }
});
