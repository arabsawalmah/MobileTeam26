import { View, Text, StyleSheet } from "react-native";

export default function Intro() {
  return (
    <View style={styles.intro}>
      <Text style={styles.mainTitle}>ماذا ستنقل اليوم؟</Text>
      <Text style={styles.subTitle}>يرجى إضافة تفاصيل المنقولات أدناه</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: {
    alignItems: "flex-end",
    paddingHorizontal: 35,
    paddingTop: 35,
  },
  mainTitle: {
    fontSize: 25,
    fontWeight: "900",
    color: "#003b00",
  },
  subTitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#333",
  },
});