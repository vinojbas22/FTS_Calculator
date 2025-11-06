import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import IntroScreen from '../screen/IntroScreen';
import HomeScreen from '../screen/HomeScreen';
import FuctionScreen from '../screen/FuctionScreen';

const RootNavigator = createNativeStackNavigator();

export default function RootNavigation() {
  const StackConfig = {headerShown: false};
  return (
    <NavigationContainer>
        <RootNavigator.Navigator
          initialRouteName="IntroScreen"
          screenOptions={StackConfig}>
          <RootNavigator.Screen
            component={IntroScreen}
            name="IntroScreen"
          />
          <RootNavigator.Screen
            component={HomeScreen}
            name="HomeScreen"
          />
           <RootNavigator.Screen
            component={FuctionScreen}
            name="FuctionScreen"
          />
        
        </RootNavigator.Navigator>
    </NavigationContainer>
  );
}
