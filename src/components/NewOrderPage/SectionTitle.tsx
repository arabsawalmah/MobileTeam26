import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = {
  title: string;
  icon: keyof typeof Feather.glyphMap;
};

export default function SectionTitle({ title, icon }: Props) {
  return (
    <View style={styles.sectionTitleRow}>
      <Feather name={icon} size={28} color="#003b00" />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitleRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 28,
    marginTop: 30,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#003b00",
  },
});