import { View } from "react-native";
import { Sizes } from '@constants/Sizes';

interface SpacesProps {
  isHorizontal?: boolean;
  width?: number;
  height?: number;
}

export const Spaces = ({isHorizontal = false, width = Sizes.gap, height = Sizes.gap}: SpacesProps) => {
  return <View style={{ width, height}} />
}
