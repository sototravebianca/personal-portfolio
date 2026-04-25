import React from "react";
import { View, Text, Image, TouchableOpacity, Linking } from "react-native";
import { projectStyles } from "../theme/projectsStyles";

export default function ProjectCard({ title, desc, img, link }) {
  return (
    <View style={projectStyles.card}>
      
      {/* IMAGE */}
      <Image source={img} style={projectStyles.image} />

      {/* TEXT CONTENT */}
      <View style={projectStyles.content}>
        <Text style={projectStyles.projectTitle}>{title}</Text>
        <Text style={projectStyles.description}>{desc}</Text>

        {/* LINK BUTTON */}
        {link && (
          <TouchableOpacity
            style={projectStyles.linkButton}
            onPress={() => Linking.openURL(link)}
          >
            <Text style={projectStyles.linkButtonText}>
              View Project
            </Text>
          </TouchableOpacity>
        )}
      </View>

    </View>
  );
}