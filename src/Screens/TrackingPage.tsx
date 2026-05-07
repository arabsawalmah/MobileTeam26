import React from "react";
import { ScrollView, StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TrackingHeader from "../components/TrackingPage/TopBar";
import TrackingMapSection from "../components/TrackingPage/MapSection";
import DriverInfoCard from "../components/TrackingPage/DriverCard";
import ShipmentStatusTimeline from "../components/TrackingPage/TimelineSection";
import TrackingBottomNavigation from "../components/TrackingPage/BottomNav";

export default function ShipmentTrackingScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <TrackingHeader />

      <ScrollView
        style={styles.pageContent}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TrackingMapSection />
        <DriverInfoCard />
        <ShipmentStatusTimeline />
      </ScrollView>

      <TrackingBottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  pageContent: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 140,
  },
});