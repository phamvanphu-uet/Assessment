import { StyleSheet, Text, type TextProps } from 'react-native';
 
import { Colors } from '@constants/Colors';
import { useThemeColor } from '@hooks/useThemeColor';
import { ColorTypes } from '@models/Common';
import normalize from '@/src/utils/Normalize.util';
import { Sizes } from '@constants/Sizes';

export type TypeTextProps = 'default' | 'title' | 'defaultSemiBold' | 'semiMedium' | 'subtitle' | 'link' | 'header' | 'label' | 'error';
 
export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: TypeTextProps;
  txtColor?: ColorTypes;
  customColor?: string;
};
 
export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  txtColor,
  customColor,
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, txtColor || 'text');
 
  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        type === 'header' ? styles.header : undefined,
        type === 'semiMedium' ? styles.semiMedium : undefined,
        type === 'label' ? styles.label : undefined,
        type === 'error' ? styles.error : undefined,
        style,
        customColor && { color: customColor },
      ]}
      {...rest}
    />
  );
}
 
const styles = StyleSheet.create({
  default: {
    fontSize: normalize(Sizes.fontSize),
    lineHeight: normalize(24),
  },
  defaultSemiBold: {
    fontSize: normalize(Sizes.fontSize),
    lineHeight: normalize(24),
    fontWeight: '600',
  },
  semiMedium: {
    fontSize: normalize(Sizes.fontSize),
    lineHeight: normalize(24),
    fontWeight: '500',
  },
  header: {
    fontSize: normalize(24),
    fontWeight: '500',
    lineHeight: normalize(40),
  },
  error: {
    fontSize: normalize(Sizes.fontSize),
    lineHeight: normalize(24),
    color: Colors.light.danger,
  },
  label: {
    fontSize: normalize(16),
    fontWeight: '600',
    lineHeight: normalize(40),
  },
  title: {
    fontSize: normalize(20),
    fontWeight: 'bold',
    lineHeight: normalize(40),
  },
  subtitle: {
    fontSize: normalize(Sizes.fontSize),
    color: Colors.light.textGray,
  },
  link: {
    lineHeight: normalize(30),
    fontSize: normalize(14),
    color: Colors.light.primary,
  },
});
 