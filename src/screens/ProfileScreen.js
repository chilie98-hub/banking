import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  ScrollView,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const menuItems = [
    { title: "Personal Information", icon: "user" },
    { title: "Payment Preferences", icon: "credit-card" },
    { title: "Banks and Cards", icon: "briefcase" },
    { title: "Notifications", icon: "bell", badge: 2 },
    { title: "Message Center", icon: "message-circle" },
    { title: "Address", icon: "map-pin" },
    { title: "Settings", icon: "settings" },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= HEADER ================= */}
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

          <Text style={styles.headerTitle}>Profile</Text>

          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => navigation.navigate("EditProfile")}
          >
            <Feather
              name="user-plus"
              size={18}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* ================= PROFILE INFO ================= */}
        <View style={styles.profileBox}>
          <Image
            source={require("../assets/u1.png")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Tanya Myroniuk</Text>
          <Text style={styles.role}>Senior Designer</Text>
        </View>

        {/* ================= MENU ================= */}
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.row}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <View style={styles.rowLeft}>
              <Feather
                name={item.icon}
                size={18}
                color={theme.colors.textSecondary}
              />
              <Text style={styles.rowText}>{item.title}</Text>
            </View>

            <View style={styles.rowRight}>
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
              <Feather
                name="chevron-right"
                size={18}
                color={theme.colors.textSecondary}
              />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      paddingHorizontal: 20,
      paddingBottom: 40,
    },

    /* HEADER */
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 30,
    },

    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    headerIcon: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
    },

    /* PROFILE */
    profileBox: {
      alignItems: "center",
      marginBottom: 30,
    },

    avatar: {
      width: 70,
      height: 70,
      borderRadius: 35,
      marginBottom: 12,
    },

    name: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    role: {
      fontSize: 13,
      marginTop: 4,
      color: theme.colors.textSecondary,
    },

    /* ROWS */
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
    },

    rowLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
    },

    rowText: {
      fontSize: 15,
      color: theme.colors.textPrimary,
    },

    rowRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },

    /* BADGE */
    badge: {
      backgroundColor: "#FF3B30",
      width: 18,
      height: 18,
      borderRadius: 9,
      justifyContent: "center",
      alignItems: "center",
    },

    badgeText: {
      color: "#FFFFFF",
      fontSize: 10,
      fontWeight: "600",
    },
  });
