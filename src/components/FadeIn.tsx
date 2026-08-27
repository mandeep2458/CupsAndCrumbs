import { useEffect, useRef } from "react";
import { Animated } from "react-native";

export function FadeIn({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: any;
}) {
  const opacity = useRef(
    new Animated.Value(0),
  ).current;

  const translateY = useRef(
    new Animated.Value(25),
  ).current;

  useEffect(() => {
    const animation =
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 650,
          delay,
          useNativeDriver: true,
        }),

        Animated.spring(translateY, {
          toValue: 0,
          delay,
          damping: 16,
          stiffness: 110,
          useNativeDriver: true,
        }),
      ]);

    animation.start();

    return () => {
      animation.stop();
    };
  }, [delay, opacity, translateY]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity,
          transform: [
            {
              translateY,
            },
          ],
        },
      ]}>
      {children}
    </Animated.View>
  );
}