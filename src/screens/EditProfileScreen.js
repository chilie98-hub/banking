import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  ScrollView,
  Platform,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import DateTimePicker from "@react-native-community/datetimepicker";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const EditProfileScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const [date, setDate] = useState(new Date(2000, 8, 28)); // 28 Sept 2000
  const [showPicker, setShowPicker] = useState(false);

  const onChangeDate = (_, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === "ios");
    setDate(currentDate);
  };

  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "long" });
  const year = date.getFullYear();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.goBack()}
          >
            <Feather
              name="chevron-left"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Edit Profile</Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="edit-2"
              size={18}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* ================= PROFILE ================= */}
        <View style={styles.profileBox}>
          <Image
            source={require("../assets/u1.png")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Tanya Myroniuk</Text>
          <Text style={styles.role}>Senior Designer</Text>
        </View>

        {/* ================= FIELDS ================= */}
        {[
          { label: "Full Name", value: "Tanya Myroniuk", icon: "user" },
          {
            label: "Email Address",
            value: "tanya myroniuk@gmail.com",
            icon: "mail",
          },
          {
            label: "Phone Number",
            value: "+8801712663389",
            icon: "phone",
          },
        ].map((item, index) => (
          <View key={index} style={styles.fieldBox}>
            <Text style={styles.label}>{item.label}</Text>

            <View style={styles.fieldRow}>
              <Feather
                name={item.icon}
                size={16}
                color={theme.colors.textSecondary}
              />
              <Text style={styles.value}>{item.value}</Text>
            </View>

            <View style={styles.divider} />
          </View>
        ))}

        {/* ================= BIRTH DATE ================= */}
        <View style={styles.fieldBox}>
          <Text style={styles.label}>Birth Date</Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowPicker(true)}
          >
            <View style={styles.birthRow}>
              {[day, month, year].map((item, index) => (
                <View key={index} style={styles.birthItem}>
                  <Text style={styles.value}>{item}</Text>
                  <View style={styles.divider} />
                </View>
              ))}
            </View>
          </TouchableOpacity>
        </View>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onChangeDate}
            maximumDate={new Date()}
          />
        )}

        {/* ================= FOOTER ================= */}
        <Text style={styles.joined}>Joined 28 Jan 2021</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfileScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      paddingHorizontal: 24,
      paddingBottom: 40,
    },

    /* HEADER */
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 30,
    },

    iconBtn: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
    },

    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    /* PROFILE */
    profileBox: {
      alignItems: "center",
      marginBottom: 30,
    },

    avatar: {
      width: 90,
      height: 90,
      borderRadius: 45,
      marginBottom: 14,
    },

    name: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    role: {
      fontSize: 13,
      marginTop: 4,
      color: theme.colors.textSecondary,
    },

    /* FIELDS */
    fieldBox: {
      marginBottom: 22,
    },

    label: {
      fontSize: 12,
      marginBottom: 6,
      color: theme.colors.textSecondary,
    },

    fieldRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },

    value: {
      fontSize: 15,
      color: theme.colors.textPrimary,
    },

    divider: {
      height: 1,
      backgroundColor: theme.colors.border,
      marginTop: 10,
      opacity: 0.6,
    },

    /* BIRTH DATE */
    birthRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 14,
    },

    birthItem: {
      flex: 1,
    },

    /* FOOTER */
    joined: {
      textAlign: "center",
      marginTop: 30,
      fontSize: 12,
      color: theme.colors.textSecondary,
    },
  });
