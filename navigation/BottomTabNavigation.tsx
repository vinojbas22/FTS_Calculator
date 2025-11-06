import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import tailwind from '@tailwind';
import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import CustomBottomTab from '../sharedComponents/atoms/CustomBottomTab';
import { Account, Cart, Favourite, Home, Login } from './StackNavigation';
const config = {headerShown: false};

const BottomTab = createBottomTabNavigator();

export default function BottomTabNavigation(props: any) {
  const UserState = useSelector((state: any) => state.user.userinfo);
  // console.log("UserState",UserState)
  return (
    
    <BottomTab.Navigator
      screenOptions={config}
      tabBar={props => <CustomBottomTab {...props} />}>
      <BottomTab.Screen name="Home" component={Home} />
      {/* <BottomTab.Screen name="Favorites" component={Favourite} />
      <BottomTab.Screen name="Cart" component={Cart} />
      {UserState ? (
        <BottomTab.Screen name="Account" component={Account} />
      ) : (
        <BottomTab.Screen name="Login" component={Login} />
      )} */}
    </BottomTab.Navigator>
  );
}
