import { useRef } from "react";
import { Animated, Pressable } from "react-native";

export function PressScale({
  children,
  onPress,
  style,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: any;
}) {
  const scale = useRef(
    new Animated.Value(1),
  ).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      speed: 30,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      speed: 30,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      style={style}
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}>
      <Animated.View
        style={{
          transform: [{ scale }],
        }}>
        {children}
      </Animated.View>
    </Pressable>
  );
}