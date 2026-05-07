import { Text, TouchableOpacity, StyleSheet } from "react-native";

export default function AddButton() {
  return (
    <TouchableOpacity style={styles.addBtn}>
      <Text style={styles.addText}>+</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  addBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#004600",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 22,
    marginTop: 55,
    elevation: 8,
  },
  addText: {
    fontSize: 34,
    color: "#fff",
    marginTop: -3,
  },
});