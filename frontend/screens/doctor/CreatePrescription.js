import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, ScrollView
} from "react-native";
import api from "../../services/api";
 
export default function CreatePrescription({ navigation }) {
  const [appointmentId, setAppointmentId] = useState("");
  const [notes, setNotes] = useState("");
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", duration: "", price: "" }]);
  const [loading, setLoading] = useState(false);
 
  const updateMedicine = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };
 
  const addMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "", price: "" }]);
  };
 
  const submit = async () => {
    if (!appointmentId) return Alert.alert("Error", "Appointment ID is required");
    setLoading(true);
    try {
      const formattedMeds = medicines.map((m) => ({ ...m, price: Number(m.price) }));
      await api.post("/prescriptions", { appointment: appointmentId, medicines: formattedMeds, notes });
      Alert.alert("Success", "Prescription created!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Could not create prescription");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Write Prescription</Text>
        <TextInput style={styles.input} placeholder="Appointment ID" value={appointmentId} onChangeText={setAppointmentId} />
 
        <Text style={styles.label}>Medicines</Text>
        {medicines.map((med, i) => (
          <View key={i} style={styles.medBox}>
            <Text style={styles.medNumber}>Medicine {i + 1}</Text>
            <TextInput style={styles.input} placeholder="Medicine name" value={med.name} onChangeText={(v) => updateMedicine(i, "name", v)} />
            <TextInput style={styles.input} placeholder="Dosage (e.g. 500mg)" value={med.dosage} onChangeText={(v) => updateMedicine(i, "dosage", v)} />
            <TextInput style={styles.input} placeholder="Duration (e.g. 5 days)" value={med.duration} onChangeText={(v) => updateMedicine(i, "duration", v)} />
            <TextInput style={styles.input} placeholder="Price (Rs.)" value={med.price} onChangeText={(v) => updateMedicine(i, "price", v)} keyboardType="numeric" />
          </View>
        ))}
 
        <TouchableOpacity style={styles.addBtn} onPress={addMedicine}>
          <Text style={styles.addBtnText}>+ Add Medicine</Text>
        </TouchableOpacity>
 
        <TextInput style={styles.input} placeholder="Notes (optional)" value={notes} onChangeText={setNotes} multiline />
 
        <TouchableOpacity style={styles.button} onPress={submit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Save Prescription</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa", padding: 16 },
  form: { backgroundColor: "#fff", borderRadius: 14, padding: 16, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2 },
  title: { fontSize: 17, fontWeight: "bold", color: "#333", marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#555", marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    padding: 12, marginBottom: 10, fontSize: 14, backgroundColor: "#f9f9f9"
  },
  medBox: { backgroundColor: "#f0f4ff", borderRadius: 10, padding: 12, marginBottom: 12 },
  medNumber: { fontSize: 13, fontWeight: "bold", color: "#1a73e8", marginBottom: 8 },
  addBtn: { borderWidth: 1.5, borderColor: "#1a73e8", borderRadius: 10, padding: 12, alignItems: "center", marginBottom: 12 },
  addBtnText: { color: "#1a73e8", fontWeight: "600" },
  button: { backgroundColor: "#0f9d58", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 4 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 15 }
});
 