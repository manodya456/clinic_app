import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from "react-native";
import api from "../../services/api";
 
const roleColor = { admin: "#7c3aed", doctor: "#0f9d58", patient: "#1a73e8", pharmacist: "#f59e0b" };
 
export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    api.get("/auth/users")
      .then((res) => setUsers(res.data))
      .catch(() => Alert.alert("Error", "Could not load users"))
      .finally(() => setLoading(false));
  }, []);
 
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#7c3aed" />;
 
  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.empty}>No users found.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <Text style={[styles.role, { color: roleColor[item.role] || "#333" }]}>
                {item.role.charAt(0).toUpperCase() + item.role.slice(1)}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa" },
  card: {
    backgroundColor: "#fff", borderRadius: 14, padding: 14,
    marginBottom: 10, flexDirection: "row", alignItems: "center",
    shadowColor: "#000", shadowOpacity: 0.05, elevation: 2
  },
  avatar: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: "#7c3aed",
    justifyContent: "center", alignItems: "center", marginRight: 14
  },
  avatarText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: "bold", color: "#222" },
  email: { fontSize: 13, color: "#888", marginTop: 2 },
  role: { fontSize: 12, fontWeight: "600", marginTop: 3 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 60, fontSize: 15 }
});
 