// screens/ProfileScreen.tsx
import React from "react";
import { StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TopBar from "../components/ProfilePage/TopBar";
import Header from "../components/ProfilePage/Header";
import Stats from "../components/ProfilePage/Stats";
import BottomNav from "../components/ProfilePage/BottomNav";

const ProfileScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <TopBar />

      <ScrollView contentContainerStyle={styles.content}>
        <Header />
        <Stats />
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    padding: 16,
  },
});