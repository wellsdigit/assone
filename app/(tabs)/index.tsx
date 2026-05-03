import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [submittedPassword, setSubmittedPassword] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleLogin = () => {
    setSubmittedEmail(email.trim());
    setSubmittedPassword(password);
    setHasSubmitted(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Login</Text>

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
            placeholderTextColor="#75808f"
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              style={[styles.input, styles.passwordInput]}
              placeholderTextColor="#75808f"
            />
            <Pressable
              onPress={() => setShowPassword((prev) => !prev)}
              style={styles.visibilityButton}
            >
              <Text style={styles.visibilityText}>
                {showPassword ? "Hide" : "Show"}
              </Text>
            </Pressable>
          </View>

          <Pressable onPress={handleLogin} style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Login</Text>
          </Pressable>

          {hasSubmitted ? (
            <View style={styles.submittedContainer}>
              <Text style={styles.submittedLabel}>
                Email: {submittedEmail || "(empty)"}
              </Text>
              <Text style={styles.submittedLabel}>
                Password: {submittedPassword || "(empty)"}
              </Text>
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f2f5f9",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#0c1a2a",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 18,
    elevation: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#142235",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#405068",
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cad3df",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#142235",
    fontSize: 16,
    marginBottom: 14,
  },
  passwordRow: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 72,
  },
  visibilityButton: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  visibilityText: {
    color: "#1a73e8",
    fontWeight: "600",
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: "#1a73e8",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 2,
  },
  loginButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  submittedContainer: {
    marginTop: 16,
    backgroundColor: "#eef4ff",
    borderRadius: 10,
    padding: 12,
    gap: 4,
  },
  submittedLabel: {
    color: "#142235",
    fontSize: 14,
  },
});
