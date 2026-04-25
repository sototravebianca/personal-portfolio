import { Text, View } from "react-native";
import React from "react";
import { GLOBAL_STYLES } from "../theme/styles";


export default function About() {
    return (
        <View style={[GLOBAL_STYLES.screen, GLOBAL_STYLES.center]}>
            <Text style={GLOBAL_STYLES.title}>About Me</Text>
            <Text style={GLOBAL_STYLES.subtitle}>A bit about me is that I enjoy creating new things and designing stuff.{"\n"} 
                I have learned a lot about coding and creating websites and apps with the
                classes I have taken. {"\n"} I would like to continue designing and creating things
                and plan on doing that with photography.
            </Text>
            <Text>Skills: React Native, JS, UI Design, Figma</Text>
            </View>
    );
}