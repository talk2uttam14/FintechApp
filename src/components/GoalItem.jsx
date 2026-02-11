//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// create a component
function GoalItem(props) {
    return (
        <View style={styles.goalList} key={props.item.id}>
              <Text style={styles.goalItem} key={props.item.id}>
                {props.item.text}
              </Text>
            </View>
    );
};

// define your styles
const styles = StyleSheet.create({
    goalList: {
    margin: 8,
    borderRadius: 6,
    padding: 8,
    backgroundColor: '#570abc',
    },
    goalItem: {
    color: 'white',
    padding: 4,
    marginVertical: 2,
  },
});

//make this component available to the app
export default GoalItem;
