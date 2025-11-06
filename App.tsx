import tailwind from '@tailwind';
import React, { useEffect, useState } from 'react';
import {
  Image,
  Linking,
  Platform,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import RootNavigation from './navigation/RootNavigation';
import { SafeAreaView } from 'react-native-safe-area-context';
function App(): React.JSX.Element {
  const [offline, setOffline] = useState(false);
  const {width, height} = useWindowDimensions();
  

  return (
    <SafeAreaView  style={[tailwind('flex-1 bg-primary')]} >
      <StatusBar barStyle={'light-content'} backgroundColor="#9945ff" />
       <RootNavigation />
    </SafeAreaView>
  );
}

export default App;
