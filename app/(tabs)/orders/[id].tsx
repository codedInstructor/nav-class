import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

// Mock order data - in a real app, this would come from an API or database
const ordersData: Record<string, any> = {
  "1": {
    id: "1",
    restaurantName: "Pizza Palace",
    orderDate: "2024-01-15",
    orderTime: "14:30",
    status: "Delivered",
    total: "$45.97",
    items: [
      {
        name: "Margherita Pizza",
        quantity: 2,
        price: "$12.99",
        subtotal: "$25.98",
      },
      { name: "Garlic Bread", quantity: 1, price: "$5.99", subtotal: "$5.99" },
      { name: "Caesar Salad", quantity: 2, price: "$8.99", subtotal: "$17.98" },
    ],
    deliveryAddress: "123 Main St, City, State 12345",
    paymentMethod: "Credit Card",
  },
  "2": {
    id: "2",
    restaurantName: "Burger Haven",
    orderDate: "2024-01-14",
    orderTime: "19:15",
    status: "Delivered",
    total: "$27.97",
    items: [
      {
        name: "BBQ Bacon Burger",
        quantity: 1,
        price: "$12.99",
        subtotal: "$12.99",
      },
      {
        name: "Classic Burger",
        quantity: 1,
        price: "$9.99",
        subtotal: "$9.99",
      },
      { name: "French Fries", quantity: 2, price: "$4.99", subtotal: "$9.98" },
    ],
    deliveryAddress: "456 Oak Ave, City, State 12345",
    paymentMethod: "Cash on Delivery",
  },
  "3": {
    id: "3",
    restaurantName: "Sushi Express",
    orderDate: "2024-01-13",
    orderTime: "12:45",
    status: "In Transit",
    total: "$35.96",
    items: [
      { name: "Dragon Roll", quantity: 1, price: "$13.99", subtotal: "$13.99" },
      { name: "Salmon Roll", quantity: 2, price: "$8.99", subtotal: "$17.98" },
      { name: "Miso Soup", quantity: 1, price: "$3.99", subtotal: "$3.99" },
    ],
    deliveryAddress: "789 Pine Rd, City, State 12345",
    paymentMethod: "Credit Card",
  },
  "4": {
    id: "4",
    restaurantName: "Taco Fiesta",
    orderDate: "2024-01-12",
    orderTime: "18:20",
    status: "Preparing",
    total: "$24.97",
    items: [
      { name: "Beef Tacos", quantity: 2, price: "$7.99", subtotal: "$15.98" },
      { name: "Guacamole", quantity: 1, price: "$5.99", subtotal: "$5.99" },
      { name: "Quesadilla", quantity: 1, price: "$8.99", subtotal: "$8.99" },
    ],
    deliveryAddress: "321 Elm St, City, State 12345",
    paymentMethod: "Credit Card",
  },
};

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams();
  const order = ordersData[id as string];

  if (!order) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Order not found</Text>
      </View>
    );
  }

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
      <View style={styles.header}>
        <Text style={styles.orderId}>Order #{order.id}</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(order.status) },
          ]}
        >
          <Text style={styles.statusText}>{order.status}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Restaurant</Text>
        <Text style={styles.sectionContent}>{order.restaurantName}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Date & Time</Text>
        <Text style={styles.sectionContent}>
          {order.orderDate} at {order.orderTime}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Items</Text>
        {order.items.map((item: any, index: number) => (
          <View key={index} style={styles.itemRow}>
            <View style={styles.itemLeft}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
            </View>
            <Text style={styles.itemSubtotal}>{item.subtotal}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <Text style={styles.sectionContent}>{order.deliveryAddress}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <Text style={styles.sectionContent}>{order.paymentMethod}</Text>
      </View>

      <View style={styles.totalSection}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalAmount}>{order.total}</Text>
      </View>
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
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderId: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A2E",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
  section: {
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A2E",
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  itemLeft: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "500",
    color: "#1A1A2E",
    marginBottom: 4,
  },
  itemQuantity: {
    fontSize: 13,
    color: "#888",
  },
  itemSubtotal: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1A1A2E",
  },
  totalSection: {
    backgroundColor: "#1A1A2E",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  errorText: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginTop: 50,
  },
});
