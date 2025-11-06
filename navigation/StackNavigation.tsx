import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavouriteScreen } from '@Screens';
import React from 'react';
import AccountScreen from '../Screen/AccountScreen';
import CartScreen from '../Screen/CartScreen';
import HomeScreen from '../Screen/HomeScreen';
import LoginScreen from '../Screen/LoginScreen';
import OtpScreen from '../Screen/OtpScreen';
const HomeStack = createNativeStackNavigator();
const FavouriteStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();
const AccountStack = createNativeStackNavigator();
const StackConfig = {headerShown: false};

export function Home(props: any) {
  return (
    <HomeStack.Navigator screenOptions={StackConfig}>
      <HomeStack.Screen name="HomeScreen" component={HomeScreen} />
    </HomeStack.Navigator>
  );
}
export function Favourite(props: any) {
  return (
    <FavouriteStack.Navigator screenOptions={StackConfig}>
          <FavouriteStack.Screen
            component={FavouriteScreen}
            name="FavouriteScreen"
          />
      {/* <FavouriteStack.Screen name="FavouriteScreen" component={FavouriteScreen} /> */}
    </FavouriteStack.Navigator>
  );
}
export function Cart(props: any) {
  return (
    <CartStack.Navigator screenOptions={StackConfig}>
      <CartStack.Screen name="CartScreen" component={CartScreen} />
    </CartStack.Navigator>
  );
}
export function Account(props: any) {
  return (
    <AccountStack.Navigator screenOptions={StackConfig}>
      <AccountStack.Screen name="AccountScreen" component={AccountScreen} />
    </AccountStack.Navigator>
  );
}
export function Login(props: any) {
  return (
    <AccountStack.Navigator screenOptions={StackConfig}>
      <AccountStack.Screen name="LoginScreen" component={LoginScreen} />
      <AccountStack.Screen name="OtpScreen" component={OtpScreen} />
    </AccountStack.Navigator>
  );
}
