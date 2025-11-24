import React, { useState, useEffect } from 'react';
import {View,Text,TextInput,TouchableOpacity,StyleSheet,Vibration} from 'react-native';

const CountdownTimer = () => {
  const [inputSeconds, setInputSeconds] = useState<string>(""); 
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const handleStart = () => {
    const sec = parseInt(inputSeconds);

    if (isNaN(sec) || sec <= 0) return;

    setTimeLeft(sec);
  };

  const handleStop = () => {
    setTimeLeft(null);
  };
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft(t => (t !== null ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      Vibration.vibrate(1000);
    }
  }, [timeLeft]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>COUNTDOWN TIMER</Text>

      <TextInput
        placeholder="Nhập số giây..."
        value={inputSeconds}
        onChangeText={setInputSeconds}
        keyboardType="numeric"
        style={styles.input}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.startBtn} onPress={handleStart}>
          <Text style={styles.btnText}>Start</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.stopBtn} onPress={handleStop}>
          <Text style={styles.btnText}>Stop</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.timeText}>
        {
          timeLeft === null
            ? "Chưa bắt đầu"
            : timeLeft === 0
              ? "Time's up!"
              : `${timeLeft} giây`
        }
      </Text>
    </View>
  );
};

export default CountdownTimer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f8f8"
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20
  },
  input: {
    width: "80%",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 10,
    fontSize: 18,
    marginBottom: 15,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#ccc"
  },
  buttonRow: {
    flexDirection: "row",
    gap: 15
  },
  startBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10
  },
  stopBtn: {
    backgroundColor: "#E53935",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },
  timeText: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 25
  }
});
