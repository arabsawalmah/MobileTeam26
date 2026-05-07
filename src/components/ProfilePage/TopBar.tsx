// components/ProfilePage/ProfileTopBar.tsx
import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const TopBar = () => {
  return (
    <View style={styles.container}>
      <MaterialIcons name="menu" size={24} color="#1e3a8a" />

      <Text style={styles.title}>SwiftShift</Text>

      <Image
        source={{
          uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXNY2JDWR9132h0kJpXguix3VL1GSQsxZ2PNxYGdyN32I8E6elijH6DsmjW3KfG1DZGz5Ag6AqG-70_5Ge4dbP1BTmXNSTZxweypf97kYBj9SrygTd0fPppYG3Wn-_JgdS4NpKeAGXpzDKzgEQmdf5bvLWVVTjuUuKHLqR4MKozIAapk0DW-eldC_VsvBTQfDJAEMm785bSewALN_ER8DqEP07EPK6bYm3ziwWuqg9Vcoh6k_3y9Mi-EXasUN4znWAYox8TkTE9_VU",
        }}
        style={styles.avatar}
      />
    </View>
  );
};

export default TopBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1e3a8a",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});