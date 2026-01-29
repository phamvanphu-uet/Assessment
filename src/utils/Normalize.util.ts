import { Dimensions, PixelRatio, Platform } from 'react-native';
const Device = {
  WIDTH: 'width',
  HEIGHT: 'height',
  IOS: 'ios',
  ANDROID: 'android',
  WINDOW: 'window',
  SCREEN: 'screen',
};
 
const {width: DEVICE_WIDTH, height: DEVICE_HEIGHT} = Dimensions.get('window');
const {WIDTH: S_WIDTH, HEIGHT: S_HEIGHT, IOS: S_IOS} = Device;
 
// based on iPhone X/XS's scale
const wscale: number = DEVICE_WIDTH / 375;
const hscale: number = DEVICE_HEIGHT / 812;
 
export default function normalize(
  size: number,
) {
  const newSize = size * hscale;
  if (Platform.OS === S_IOS) {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
}