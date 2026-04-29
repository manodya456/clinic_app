import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert } from "react-native";
import api from "../../services/api";
 
const statusColor = { pending: "#f59e0b", confirmed: "#10b981", cancelled: "#ef4444" };
 
export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
 
  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments/my");
      setAppointments(res.data);
    } catch (err) {
      Alert.alert("Error", "Could not load appointments");
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => { fetchAppointments(); }, []);
 
  const cancelAppointment = async (id) => {
    try {
      await api.put(`/appointments/cancel/${id}`);
      fetchAppointments();
    } catch (err) {
      Alert.alert("Error", "Could not cancel appointment");
    }
  };
 
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1a73e8" />;
 
  return (
    <View style={styles.container}>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>No appointments found.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.doctor}>Dr. {item.doctor?.name}</Text>
              <Text style={[styles.status, { color: statusColor[item.status] }]}>
                {item.status}
              </Text>
            </View>
            <Text style={styles.info}>{item.doctor?.email}</Text>
            <Text style={styles.info}>Fee: Rs. {item.consultationFee}</Text>
            <Text style={styles.info}>Date: {new Date(item.date).toLocaleDateString()}</Text>
            {item.status === "pending" && (
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => cancelAppointment(item._id)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa" },
  card: {
    backgroundColor: "#fff", borderRadius: 14, padding: 16,
    marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2
  },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  doctor: { fontSize: 16, fontWeight: "bold", color: "#222" },
  status: { fontSize: 13, fontWeight: "600", textTransform: "capitalize" },
  info: { fontSize: 13, color: "#666", marginTop: 2 },
  cancelBtn: {
    marginTop: 10, backgroundColor: "#fef2f2", borderRadius: 8,
    padding: 10, alignItems: "center", borderWidth: 1, borderColor: "#fca5a5"
  },
  cancelText: { color: "#ef4444", fontWeight: "bold" },
  empty: { textAlign: "center", color: "#aaa", marginTop: 60, fontSize: 15 }
});
 