import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Alert, ActivityIndicator, ScrollView
} from "react-native";
import api from "../../services/api";
 
export default function DoctorSchedule() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [day, setDay] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [fee, setFee] = useState("");
  const [saving, setSaving] = useState(false);
 
  const fetchSchedules = async () => {
    try {
      const res = await api.get("/schedule/my");
      setSchedules(res.data);
    } catch (err) {
      Alert.alert("Error", "Could not load schedules");
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => { fetchSchedules(); }, []);
 
  const addSchedule = async () => {
    if (!day || !startTime || !endTime || !fee) return Alert.alert("Error", "Fill all fields");
    setSaving(true);
    try {
      await api.post("/schedule", { day, startTime, endTime, consultationFee: Number(fee) });
      setDay(""); setStartTime(""); setEndTime(""); setFee("");
      fetchSchedules();
    } catch (err) {
      Alert.alert("Error", "Could not add schedule");
    } finally {
      setSaving(false);
    }
  };
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.formTitle}>Add New Slot</Text>
        <TextInput style={styles.input} placeholder="Day (e.g. Monday)" value={day} onChangeText={setDay} />
        <TextInput style={styles.input} placeholder="Start Time (e.g. 09:00 AM)" value={startTime} onChangeText={setStartTime} />
        <TextInput style={styles.input} placeholder="End Time (e.g. 12:00 PM)" value={endTime} onChangeText={setEndTime} />
        <TextInput style={styles.input} placeholder="Consultation Fee (Rs.)" value={fee} onChangeText={setFee} keyboardType="numeric" />
        <TouchableOpacity style={styles.button} onPress={addSchedule} disabled={saving}>
          {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Add Schedule</Text>}
        </TouchableOpacity>
      </View>
 
      <Text style={styles.sectionTitle}>My Schedules</Text>
      {loading ? <ActivityIndicator color="#0f9d58" /> :
        schedules.map((s) => (
          <View key={s._id} style={styles.card}>
            <Text style={styles.day}>{s.day}</Text>
            <Text style={styles.time}>{s.startTime} — {s.endTime}</Text>
            <Text style={styles.fee}>Rs. {s.consultationFee}</Text>
          </View>
        ))
      }
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa", padding: 16 },
  form: {
    backgroundColor: "#fff", borderRadius: 14, padding: 16,
    marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2
  },
  formTitle: { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 12 },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    padding: 12, marginBottom: 10, fontSize: 14, backgroundColor: "#f9f9f9"
  },
  button: { backgroundColor: "#0f9d58", padding: 14, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  sectionTitle: { fontSize: 17, fontWeight: "bold", color: "#333", marginBottom: 12 },
  card: {
    backgroundColor: "#fff", borderRadius: 12, padding: 16,
    marginBottom: 10, shadowColor: "#000", shadowOpacity: 0.04, elevation: 1
  },
  day: { fontSize: 15, fontWeight: "bold", color: "#222" },
  time: { fontSize: 13, color: "#666", marginTop: 3 },
  fee: { fontSize: 13, color: "#0f9d58", marginTop: 3 }
});
 