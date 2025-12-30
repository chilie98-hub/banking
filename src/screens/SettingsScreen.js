import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  useColorScheme,
  ScrollView,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const SettingsScreen = ({ navigation, route }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  /* ================= STATE ================= */
  const [biometric, setBiometric] = useState(false);
  const [language, setLanguage] = useState("English");

  /* ================= EFFECT ================= */
  useEffect(() => {
    if (route?.params?.language) {
      setLanguage(route.params.language);
    }
  }, [route?.params?.language]);

  /* ================= ROW ================= */
  const Row = ({ title, value, onPress }) => (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Text style={styles.rowText}>{title}</Text>
      <View style={styles.rowRight}>
        {value && <Text style={styles.rowValue}>{value}</Text>}
        <Feather
          name="chevron-right"
          size={18}
          color={theme.colors.textMuted}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => navigation.goBack()}
          >
            <Feather
              name="chevron-left"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Settings</Text>

          <TouchableOpacity style={styles.headerIcon}>
            <Feather
              name="log-out"
              size={20}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* GENERAL */}
        <Text style={styles.section}>General</Text>

        <Row
          title="Language"
          value={language}
          onPress={() =>
            navigation.navigate("Language", {
              selected: language,
            })
          }
        />

        <Row title="My Profile" onPress={() => navigation.navigate("Profile")} />
        <Row title="Contact Us" onPress={() => {}} />

        {/* SECURITY */}
        <Text style={styles.section}>Security</Text>

        <Row
          title="Change Password"
          onPress={() => navigation.navigate("ChangePassword")}
        />

        <Row
          title="Privacy Policy"
          onPress={() => navigation.navigate("TermsCondition")}
        />

        <Text style={styles.helper}>
          Choose what data you share with us
        </Text>

        {/* BIOMETRIC */}
        <View style={[styles.row, styles.noBorder]}>
          <Text style={styles.rowText}>Biometric</Text>
          <Switch
            value={biometric}
            onValueChange={setBiometric}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.primary,
            }}
            thumbColor="#FFF"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;


/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      padding: 16,
      paddingBottom: 40,
    },

    /* HEADER */
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 24,
    },

    headerIcon: {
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
    },

    /* SECTIONS */
    section: {
      fontSize: 13,
      color: theme.colors.textMuted,
      marginTop: 20,
      marginBottom: 10,
    },

    /* ROW */
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
    },

    noBorder: {
      borderBottomWidth: 0,
    },

    rowText: {
      fontSize: 15,
      color: theme.colors.textPrimary,
    },

    rowRight: {
      flexDirection: "row",
      alignItems: "center",
    },

    rowValue: {
      marginRight: 6,
      fontSize: 14,
      color: theme.colors.textSecondary,
    },

    helper: {
      fontSize: 12,
      color: theme.colors.textMuted,
      marginTop: 8,
    },
  });
