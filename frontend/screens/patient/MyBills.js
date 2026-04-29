import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from "react-native";
import api from "../../services/api";
 
export default function MyBills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    api.get("/billing/my")
      .then((res) => setBills(res.data))
      .catch(() => Alert.alert("Error", "Could not load bills"))
      .finally(() => setLoading(false));
  }, []);
 
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1a73e8" />;
 
  return (
    <View style={styles.container}>
      <FlatList
        data={bills}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>No bills found.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.title}>Bill</Text>
              <Text style={[styles.status, { color: item.status === "paid" ? "#10b981" : "#f59e0b" }]}>
                {item.status.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.info}>Consultation: Rs. {item.consultationFee}</Text>
            <Text style={styles.info}>Medication: Rs. {item.medicationTotal}</Text>
            <View style={styles.divider} />
            <Text style={styles.total}>Total: Rs. {item.totalAmount}</Text>
            <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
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
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  title: { fontSize: 16, fontWeight: "bold", color: "#222" },
  status: { fontSize: 13, fontWeight: "bold" },
  info: { fontSize: 13, color: "#666", marginTop: 3 },
  divider: { height: 1, backgroundColor: "#eee", marginVertical: 10 },
  total: { fontSize: 16, fontWeight: "bold", color: "#1a73e8" },
  date: { fontSize: 12, color: "#aaa", marginTop: 4 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 60, fontSize: 15 }
});
 