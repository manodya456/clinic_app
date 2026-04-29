import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert, ScrollView
} from "react-native";
import api from "../../services/api";
 
const ROLES = ["patient", "doctor", "pharmacist"];
 
export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [loading, setLoading] = useState(false);
 
  const handleRegister = async () => {
    if (!name || !email || !password) return Alert.alert("Error", "Please fill all fields");
    setLoading(true);
    try {
      await api.post("/auth/register", { name, email, password, role });
      Alert.alert("Success", "Account created! Please login.");
      navigation.navigate("Login");
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join the clinic platform</Text>
 
      <TextInput style={styles.input} placeholder="Full Name" value={name} onChangeText={setName} />
      <TextInput
        style={styles.input} placeholder="Email" value={email}
        onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"
      />
      <TextInput
        style={styles.input} placeholder="Password" value={password}
        onChangeText={setPassword} secureTextEntry
      />
 
      <Text style={styles.label}>Select Role</Text>
      <View style={styles.roleRow}>
        {ROLES.map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.roleBtn, role === r && styles.roleActive]}
            onPress={() => setRole(r)}
          >
            <Text style={[styles.roleText, role === r && styles.roleTextActive]}>
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
 
      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Register</Text>}
      </TouchableOpacity>
 
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24, backgroundColor: "#fff" },
  title: { fontSize: 30, fontWeight: "bold", color: "#1a73e8", textAlign: "center", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#888", textAlign: "center", marginBottom: 32 },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    padding: 14, marginBottom: 14, fontSize: 15, backgroundColor: "#f9f9f9"
  },
  label: { fontSize: 14, color: "#555", marginBottom: 8 },
  roleRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  roleBtn: {
    flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    padding: 10, alignItems: "center"
  },
  roleActive: { backgroundColor: "#1a73e8", borderColor: "#1a73e8" },
  roleText: { color: "#555", fontSize: 13 },
  roleTextActive: { color: "#fff", fontWeight: "bold" },
  button: {
    backgroundColor: "#1a73e8", padding: 15, borderRadius: 10,
    alignItems: "center", marginBottom: 16
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { textAlign: "center", color: "#1a73e8", fontSize: 14 }
});
 