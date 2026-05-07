import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";

export default function TopBar() {
  return (
    <View style={styles.topBar}>
      <TouchableOpacity onPress={() => router.back()}>
        <Feather name="arrow-left" size={30} color="#243022" />
      </TouchableOpacity>

      <Text style={styles.topTitle}>حجز نقلة جديدة</Text>
      <Text style={styles.logo}>لوجستي</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    height: 95,
    paddingHorizontal: 28,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#003b00",
  },
  logo: {
    fontSize: 20,
    fontWeight: "800",
    color: "#003b00",
  },
});