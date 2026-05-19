import { Tabs } from "expo-router"

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#6a9756" }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
    </Tabs>
  )
}
