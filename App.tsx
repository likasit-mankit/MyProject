import 'react-native-gesture-handler'; // ต้องอยู่บรรทัดแรกสุดเสมอ!
import './global.css'; // สำคัญ: โหลด CSS เข้ามาเพื่อให้ uniwind ทำงาน

import React, { useEffect, useState } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

// 1. Import จาก Hero UI และ React Native Gesture Handler
import { HeroUINativeProvider, type HeroUINativeConfig } from 'heroui-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// import { withUniwind } from 'uniwind';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from './src/screens/MenuScreen';
import LoginScreen from './src/screens/LoginScreen';
import CardsScreen from './src/screens/CardsScreen';



const config: HeroUINativeConfig = {
  // Full type safety and autocomplete
  textProps: {
    allowFontScaling: true,
    maxFontSizeMultiplier: 1.5,
  },
  // Optional: disable all animations
  devInfo: {
    stylingPrinciples: true, // Optional: disable styling principles message
  },
  // Toast configuration options:
  // - false or 'disabled': Disable toast provider
  // - ToastProviderProps object: Configure toast settings
  toast: {
    defaultProps: {
      animation: true, // เปิดใช้งานแอนิเมชัน (รวมถึง Fade)
      variant: 'default',
      placement: 'top',
    },
    insets: {
      top: 0,
      bottom: 6,
      left: 12,
      right: 12,
    },
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

// const SafeAreaView = withUniwind(OriginalSafeAreaView)

// สร้าง Stack Navigator (ตัวสลับเปลี่ยนหน้าจอตัวหลัก)
const Stack = createNativeStackNavigator();

const App = () => {
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    // วัตถุประสงค์: จำลองการโหลดข้อมูล หรือรอให้ระบบพร้อม
    setTimeout(() => {
      setIsReady(true);
    }, 1000); // แสดงโลโก้ 2 วินาที
  }, []);

  // ส่วนของการแสดงผล Logo เปล่า
  if (!isReady) {
    return (
      <Animated.View
        entering={FadeIn.duration(500)} // จางเข้าใน 1 วินาที
        exiting={FadeOut}               // จางออกเมื่อหายไป
        className="flex-1 justify-center items-center bg-white">
        <Image
          source={require('./src/assets/RCL-logo.png')}
          className="w-40 h-40"
          resizeMode="contain"
        />
      </Animated.View>
    );
  }





  return (
    // 2. ครอบด้วย GestureHandlerRootView และใส่ flex: 1
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider style={styles.container}>
        <SafeAreaView style={styles.container}>
          {/* 3. ครอบด้วย HeroUIProvider เพื่อใช้ Theme และ Components */}
          <HeroUINativeProvider config={config} >
            {/* เปิดประตู Navigation Container */}
            <NavigationContainer>
              <Stack.Navigator initialRouteName="Menu" screenOptions={{ headerShown: false }}>
                {/* หน้าเมนูหลัก */}
                <Stack.Screen name="Menu" component={MenuScreen} />
                {/* หน้ารายการสินค้า */}
                <Stack.Screen name="Cards" component={CardsScreen} />
                {/* หน้า Login */}
                <Stack.Screen name="Login" component={LoginScreen} />
              </Stack.Navigator>
            </NavigationContainer>
          </HeroUINativeProvider>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};


export default App;
