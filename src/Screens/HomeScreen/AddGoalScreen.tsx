import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  TouchableOpacity,
  ScrollView,
  FlatList
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import GoalItem from '../../components/GoalItem';

const DemoScreen = () => {
const [goal, setGoal] = useState('');
const [goalsList, setGoalsList] = useState<{ id: string; text: string }[]>([]);

function handleAddGoal() {
  console.log('Add Goal button pressed:', goal);
  if (goal.trim() === '') {
    console.log('Empty goal, not adding.');
    return; 
  }
   setGoalsList(currentGoals => [
     ...currentGoals,
     {
       id: Math.random().toString(), // unique key
       text: goal,
     },
   ]);
  setGoal('');
  } 
  function handleInputChange(text: string) {
    setGoal(text);
    console.log('Input changed:', text);
  }




  return (
    <SafeAreaView>
      <View style={styles.appContainer}>
        <TextInput
          style={styles.inputStyle}
          placeholder="Add Goals here...."
          value={goal}
          onChangeText={handleInputChange}
        />
        <TouchableOpacity style={styles.buttonStyle} onPress={handleAddGoal}>
          <Text style={styles.buttonTextStyle}>Add Goal</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.removeButtonStyle}
          onPress={() => setGoalsList([])}
        >
          <Text style={styles.buttonTextStyle}>Remove all</Text>
        </TouchableOpacity>
      </View>
      <View style={{ marginTop: 20, alignItems: 'center' }}>
        <Text>Your Goals</Text>
      </View>
      <FlatList
        data={goalsList}
        renderItem={itemData => {
          return <GoalItem item={itemData.item} />;
        }}
        alwaysBounceVertical={false}
      ></FlatList>
    </SafeAreaView>
  );
};

          

const styles = StyleSheet.create({
  appContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputStyle: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    margin: 10,
    width: '50%',
    borderRadius: 20,
  },
  buttonStyle: {
    padding: 10,
    margin: 5,
    backgroundColor: '#2196F3',
    borderRadius: 20,
  },
  removeButtonStyle: {
    padding: 10,
    margin: 5,
    backgroundColor: '#ea1c23',
    borderRadius: 20,
  },
  buttonTextStyle: {
    color: '#fff',
    textAlign: 'center',
  },
});

export default DemoScreen;
