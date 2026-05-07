import React, { useState } from "react";
import { ScrollView, TouchableOpacity, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "../components/Page 1/header";
import SectionTitle from "../components/Page 1/section";
import InputField from "../components/Page 1/input";
import DriverCard from "../components/Page 1/cards";
import SuccessModal from "../components/Page 1/success";

export default function ArabPage() {
  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.content}>
        <SectionTitle title="ماذا ستنقل اليوم؟" />

        <SectionTitle title="تفاصيل المنقولات" />
        <InputField label="اسم القطعة" placeholder="كنبة" />
        <InputField label="الكمية" placeholder="1" />

        <SectionTitle title="الموقع والوجهة" />
        <InputField label="نقطة الاستلام" />
        <InputField label="نقطة التسليم" />

        <SectionTitle title="السائقين" />
        <DriverCard name="أحمد محمد" vehicle="شاحنة" rating={4.8} selected />
        <DriverCard name="خالد علي" vehicle="وانيت" rating={4.9} />
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={() => setShowSuccess(true)}>
        <Text style={styles.btnText}>إرسال</Text>
      </TouchableOpacity>

      <SuccessModal visible={showSuccess} onClose={() => setShowSuccess(false)} />
    </SafeAreaView>
  )
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  content: { padding: 16 },
  button: {
    backgroundColor: "#0b3a00",
    padding: 15,
    margin: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});