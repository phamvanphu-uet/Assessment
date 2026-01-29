import { Colors } from "@constants/Colors";
import { useAppTheme } from "@contexts/ThemeContext";
import { ColorTypes } from "@models/Common";

export function useThemeColor(
  props: { light?: string; dark?: string},
  colorName: ColorTypes,
) {
  const { theme } = useAppTheme();
  const colorFromProps = props[theme];
  
  if (colorFromProps) {
    return colorFromProps;
  }

  return Colors[theme][colorName];
}
