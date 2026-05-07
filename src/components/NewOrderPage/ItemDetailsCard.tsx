import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

export default function ItemDetailsCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>اسم القطعة</Text>
      <TextInput style={styles.fullInput} placeholder="كنبة ثلاثية" placeholderTextColor="#222" textAlign="right" />

      <View style={styles.twoRow}>
        <View style={styles.halfBox}>
          <Text style={styles.label}>الكمية</Text>
          <TextInput style={styles.input} placeholder="1" placeholderTextColor="#777" textAlign="center" />
        </View>

        <View style={styles.halfBox}>
          <Text style={styles.label}>الوزن التقديري (كجم)</Text>
          <TextInput style={styles.input} placeholder="مثلاً 50" placeholderTextColor="#8b94a5" textAlign="center" />
        </View>
      </View>

      <Text style={styles.label}>الأبعاد (سم)</Text>

      <View style={styles.dimRow}>
        <TextInput style={styles.dimInput} placeholder="طول" textAlign="center" />
        <TextInput style={styles.dimInput} placeholder="عرض" textAlign="center" />
        <TextInput style={styles.dimInput} placeholder="ارتفاع" textAlign="center" />

        <TouchableOpacity style={styles.deleteBtn}>
          <Feather name="trash-2" size={22} color="#d30000" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 22,
    borderRadius: 25,
    padding: 27,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#eee",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#222",
    textAlign: "right",
    marginBottom: 8,
  },
  fullInput: {
    height: 50,
    backgroundColor: "#F1F2F3",
    borderRadius: 25,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 18,
  },
  twoRow: {
    flexDirection: "row-reverse",
    gap: 22,
    marginBottom: 18,
  },
  halfBox: {
    flex: 1,
  },
  input: {
    height: 50,
    backgroundColor: "#F1F2F3",
    borderRadius: 25,
    fontSize: 18,
  },
  dimRow: {
    flexDirection: "row-reverse",
    gap: 12,
    alignItems: "center",
  },
  dimInput: {
    flex: 1,
    height: 45,
    backgroundColor: "#F1F2F3",
    borderRadius: 22,
    fontSize: 14,
  },
  deleteBtn: {
    width: 90,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#FFF4F4",
    justifyContent: "center",
    alignItems: "center",
  },
});