import { StyleSheet } from 'react-native';
import CategoryScreen from "./screens/CategoryScreen"
import TodoScreen from './screens/TodoScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export type RootStackParamList = {
  Chores: undefined;
  Tasks: { categoryIndex: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {

  return (
    <SafeAreaProvider>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Chores"
      >
        <Stack.Screen
          name="Chores"
          component={CategoryScreen}
        />
        <Stack.Screen
          name="Tasks"
          component={TodoScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
