import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StatusBar, StyleSheet } from "react-native";

import MovesHeader from "../components/MyResPage/Header";
import MovesTitleSection from "../components/MyResPage/TitleSection";
import CurrentSection from "../components/MyResPage/CurrentSection";
import PastSection from "../components/MyResPage/PastSection";
import NewBanner from "../components/MyResPage/NewBanner";
import BottomNav from "../components/MyResPage/BottomNav";


export default function MovesScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <MovesHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <MovesTitleSection />
        <CurrentSection />
        <PastSection />
        <NewBanner />
      </ScrollView>

      <BottomNav/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 120,
  },
});