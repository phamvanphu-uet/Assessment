import { ThemedView } from '@components/ThemedView';
import { ThemeProvider } from '@contexts/ThemeContext';
import { NavigationContainer } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import 'react-native-gesture-handler';
import { AuthContext, AuthProvider } from './src/contexts/AuthContext';
import { useContext } from 'react';
import { MainNavigator } from './src/navigations/MainNavigator';
import { AuthNavigator } from './src/navigations/AuthNavigator';

const Main = () => {
  const authCtx = useContext(AuthContext);
  return (
    <SafeAreaView
      style={styles.container}
    >
      <ThemedView
        style={styles.container}
      >
        {
          authCtx.user ? <MainNavigator /> : <AuthNavigator />
        }
      </ThemedView>
    </SafeAreaView>
  )
}

export default function App() {
  return (
    <NavigationContainer>
      <ThemeProvider>
        <PaperProvider>
          <AuthProvider>
            <Main />
          </AuthProvider>
        </PaperProvider>
      </ThemeProvider>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
