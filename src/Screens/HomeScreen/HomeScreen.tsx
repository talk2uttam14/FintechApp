//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '../../Navigation/Routes';
type Props = NativeStackScreenProps<any>;

// create a component
const HomeScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <Text>HomeScreen</Text>
          <Button title="Go to Add Goals"
              onPress={() => navigation.navigate(ROUTES.DEMO)} />
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#2c3e50',
    },
});

//make this component available to the app
export default HomeScreen;
