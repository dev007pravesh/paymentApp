import { StyleSheet } from "react-native";

export const colors = {
  background: "#f5f5f5",
  surface: "#ffffff",
  text: "#2c3e50",
  border: "#dddddd",
  primary: "#2c3e50",
  white: "#ffffff",
};

export const spacing = {
  xs: 6,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
};

export const typography = {
  h1: {
    fontSize: 24 as const,
    fontWeight: "700" as const,
    color: colors.text,
  },
  label: {
    fontSize: 16 as const,
    fontWeight: "600" as const,
    color: colors.text,
  },
  body: {
    fontSize: 16 as const,
    color: colors.text,
  },
};

export const shadows = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  centerContent:{
    justifyContent: "center",
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: spacing.lg,
    ...shadows.card,
  },
  headerCenter: {
    ...typography.h1,
    textAlign: "center",
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.label,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    padding: spacing.sm,
    fontSize: 16,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "bold",
  },
});
