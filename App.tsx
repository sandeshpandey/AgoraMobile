import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreens from './screens/HomeScreens';
import PostScreen from './screens/PostScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name='Home' component={HomeScreens} />
        <Tab.Screen name='Post' component={PostScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}