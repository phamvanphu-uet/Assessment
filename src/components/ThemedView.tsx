import { useThemeColor } from "@hooks/useThemeColor";
import { ColorTypes } from "@models/Common";
import { View, ViewProps } from "react-native";

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  colorName?: ColorTypes;
}

export function ThemedView({
  style,
  lightColor,
  darkColor,
  colorName = 'background',
  ...otherProps
}: ThemedViewProps) {
  const bgColor = useThemeColor({
    light: lightColor,
    dark: darkColor
  }, colorName);
  return (
    <View
      style={[
        {
          backgroundColor: bgColor,
        },
        style,
      ]}
      {...otherProps}
    />
  )
}
