import {Topbar} from '@components';
import React, {useState} from 'react';
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  useColorScheme,
} from 'react-native';

const FuctionScreen = () => {
  const [display, setDisplay] = useState('');
  const [result, setResult] = useState(null);
  const darkmode = useColorScheme();
  const handlePress = value => {
    if (value === '=') {
      calculateResult();
    } else if (value === 'C') {
      setDisplay('');
      setResult(null);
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

  const renderButton = value => {
    return (
      <TouchableOpacity
        style={darkmode == 'light' ?styles.light_button:styles.button}
        onPress={() => handlePress(value)}>
        <Text style={darkmode == 'light' ?styles.light_buttonText:styles.buttonText}>{value}</Text>
      </TouchableOpacity>
    );
  }; 
  return (
    <View
      style={darkmode == 'light' ? styles.container_light : styles.container}>
      <Topbar title={'Calculator'} type={0} />
      <View
        style={
          darkmode == 'light'
            ? styles.light_displayContainer
            : styles.displayContainer
        }>
        <Text
          style={darkmode == 'light' ? styles.light_displayText : styles.displayText}>
          {display || '0'}
        </Text>
        {result !== null && <Text style={darkmode == 'light' ? styles.light_resultText :styles.resultText}>= {result}</Text>}
      </View>
      <View style={styles.buttonRow}>
        {['1', '2', '3', '+'].map(renderButton)}
      </View>
      <View style={styles.buttonRow}>
        {['4', '5', '6', '-'].map(renderButton)}
      </View>
      <View style={styles.buttonRow}>
        {['7', '8', '9', '*'].map(renderButton)}
      </View>
      <View style={styles.buttonRow}>
        {['C', '0', '=', '/'].map(renderButton)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#bbbbbb',
  },
  container_light: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#eeee',
  },
  dark_container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  light_displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: '#FFFF',
    padding: 20,
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: '#282828',
    padding: 20,
  },
  displayText: {
    fontSize: 40,
    color: '#fff',
  }, 
  light_displayText: {
    fontSize: 40,
    color: '#000',
  },
  resultText: {
    fontSize: 30,
    color: '#00e676',
  },
  light_resultText: {
    fontSize: 30,
    color: '#00e211',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  }, 
  button: {
    backgroundColor: '#333',
    padding: 20,
    margin: 10,
    borderRadius: 10,
    minWidth: 70,
    alignItems: 'center',
  },
   light_button: {
    backgroundColor: '#FFF',
    padding: 20,
    margin: 10,
    borderRadius: 10,
    minWidth: 70,
    alignItems: 'center',
  },
  light_buttonText: {
    fontSize: 24,
    color: '#000',
  },
  buttonText: {
    fontSize: 24,
    color: '#fff',
  },
});

export default FuctionScreen;
