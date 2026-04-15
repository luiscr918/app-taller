import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/Configracion";
import { onValue, ref } from "firebase/database";
import { DetallesNotas } from "../components/DetallesNotas";

export const NotasScreen = () => {
  const [notas, setNotas] = useState<any>();
  const leerUsuarioActivo = () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const uid = user.uid;
        leerMisNotas(uid);
      } else {
        Alert.alert("Error", "error de autenticacion");
      }
    });
  };
  useEffect(() => {
    leerUsuarioActivo();
  }, []);
  const leerMisNotas = (uid: string) => {
    const starCountRef = ref(db, "users/" + uid + "/notas");
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      const listaNotas = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));

      setNotas(listaNotas);
    });
  };
  return (
    <View>
      <FlatList
        data={notas}
        renderItem={({ item }) => <DetallesNotas props={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({});
