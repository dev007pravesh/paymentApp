import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { RootStackParamList } from '../navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../styles/globalStyles';


type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () =>
{
  const navigation = useNavigation<HomeScreenNavigationProp>();
  return (
    <View style={[styles.screen, styles.centerContent]}>
      <Text style={styles.headerCenter}>Welcome to the App</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('PaymentScreen',{transferType: "domestic"})}>
        <Text style={styles.buttonText}>Domestic Transfer</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('PaymentScreen', { transferType: "international" })}>
        <Text style={styles.buttonText}>International Transfer</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f5f5f5',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 30,
//     color: '#333',
//   },
//   button: {
//     backgroundColor: '#6200ea',
//     paddingVertical: 15,
//     paddingHorizontal: 30,
//     borderRadius: 10,
//     marginVertical: 10,
//     width: '80%',
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });
