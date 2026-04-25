import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity, Linking } from "react-native";
import { projectStyles } from "../theme/projectsStyles";

export default function Projects() {
  return (
    <ScrollView contentContainerStyle={projectStyles.container}>
      <Text style={projectStyles.title}>My Projects</Text>

      {/* TO DO LIST */}
      <View style={projectStyles.card}>
        <Image
          source={require("../../assets/ToDoList.png")}
          style={projectStyles.image}
        />

        <View style={projectStyles.content}>
          <Text style={projectStyles.projectTitle}>ToDo List</Text>
          <Text style={projectStyles.description}>
            A simple app that allows you to write down things you need to do,
            track due dates, and edit or complete tasks.
          </Text>

          <TouchableOpacity
            style={projectStyles.linkButton}
            onPress={() =>
              Linking.openURL("https://sototravebianca.github.io/expo-todo-list-test/")
            }
          >
            <Text style={projectStyles.linkButtonText}>View Project</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* EXERCISE APP */}
      <View style={projectStyles.card}>
        <Image
          source={require("../../assets/exerciseapp.png")}
          style={projectStyles.image}
        />

        <View style={projectStyles.content}>
          <Text style={projectStyles.projectTitle}>Exercise App</Text>
          <Text style={projectStyles.description}>
            An app that shows different exercises and allows you to time workouts or set reps.
          </Text>

          <TouchableOpacity
            style={projectStyles.linkButton}
            onPress={() =>
              Linking.openURL("https://sototravebianca.github.io/new-updated-exercise-app/")
            }
          >
            <Text style={projectStyles.linkButtonText}>View Project</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* REDESIGN PROJECT */}
      <View style={projectStyles.card}>
        <Image
          source={require("../../assets/redesignedfeature.png")}
          style={projectStyles.image}
        />

        <View style={projectStyles.content}>
          <Text style={projectStyles.projectTitle}>
            Redesigned Mobile App Feature
          </Text>
          <Text style={projectStyles.description}>
            A redesign of Instagram’s story feature to improve usability and clarity.
          </Text>

          <TouchableOpacity
            style={projectStyles.linkButton}
            onPress={() =>
              Linking.openURL("https://www.figma.com/proto/3rW9JtzKswHtJJZd0anWpH/Redesign-Mobile-App-Feature?node-id=0-1&t=EvQ2tPP2hAMQInZW-1")
            }
          >
            <Text style={projectStyles.linkButtonText}>View Project</Text>
          </TouchableOpacity>
        </View>
      </View>

    </ScrollView>
  );
}