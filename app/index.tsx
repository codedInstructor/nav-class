import { Link } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

const HomeScreen = () => {
  const router = useRouter();
  // router.back() -> go back to the previous screen
  // router.push() // router.navigate() -> navigate to a new screen
  // router.replace() -> replace the current screen with a new screen
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen 🏠</Text>
      <Text style={styles.subtitle}>Welcome to Expo Router!</Text>

      {/* <Link href="/about">GO TO ABOUT</Link> */}
      {/* Student Cards */}

      <TouchableOpacity
        onPress={() => {
          router.replace({
            pathname: "/about",
            params: {
              from: "Index",
              // course: "Computer Science",
            },
          });
        }}
      >
        <Text>GO TO ABOUT </Text>
      </TouchableOpacity>

      <View style={styles.cardsContainer}>
        <TouchableOpacity
          onPress={() => {
            router.push({
              pathname: "/profile",
              params: {
                name: "Mohammad",
                course: "Computer Science",
              },
            });
          }}
        >
          <View style={styles.card}>
            <Text style={styles.cardName}>John Doe</Text>
            <Text style={styles.cardCourse}>Computer Science</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            router.push("/profile");
          }}
        >
          <View style={styles.card}>
            <Text style={styles.cardName}>Jane Smith</Text>
            <Text style={styles.cardCourse}>Data Science</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => {
          router.push("/orders");
        }}
      >
        <Text>GO TO ORDERS PAGE</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          router.push("/restaurants");
        }}
      >
        <Text>GO TO RESTAURANTS PAGE</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          router.push("/profile");
        }}
      >
        <Text>GO TO PROFILE</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
  },
  cardsContainer: {
    marginTop: 30,
    gap: 15,
    width: "90%",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 8,
  },
  cardCourse: {
    fontSize: 16,
    color: "#666",
  },
});
