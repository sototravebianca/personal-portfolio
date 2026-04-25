import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { contactStyles } from "../theme/contactStyles";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Please fill out all fields");
      return;
    }

    Alert.alert("Message Sent!", "Thanks for reaching out.");
    
    // reset form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <View style={contactStyles.container}>
      <Text style={contactStyles.title}>Contact Me</Text>

      {/* NAME INPUT */}
      <TextInput
        style={contactStyles.input}
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />

      {/* EMAIL INPUT */}
      <TextInput
        style={contactStyles.input}
        placeholder="Your Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* MESSAGE INPUT */}
      <TextInput
        style={[contactStyles.input, contactStyles.messageInput]}
        placeholder="Your Message"
        value={message}
        onChangeText={setMessage}
        multiline
      />

      {/* SUBMIT BUTTON */}
      <TouchableOpacity
        style={contactStyles.button}
        onPress={handleSubmit}
      >
        <Text style={contactStyles.buttonText}>Send Message</Text>
      </TouchableOpacity>

      {/* SOCIAL INFO */}
      <View style={contactStyles.socialBox}>
        <Text style={contactStyles.socialText}>Email: sototravebianca@gmail.com</Text>
        <Text style={contactStyles.socialText}>Instagram: bianca_10_15_03</Text>
      </View>
    </View>
  );
}