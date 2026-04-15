import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Tarjeta } from "../components/Tarjeta";

export const ListaScreen = () => {
  const [peliculas, setPeliculas] = useState([]);
  const API_PELICULAS = "https://jritsqmet.github.io/web-api/peliculas3.json";
  const leerPeliculas = async () => {
    const resp = await fetch(API_PELICULAS);
    const json = await resp.json();
    setPeliculas(json.peliculas);
  };
  useEffect(() => {
    leerPeliculas();
    /* console.log(peliculas); */
  }, []);

  return (
    <View>
      <Text>ListaScreen</Text>
      <FlatList
        data={peliculas}
        renderItem={({ item }: any) => <Tarjeta datos={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({});
