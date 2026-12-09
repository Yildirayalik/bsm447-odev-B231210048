import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ListScreen from './src/screens/ListScreen';
import DetailScreen from './src/screens/DetailScreen';
import SavedScreen from './src/screens/SavedScreen';
import { SavedProvider } from './src/SavedContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#3949AB' }}>
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{
          title: 'Elementler',
          tabBarIcon: ({ size }) => <Text style={{ fontSize: size }}>🧪</Text>,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          tabBarIcon: ({ size }) => <Text style={{ fontSize: size }}>⭐</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// Stack: sekmeler en altta, Detay ekranı onların üstünde açılır.
export default function App() {
  return (
    <SavedProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Sekmeler" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="Detay" component={DetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="dark" />
    </SavedProvider>
  );
}
