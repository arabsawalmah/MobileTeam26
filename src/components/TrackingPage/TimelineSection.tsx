import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";

const shipmentSteps = [
  {
    title: "تم استلام الطلب",
    description: "تم تأكيد طلبك وجدولة الموعد بنجاح",
    status: "done",
  },
  {
    title: "السائق في الطريق",
    description: "السائق الآن يتوجه إلى نقطة التحميل الخاصة بك",
    status: "active",
  },
  {
    title: "الوصول لموقع التحميل",
    description: "بانتظار وصول الشاحنة للموقع",
    status: "pending",
  },
  {
    title: "اكتملت عملية النقل",
    description: "سيتم التحديث فور انتهاء المهمة",
    status: "pending",
  },
] as const;

export default function ShipmentStatusTimeline() {
  return (
    <View style={styles.timelineCardContainer}>
      <View style={styles.timelineTitleRow}>
        <MaterialIcons name="schedule" size={18} color="#0b3a00" />
        <Text style={styles.timelineTitle}>حالة الشحنة</Text>
      </View>

      <View style={styles.timelineStepsContainer}>
        <View style={styles.timelineVerticalLine} />

        {shipmentSteps.map((step) => (
          <TimelineStep
            key={step.title}
            title={step.title}
            description={step.description}
            status={step.status}
          />
        ))}
      </View>
    </View>
  );
}

type TimelineStepProps = {
  title: string;
  description: string;
  status: "done" | "active" | "pending";
};

function TimelineStep({ title, description, status }: TimelineStepProps) {
  const isDoneStep = status === "done";
  const isPendingStep = status === "pending";

  return (
    <View style={[styles.timelineStepRow, isPendingStep && styles.pendingTimelineStep]}>
      <View style={styles.timelineStepCircle}>
        {isDoneStep ? (
          <Feather name="check" size={13} color="#fff" />
        ) : (
          <View style={styles.timelineStepInnerDot} />
        )}
      </View>

      <View>
        <Text style={[styles.timelineStepTitle, isPendingStep && styles.pendingStepTitle]}>
          {title}
        </Text>

        <Text style={[styles.timelineStepDescription, isPendingStep && styles.pendingStepDescription]}>
          {description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  timelineCardContainer: {
    backgroundColor: "#f3f4f5",
    borderRadius: 36,
    padding: 24,
  },
  timelineTitleRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    marginBottom: 28,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0b3a00",
  },
  timelineStepsContainer: {
    position: "relative",
    gap: 34,
  },
  timelineVerticalLine: {
    position: "absolute",
    top: 8,
    bottom: 8,
    right: 10,
    width: 4,
    borderRadius: 999,
    backgroundColor: "#d1fae5",
  },
  timelineStepRow: {
    position: "relative",
    paddingRight: 42,
  },
  timelineStepCircle: {
    position: "absolute",
    right: 0,
    top: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#0b3a00",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#ecfdf5",
  },
  timelineStepInnerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#fff",
  },
  timelineStepTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0b3a00",
    textAlign: "right",
  },
  timelineStepDescription: {
    fontSize: 12,
    color: "#41493c",
    marginTop: 6,
    textAlign: "right",
  },
  pendingTimelineStep: {
    opacity: 0.45,
  },
  pendingStepTitle: {
    color: "#57534e",
  },
  pendingStepDescription: {
    color: "#78716c",
  },
});