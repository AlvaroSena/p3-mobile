import { SafeAreaView, StyleSheet } from "react-native";
import TelaJogo from "../screens/TelaJogo";

export default function Inicio() {
  return (
    <SafeAreaView style={styles.container}>
      <TelaJogo />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4361ee",
  },
});
