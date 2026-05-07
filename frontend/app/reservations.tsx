import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

type Reservation = {
  reservation_id: number;
  title: string;
  show_date: string;
  show_time: string;
  seats: number;
  status?: string;
};

export default function ReservationsScreen() {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      const response = await fetch("http://localhost:5001/user/reservations");
      const data = await response.json();
      setReservations(data);
    } catch (error) {
      console.log("Reservations error:", error);
      Alert.alert("Error", "Failed to load reservations");
    }
  };

  const cancelReservation = async (reservationId: number) => {
    try {
      const response = await fetch(
        `http://localhost:5001/reservations/${reservationId}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        Alert.alert("Success", "Reservation cancelled");
        loadReservations();
      } else {
        Alert.alert("Error", "Cancel failed");
      }
    } catch (error) {
      console.log("Cancel error:", error);
      Alert.alert("Error", "Server error");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Reservations</Text>

      <FlatList
        data={reservations}
        keyExtractor={(item) => item.reservation_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.showTitle}>{item.title}</Text>

            <Text style={styles.info}>
              Date: {new Date(item.show_date).toLocaleDateString("en-GB")}
            </Text>

            <Text style={styles.info}>Time: {item.show_time}</Text>
            <Text style={styles.info}>Seats: {item.seats}</Text>

            <Text style={styles.status}>
              Status: {item.status || "active"}
            </Text>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => cancelReservation(item.reservation_id)}
            >
              <Text style={styles.cancelText}>Cancel Reservation</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No reservations found</Text>
        }
      />

      <TouchableOpacity style={styles.button} onPress={loadReservations}>
        <Text style={styles.buttonText}>Refresh Reservations</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
    padding: 22,
  },
  title: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#1f1f1f",
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
  },
  showTitle: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  info: {
    color: "#ccc",
    fontSize: 15,
    marginTop: 6,
  },
  status: {
    color: "#e50914",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 8,
  },
  cancelButton: {
    backgroundColor: "#e50914",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 14,
  },
  cancelText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  button: {
    backgroundColor: "#333",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyText: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
});