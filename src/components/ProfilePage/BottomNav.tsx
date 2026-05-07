import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const BottomNav = () => {
  return (
    <View style={styles.container}>
      <NavItem icon="person" label="الحساب" active />
      <NavItem icon="notifications" label="التنبيهات" />
      <NavItem icon="local-shipping" label="نقلاتي" />
      <NavItem icon="home" label="الرئيسية" />
    </View>
  );
};

const NavItem = ({ icon, label, active }: any) => (
  <TouchableOpacity style={styles.item}>
    <MaterialIcons
      name={icon}
      size={24}
      color={active ? "#1e3a8a" : "#999"}
    />
    <Text style={[styles.text, active && { color: "#1e3a8a" }]}>
      {label}
    </Text>
  </TouchableOpacity>
);

export default BottomNav;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  item: {
    alignItems: "center",
  },
  text: {
    fontSize: 10,
    color: "#999",
  },
});