import AuthProvider from './src/context/AuthContext.js';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from './src/context/AuthContext.js';
import { Temp } from './src/components/temp.js';

export default function App() {

  return (
    <AuthProvider>
      <View style={styles.container}>
        <Text>Open up App.js to start working on your app!</Text>
        <Temp />
        <StatusBar style="auto" />
      </View>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
