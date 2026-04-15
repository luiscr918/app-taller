import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase/Configracion";
import { ref, set } from "firebase/database";

export const RegistroScreen = ({ navigation }: any) => {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [nick, setNick] = useState("");
  const [edad, setEdad] = useState(0);
  const registro = () => {
    createUserWithEmailAndPassword(auth, correo, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        registrarUsuarioBD(user.uid);
        navigation.navigate("Login");

        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        Alert.alert(errorCode, errorMessage);
        // ..
      });
  };
  const registrarUsuarioBD = (id_usuario: string) => {
    set(ref(db, "users/" + id_usuario), {
      nickname: nick,
      email: correo,
      edad: edad,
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
      <TextInput placeholder="Ingresar su nickname" onChangeText={setNick} />
      <TextInput
        placeholder="Ingresar su edad"
        onChangeText={(value) => setEdad(Number(value))}
      />
      <Button title="Registrarse" onPress={registro} />
      <Text onPress={() => navigation.navigate("Login")}>
        Ya tienes una cuenta?
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({});
