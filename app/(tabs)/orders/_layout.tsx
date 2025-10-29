import { Stack } from "expo-router";

export default function OrdersLayout() {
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
          title: "Orders",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Order Details",
        }}
      />
      <Stack.Screen
        name="history"
        options={{
          title: "Order History",
        }}
      />
    </Stack>
  );
}
