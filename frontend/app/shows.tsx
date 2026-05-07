import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { router } from "expo-router";

type Show = {
  show_id: number;
  title: string;
  description: string;
  duration: number;
  age_rating: string;
  theatre_name: string;
  showtime_id: number;
  show_date: string;
  show_time: string;
  price: number;
  available_seats: number;
};

export default function ShowsScreen() {
  const [shows, setShows] = useState<Show[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadShows();
  }, []);

  const loadShows = async () => {
    try {
      const response = await fetch("http://localhost:5001/shows");
      const data = await response.json();
      setShows(data);
    } catch (error) {
      console.log("Shows error:", error);
      alert("Failed to load shows");
    }
  };

  const filteredShows = shows.filter((show) => {
    const text = search.toLowerCase();

    return (
      show.title.toLowerCase().includes(text) ||
      show.theatre_name.toLowerCase().includes(text) ||
      show.description.toLowerCase().includes(text)
    );
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shows</Text>

      <TextInput
        placeholder="Search by show title, theatre or location..."
        placeholderTextColor="#aaa"
        style={styles.searchInput}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredShows}
        keyExtractor={(item) => item.showtime_id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/booking",
                params: {
                  show_id: item.showtime_id.toString(),
                  title: item.title,
                },
              })
            }
          >
            <Text style={styles.showTitle}>{item.title}</Text>

            <Text style={styles.theatre}>{item.theatre_name}</Text>

            <Text style={styles.description}>{item.description}</Text>

            <Text style={styles.info}>Duration: {item.duration} minutes</Text>
            <Text style={styles.info}>Age rating: {item.age_rating}</Text>

            <Text style={styles.info}>
              Date: {new Date(item.show_date).toLocaleDateString("en-GB")}
            </Text>

            <Text style={styles.info}>Time: {item.show_time}</Text>
            <Text style={styles.info}>Price: €{item.price}</Text>
            <Text style={styles.info}>Available seats: {item.available_seats}</Text>

            <View style={styles.reserveButton}>
              <Text style={styles.reserveText}>Reserve Tickets</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No shows found</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
    padding: 20,
  },

  title: {
    color: "white",
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 18,
  },

  searchInput: {
    backgroundColor: "#1f1f1f",
    color: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#555",
  },

  card: {
    backgroundColor: "#333",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },

  showTitle: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
  },

  theatre: {
    color: "#ff3b1f",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
  },

  description: {
    color: "#ddd",
    fontSize: 15,
    marginTop: 8,
  },

  info: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 6,
  },

  reserveButton: {
    backgroundColor: "#ff3b1f",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },

  reserveText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },

  emptyText: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 40,
    fontSize: 17,
  },
});