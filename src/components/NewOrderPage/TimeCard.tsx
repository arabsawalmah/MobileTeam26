import { View, Text, TextInput, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";

export default function TransportScheduleSection() {
  const [selectedDateTime, setSelectedDateTime] = useState("");

  return (
    <View style={styles.scheduleContainer}>
      
      <Text style={styles.inputLabel}>
        أدخل التاريخ والوقت المفضل
      </Text>

      <View style={styles.inputWithIconContainer}>
        
        <Feather name="clock" size={24} color="#003b00" />

        <TextInput
          style={styles.dateTimeInput}
          placeholder="مثال: يوم الخميس الساعة 4 مساءً"
          placeholderTextColor="#9ba6b8"
          value={selectedDateTime}
          onChangeText={setSelectedDateTime}
          textAlign="right"
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  scheduleContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 22,
    borderRadius: 32,
    padding: 32,
    borderWidth: 1,
    borderColor: "#eee",
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#222",
    textAlign: "right",
    marginBottom: 10,
  },

  inputWithIconContainer: {
    height: 60,
    backgroundColor: "#F1F2F3",
    borderRadius: 25,
    paddingHorizontal: 20,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
  },

  dateTimeInput: {
    flex: 1,
    fontSize: 15,
    color: "#222",
    textAlign: "right",
  },
});