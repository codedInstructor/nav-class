import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

const Maisons = [
  {
    id: "1",
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.5,
    menu: [
      { id: "1", name: "Margherita Pizza", price: "$12.99" },
      { id: "2", name: "Pepperoni Pizza", price: "$14.99" },
      { id: "3", name: "Vegetarian Pizza", price: "$13.99" },
      { id: "4", name: "Calzone", price: "$11.99" },
    ],
  },
  {
    id: "2",
    name: "Burger Haven",
    cuisine: "American",
    rating: 4.7,
    menu: [
      { id: "1", name: "Classic Burger", price: "$9.99" },
      { id: "2", name: "BBQ Bacon Burger", price: "$12.99" },
      { id: "3", name: "Veggie Burger", price: "$8.99" },
      { id: "4", name: "Chicken Burger", price: "$10.99" },
    ],
  },
  {
    id: "3",
    name: "Sushi Express",
    cuisine: "Japanese",
    rating: 4.8,
    menu: [
      { id: "1", name: "Salmon Roll", price: "$8.99" },
      { id: "2", name: "California Roll", price: "$7.99" },
      { id: "3", name: "Dragon Roll", price: "$13.99" },
      { id: "4", name: "Sashimi Platter", price: "$18.99" },
    ],
  },
  {
    id: "4",
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.6,
    menu: [
      { id: "1", name: "Beef Tacos", price: "$7.99" },
      { id: "2", name: "Chicken Tacos", price: "$7.99" },
      { id: "3", name: "Fish Tacos", price: "$9.99" },
      { id: "4", name: "Vegetarian Tacos", price: "$6.99" },
    ],
  },
];

export default function RestaurantsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>All Restaurants</Text>
      <Text style={styles.subtitle}>Browse menus from our restaurants</Text>

      {Maisons.map((restaurant) => (
        <TouchableOpacity
          key={restaurant.id}
          style={styles.card}
          onPress={() => {
            router.push({
              pathname: `/restaurants/${restaurant.id}`,
              params: {
                name: restaurant.name,
                cuisine: restaurant.cuisine,
                rating: restaurant.rating.toString(),
              },
            });
          }}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.restaurantName}>{restaurant.name}</Text>
            <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
          </View>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
          <Text style={styles.menuPreview}>
            Menu:{" "}
            {restaurant.menu
              .slice(0, 2)
              .map((item) => item.name)
              .join(", ")}
            ...
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 8,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A1A2E",
  },
  rating: {
    fontSize: 16,
    color: "#FFA500",
    fontWeight: "600",
  },
  cuisine: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    textTransform: "capitalize",
  },
  menuPreview: {
    fontSize: 14,
    color: "#888",
    fontStyle: "italic",
  },
});
