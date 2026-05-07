import { ScrollView, StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddButton from "../components/NewOrderPage/AddButton";
import Intro from "../components/NewOrderPage/Intro";
import ItemDetailsCard from "../components/NewOrderPage/ItemDetailsCard";
import LocationCard from "../components/NewOrderPage/LocationCard";
import SectionTitle from "../components/NewOrderPage/SectionTitle";
import SubmitButton from "../components/NewOrderPage/SubmitButton";
import TimeCard from "../components/NewOrderPage/TimeCard";
import TopBar from "../components/NewOrderPage/TopBar";

export default function NewOrderPage() {
  return (
    <SafeAreaView style={styles.page}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />

      <TopBar />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Intro />
        <AddButton />

        <SectionTitle icon="archive" title="تفاصيل المنقولات" />
        <ItemDetailsCard />

        <SectionTitle icon="map-pin" title="الموقع والوجهة" />
        <LocationCard />

        <SectionTitle icon="calendar" title="توقيت النقل" />
        <TimeCard />

        <SubmitButton />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F7F8F9",
  },
});
