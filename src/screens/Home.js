import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { GLOBAL_STYLES } from "../theme/styles";

export default function Home({ navigation }) {
  return (
    <View style={[GLOBAL_STYLES.screen, GLOBAL_STYLES.center]}>

        <Image source={require("../../assets/image.jpg")}
        style={GLOBAL_STYLES.profileImage}/>
        
      <Text style={GLOBAL_STYLES.title}>Hi, I'm Bianca Soto Traverso</Text>

      <Text style={GLOBAL_STYLES.subtitle}>
        Welcome to my portfolio{"\n"}
        I'm majoring in Digital Media with a minor in Studio Art.{"\n"}
        I like to play video games, listen to music, and draw.
      </Text>

      <TouchableOpacity
        style={GLOBAL_STYLES.button}
        onPress={() => navigation.navigate("About")}
      >
        <Text style={GLOBAL_STYLES.buttonText}>Go to About</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={GLOBAL_STYLES.button}
        onPress={() => navigation.navigate("Projects")}
      >
        <Text style={GLOBAL_STYLES.buttonText}>Go to Projects</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={GLOBAL_STYLES.button}
        onPress={() => navigation.navigate("Contact")}
      >
        <Text style={GLOBAL_STYLES.buttonText}>Contact Me</Text>
      </TouchableOpacity>
    </View>
  );
}
