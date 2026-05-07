import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Header = () => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.mainTitle}>الإشعارات</Text>
        <Text style={styles.subText}>تابع آخر التحديثات لطلباتك</Text>
      </View>

      <TouchableOpacity>
        <Text style={styles.markAll}>تحديد الكل كمقروء</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subText: {
    color: "#666",
    fontSize: 12,
  },
  markAll: {
    color: "#0b3a00",
    fontWeight: "bold",
  },
});
