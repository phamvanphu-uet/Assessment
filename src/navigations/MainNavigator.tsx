import { createStackNavigator } from "@react-navigation/stack";
import { Routes } from "./Routes";
import HomeScreen from "@screens/Home";

const Stack = createStackNavigator();

export function MainNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={Routes.Home}
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name={Routes.Home} component={HomeScreen} />
    </Stack.Navigator>
  );
}
