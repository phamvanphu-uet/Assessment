import { FC } from "react";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "./ThemedText";
import { Colors } from "@constants/Colors";
import normalize from "@/src/utils/Normalize.util";
import { Sizes } from "@constants/Sizes";
 
interface LabelProps {
  label: string;
  required?: boolean;
}
 
export const Label: FC<LabelProps> = ({
  label,
  required = false,
}) => {
  return (
    <View style={styles.label}>
      <ThemedText>{label}</ThemedText>
      {
        required && <ThemedText style={styles.required}>*</ThemedText>
      }
    </View>
  );
};
 
const styles = StyleSheet.create({
  required: {
    color: Colors.light.danger,
  },
  label:{
    flexDirection: 'row',
    gap: normalize(Sizes.gap),
  }
});