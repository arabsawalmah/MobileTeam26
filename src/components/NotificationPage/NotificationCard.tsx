import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export type NotificationType = {
  id: number;
  title: string;
  message: string;
  type: string;
  time: string;
};

type Props = {
  item: NotificationType;
};

const renderIcon = (type: string) => {
  switch (type) {
    case "offer":
      return "person-pin-circle";
    case "active":
      return "local-shipping";
    case "promo":
      return "redeem";
    default:
      return "notifications";
  }
};

const NotificationCard = ({ item }: Props) => {
  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <MaterialIcons
          name={renderIcon(item.type) as any}
          size={24}
          color="#0b3a00"
        />
      </View>

      <View style={{ flex: 1 }}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>

        <Text style={styles.message}>{item.message}</Text>

        {item.type === "offer" && (
          <View style={styles.actions}>
            <TouchableOpacity style={styles.acceptBtn}>
              <Text style={styles.btnText}>قبول</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.rejectBtn}>
              <Text>رفض</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default NotificationCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row-reverse",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e6f5e6",
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
  },
  cardTitle: {
    fontWeight: "bold",
  },
  time: {
    fontSize: 10,
    color: "#888",
  },
  message: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  actions: {
    flexDirection: "row-reverse",
    gap: 10,
    marginTop: 10,
  },
  acceptBtn: {
    backgroundColor: "#0b3a00",
    padding: 8,
    borderRadius: 8,
  },
  rejectBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
  },
});
