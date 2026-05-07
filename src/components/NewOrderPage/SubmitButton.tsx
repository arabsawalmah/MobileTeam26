import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

export default function SubmitButton() {
  return (
    <TouchableOpacity style={styles.submitBtn}>
      <Feather name="send" size={30} color="#fff" />
      <Text style={styles.submitText}>إرسال طلب النقل</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  submitBtn: {
    height: 82,
    backgroundColor: "#004600",
    borderRadius: 18,
    marginHorizontal: 32,
    marginTop: 48,
    marginBottom: 40,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
    elevation: 10,
  },
  submitText: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "900",
  },
});