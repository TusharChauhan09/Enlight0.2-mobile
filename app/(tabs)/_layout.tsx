import { FontAwesome5 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Tabs } from "expo-router";
import { View } from "react-native";
import React from "react";

export default function TabsLayout() {
  const navigation = useNavigation();

  return (
    <Tabs
      screenOptions={{
        headerShown: false, // We'll let the drawer handle the header
        tabBarActiveTintColor: "#8b5cf6",
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          headerRight: (color) => (
            <View className="mr-4 p-1 border border-gray-300 rounded-lg">
              <FontAwesome5
                name="bell"
                size={26}
                color={color}
                solid={false}
              />
            </View>
          ),
        }}
        listeners={{
          focus: () => {
            navigation.setOptions({
              title: "Dashboard",
              headerRight: () => (
                <FontAwesome5
                  name="bell"
                  size={24}
                  color="black"
                  solid={false}
                  style={{ marginRight: 15 }}
                />
              ),
            });
          },
        }}
      />
      <Tabs.Screen
        name="happenings"
        options={{
          title: "Happenings",
        }}
        listeners={{
          focus: () => {
            navigation.setOptions({
              title: "Happenings",
              headerRight: undefined,
            });
          },
        }}
      />
      <Tabs.Screen
        name="rms"
        options={{
          title: "RMS",
        }}
        listeners={{
          focus: () => {
            navigation.setOptions({
              title: "RMS",
              headerRight: undefined,
            });
          },
        }}
      />
      <Tabs.Screen
        name="quick-quiz"
        options={{
          title: "Quick Quiz",
        }}
        listeners={{
          focus: () => {
            navigation.setOptions({
              title: "Quick Quiz",
              headerRight: undefined,
            });
          },
        }}
      />
    </Tabs>
  );
}
