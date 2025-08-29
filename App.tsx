import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Footer } from './components/footer';
import { Header } from './components/header';


export default function App() {
  return (
    <View style={styles.container}>
      <Header/>
      <View style={styles.body}>

      </View>
      <Text>oieeeeee</Text>
      <Footer/>
      <StatusBar style="auto"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16
  },
  body: {
    flex: 1,
    backgroundColor: '#fff'
  }
});
