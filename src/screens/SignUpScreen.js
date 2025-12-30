import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { SafeAreaView } from "react-native-safe-area-context";
import { LightTheme, DarkTheme } from "../theme/theme";

const SignUpScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const [secure, setSecure] = useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={18} color={theme.colors.textPrimary} />
      </TouchableOpacity>

      <View style={styles.container}>
        {/* Title */}
        <Text style={styles.title}>Sign Up</Text>

        {/* Full Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputRow}>
            <Feather name="mail" size={18} color={theme.colors.textSecondary} />
            <TextInput
              placeholder="Tanya Myroniuk"
              placeholderTextColor={theme.colors.textSecondary}
              style={styles.input}
            />
          </View>
        </View>

        {/* Phone */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.inputRow}>
            <Feather name="phone" size={18} color={theme.colors.textSecondary} />
            <TextInput
              placeholder="+8801712663389"
              placeholderTextColor={theme.colors.textSecondary}
              style={styles.input}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        {/* Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputRow}>
            <Feather name="mail" size={18} color={theme.colors.textSecondary} />
            <TextInput
              placeholder="tanya.myroniuk@gmail.com"
              placeholderTextColor={theme.colors.textSecondary}
              style={styles.input}
              keyboardType="email-address"
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputRow}>
            <Feather name="lock" size={18} color={theme.colors.textSecondary} />
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={theme.colors.textSecondary}
              secureTextEntry={secure}
              style={styles.input}
            />
            <TouchableOpacity onPress={() => setSecure(!secure)}>
              <Feather
                name={secure ? "eye" : "eye-off"}
                size={18}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Button */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.colors.primary }]}onPress={() => navigation.navigate("SignIn")}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
            <Text style={styles.footerLink}> Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SignUpScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    backBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.colors.card,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 16,
      marginTop: 10,
    },
    container: {
      paddingHorizontal: 24,
      marginTop: 30,
    },
    title: {
      fontSize: 32,
      fontWeight: "700",
      color: theme.colors.textPrimary,
      marginBottom: 30,
    },
    inputGroup: {
      marginBottom: 22,
    },
    label: {
      fontSize: 13,
      color: theme.colors.textSecondary,
      marginBottom: 6,
    },
    inputRow: {
      flexDirection: "row",
      alignItems: "center",
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
      paddingVertical: 10,
      gap: 10,
    },
    input: {
      flex: 1,
      fontSize: 15,
      color: theme.colors.textPrimary,
    },
    button: {
      paddingVertical: 16,
      borderRadius: 14,
      alignItems: "center",
      marginTop: 30,
    },
    buttonText: {
      color: "#FFF",
      fontSize: 16,
      fontWeight: "600",
    },
    footer: {
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 24,
    },
    footerText: {
      color: theme.colors.textSecondary,
      fontSize: 13,
    },
    footerLink: {
      color: theme.colors.primary,
      fontSize: 13,
      fontWeight: "600",
    },
  });
