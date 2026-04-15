import { StyleSheet, Text, View } from "react-native";
import React from "react";

export const Positivos = ({ props }: any) => {
  return (
    <View>
      <Text>{props.opinion}</Text>
    </View>
  );
};

const styles = StyleSheet.create({});
