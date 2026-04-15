import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useEffect, useState } from "react";
import { push, ref } from "firebase/database";
import { auth, db } from "../firebase/Configracion";
import { onAuthStateChanged } from "firebase/auth";

export const GuardarScreen = () => {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fecha, setFecha] = useState("");
  const [uid, setUid] = useState("");

  const guardarUsuario = (uid: string) => {
    push(ref(db, "users/" + uid + "/notas/"), {
      titulo: titulo,
      descripcion: descripcion,
      fecha: fecha,
    });
    Alert.alert("Exito", "Nota registrada");
    setTitulo("");
    setDescripcion("");
    setFecha("");
  };
  const leerUsuarioActivo = () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
      } else {
        Alert.alert("Error", "error de autenticacion");
      }
    });
  };
  useEffect(() => {
    leerUsuarioActivo();
  }, []);

  return (
    <View>
      <Text>GuardarScreen</Text>

      <TextInput
        placeholder="Ingresa titulo"
        onChangeText={setTitulo}
        value={titulo}
      />
      <TextInput
        placeholder="Ingresa descripcion"
        onChangeText={setDescripcion}
        value={descripcion}
      />
      <TextInput
        placeholder="Ingresa fecha"
        onChangeText={setFecha}
        value={fecha}
      />
      <Button title="Guardar" onPress={() => guardarUsuario(uid)} />
    </View>
  );
};

const styles = StyleSheet.create({});
