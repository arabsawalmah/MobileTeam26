// components/ProfilePage/ProfileHeader.tsx
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const Header = () => {
  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <Image
          source={{
            uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuB00F6pptnFsVbF5BJzLolCTsmTlNtbBDsMFxf5b81z91_hSmZnh3-jvsQPdke9WPZgjsf9qd9_hixKQj224fhk-38UX8Du_bQR6XY5BCID5JetVapYdRFl_O6NmZiBXIw_gLLEPRcyVlb_3s24bqHe4TR3fIENoXtO108Sj1mm6b9Y3hkVgeCYlupPxKfxFofy6VciUAA7w1ZdbQ1R0jaWYe70Lh_A3w8sGVHOPa3YY_CIkD87EHwkM_oGoMOHXGf8-TK4pvoAL_m0",
          }}
          style={styles.image}
        />

        <TouchableOpacity style={styles.editBtn}>
          <MaterialIcons name="edit" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      <Text style={styles.name}>أحمد المنصور</Text>
      <Text style={styles.email}>ahmed.almansour@example.com</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 20,
  },
  wrapper: {
    position: "relative",
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  editBtn: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#0b3a00",
    padding: 6,
    borderRadius: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
  email: {
    fontSize: 12,
    color: "#666",
  },
});