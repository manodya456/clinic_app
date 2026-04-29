import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, ScrollView
} from "react-native";
import api from "../../services/api";
 
export default function Support() {
  const [feedback, setFeedback] = useState("");
  const [issue, setIssue] = useState("");
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [loadingTicket, setLoadingTicket] = useState(false);
 
  const submitFeedback = async () => {
    if (!feedback) return Alert.alert("Error", "Please enter your feedback");
    setLoadingFeedback(true);
    try {
      await api.post("/support/feedback", { message: feedback });
      Alert.alert("Thank you!", "Your feedback has been submitted.");
      setFeedback("");
    } catch (err) {
      Alert.alert("Error", "Could not submit feedback");
    } finally {
      setLoadingFeedback(false);
    }
  };
 
  const submitTicket = async () => {
    if (!issue) return Alert.alert("Error", "Please describe your issue");
    setLoadingTicket(true);
    try {
      await api.post("/support/tickets", { issue });
      Alert.alert("Ticket Created", "Support team will get back to you.");
      setIssue("");
    } catch (err) {
      Alert.alert("Error", "Could not create ticket");
    } finally {
      setLoadingTicket(false);
    }
  };
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💬 Submit Feedback</Text>
        <TextInput
          style={styles.input}
          placeholder="Write your feedback..."
          value={feedback}
          onChangeText={setFeedback}
          multiline
          numberOfLines={4}
        />
        <TouchableOpacity style={styles.button} onPress={submitFeedback} disabled={loadingFeedback}>
          {loadingFeedback ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Submit Feedback</Text>}
        </TouchableOpacity>
      </View>
 
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎫 Create Support Ticket</Text>
        <TextInput
          style={styles.input}
          placeholder="Describe your issue..."
          value={issue}
          onChangeText={setIssue}
          multiline
          numberOfLines={4}
        />
        <TouchableOpacity style={[styles.button, { backgroundColor: "#6366f1" }]} onPress={submitTicket} disabled={loadingTicket}>
          {loadingTicket ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Ticket</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa", padding: 16 },
  section: {
    backgroundColor: "#fff", borderRadius: 14, padding: 16,
    marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.05, elevation: 2
  },
  sectionTitle: { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 12 },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 10,
    padding: 12, fontSize: 14, backgroundColor: "#f9f9f9",
    textAlignVertical: "top", minHeight: 100, marginBottom: 12
  },
  button: {
    backgroundColor: "#1a73e8", padding: 14, borderRadius: 10, alignItems: "center"
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 15 }
});
 