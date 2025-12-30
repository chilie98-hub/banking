import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const RequestMoneyScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const [name, setName] = useState("Tanya Myroniuk");
  const [email, setEmail] = useState("tanya.myroniuk@gmail.com");
  const [desc, setDesc] = useState("Tanya Myroniuk");
  const [day, setDay] = useState("28");
  const [month, setMonth] = useState("09");
  const [year, setYear] = useState("2000");
  const [amount, setAmount] = useState("26.00");

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Feather
              name="chevron-left"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Request Money</Text>
          <View style={{ width: 22 }} />
        </View>

        {/* ================= INPUTS ================= */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Payer Name</Text>
          <View style={styles.inputRow}>
            <Feather name="user" size={18} color={theme.colors.textMuted} />
            <TextInput
              value={name}
              onChangeText={setName}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputRow}>
            <Feather name="mail" size={18} color={theme.colors.textMuted} />
            <TextInput
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <View style={styles.inputRow}>
            <Feather name="user" size={18} color={theme.colors.textMuted} />
            <TextInput
              value={desc}
              onChangeText={setDesc}
              style={styles.input}
            />
          </View>
        </View>

        {/* ================= DATE ================= */}
        <Text style={styles.label}>Monthly Due By</Text>
        <View style={styles.dateRow}>
          <TextInput value={day} style={styles.dateInput} />
          <TextInput value={month} style={styles.dateInput} />
          <TextInput value={year} style={styles.dateInput} />
        </View>

        {/* ================= AMOUNT ================= */}
        <View style={styles.amountCard}>
          <View>
            <Text style={styles.amountLabel}>Enter Your Amount</Text>
            <View style={styles.amountRow}>
              <Text style={styles.currency}>USD</Text>
              <Text style={styles.amountText}>{amount}.00</Text>
            </View>
          </View>

          <TouchableOpacity>
            <Text style={styles.changeText}>Change Currency?</Text>
          </TouchableOpacity>
        </View>

        {/* ================= BUTTON ================= */}
        <TouchableOpacity style={styles.sendBtn}>
          <Text style={styles.sendText}>Send Money</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RequestMoneyScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      paddingHorizontal: 16,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginVertical: 16,
    },

    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    inputGroup: {
      marginBottom: 18,
    },

    label: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginBottom: 8,
    },

    inputRow: {
      flexDirection: "row",
      alignItems: "center",
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
      paddingBottom: 10,
      gap: 8,
    },

    input: {
      flex: 1,
      fontSize: 14,
      color: theme.colors.textPrimary,
    },

    dateRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 24,
    },

    dateInput: {
      width: "30%",
      textAlign: "center",
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
      paddingBottom: 8,
      color: theme.colors.textPrimary,
    },

    amountCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 16,
      padding: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 40,
    },

    amountLabel: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginBottom: 6,
    },

    amountRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: 8,
    },

    currency: {
      fontSize: 16,
      color: "#8EA2FF",
      fontWeight: "600",
    },

    amountText: {
      fontSize: 26,
      fontWeight: "700",
      color: theme.colors.textPrimary,
    },

    changeText: {
      fontSize: 12,
      color: "#FF4D4F",
    },

    sendBtn: {
      height: 54,
      backgroundColor: theme.colors.primary,
      borderRadius: 16,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 30,
    },

    sendText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "600",
    },
  });
