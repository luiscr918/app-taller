import { Alert, Button, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase/Configracion";
import { onValue, ref } from "firebase/database";

export const InformacionScreen = ({ navigation }: any) => {
  const [datos_usuario, setDatos_Usuario] = useState<any>({});
  const leerUsuarioActivo = () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const uid = user.uid;
        leerDatosUsuario(uid);
      } else {
      }
    });
  };
  useEffect(() => {
    leerUsuarioActivo();
  }, []);
  const leerDatosUsuario = (id: string) => {
    const starCountRef = ref(db, "users/" + id);
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      setDatos_Usuario(data);
    });
  };
  const logut = () => {
    signOut(auth)
      .then(() => {
        Alert.alert("Exito", "Cerró sesión exitosamente");
        navigation.navigate("Login");
      })
      .catch((error) => {
        Alert.alert("Error", error);
      });
  };
  return (
    <View>
      <Text>InformacionScreen</Text>
      <Text>Email: {datos_usuario.email} </Text>
      <Text>Nickname: {datos_usuario.nickname} </Text>
      <Text>Edad: {datos_usuario.edad} </Text>
      <Button title="Cerrar Sesion" onPress={logut} />
    </View>
  );
};

const styles = StyleSheet.create({});
