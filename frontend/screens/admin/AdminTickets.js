import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert } from "react-native";
import api from "../../services/api";
 
const statusColor = { open: "#ef4444", "in-progress": "#f59e0b", closed: "#10b981" };
 
export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
 
  const fetchTickets = async () => {
    try {
      const res = await api.get("/support/tickets");
      setTickets(res.data);
    } catch (err) {
      Alert.alert("Error", "Could not load tickets");
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => { fetchTickets(); }, []);
 
  const updateStatus = async (id, status) => {
    try {
      await api.put(`/support/tickets/${id}`, { status });
      fetchTickets();
    } catch (err) {
      Alert.alert("Error", "Could not update ticket");
    }
  };
 
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#7c3aed" />;
 
  return (
    <View style={styles.container}>
      <FlatList
        data={tickets}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>No tickets.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.user}>{item.user?.name}</Text>
              <Text style={[styles.status, { color: statusColor[item.status] }]}>{item.status}</Text>
            </View>
            <Text style={styles.issue}>{item.issue}</Text>
            <View style={styles.actions}>
              {item.status === "open" && (
                <TouchableOpacity style={styles.progressBtn} onPress={() => updateStatus(item._id, "in-progress")}>
                  <Text style={styles.progressText}>In Progress</Text>
                </TouchableOpacity>
              )}
              {item.status !== "closed" && (
                <TouchableOpacity style={styles.closeBtn} onPress={() => updateStatus(item._id, "closed")}>
                  <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa" },
  card: { backgroundColor: "#fff", borderRadius: 14, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  user: { fontSize: 15, fontWeight: "bold", color: "#222" },
  status: { fontSize: 13, fontWeight: "600" },
  issue: { fontSize: 13, color: "#555", marginTop: 4, marginBottom: 12 },
  actions: { flexDirection: "row", gap: 10 },
  progressBtn: { flex: 1, backgroundColor: "#fef9c3", borderRadius: 8, padding: 10, alignItems: "center" },
  progressText: { color: "#f59e0b", fontWeight: "bold", fontSize: 13 },
  closeBtn: { flex: 1, backgroundColor: "#dcfce7", borderRadius: 8, padding: 10, alignItems: "center" },
  closeText: { color: "#10b981", fontWeight: "bold", fontSize: 13 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 60, fontSize: 15 }
});
 