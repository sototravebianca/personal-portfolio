import { StyleSheet } from "react-native";
import { COLORS } from "../theme/styles";

export const contactStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  messageInput: {
    height: 120,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },

  socialBox: {
    marginTop: 30,
    padding: 15,
    backgroundColor: COLORS.secondary,
    borderRadius: 14,
  },

  socialText: {
    color: COLORS.text,
    fontSize: 14,
    marginBottom: 5,
  },
});