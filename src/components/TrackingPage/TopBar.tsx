import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";

export default function TrackingHeader() {
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity style={styles.headerIconButton} onPress={() => router.back()}>
        <Feather name="arrow-right" size={24} color="#0b3a00" />
      </TouchableOpacity>

      <Text style={styles.headerTitle}>تتبع الشحنة</Text>

      <View style={styles.headerIconButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: 64,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0b3a00",
  },
});