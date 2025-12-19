import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import OverzichtScreen from './src/screens/OverzichtScreen';
import CountdownScreen from './src/screens/CountdownScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AboutScreen from './src/screens/AboutScreen';
import { COLORS } from './src/theme/colors';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator 
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.header },
          headerTintColor: "#000",
          headerTitleAlign: "center",

          tabBarStyle: { backgroundColor: COLORS.tabbar, borderTopWidth: 0 },
          tabBarActiveTintColor: "#000",
          tabBarInactiveTintColor: "#1b1b1b",
  }}>
        <Tab.Screen name="Overzicht" component={OverzichtScreen} />
        <Tab.Screen name="Countdown" component={CountdownScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
        <Tab.Screen name="About" component={AboutScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
