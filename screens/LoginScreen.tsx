import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/Configracion";

export const LoginScreen = ({ navigation }: any) => {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const login = () => {
    signInWithEmailAndPassword(auth, correo, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        navigation.navigate("Drawer");

        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        Alert.alert(errorCode, errorMessage);
        // ..
      });
  };
  return (
    <View>
      <Text>LoginScreen</Text>
      <TextInput placeholder="Ingresar el correo" onChangeText={setCorreo} />
      <TextInput
        placeholder="Ingresar la constraseña"
        onChangeText={setPassword}
      />
      <Button title="Login" onPress={login} />
      <Text onPress={() => navigation.navigate("Registro")}>
        No tienes cuenta?
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({});
