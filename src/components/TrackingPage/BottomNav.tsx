import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type NavItem = {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  active?: boolean;
};

const bottomNavigationItems: NavItem[] = [
  { icon: "explore", label: "الرئيسية" },
  { icon: "local-shipping", label: "نقلاتي", active: true },
  { icon: "notifications-none", label: "التنبيهات" },
  { icon: "account-circle", label: "الحساب" },
];

export default function TrackingBottomNavigation() {
  return (
    <View style={styles.bottomNavigationContainer}>
      {bottomNavigationItems.map((item) => (
        <BottomNavigationItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          active={item.active}
        />
      ))}
    </View>
  );
}

type BottomNavigationItemProps = {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  active?: boolean;
};

function BottomNavigationItem({ icon, label, active }: BottomNavigationItemProps) {
  return (
    <TouchableOpacity
      style={[styles.bottomNavigationItem, active && styles.activeBottomNavigationItem]}
    >
      <MaterialIcons name={icon} size={24} color={active ? "#fff" : "#999"} />

      <Text style={[styles.bottomNavigationLabel, active && styles.activeBottomNavigationLabel]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bottomNavigationContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderTopLeftRadius: 42,
    borderTopRightRadius: 42,
    paddingTop: 12,
    paddingBottom: 24,
    paddingHorizontal: 10,
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    elevation: 12,
  },
  bottomNavigationItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  activeBottomNavigationItem: {
    backgroundColor: "#0b3a00",
    paddingHorizontal: 20,
  },
  bottomNavigationLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "700",
    color: "#999",
  },
  activeBottomNavigationLabel: {
    color: "#fff",
  },
});