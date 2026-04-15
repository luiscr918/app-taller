import { StyleSheet, Text, View } from "react-native";
import React from "react";

export const DetallesNotas = ({ props }: any) => {
  return (
    <View style={styles.container}>
      <Text>{props.titulo}</Text>
      <Text>{props.fecha}</Text>
      <Text>{props.descripcion}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: "#59c2e055",
  },
});
