import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const PromoCard = () => {
  return (
    <View style={styles.promo}>
      <Text style={styles.promoTitle}>باقة VIP لنقل أسهل</Text>
      <Text style={styles.promoText}>تغليف وتأمين شامل لنقل آمن</Text>

      <TouchableOpacity style={styles.promoBtn}>
        <Text style={{ color: "#0b3a00", fontWeight: "bold" }}>اكتشف المزيد</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PromoCard;

const styles = StyleSheet.create({
  promo: {
    backgroundColor: "#0b3a00",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
  },
  promoTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  promoText: {
    color: "#ddd",
    marginVertical: 10,
  },
  promoBtn: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
});
