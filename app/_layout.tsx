import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../global.css";
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{
            title: "Gifts",
            tabBarLabel: "Gifts",

            tabBarIcon: ({ size, color }) => (
              <Ionicons name="gift" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="second"
          options={{
            title: "profile",
            tabBarLabel: "Profile",
// href:null,
            tabBarIcon: ({ size, color }) => (
              <Ionicons name="person" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="third"
          options={{
            title: "Filter",
            tabBarLabel: "Filter",
            tabBarIcon: ({ size, color }) => (
              <Ionicons name="funnel" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="fourth"
          options={{
            title: "Create",
            tabBarLabel: "Create",

            tabBarIcon: ({ size, color }) => (
              <Ionicons name="create" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
