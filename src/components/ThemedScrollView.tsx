import { useThemeColor } from "@hooks/useThemeColor";
import { ColorTypes } from "@models/Common";
import { ScrollView, ScrollViewProps, View, ViewProps } from "react-native";

export type ThemedViewProps = ScrollViewProps & {
  lightColor?: string;
  darkColor?: string;
  colorName?: ColorTypes;
}

export function ThemedScrollView({
  style,
  contentContainerStyle,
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
    <ScrollView
      style={[
        {
          backgroundColor: bgColor,
        },
        style,
      ]}
      contentContainerStyle={contentContainerStyle}
      {...otherProps}
    />
  )
}
