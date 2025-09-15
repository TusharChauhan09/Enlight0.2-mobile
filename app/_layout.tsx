import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "../styles/globals.css";
import { PaperProvider } from "react-native-paper";
import themes from "@/lib/themes";


export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={themes}>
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
            drawerLabel: "Home",
            title: "Dashboard", // Default title, will be overridden by active tab
          }}
        />
        <Drawer.Screen
          name="assignment"
          options={{
            drawerLabel: "Assignment",
            title: "Assignment",
          }}
        />
        <Drawer.Screen
          name="tenToThrive"
          options={{
            drawerLabel: "Ten To Thrive",
            title: "Ten To Thrive",
          }}
        />
      </Drawer>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}

