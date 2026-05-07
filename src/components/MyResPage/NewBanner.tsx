import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function NewMoveBanner() {
  return (
    <View style={styles.bannerContainer}>
      <View style={styles.bannerContent}>
        <Text style={styles.bannerTitle}>هل تخطط لنقلة جديدة؟</Text>
        <Text style={styles.bannerSubtitle}>
          احصل على تسعيرة فورية في أقل من دقيقة
        </Text>

        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>ابدأ طلبًا جديدًا</Text>
        </TouchableOpacity>
      </View>

      <MaterialIcons
        name="local-shipping"
        size={150}
        color="rgba(20,83,0,0.08)"
        style={styles.backgroundTruck}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    backgroundColor: "#ecfdf5",
    borderRadius: 36,
    padding: 32,
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
    marginBottom: 20,
  },
  bannerContent: {
    alignItems: "center",
    zIndex: 2,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#145300",
    marginBottom: 8,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "#41493c",
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(20,83,0,0.1)",
  },
  startButtonText: {
    color: "#145300",
    fontSize: 14,
    fontWeight: "900",
  },
  backgroundTruck: {
    position: "absolute",
    right: -35,
    bottom: -35,
  },
});