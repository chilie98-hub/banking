import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const ChangePasswordScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);

  const passwordsMatch =
    newPassword.length > 0 && newPassword === confirmPassword;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="chevron-back"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Change Password</Text>
        </View>

        {/* ================= CURRENT PASSWORD ================= */}
        <View style={styles.field}>
          <Text style={styles.label}>Current Password</Text>

          <View style={styles.inputRow}>
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={theme.colors.textMuted}
            />
            <TextInput
              style={styles.input}
              secureTextEntry
              value={currentPassword}
              onChangeText={setCurrentPassword}
            />
          </View>

          <View style={styles.divider} />
        </View>

        {/* ================= NEW PASSWORD ================= */}
        <View style={styles.field}>
          <Text style={styles.label}>New Password</Text>

          <View style={styles.inputRow}>
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={theme.colors.textMuted}
            />
            <TextInput
              style={styles.input}
              secureTextEntry={!showNewPassword}
              value={newPassword}
              onChangeText={setNewPassword}
            />

            <TouchableOpacity
              onPress={() => setShowNewPassword(!showNewPassword)}
            >
              <Ionicons
                name={showNewPassword ? "eye-off-outline" : "eye-outline"}
                size={18}
                color={theme.colors.textMuted}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />
        </View>

        {/* ================= CONFIRM PASSWORD ================= */}
        <View style={styles.field}>
          <Text style={styles.label}>Cofirm New Password</Text>

          <View style={styles.inputRow}>
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={theme.colors.textMuted}
            />
            <TextInput
              style={styles.input}
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

          <View style={styles.divider} />
        </View>

        {/* ================= HELPER ================= */}
        <Text
          style={[
            styles.helper,
            { opacity: passwordsMatch ? 0 : 1 },
          ]}
        >
          Both Passwords Must Match
        </Text>

        {/* ================= BUTTON ================= */}
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: passwordsMatch
                ? theme.colors.primary
                : theme.colors.dotInactive,
            },
          ]}
          disabled={!passwordsMatch}
        >
          <Text style={styles.buttonText}>Change Password</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ChangePasswordScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      flex: 1,
      paddingHorizontal: 20,
    },

    /* HEADER */
    header: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 16,
    },

    headerBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
    },

    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
      marginLeft: 12,
    },

    /* FIELDS */
    field: {
      marginTop: 24,
    },

    label: {
      fontSize: 13,
      color: theme.colors.textMuted,
      marginBottom: 6,
    },

    inputRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    input: {
      flex: 1,
      marginLeft: 10,
      fontSize: 15,
      color: theme.colors.textPrimary,
      paddingVertical: 6,
    },

    divider: {
      height: 1,
      backgroundColor: theme.colors.border,
      marginTop: 8,
    },

    helper: {
      fontSize: 12,
      color: theme.colors.textMuted,
      marginTop: 12,
    },

    /* BUTTON */
    button: {
      marginTop: 32,
      height: 52,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
    },

    buttonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "600",
    },
  });
