import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';
import HomeScreen from '../Screens/HomeScreen/HomeScreen';
import DemoScreen from '../Screens/HomeScreen/AddGoalScreen';
import { Images, SVGs } from '../assets';

// import SendMoneyScreen from '../Screens/HomeScreen/SendMoneyScreen';
// import RequestMoneyScreen from '../Screens/HomeScreen/RequestMoneyScreen';
// import QrScreen from '../Screens/HomeScreen/QrScreen';
import { ROUTES } from './Routes';

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ROUTES.HOME}
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name={ROUTES.DEMO}
        component={DemoScreen}
        options={({ navigation }) => ({
          headerTitle: 'Add Goals', // No "Demo" title
          headerBackTitleVisible: false, // No "Home" text
          headerRight: () => null, // Remove ⋯ menu
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <SVGs.nav_back_icon style={styles.backIconStyle} />
            </TouchableOpacity>
          ),
        })}
      />
    </Stack.Navigator>
  );
}
const styles = StyleSheet.create({
  backButton: {
    width: 44, // iOS recommended touch area
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIconStyle: {
    width: 24,
    height: 24,
  },
});
