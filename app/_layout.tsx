import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          position: "absolute",
          bottom: 16,
          left: 32,
          right: 32,
          borderRadius: 24,
          height: 64,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "bold",
        },
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "#888",
        tabBarShowLabel: true,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="nivel"
        options={{
          title: "Monitoramento",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="monitor" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="tanques"
        options={{
          title: "Tanques",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="water" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="peixes"
        options={{
          title: "Peixes",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="fish" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
