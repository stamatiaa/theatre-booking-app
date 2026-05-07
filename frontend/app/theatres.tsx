import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";

type Theatre = {
  theatre_id: number;
  name: string;
  location: string;
  description: string;
};

export default function TheatresScreen() {
  const [theatres, setTheatres] = useState<Theatre[]>([]);

  useEffect(() => {
    getTheatres();
  }, []);

  const getTheatres = async () => {
    try {
      const response = await fetch("http://localhost:5001/theatres");
      const data = await response.json();

      setTheatres(data);
    } catch (error) {
      console.log("Error loading theatres:", error);
      alert("Failed to load theatres");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Theatres</Text>

      <FlatList
        data={theatres}
        keyExtractor={(item) => item.theatre_id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/theatre-details",
                params: {
                  name: item.name,
                  city: item.location,
                  description: item.description,
                },
              })
            }
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.city}>{item.location}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    padding: 20,
  },

  title: {
    color: "white",
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#3a3a3a",
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },

  name: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },

  city: {
    color: "orange",
    fontSize: 18,
    marginTop: 5,
  },

  description: {
    color: "white",
    marginTop: 10,
    fontSize: 16,
  },
});