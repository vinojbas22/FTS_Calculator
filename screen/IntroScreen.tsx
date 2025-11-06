import React from 'react';
import { Text, TouchableOpacity, View,useColorScheme,useWindowDimensions } from 'react-native';
import tailwind from '@tailwind';
import { Topbar } from '@components';
import {useNavigation} from '@react-navigation/native';

export default function IntroScreen() {
const {height, width} = useWindowDimensions();
const navigation = useNavigation();
  const darkmode = useColorScheme();

return (
<View style={[tailwind('h-full items-center '),{backgroundColor:darkmode=='light'?'#FFF':'#000'}]}>
{/* <Topbar title={'Intro Screen'} type={1}/> */}
<View style={[tailwind('items-center justify-center flex-1')]}>
<TouchableOpacity  style={[tailwind('bg-secondary p-3 rounded ')]} onPress={()=>{navigation?.navigate('FuctionScreen')}}>
<Text style={[tailwind('font-regular font-15 text-white')]}>Simple Calculator</Text>
</TouchableOpacity>
</View>
</View>
)
}