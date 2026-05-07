import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function BookingScreen() {
  const { show_id, title } = useLocalSearchParams();

  const [seats, setSeats] = useState(1);

  const increaseSeats = () => {
    setSeats(seats + 1);
  };

  const decreaseSeats = () => {
    if (seats > 1) {
      setSeats(seats - 1);
    }
  };

  const makeReservation = async () => {
    try {
      const response = await fetch("http://localhost:5001/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

          /*
            Προσωρινά βάζουμε token χειροκίνητα.
            Αν το backend ζητάει JWT, αργότερα θα το συνδέσουμε κανονικά.
          */
          Authorization: "Bearer test-token",
        },
        body: JSON.stringify({
          showtime_id: Number(show_id),
          seats: seats,
        }),
      });

      const data = await response.text();

      console.log("RESERVATION RESPONSE:", data);

      if (!response.ok) {
        alert("Reservation failed");
        return;
      }

      alert("Reservation created successfully!");

      router.push("/reservations");
    } catch (error) {
      console.log("Reservation error:", error);
      alert("Reservation failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎟️</Text>

      <Text style={styles.title}>Reserve Tickets</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Selected Show</Text>
        <Text style={styles.showTitle}>{title}</Text>

        <Text style={styles.label}>Number of Tickets</Text>

        <View style={styles.counterRow}>
          <TouchableOpacity style={styles.counterButton} onPress={decreaseSeats}>
            <Text style={styles.counterText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.seats}>{seats}</Text>

          <TouchableOpacity style={styles.counterButton} onPress={increaseSeats}>
            <Text style={styles.counterText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.reserveButton} onPress={makeReservation}>
          <Text style={styles.reserveText}>Confirm Reservation</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/shows")}
        >
          <Text style={styles.backText}>Back to Shows</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
    padding: 22,
    justifyContent: "center",
  },

  logo: {
    fontSize: 70,
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#1f1f1f",
    padding: 22,
    borderRadius: 18,
  },

  label: {
    color: "#aaa",
    fontSize: 15,
    marginBottom: 8,
    marginTop: 10,
  },

  showTitle: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 25,
  },

  counterButton: {
    backgroundColor: "#e50914",
    width: 55,
    height: 55,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  counterText: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },

  seats: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    marginHorizontal: 35,
  },

  reserveButton: {
    backgroundColor: "#e50914",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  reserveText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },

  backButton: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 14,
  },

  backText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});