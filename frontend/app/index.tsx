import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.logo}>🎭</Text>
        <Text style={styles.title}>TheatreFlix</Text>
        <Text style={styles.subtitle}>
          Discover theatres, shows and book your next performance.
        </Text>

        <TouchableOpacity
          style={styles.signButton}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.signButtonText}>Sign in</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.heroSecondaryButton}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.heroSecondaryText}>Create Account</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Featured Shows</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.row}
      >
        <View style={styles.poster}>
          <Text style={styles.emoji}>🦸</Text>
          <Text style={styles.posterTitle}>Avengers Endgame</Text>
          <Text style={styles.posterInfo}>Marvel • 13+</Text>
        </View>

        <View style={styles.poster}>
          <Text style={styles.emoji}>👑</Text>
          <Text style={styles.posterTitle}>The Descendants</Text>
          <Text style={styles.posterInfo}>Disney • 10+</Text>
        </View>

        <View style={styles.poster}>
          <Text style={styles.emoji}>🌌</Text>
          <Text style={styles.posterTitle}>Avatar</Text>
          <Text style={styles.posterInfo}>Sci-Fi • 13+</Text>
        </View>

        <View style={styles.poster}>
          <Text style={styles.emoji}>💋</Text>
          <Text style={styles.posterTitle}>The Kissing Booth</Text>
          <Text style={styles.posterInfo}>Romance • 12+</Text>
        </View>

        <View style={styles.poster}>
          <Text style={styles.emoji}>🐭</Text>
          <Text style={styles.posterTitle}>Ratatouille</Text>
          <Text style={styles.posterInfo}>Pixar • 6+</Text>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.mainButton}
        onPress={() => router.push("/theatres")}
      >
        <Text style={styles.buttonText}>Browse Theatres</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/shows")}
      >
        <Text style={styles.buttonText}>View All Shows</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/reservations")}
      >
        <Text style={styles.buttonText}>My Reservations</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
  },

  content: {
    paddingBottom: 40,
  },

  hero: {
    backgroundColor: "#202020",
    alignItems: "center",
    paddingTop: 55,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },

  logo: {
    fontSize: 60,
    marginBottom: 8,
  },

  title: {
    color: "#ff3b1f",
    fontSize: 44,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#eeeeee",
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
  },

  signButton: {
    backgroundColor: "#ff3b1f",
    paddingVertical: 15,
    paddingHorizontal: 55,
    borderRadius: 12,
  },

  signButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  heroSecondaryButton: {
    backgroundColor: "#333",
    paddingVertical: 13,
    paddingHorizontal: 42,
    borderRadius: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#555",
  },

  heroSecondaryText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  sectionTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 25,
    marginLeft: 20,
    marginBottom: 15,
  },

  row: {
    paddingLeft: 20,
    marginBottom: 25,
  },

  poster: {
    width: 250,
    height: 150,
    backgroundColor: "#3b4038",
    borderRadius: 14,
    padding: 18,
    marginRight: 14,
    justifyContent: "space-between",
  },

  emoji: {
    fontSize: 34,
  },

  posterTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  posterInfo: {
    color: "#ddd",
    fontSize: 14,
  },

  mainButton: {
    backgroundColor: "#ff3b1f",
    padding: 17,
    marginHorizontal: 20,
    borderRadius: 0,
    alignItems: "center",
    marginBottom: 12,
  },

  secondaryButton: {
    backgroundColor: "#4a4f45",
    padding: 17,
    marginHorizontal: 20,
    borderRadius: 0,
    alignItems: "center",
    marginBottom: 12,
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});