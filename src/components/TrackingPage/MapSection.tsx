import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function TrackingMapSection() {
  return (
    <View style={styles.mapContainer}>
      <Image
        style={styles.mapImage}
        source={{
          uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuB32kXk_8_WUGYbUwqv7kk2-09VRuX7drWhj6hA44LnLFQKleYTNbfPAYKq57-gCVgJVy1geJrBx_xC3HTBFNUjHwc-UTa4FFc0MUpJztYJbGXP-vrY29dkW4usLuvVqEOtymnRcOiSBs-mUNKKKJGzkbmlcg9dMmDt6EOEQ1dtV1GfhdlODOaixqt7vsBtw7iDMeFtuOFB0jIR3U2YAqOOdO5sPLi9H5osFxISzbN82MFcL-mB5rYt8Cb4_GMORpsCuMx5fno47tJL",
        }}
      />

      <View style={styles.currentLocationBadge}>
        <Ionicons name="location" size={16} color="#0b3a00" />
        <Text style={styles.currentLocationText}>
          الموقع الحالي: حي النخيل، الرياض
        </Text>
      </View>

      <TouchableOpacity style={styles.focusLocationButton}>
        <MaterialIcons name="my-location" size={24} color="#0b3a00" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    height: 260,
    borderRadius: 36,
    overflow: "hidden",
    position: "relative",
    marginBottom: 24,
  },
  mapImage: {
    width: "100%",
    height: "100%",
  },
  currentLocationBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    left: 16,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "rgba(11,58,0,0.1)",
  },
  currentLocationText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#0b3a00",
    textAlign: "right",
  },
  focusLocationButton: {
    position: "absolute",
    left: 16,
    bottom: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});