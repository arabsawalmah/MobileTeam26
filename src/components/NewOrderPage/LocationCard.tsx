import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LocationCard() {
  return (
    <View style={styles.locationCard}>
      <Text style={styles.locationLabel}>نقطة الاستلام</Text>

      <View style={styles.whiteInput}>
        <Ionicons name="locate-outline" size={32} color="#003b00" />
        <Text style={styles.inputText}>حي الملقا، الرياض</Text>
      </View>

      <Text style={styles.locationLabel}>نقطة التسليم</Text>

      <View style={styles.whiteInput}>
        <Ionicons name="location-outline" size={32} color="#d30000" />
        <Text style={styles.placeholder}>إلى أين تريد النقل؟</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  locationCard: {
    backgroundColor: "#F1F2F3",
    marginHorizontal: 22,
    borderRadius: 32,
    padding: 32,
  },
  locationLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#222",
    textAlign: "right",
    marginBottom: 10,
  },
  whiteInput: {
    height: 72,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 22,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#ddd",
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 15,
  },
  inputText: {
    flex: 1,
    textAlign: "right",
    fontSize: 15,
    color: "#222",
  },
  placeholder: {
    flex: 1,
    textAlign: "right",
    fontSize: 16,
    color: "#9ba6b8",
  },
});