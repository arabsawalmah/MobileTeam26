import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

interface Props {
  label: string;
  placeholder?: string;
}

const InputField = ({ label, placeholder }: Props) => {
  return (  
    <View style={{ marginBottom: 10 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholder={placeholder} />
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    color: "#555",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 10,
  },
});