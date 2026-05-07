import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function CurrentMoveSection() {
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.activeBadge}>1 نشط</Text>
        <Text style={styles.sectionTitle}>النقلات الحالية</Text>
      </View>

      <View style={styles.activeMoveCard}>
        <View style={styles.leftGreenLine} />

        <View style={styles.cardTopRow}>
          <View style={styles.orderInfoRow}>
            <View style={styles.truckIconBox}>
              <MaterialIcons name="local-shipping" size={28} color="#145300" />
            </View>

            <View>
              <Text style={styles.orderId}>معرف الطلب #SS-892</Text>
              <Text style={styles.orderStatus}>قيد التنفيذ</Text>
            </View>
          </View>

          <View style={styles.dateBox}>
            <Text style={styles.dateLabel}>تاريخ النقل</Text>
            <Text style={styles.dateText}>24 أكتوبر، 2023</Text>
          </View>
        </View>

        <View style={styles.routeRow}>
          <View style={styles.routeSide}>
            <Text style={styles.routeLabel}>من</Text>
            <Text style={styles.routeText}>حي النخيل، الرياض</Text>
          </View>

          <View style={styles.routeArrowBox}>
            <View style={styles.line} />
            <MaterialIcons name="chevron-left" size={30} color="#145300" />
            <View style={styles.line} />
          </View>

          <View style={styles.routeSideLeft}>
            <Text style={styles.routeLabel}>إلى</Text>
            <Text style={styles.routeText}>حي الشاطئ، جدة</Text>
          </View>
        </View>

        <View style={styles.cardBottomRow}>
          <View style={styles.driverImagesRow}>
            <Image
              style={styles.driverImage}
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDetrRu0sra5jKN-5gKd3dPhkHx85GDgcy6zK7Hj1ExW6wmMCqaXtLPOfZADc2jJm-TOkvxqPIZMf_K770f59-Ah2d0HW9HrcCuf6Cs3qBXn4f0b6gy_WUl8dP6Bqz-_AxziInvAZ8RPNXrKPTz78XfQwTpTXxx6oB5lO0VICI5ixgz1MetINEsRZ3RdXJ6L54xEN4m2wwTRN-1VPOFq6PEDaJ34Fbld-_5wQftLb_pyhXNId63thbry_IwMuXjtAvqxOclK00HtqR4",
              }}
            />

            <View style={styles.moreDriversCircle}>
              <Text style={styles.moreDriversText}>+2</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.trackButton}>
            <Text style={styles.trackButtonText}>تتبع الشحنة</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginBottom: 48,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#145300",
  },
  activeBadge: {
    backgroundColor: "#aff592",
    color: "#042100",
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "900",
  },
  activeMoveCard: {
    backgroundColor: "#fff",
    borderRadius: 36,
    padding: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(11,58,0,0.05)",
    elevation: 2,
  },
  leftGreenLine: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 8,
    backgroundColor: "#145300",
  },
  cardTopRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  orderInfoRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },
  truckIconBox: {
    width: 52,
    height: 52,
    borderRadius: 22,
    backgroundColor: "rgba(175,245,146,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  orderId: {
    fontSize: 11,
    fontWeight: "900",
    color: "rgba(20,83,0,0.6)",
  },
  orderStatus: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: "900",
    color: "#191c1d",
    textAlign: "right",
  },
  dateBox: {
    alignItems: "flex-start",
  },
  dateLabel: {
    fontSize: 12,
    color: "#41493c",
  },
  dateText: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "900",
    color: "#191c1d",
  },
  routeRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    paddingVertical: 16,
  },
  routeSide: {
    flex: 1,
    alignItems: "flex-end",
  },
  routeSideLeft: {
    flex: 1,
    alignItems: "flex-start",
  },
  routeLabel: {
    fontSize: 12,
    color: "#41493c",
    marginBottom: 4,
  },
  routeText: {
    fontSize: 13,
    fontWeight: "900",
    color: "#191c1d",
  },
  routeArrowBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  line: {
    width: 28,
    height: 1,
    backgroundColor: "#e1e3e4",
  },
  cardBottomRow: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#edeeef",
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  driverImagesRow: {
    flexDirection: "row-reverse",
  },
  driverImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  moreDriversCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e7e8e9",
    borderWidth: 2,
    borderColor: "#fff",
    marginRight: -10,
    justifyContent: "center",
    alignItems: "center",
  },
  moreDriversText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#41493c",
  },
  trackButton: {
    backgroundColor: "#145300",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 22,
  },
  trackButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "900",
  },
});