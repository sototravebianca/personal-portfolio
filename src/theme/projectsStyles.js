import { StyleSheet } from "react-native";
import { COLORS } from "./styles";

export const projectStyles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: COLORS.background,
    gap: 16,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 15,
  },

  // 🧱 PROJECT CARD
  card: {
    backgroundColor: COLORS.secondary,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 15,
  },

  // 🖼️ PROJECT IMAGE
  image: {
    width: "100%",
    height: 750,
    resizeMode: "cover",
  },

  content: {
    padding: 20,
  },

  projectTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 20,
    marginBottom: 12,
  },

  // 🔗 LINK BUTTON (Live Demo / GitHub)
  linkButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
  },

  linkButtonText: {
    color: COLORS.text,
    fontWeight: "600",
    fontSize: 14,
  },

  // optional accent button (if you want 2 buttons later)
  linkButtonAccent: {
    backgroundColor: COLORS.accent,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
  },
});