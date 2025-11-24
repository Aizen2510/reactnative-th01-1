import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import { useWeather } from "./useWeather";

const WeatherScreen = () => {
  const [city, setCity] = useState("");
  const { weather, loading, errorMsg, fetchWeather } = useWeather();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tra Cứu Thời Tiết</Text>

      <TextInput
        placeholder="Nhập tên thành phố..."
        style={styles.input}
        value={city}
        onChangeText={setCity}
      />

      <TouchableOpacity style={styles.button} onPress={() => fetchWeather(city)}>
        <Text style={styles.buttonText}>Lấy Thời Tiết</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

      {weather && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Nhiệt độ: {weather.temp}°C</Text>
          <Text style={styles.resultText}>Độ ẩm: {weather.humidity}%</Text>
          <Text style={styles.resultText}>Mô tả: {weather.desc}</Text>
        </View>
      )}
    </View>
  );
};

export default WeatherScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#F8F8F8"
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20
  },
  input: {
    width: "90%",
    padding: 12,
    backgroundColor: "white",
    borderRadius: 10,
    borderColor: "#ccc",
    borderWidth: 1,
    fontSize: 18
  },
  button: {
    marginTop: 15,
    backgroundColor: "#1E88E5",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18
  },
  error: {
    marginTop: 15,
    color: "red",
    fontSize: 16
  },
  resultBox: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "white",
    width: "90%",
    borderRadius: 12,
    elevation: 4
  },
  resultText: {
    fontSize: 20,
    marginBottom: 8
  }
});
