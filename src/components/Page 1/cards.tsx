// components/DriverCard.tsx
import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface Props {
  name: string;
  vehicle: string;
  rating: number;
  selected?: boolean;
}

const DriverCard = ({ name, vehicle, rating, selected }: Props) => {
  return (
    <View
      style={[
        styles.card,
        selected && { borderColor: "#0b3a00", borderWidth: 2, backgroundColor: "#e6f5e6" },
      ]}
    >
      <TouchableOpacity>
      <MaterialIcons name="person" size={40} color="#0b3a00" />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.vehicle}>{vehicle}</Text>
      </View>

      <Text>⭐ {rating}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DriverCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },
  name: {
    fontWeight: "bold",
  },
  vehicle: {
    fontSize: 12,
    color: "#666",
  },
});