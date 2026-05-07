import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>لوجستي</Text>
      <Text style={styles.title}>حجز نقلة جديدة</Text>
      <TouchableOpacity>
        <MaterialIcons name="menu" size={24} color="#000" />
      </TouchableOpacity>
    
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  logo: {
    fontWeight: "bold",
    color: "#0b3a00",
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#0b3a00",
  },
});