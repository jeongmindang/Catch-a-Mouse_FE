import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const Record = () => {
  const navigation = useNavigation();

  const [boxes, setBoxes] = useState([]);

  useEffect(() => {
    const loadBoxes = async () => {
      try {
        const saved = await AsyncStorage.getItem('boxes');
        if (saved) {
          setBoxes(JSON.parse(saved));
        }
      } catch (error) {
        console.error('Failed to load boxes from storage', error);
      }
    };

    loadBoxes();
  }, []);

  const addBox = () => {
    setBoxes([...boxes, { name: '', relation: '' }]);
  };

  const handleInputChange = (index, field, value) => {
    const newBoxes = [...boxes];
    newBoxes[index][field] = value;
    setBoxes(newBoxes);
  };

  const deleteBox = (index) => {
    const newBoxes = boxes.filter((box, i) => i !== index);
    setBoxes(newBoxes);
  };

  const saveBoxes = async () => {
    try {
      await AsyncStorage.setItem('boxes', JSON.stringify(boxes));
      console.log('Saved:', boxes);
    } catch (error) {
      console.error('Failed to save boxes to storage', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.logo}>Catch a Mouse</Text>
      </View>
      <View style={styles.middleContainer}>
        <Text style={styles.pageName}>R E C O R D</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.mainContainer}>
        <TouchableOpacity style={styles.plusButton} onPress={addBox}>
          <Text style={styles.plusText}>+</Text>
        </TouchableOpacity>
        {boxes.map((box, index) => (
          <View key={index} style={styles.box}>
            <View style={styles.inputContainer}>
              <Text>이름: </Text>
              <TextInput
                style={styles.input}
                value={box.name}
                onChangeText={(text) => handleInputChange(index, 'name', text)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text>관계: </Text>
              <TextInput
                style={styles.input}
                value={box.relation}
                onChangeText={(text) => handleInputChange(index, 'relation', text)}
              />
            </View>

            <View style={styles.textButtonContainer}>
              <Text style={styles.recording} onPress={() => navigation.navigate('Recording')}>녹음</Text>
              <Text style={styles.delete} onPress={() => deleteBox(index)}>삭제</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.saveButton} onPress={saveBoxes}>
          <Text style={styles.saveText}>저장하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: 50,
  },
  middleContainer: {
    alignItems: 'center',
  },
  pageName: {
    fontWeight: 'bold',
    fontSize: 30,
  },
  mainContainer: {
    alignItems: 'center',
    margin: 20,
  },
  plusButton: {
    width: '98%',
    height: 50,
    backgroundColor: 'white',
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  plusText: {
    fontSize: 24,
  },
  box: {
    width: '98%',
    height: 180,
    backgroundColor: 'lightgray',
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  input: {
    margin: 5,
    width: '40%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingLeft: 5,
  },
  textButtonContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  recording: {
    margin: 10,
    color: 'blue',
  },
  delete: {
    margin: 10,
    color: 'red',
  },
  bottomContainer: {
    backgroundColor: '#ddd',
    alignItems: 'center',
    padding: 10,
  },
  saveButton: {
    width: '100%',
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#fff',
  },
  saveText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Record;