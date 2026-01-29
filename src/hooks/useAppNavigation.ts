import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../models/Navigation';
 
type AppNavigation = NativeStackNavigationProp<RootStackParamList>;
 
export const useAppNavigation = () => useNavigation<AppNavigation>();