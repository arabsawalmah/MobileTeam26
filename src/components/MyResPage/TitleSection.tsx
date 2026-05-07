import { View, Text, StyleSheet } from "react-native";

export default function MovesTitleSection() {
  return (
    <View style={styles.titleContainer}>
      <Text style={styles.pageTitle}>نقلاتي</Text>
      <Text style={styles.pageSubtitle}>
        إدارة ومتابعة طلبات النقل الخاصة بك
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    marginBottom: 40,
    alignItems: "flex-end",
  },
  pageTitle: {
    fontSize: 38,
    fontWeight: "900",
    color: "#145300",
  },
  pageSubtitle: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "500",
    color: "#41493c",
  },
});