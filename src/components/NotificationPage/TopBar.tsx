import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const TopBar = () => {
  return (
    <View style={styles.topBar}>
      <MaterialIcons name="menu" size={24} color="#1e3a8a" />
      <Text style={styles.title}>SwiftShift</Text>
      <View style={styles.avatar} />
    </View>
  );
};

export default TopBar;

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e3a8a",
  },
  avatar: {
    width: 35,
    height: 35,
    backgroundColor: "#ddd",
    borderRadius: 20,
  },
});
