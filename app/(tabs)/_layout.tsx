import { Tabs } from 'expo-router';
import React from 'react';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="StudentList"
        options={{
          title: 'SUDUENT',
          tabBarIcon: ({ color }) => <FontAwesome6 name="list-check" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="CountdownTimer"
        options={{
          title: 'TIME',
          tabBarIcon: ({ color }) => <Entypo name="clock" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="WeatherScreen"
        options={{
          title: 'WEATHER',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="weather-hail" size={24} color="black" />,
        }}
      />
      <Tabs.Screen
        name="PostsScreen"
        options={{
          title: 'POST',
          tabBarIcon: ({ color }) => <AntDesign name="align-left" size={24} color="black" />,
        }}
      />
    </Tabs>
  );
}
