import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const NavItem = ({ icon, label, active }: any) => {
  return (
    <TouchableOpacity style={styles.navItem}>
      <MaterialIcons
        name={icon}
        size={24}
        color={active ? "#1e3a8a" : "#999"}
      />
      <Text style={[styles.navText, active && { color: "#1e3a8a" }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default NavItem;

const styles = StyleSheet.create({
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 10,
    color: "#999",
  },
});


