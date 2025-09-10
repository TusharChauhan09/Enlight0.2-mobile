import { FontAwesome5 } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "../styles/globals.css";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: {
            backgroundColor: "#ffffff",
          },
          headerTintColor: "#8b5cf6",
          drawerStyle: {
            backgroundColor: "#ffffff",
          },
          drawerActiveTintColor: "#8b5cf6",
          drawerInactiveTintColor: "#64748b",
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: "Dashboard",
            title: "Dashboard",
            
            headerRight: () => (
              <FontAwesome5
                name="bell"
                size={30}
                color="black"
                solid={false}
                style={{ marginRight: 15 }}
              />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
