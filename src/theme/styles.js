import { StyleSheet } from "react-native";

export const COLORS = {
  background: "#FFFDF5",
  primary: "#FDE68A",
  secondary: "#FEF3C7",
  accent: "#FBBF24",
  text: "#1F2937",
  muted: "#6B7280",
  white: "#FFFFFF",
};

export const GLOBAL_STYLES = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.muted,
    textAlign: "center",
    marginBottom: 20,
  },

  text: {
    fontSize: 16,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 22,
  },

  // 🌼 PROFILE IMAGE (NEW)
  profileImage: {
    width: 200,
    height: 250,
    borderRadius: 70,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.secondary,
  },

  // 🧱 CARD STYLE (projects/contact reuse)
  card: {
    backgroundColor: COLORS.secondary,
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  // 🔘 BUTTONS
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },

  buttonAccent: {
    backgroundColor: COLORS.accent,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },

  buttonText: {
    color: COLORS.text,
    fontWeight: "600",
    fontSize: 16,
  },

  // 📩 INPUT FIELDS (contact page)
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
});