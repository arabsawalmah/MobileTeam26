import React from "react";
import { View, StyleSheet } from "react-native";
import NavItem from "./NavItem";

const BottomNav = () => {
  return (
    <View style={styles.nav}>
      <NavItem icon="home" label="الرئيسية" />
      <NavItem icon="local-shipping" label="نقلاتي" />
      <NavItem icon="notifications" label="التنبيهات" active />
      <NavItem icon="person" label="الحساب" />
    </View>
  );
};

export default BottomNav;

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#fff",
  },
});
