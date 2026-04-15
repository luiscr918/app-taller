import {
  Button,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { Positivos } from "./Positivos";

export const Tarjeta = ({ datos }: any) => {
  const [ocultar, setOcultar] = useState(false);
  const [positivo, setPositivo] = useState(false);
  return (
    <TouchableOpacity style={styles.container} onPress={() => setOcultar(true)}>
      <Text>Pelicula: {datos.titulo}</Text>
      <Image source={{ uri: datos.imagen }} style={styles.img} />
      <Modal visible={ocultar}>
        <Button title="cerrar" onPress={() => setOcultar(false)} />
        <Text>Pelicula: {datos.titulo}</Text>
        <Image source={{ uri: datos.imagen }} style={styles.img} />
        <Text>Comentarios{"\n\n\n"}</Text>
        <View style={{ flexDirection: "row" }}>
          <Text>Positivos</Text>
          <Switch value={positivo} onChange={() => setPositivo(!positivo)} />
          <Text>Negativos</Text>
        </View>
        {positivo == true ? (
          <FlatList
            data={datos.opiniones.opiniones_positivas.detalles}
            renderItem={({ item }) => <Positivos props={item} />}
          />
        ) : (
          <FlatList
            data={datos.opiniones.opiniones_negativas.detalles}
            renderItem={({ item }) => <Text>{item.opinion}</Text>}
          />
        )}
      </Modal>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 5,
    backgroundColor: "#86c2c0",
  },
  img: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
});
