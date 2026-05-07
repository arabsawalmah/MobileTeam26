import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function DriverInfoCard() {
  return (
    <View style={styles.driverCardContainer}>
      <View style={styles.driverInfoRow}>
        <View style={styles.driverImageWrapper}>
          <Image
            style={styles.driverImage}
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRtjcDEQY624Pg2bAilLdz_EbCNdYQ-h_qDA_hyB6M3p6jhxp8UIYpSS61mY-McOztjhlDJqUsq_5wrzMa0BDW33P34GGpx7N9T3nLv7SkVUw2KD6m1tZLHjlstPvXCEOmccqvImQqVpHJFHvOcdaXlGowBvGF4TW-LifzjXAgWA_kTSR5G09iaJ7zx3cwAA_G3PE2UC_p6W7keToBV9fvFW5wBeFJj5H4BHdMMrPrHcyQD1vmgXKzcC7HoiaJNkXfWpyt4DDXGEhO",
            }}
          />

          <View style={styles.verifiedBadge}>
            <MaterialIcons name="verified" size={14} color="#fff" />
          </View>
        </View>

        <View style={styles.driverDetailsContainer}>
          <View style={styles.driverNameAndRatingRow}>
            <Text style={styles.driverName}>أحمد السعيد</Text>

            <View style={styles.driverRatingBadge}>
              <Text style={styles.driverRatingText}>4.9</Text>
              <MaterialIcons name="star" size={14} color="#0b3a00" />
            </View>
          </View>

          <Text style={styles.vehicleDetails}>
            شاحنة نقل كبيرة • رقم اللوحة ح ل و ٢٢١
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.whatsappContactButton}>
        <Ionicons name="chatbubble-ellipses-outline" size={22} color="#fff" />
        <Text style={styles.whatsappContactText}>تواصل عبر واتساب</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  driverCardContainer: {
    backgroundColor: "#fff",
    borderRadius: 36,
    padding: 24,
    marginBottom: 24,
    elevation: 2,
  },
  driverInfoRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 16,
    marginBottom: 24,
  },
  driverImageWrapper: {
    position: "relative",
  },
  driverImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#ecfdf5",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#0b3a00",
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  driverDetailsContainer: {
    flex: 1,
  },
  driverNameAndRatingRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  driverName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#191c1d",
  },
  driverRatingBadge: {
    backgroundColor: "#ecfdf5",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  driverRatingText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#0b3a00",
  },
  vehicleDetails: {
    marginTop: 6,
    fontSize: 13,
    color: "#41493c",
    textAlign: "right",
  },
  whatsappContactButton: {
    backgroundColor: "#0b3a00",
    height: 56,
    borderRadius: 28,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  whatsappContactText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
  },
});