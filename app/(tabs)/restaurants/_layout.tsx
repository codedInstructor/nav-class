import { Stack } from "expo-router";

export default function RestaurantsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#1A1A2E" },
        headerTitleStyle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Restaurants",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Menu",
        }}
      />
    </Stack>
  );
}
