import { createStackNavigator } from "@react-navigation/stack";
import { Routes } from "./Routes";
import SignInScreen from "@screens/Authentication/SignIn/SignIn";
import SignUpScreen from "@screens/Authentication/SignUp/SignUp";

const Stack = createStackNavigator();

export function AuthNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={Routes.SignIn}
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name={Routes.SignIn} component={SignInScreen} />
      <Stack.Screen name={Routes.SignUp} component={SignUpScreen} />
    </Stack.Navigator>
  );
}
