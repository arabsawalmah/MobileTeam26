import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const pastMoves = [
  {
    icon: "inventory-2",
    title: "نقل أثاث مكتبي",
    date: "12 سبتمبر",
    route: "من الرياض إلى الخبر",
  },
  {
    icon: "home",
    title: "نقل فيلا سكنية",
    date: "05 أغسطس",
    route: "داخل مدينة الرياض",
  },
  {
    icon: "redeem",
    title: "شحن قطع ثمينة",
    date: "18 يوليو",
    route: "من دبي إلى الرياض",
  },
] as const;

export default function PastMovesSection() {
  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>النقلات السابقة</Text>

      {pastMoves.map((move) => (
        <View key={move.title} style={styles.pastMoveCard}>
          <View style={styles.iconBox}>
            <MaterialIcons name={move.icon} size={28} color="#a1a1aa" />
          </View>

          <View style={styles.moveDetails}>
            <View style={styles.moveTitleRow}>
              <Text style={styles.moveTitle}>{move.title}</Text>
              <Text style={styles.completedBadge}>مكتملة</Text>
            </View>

            <Text style={styles.moveDescription}>
              {move.date} • {move.route}
            </Text>
          </View>

          <MaterialIcons name="chevron-left" size={28} color="#d4d4d8" />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginBottom: 48,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#145300",
    textAlign: "right",
    marginBottom: 24,
  },
  pastMoveCard: {
    backgroundColor: "#f3f4f5",
    borderRadius: 36,
    padding: 20,
    marginBottom: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 16,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 22,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  moveDetails: {
    flex: 1,
  },
  moveTitleRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  moveTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#191c1d",
  },
  completedBadge: {
    backgroundColor: "#e4e4e7",
    color: "#52525b",
    fontSize: 10,
    fontWeight: "900",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  moveDescription: {
    marginTop: 6,
    fontSize: 12,
    color: "#41493c",
    textAlign: "right",
  },
});