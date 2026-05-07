import React from "react";
import { View, Text, Modal, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const SuccessModal = ({ visible, onClose }: Props) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <MaterialIcons name="check-circle" size={80} color="#0b3a00" />

          <Text style={styles.title}>تم إرسال طلبك بنجاح</Text>
          <Text style={styles.desc}>سيتم مراجعة الطلب قريباً</Text>

          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.btnText}>إغلاق</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default SuccessModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    width: "80%",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0b3a00",
    marginTop: 10,
  },
  desc: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#0b3a00",
    padding: 10,
    borderRadius: 10,
  },
  btnText: {
    color: "#fff",
  },
});