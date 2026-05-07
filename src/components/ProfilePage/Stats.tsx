import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const Stats = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.value}>12</Text>
        <Text style={styles.label}>عملية نقل</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.value}>4.9</Text>
          <MaterialIcons name="star" size={18} color="gold" />
        </View>
        <Text style={styles.label}>تقييم العميل</Text>
      </View>
    </View>
  );
};

export default Stats;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  value: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0b3a00",
  },
  label: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});