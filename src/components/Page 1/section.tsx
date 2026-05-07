import React from "react";
import { Text, StyleSheet } from "react-native";

const SectionTitle = ({ title }: { title: string }) => {
  return <Text style={styles.title}>{title}</Text>;
};

export default SectionTitle;

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
    color: "#0185b2ff",
    paddingRight: 10,

  },
});