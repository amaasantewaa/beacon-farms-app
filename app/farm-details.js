// app/farm-details.js
import axios from "axios";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import farms from "../data/farms";

const API_KEY = "ecd42f90858f8bef5dda23ef344e3056"; // your OpenWeatherMap key

export default function FarmDetailsScreen() {
  const [weatherData, setWeatherData] = useState({});

  useEffect(() => {
    farms.forEach((farm) => {
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${farm.location}&appid=${API_KEY}&units=metric`
        )
        .then((res) => {
          setWeatherData((prev) => ({
            ...prev,
            [farm.id]: res.data,
          }));
        })
        .catch((err) => {
          console.log("Weather error:", err.message);
        });
    });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Farm Details</Text>

      {farms.map((farm) => {
        const weather = weatherData[farm.id];
        return (
          <TouchableOpacity key={farm.id} style={styles.card}>
            <Image source={farm.image} style={styles.image} resizeMode="cover" />
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>{farm.name}</Text>
              <Text style={styles.cardText}>📍 {farm.location}</Text>
              <Text style={styles.cardText}>📏 {farm.size}</Text>
              <Text style={styles.cardText}>🌱 {farm.status}</Text>

              {weather ? (
                <Text style={styles.weather}>
                  🌤 {weather.main.temp}°C | {weather.weather[0].description}
                </Text>
              ) : (
                <Text style={styles.weather}>Loading weather...</Text>
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 15 },
  heading: { fontSize: 22, fontWeight: "bold", color: "#fff", marginBottom: 15 },
  card: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 3,
  },
  image: { width: "100%", height: 180 },
  textContainer: { padding: 10 },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  cardText: { fontSize: 14, color: "#ccc", marginBottom: 3 },
  weather: { fontSize: 14, color: "#80d4ff", marginTop: 5 },
});
