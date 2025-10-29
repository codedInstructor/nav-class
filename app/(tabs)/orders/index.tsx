import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

const orders = [
  {
    id: "1",
    restaurantName: "Pizza Palace",
    orderDate: "2024-01-15",
    total: "$45.97",
    status: "Delivered",
    itemCount: 5,
  },
  {
    id: "2",
    restaurantName: "Burger Haven",
    orderDate: "2024-01-14",
    total: "$27.97",
    status: "Delivered",
    itemCount: 3,
  },
  {
    id: "3",
    restaurantName: "Sushi Express",
    orderDate: "2024-01-13",
    total: "$35.96",
    status: "In Transit",
    itemCount: 4,
  },
  {
    id: "4",
    restaurantName: "Taco Fiesta",
    orderDate: "2024-01-12",
    total: "$24.97",
    status: "Preparing",
    itemCount: 3,
  },
];

export default function OrdersScreen() {
  const router = useRouter();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "#4CAF50";
      case "In Transit":
        return "#2196F3";
      case "Preparing":
        return "#FF9800";
      default:
        return "#666";
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>My Orders</Text>
      <Text style={styles.subtitle}>View all your past and current orders</Text>

      {orders.map((order) => (
        <TouchableOpacity
          key={order.id}
          style={styles.card}
          onPress={() => {
            router.push({
              pathname: `/orders/${order.id}`,
            });
          }}
        >
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <Text style={styles.restaurantName}>{order.restaurantName}</Text>
              <Text style={styles.orderDate}>{order.orderDate}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: getStatusColor(order.status) },
              ]}
            >
              <Text style={styles.statusText}>{order.status}</Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.itemCount}>{order.itemCount} items</Text>
            <Text style={styles.total}>Total: {order.total}</Text>
          </View>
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
    alignItems: "flex-start",
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 14,
    color: "#666",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 12,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  itemCount: {
    fontSize: 14,
    color: "#666",
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1A1A2E",
  },
});
