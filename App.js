import { StatusBar } from 'expo-status-bar';
import clock from './Clock'
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <clock/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: flex;
    justify-Content: center;
    align-items: center;
    height: 100vh;

  },
});
