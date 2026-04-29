import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Alert, ActivityIndicator
} from "react-native";
import api from "../../services/api";
 
export default function BookAppointment({ navigation }) {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [loading, setLoading] = useState(false);
 
  useEffect(() => {
    api.get("/auth/doctors").then((res) => setDoctors(res.data)).catch(console.log);
  }, []);
 
  const loadSchedules = async (doctor) => {
    setSelectedDoctor(doctor);
    setSelectedSchedule(null);
    try {
      const res = await api.get(`/schedule/${doctor._id}`);
      setSchedules(res.data);
    } catch (err) {
      Alert.alert("Error", "Could not load schedules");
    }
  };
 
  const bookAppointment = async () => {
    if (!selectedSchedule) return Alert.alert("Error", "Please select a schedule");
    setLoading(true);
    try {
      await api.post("/appointments", {
        doctor: selectedDoctor._id,
        scheduleId: selectedSchedule._id,
        date: new Date().toISOString()
      });
      Alert.alert("Success", "Appointment booked!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Select a Doctor</Text>
      {doctors.map((doc) => (
        <TouchableOpacity
          key={doc._id}
          style={[styles.card, selectedDoctor?._id === doc._id && styles.selected]}
          onPress={() => loadSchedules(doc)}
        >
          <Text style={styles.name}>Dr. {doc.name}</Text>
          <Text style={styles.email}>{doc.email}</Text>
        </TouchableOpacity>
      ))}
 
      {schedules.length > 0 && (
        <>
          <Text style={styles.heading}>Select a Schedule</Text>
          {schedules.map((s) => (
            <TouchableOpacity
              key={s._id}
              style={[styles.card, selectedSchedule?._id === s._id && styles.selected]}
              onPress={() => setSelectedSchedule(s)}
            >
              <Text style={styles.name}>{s.day} — {s.startTime} to {s.endTime}</Text>
              <Text style={styles.email}>Fee: Rs. {s.consultationFee}</Text>
            </TouchableOpacity>
          ))}
        </>
      )}
 
      {selectedSchedule && (
        <TouchableOpacity style={styles.button} onPress={bookAppointment} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Confirm Booking</Text>}
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa", padding: 16 },
  heading: { fontSize: 17, fontWeight: "bold", color: "#333", marginTop: 16, marginBottom: 10 },
  card: {
    backgroundColor: "#fff", borderRadius: 12, padding: 16, marginBottom: 10,
    borderWidth: 1.5, borderColor: "#eee",
    shadowColor: "#000", shadowOpacity: 0.04, elevation: 1
  },
  selected: { borderColor: "#1a73e8", backgroundColor: "#eef3ff" },
  name: { fontSize: 15, fontWeight: "600", color: "#222" },
  email: { fontSize: 13, color: "#888", marginTop: 3 },
  button: {
    backgroundColor: "#1a73e8", padding: 16, borderRadius: 12,
    alignItems: "center", marginTop: 20, marginBottom: 40
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 }
});