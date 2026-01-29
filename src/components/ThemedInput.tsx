import { FC, useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { Label } from './Label';
import { ColorTypes } from '@models/Common';
import { useThemeColor } from '@hooks/useThemeColor';
import { useAppTheme } from '@contexts/ThemeContext';
import { Colors } from '@constants/Colors';
import { Sizes } from '@constants/Sizes';
import normalize from '@/src/utils/Normalize.util';
import { Spaces } from './Spaces';
 
export type ThemedViewProps = TextInputProps & {
  isError?: boolean;
  lightColor?: string;
  darkColor?: string;
  colorName?: ColorTypes;
  cusLabel?: string;
  required?: boolean;
  left?: React.ReactElement;
  right?: React.ReactElement;
};
 
export function ThemedInput({ style, isError = false, lightColor, darkColor, colorName = 'background', left, right, multiline, numberOfLines, ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, colorName);
  const { theme } = useAppTheme();

  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          borderColor: isFocused ? Colors[theme].primary : Colors[theme].border,
          borderWidth: 1/2,
          borderRadius: Sizes.radius / 2,
          width: '100%',
          height: normalize(Sizes.input + 2),
          alignItems: 'center',
        },
        isError && {
          borderColor: Colors[theme].danger,
        }
      ]}
    >
      {left && <><Spaces width={8} />{left}</>}
      <TextInput
        style={[{
          flex: 1,
          backgroundColor,
          fontSize: normalize(16),
          borderRadius: Sizes.radius / 2,
          height: normalize(Sizes.input),
          color: Colors[theme].text,
        }, multiline && styles.multiline, style]}
        placeholderTextColor={Colors[theme].textGray}
        multiline={multiline}
        numberOfLines={numberOfLines}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...otherProps}
      />
      {right}
    </View>
  );
}
 
export const ThemedInputWithLabel: FC<ThemedViewProps> = (props) => {
  const {
    cusLabel,
    required,
  } = props;
  return (
    <View style={styles.container}>
      <Label label={cusLabel || ''} required={required} />
      <ThemedInput
        {...props}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  multiline: {
    height: Sizes.input * 2.5,
  },
  container: {
    backgroundColor: 'transparent',
    gap: normalize(12),
    width: '100%',
  },
});
 