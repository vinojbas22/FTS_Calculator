import React from 'react';
import { Path, Svg } from 'react-native-svg';
export default function BackIcon(props:any) {
  return (
    <Svg width="40" height="50" viewBox="0 0 29 29" fill="none">
    <Path d="M18.125 21.75L10.875 14.5L18.125 7.25" stroke={props.color?props.color:"white"} stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </Svg>
    
  );
}
