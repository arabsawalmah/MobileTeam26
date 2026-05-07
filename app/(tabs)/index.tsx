import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NewOrderPage from "@/src/Screens/NewOrderPage";




export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <NewOrderPage/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 container: {
  flex:1,
  backgroundColor:"#f8f9fa" 
    }
});
