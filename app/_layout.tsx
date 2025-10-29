// import { Link, Stack } from "expo-router";

import { Tabs } from "expo-router";

// export default function StackLayout() {
//   return (
//     <Stack
//       screenOptions={{
//         headerShown: true,
//         headerStyle: { backgroundColor: "#1A1A2E" },
//         headerTitleStyle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
//         headerBackTitle: "Back ",
//       }}
//     >
//       <Stack.Screen
//         name="index"
//         options={{
//           title: "Home",
//           // headerShown: f,
//           headerStyle: {
//             backgroundColor: "#1A1A2E",
//           },
//           headerTitleStyle: {
//             color: "#fff",
//             fontSize: 20,
//             fontWeight: "bold",
//           },
//           // headerTintColor: "#fff",
//           headerRight: () => {
//             return (
//               <Link
//                 href="/profile"
//                 style={{
//                   marginRight: 10,
//                   color: "#fff",
//                   fontSize: 16,
//                   fontWeight: "bold",
//                 }}
//               >
//                 Profile
//               </Link>
//             );
//           },
//         }}
//       />
//       <Stack.Screen
//         name="about"
//         options={{ title: "About", headerShown: false }}
//       />
//       <Stack.Screen name="profileapp" />
//     </Stack>
//   );
// }

const BottomTab = () => {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="(tabs)/orders" options={{ title: "Orders" }} />
      <Tabs.Screen
        name="(tabs)/restaurants"
        options={{ title: "Restaurants" }}
      />
      <Tabs.Screen name="(tabs)/profile" options={{ title: "Profile" }} />
    </Tabs>
  );
};

export default BottomTab;
