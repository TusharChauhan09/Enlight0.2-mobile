import { Tabs, Slot } from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import React from "react";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#8b5cf6",
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
        }}
      />
      <Tabs.Screen
        name="happenings"
        options={{
          title: "Happenings",
        }}
      />
      <Tabs.Screen
        name="rms"
        options={{
          title: "RMS",
        }}
      />
      <Tabs.Screen
        name="quick-quiz"
        options={{
          title: "Quick Quiz",
        }}
      />
    </Tabs>

  );
}
