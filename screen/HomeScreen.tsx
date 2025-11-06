import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import tailwind from '@tailwind';
import {Topbar} from '@components';
import {useNavigation} from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';
import OneSignal from 'react-native-onesignal';

export default function HomeScreen() {
  const {height, width} = useWindowDimensions();
  const navigation = useNavigation();
  const [display, setDisplay] = useState('');
  const [result, setResult] = useState(null);
  const [value, setvalue] = useState('Simple Calculator ....');
  const OtherList = [' ', 'C', 'Delete', '='];
  const NumberList = [
    1,
    2,
    3,
    '+',
    4,
    5,
    6,
    '-',
    7,
    8,
    9,
    '*',
    '.',
    0,
    ' ',
    '/',
  ];
  // useEffect(() => {
  //   requestUserPermission();
  // }, []);
  // async function requestUserPermission() {
  //   try {
  //     const authStatus = await messaging().requestPermission();
  //     const enabled =
  //       authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //       authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  //     if (enabled) {
  //       // Greenlog('requestUserPermission', enabled);
  //       gettoken();
  //     } else {
  //       // Alert.alert(
  //       //   'Notification Permission Required',
  //       //   'This app requires notification permission to function properly. Please enable notification permissions in your device settings.',
  //       //   [
  //       //     { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
  //       //     { text: 'Allow', onPress: () => handleRequestPermission() },
  //       //   ],
  //       //   { cancelable: false }
  //       // );
  //       throw 'requested permmision denied';
  //     }
  //   } catch (err) {
  //     Redlog('requestUserPermission catch', err);
  //   }
  // }
  // async function gettoken() {
  //   try {
  //     if (Platform.OS == 'android') {
  //       let fcmToken = await messaging().getToken();
  //       console.log('\x1b[32m fcmToken', fcmToken);
  //       return fcmToken;
  //     } else {
  //       throw `Platform.os is ${Platform.OS}`;
  //     }
  //   } catch (err) {
  //     return 'test';
  //   }
  // }
  const handlePress = (value: any) => {
    if (value === '=') {
      calculateResult();
    } else if (value === 'C') {
      setDisplay('');
      setResult(null);
    } else if (value == 'Delete') {
      let newstring = display.slice(
        0,
        display.length > 1 ? display.length - 1 : 0,
      );
      if (newstring == '') {
        setDisplay(newstring);
        return;
      }
      setDisplay(newstring);
    } else {
      setDisplay(display + value);
    }
  };

  const calculateResult = () => {
    try {
      // Using eval to calculate the expression in the display
      const res = eval(display); // Caution: eval can be dangerous in production apps
      setResult(res);
    } catch (error) {
      setResult('Error');
    }
  };
  // if (true) {
  //   OneSignal.setExternalUserId(`01`);
  //   OneSignal.setSMSNumber('9344783372');
  //   OneSignal.sendTag('user_name', 'somu');
  //   OneSignal.sendTag('phone_number', '9344783372');
  // }
  return (
    <View style={[tailwind('h-full items-center ')]}>
      <Topbar title={'Calculator'} type={0} />

      <View style={[tailwind('')]}>
        <View
          style={[
            tailwind('justify-center my-2 py-3 mx-3 px-3  rounded border '),
          ]}>
          <Text
            style={[
              tailwind(' font-regular font-15 text-black'),
              {fontSize: 40},
            ]}>
            {display || 0}
          </Text>
          <Text
            style={[
              tailwind(' font-regular font-15 text-green-400 text-right'),
              {fontSize: 40},
            ]}>
            {result}
          </Text>
        </View>
        <View
          style={[
            tailwind('flex-row  flex-wrap'),
            {marginHorizontal: width / 20},
          ]}>
          {OtherList?.map((item: any, index: any) => {
            return (
              <TouchableOpacity
                key={index}
                // onPressIn={()=>{HandleOthers(item)}}
                onPress={() => {
                  handlePress(item);
                }}
                style={[
                  tailwind(
                    'bg-blue-300 border rounded  items-center justify-center ',
                  ),
                  {width: width / 5, height: width / 5, margin: width / 100},
                ]}>
                <Text style={[tailwind('font-regular font-15 text-white')]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <View
          style={[
            tailwind('flex-row  flex-wrap'),
            {marginHorizontal: width / 20},
          ]}>
          {NumberList?.map((item: any, index: any) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  handlePress(item);
                }}
                style={[
                  tailwind(
                    `${
                      (index + 1) % 4 == 0 || item == '.' || item === ' '
                        ? 'bg-blue-300 '
                        : 'bg-yellow-200'
                    } border rounded  items-center justify-center `,
                  ),
                  {width: width / 5, height: width / 5, margin: width / 100},
                ]}>
                <Text
                  style={[
                    tailwind(
                      `font-bold font-15 ${
                        (index + 1) % 4 == 0 || item == '.' || item === ' '
                          ? ' text-white'
                          : 'text-black'
                      }`,
                    ),
                  ]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const ActionComponent = (props: any) => {
  const {height, width} = useWindowDimensions();
  const navigation = useNavigation();
  const Init = props?.item;
  return (
    <TouchableOpacity
      // onPress={()=>{navigation?.navigate('FuctionScreen',{id:Init?.id})}}
      activeOpacity={1}
      key={Init?.id}
      style={[
        tailwind(
          ' items-center justify-center rounded-lg white-shadow bg-gray-300',
        ),
        {width: width / 2.5, height: width / 2.5, margin: width / 30},
      ]}>
      <Text style={[tailwind('font-regular font-20 text-white uppercase')]}>
        {Init?.name}
      </Text>
      <Text style={[tailwind('font-bold font-20 text-white')]}>
        {Init?.symbol}
      </Text>
    </TouchableOpacity>
  );
};
