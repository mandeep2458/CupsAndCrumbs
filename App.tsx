import React, {
  ComponentType,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Icon from 'react-native-vector-icons/FontAwesome5'
import {
 
  StatusBar,
  
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import  MenuItemCard  from './src/components/MenuItemCard';
import { FilterCategory, MenuItem } from './src/types/MenuItem';
import { PressScale } from './src/components/PressScale';
import { COLORS } from './src/themes/colors';
import { CafeLanding } from './src/screens/CafeLanding';
import SplashScreen from './src/screens/Splash';

const RNStatusBar = StatusBar as ComponentType<any>;
export default function App() {
    const [showSplash, setShowSplash] = useState<boolean>(true);

  return (
    <SafeAreaProvider>
       <RNStatusBar barStyle="dark-content" backgroundColor='#F8F1E7' />
        <SafeAreaView  style={{ flex: 1, backgroundColor: '#F8F1E7'}}>
          {
           showSplash?(
                <SplashScreen
                  onFinish={() => setShowSplash(false)}/>):(<CafeLanding />)
          }

           
          
        </SafeAreaView>
     
    </SafeAreaProvider>
  );
}



