import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{ }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "ToDo",
          tabBarIcon : ({color, size})=>(
            <Ionicons />
          )
        }}
      ></Tabs.Screen>

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon : ({color, size})=>(
            <Ionicons />
          )
        }}
      ></Tabs.Screen>
    </Tabs>
  );
};

export default TabsLayout;
