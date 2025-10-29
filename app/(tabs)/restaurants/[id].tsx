import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

// Mock data - in a real app, this would come from an API or database
const restaurantMenus: Record<string, any> = {
  "1": {
    name: "Pizza Palace",
    menu: [
      {
        id: "1",
        name: "Margherita Pizza",
        price: "$12.99",
        description: "Fresh mozzarella, tomato sauce, basil",
      },
      {
        id: "2",
        name: "Pepperoni Pizza",
        price: "$14.99",
        description: "Pepperoni, mozzarella, tomato sauce",
      },
      {
        id: "3",
        name: "Vegetarian Pizza",
        price: "$13.99",
        description: "Mixed vegetables, mozzarella, tomato sauce",
      },
      {
        id: "4",
        name: "Calzone",
        price: "$11.99",
        description: "Stuffed pizza with ricotta and mozzarella",
      },
      {
        id: "5",
        name: "Garlic Bread",
        price: "$5.99",
        description: "Fresh baked with garlic butter",
      },
      {
        id: "6",
        name: "Caesar Salad",
        price: "$8.99",
        description: "Crisp romaine lettuce with Caesar dressing",
      },
    ],
  },
  "2": {
    name: "Burger Haven",
    menu: [
      {
        id: "1",
        name: "Classic Burger",
        price: "$9.99",
        description: "Beef patty, lettuce, tomato, onion, pickles",
      },
      {
        id: "2",
        name: "BBQ Bacon Burger",
        price: "$12.99",
        description: "Beef patty, bacon, BBQ sauce, cheddar",
      },
      {
        id: "3",
        name: "Veggie Burger",
        price: "$8.99",
        description: "Plant-based patty with fresh veggies",
      },
      {
        id: "4",
        name: "Chicken Burger",
        price: "$10.99",
        description: "Grilled chicken breast with special sauce",
      },
      {
        id: "5",
        name: "French Fries",
        price: "$4.99",
        description: "Crispy golden fries",
      },
      {
        id: "6",
        name: "Onion Rings",
        price: "$5.99",
        description: "Battered and fried to perfection",
      },
    ],
  },
  "3": {
    name: "Sushi Express",
    menu: [
      {
        id: "1",
        name: "Salmon Roll",
        price: "$8.99",
        description: "Fresh salmon with avocado",
      },
      {
        id: "2",
        name: "California Roll",
        price: "$7.99",
        description: "Crab, avocado, cucumber",
      },
      {
        id: "3",
        name: "Dragon Roll",
        price: "$13.99",
        description: "Eel, cucumber, avocado, eel sauce",
      },
      {
        id: "4",
        name: "Sashimi Platter",
        price: "$18.99",
        description: "Assorted fresh sashimi",
      },
      {
        id: "5",
        name: "Miso Soup",
        price: "$3.99",
        description: "Traditional Japanese soup",
      },
      {
        id: "6",
        name: "Edamame",
        price: "$4.99",
        description: "Steamed soybeans with salt",
      },
    ],
  },
  "4": {
    name: "Taco Fiesta",
    menu: [
      {
        id: "1",
        name: "Beef Tacos",
        price: "$7.99",
        description: "Seasoned ground beef with lettuce and cheese",
      },
      {
        id: "2",
        name: "Chicken Tacos",
        price: "$7.99",
        description: "Grilled chicken with salsa and sour cream",
      },
      {
        id: "3",
        name: "Fish Tacos",
        price: "$9.99",
        description: "Fresh fish with cabbage slaw",
      },
      {
        id: "4",
        name: "Vegetarian Tacos",
        price: "$6.99",
        description: "Black beans, corn, avocado",
      },
      {
        id: "5",
        name: "Guacamole",
        price: "$5.99",
        description: "Fresh avocado dip",
      },
      {
        id: "6",
        name: "Quesadilla",
        price: "$8.99",
        description: "Cheese-filled tortilla",
      },
    ],
  },
};

export default function RestaurantMenuScreen() {
  const { id, name, cuisine, rating } = useLocalSearchParams();
  console.log("ID", id);
  const restaurant = restaurantMenus[id as string];

  if (!restaurant) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Restaurant not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.restaurantName}>{name || restaurant.name}</Text>
        {cuisine && <Text style={styles.cuisine}>{cuisine}</Text>}
        {rating && <Text style={styles.rating}>⭐ {rating}</Text>}
      </View>

      <Text style={styles.menuTitle}>Menu</Text>

      {restaurant.menu.map((item: any) => (
        <View key={item.id} style={styles.menuItem}>
          <View style={styles.menuItemHeader}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>{item.price}</Text>
          </View>
          <Text style={styles.itemDescription}>{item.description}</Text>
        </View>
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
  header: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  restaurantName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 8,
  },
  cuisine: {
    fontSize: 16,
    color: "#666",
    textTransform: "capitalize",
    marginBottom: 4,
  },
  rating: {
    fontSize: 16,
    color: "#FFA500",
    fontWeight: "600",
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 16,
  },
  menuItem: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  menuItemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A2E",
    flex: 1,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginLeft: 12,
  },
  itemDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginTop: 50,
  },
});
