import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Start from './Start';
import Login from './Login';
import Main from './Main';
import MyPage from './MyPage';
import Record from './Record';
import History from './History';
import Setup from './Setup';
import Recording from './Recording';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Start">
        <Stack.Screen name="Start" component={Start} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Main" component={Main} />
        <Stack.Screen name="MyPage" component={MyPage} />
        <Stack.Screen name="Record" component={Record} />
        <Stack.Screen name="History" component={History} />
        <Stack.Screen name="Setup" component={Setup} />
        <Stack.Screen name="Recording" component={Recording} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;