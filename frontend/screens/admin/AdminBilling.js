import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Alert, ActivityIndicator, ScrollView
} from "react-native";
import api from "../../services/api";
 
export default function AdminBilling() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appointmentId, setAppointmentId] = useState("");
  const [generating, setGenerating] = useState(false);
 
  const fetchBills = async () => {
    try {
      const res = await api.get("/billing");
      setBills(res.data);
    } catch (err) {
      Alert.alert("Error", "Could not load bills");
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => { fetchBills(); }, []);
 
  const generateBill = async () => {
    if (!appointmentId) return Alert.alert("Error", "Enter appointment ID");
    setGenerating(true);
    try {
      await api.post("/billing/generate", { appointmentId });
      Alert.alert("Success", "Bill generated!");
      setAppointmentId("");
      fetchBills();
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || "Could not generate bill");
    } finally {
      setGenerating(false);
    }
  };
 
  const markPaid = async (id) => {
    try {
      await api.put(`/billing/${id}`, { status: "paid" });
      fetchBills();
    } catch (err) {
      Alert.alert("Error", "Could not update");
    }
  };
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.formTitle}>Generate Bill</Text>
        <TextInput style={styles.input} placeholder="Appointment ID" value={appointmentId} onChangeText={setAppointmentId} />
        <TouchableOpacity style={styles.button} onPress={generateBill} disabled={generating}>
          {generating ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Generate</Text>}
        </TouchableOpacity>
      </View>
 
      <Text style={styles.sectionTitle}>All Bills</Text>
      {loading ? <ActivityIndicator color="#7c3aed" /> :
        bills.map((bill) => (
          <View key={bill._id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.patient}>{bill.patient?.name}</Text>
              <Text style={[styles.status, { color: bill.status === "paid" ? "#10b981" : "#f59e0b" }]}>
                {bill.status.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.info}>Total: Rs. {bill.totalAmount}</Text>
            <Text style={styles.info}>Consultation: Rs. {bill.consultationFee} | Meds: Rs. {bill.medicationTotal}</Text>
            {bill.status === "unpaid" && (
              <TouchableOpacity style={styles.paidBtn} onPress={() => markPaid(bill._id)}>
                <Text style={styles.paidText}>Mark as Paid</Text>
              </TouchableOpacity>
            )}
          </View>
        ))
      }
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa", padding: 16 },
  form: { backgroundColor: "#fff", borderRadius: 14, padding: 16, marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2 },
  formTitle: { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12, marginBottom: 10, fontSize: 14, backgroundColor: "#f9f9f9" },
  button: { backgroundColor: "#7c3aed", padding: 14, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  sectionTitle: { fontSize: 17, fontWeight: "bold", color: "#333", marginBottom: 12 },
  card: { backgroundColor: "#fff", borderRadius: 14, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  patient: { fontSize: 15, fontWeight: "bold", color: "#222" },
  status: { fontSize: 13, fontWeight: "bold" },
  info: { fontSize: 13, color: "#666", marginTop: 2 },
  paidBtn: { marginTop: 10, backgroundColor: "#f0fdf4", borderRadius: 8, padding: 10, alignItems: "center", borderWidth: 1, borderColor: "#86efac" },
  paidText: { color: "#10b981", fontWeight: "bold" }
});
 