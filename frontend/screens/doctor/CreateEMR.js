import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, ScrollView
} from "react-native";
import api from "../../services/api";
 
export default function CreateEMR({ navigation }) {
  const [appointmentId, setAppointmentId] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [treatment, setTreatment] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
 
  const submit = async () => {
    if (!appointmentId || !diagnosis) return Alert.alert("Error", "Appointment ID and diagnosis are required");
    setLoading(true);
    try {
      await api.post("/emr", { appointment: appointmentId, diagnosis, symptoms, treatment, notes });
      Alert.alert("Success", "EMR created successfully!");
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Could not create EMR");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Create Medical Record</Text>
        <TextInput style={styles.input} placeholder="Appointment ID" value={appointmentId} onChangeText={setAppointmentId} />
        <TextInput style={styles.input} placeholder="Diagnosis *" value={diagnosis} onChangeText={setDiagnosis} multiline />
        <TextInput style={styles.input} placeholder="Symptoms" value={symptoms} onChangeText={setSymptoms} multiline />
        <TextInput style={styles.input} placeholder="Treatment" value={treatment} onChangeText={setTreatment} multiline />
        <TextInput style={styles.input} placeholder="Additional Notes" value={notes} onChangeText={setNotes} multiline />
        <TouchableOpacity style={styles.button} onPress={submit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Save EMR</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa", padding: 16 },
  form: { backgroundColor: "#fff", borderRadius: 14, padding: 16, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2 },
  title: { fontSize: 17, fontWeight: "bold", color: "#333", marginBottom: 16 },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    padding: 12, marginBottom: 12, fontSize: 14,
    backgroundColor: "#f9f9f9", minHeight: 48
  },
  button: { backgroundColor: "#0f9d58", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 4 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 15 }
});
 