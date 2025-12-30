import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";

import { LightTheme, DarkTheme } from "../theme/theme";
import { useNavigation } from "@react-navigation/native";

const SignInScreen = () => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const navigation = useNavigation();
  const [secure, setSecure] = useState(true);

  const handleSignIn = () => {
    // ✅ RESET STACK (THIS FIXES YOUR ISSUE)
    navigation.reset({
      index: 0,
      routes: [{ name: "MainTabs" }],
    });
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      {/* 🔙 Back Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Ionicons
          name="chevron-back"
          size={22}
          color={theme.colors.textPrimary}
        />
      </TouchableOpacity>

      {/* 🔹 Title */}
      <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
        Sign In
      </Text>

      {/* 🔹 Email */}
      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
        Email Address
      </Text>

      <View style={styles.inputRow}>
        <Feather name="mail" size={18} color={theme.colors.textSecondary} />
        <TextInput
          style={[styles.input, { color: theme.colors.textPrimary }]}
          placeholder="Email Address"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="email-address"
        />
      </View>

      <View
        style={[styles.line, { backgroundColor: theme.colors.border }]}
      />

      {/* 🔹 Password */}
      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
        Password
      </Text>

      <View style={styles.inputRow}>
        <Feather name="lock" size={18} color={theme.colors.textSecondary} />
        <TextInput
          style={[styles.input, { color: theme.colors.textPrimary }]}
          placeholder="Password"
          placeholderTextColor={theme.colors.textSecondary}
          secureTextEntry={secure}
        />
        <TouchableOpacity onPress={() => setSecure(!secure)}>
          <Feather
            name={secure ? "eye-off" : "eye"}
            size={18}
            color={theme.colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      <View
        style={[styles.line, { backgroundColor: theme.colors.border }]}
      />

      {/* 🔹 Sign In Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.colors.primary }]}
        onPress={handleSignIn}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      {/* 🔹 Footer */}
      <Text
        style={[
          styles.footerText,
          { color: theme.colors.textSecondary },
        ]}
      >
        I'm a new user.
        <Text
          style={{ color: theme.colors.primary }}
          onPress={() => navigation.navigate("SignUp")}
        >
          {" "}
          Sign Up
        </Text>
      </Text>
    </View>
  );
};

export default SignInScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },

  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.06)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
  },

  title: {
    fontSize: 30,
    fontWeight: "600",
    marginBottom: 32,
  },

  label: {
    fontSize: 13,
    marginBottom: 8,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },

  line: {
    height: 1,
    marginBottom: 22,
    opacity: 0.6,
  },

  button: {
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  footerText: {
    marginTop: 26,
    textAlign: "center",
    fontSize: 13,
  },
});
