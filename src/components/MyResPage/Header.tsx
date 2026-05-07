import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function MovesHeader() {
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity>
        <MaterialIcons name="menu" size={28} color="#0b3a00" />
      </TouchableOpacity>

      <Text style={styles.logoText}>SwiftShift</Text>

      <TouchableOpacity>
        <MaterialIcons name="notifications" size={26} color="#0b3a00" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: 64,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 4,
  },
  logoText: {
    fontSize: 24,
    fontWeight: "900",
    fontStyle: "italic",
    color: "#0b3a00",
  },
});