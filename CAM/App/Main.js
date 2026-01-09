import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Main = () => {
  const navigation = useNavigation();
  const [lowVisionMode, setLowVisionMode] = useState(false);

  return (
    <View style={styles.body}>
      <View style={styles.top_container}>
        <Text style={lowVisionMode ? styles.lowVisionLogo : styles.logo}>Catch a Mouse</Text>
        <Switch
          value={lowVisionMode}
          onValueChange={(value) => setLowVisionMode(value)}
        />
      </View>
      <View style={styles.middle_container}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('MyPage')}>
          <Text style={lowVisionMode ? styles.lowVisionButtonText : styles.buttonText}>MY PAGE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Record')}>
          <Text style={lowVisionMode ? styles.lowVisionButtonText : styles.buttonText}>RECORD</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('History')}>
          <Text style={lowVisionMode ? styles.lowVisionButtonText : styles.buttonText}>HISTORY</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Setup')}>
          <Text style={lowVisionMode ? styles.lowVisionButtonText : styles.buttonText}>SET UP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: '#fff',
  },
  top_container: {
    marginTop: 10,
    textAlign: 'center',
    alignItems: 'center',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: 40,
  },
  lowVisionLogo: {
    fontWeight: 'bold',
    fontSize: 48,
  },
  middle_container: {
    marginTop: 35,
    textAlign: 'center',
    alignItems: 'center',
  },
  button: {
    width: '100%',
    height: 150,
    backgroundColor: 'lightgrey',
    marginBottom: 10,
    borderRadius: 0,
    borderWidth: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 30,
  },
  lowVisionButtonText: {
    fontWeight: 'bold',
    fontSize: 36,
  },
});

export default Main;