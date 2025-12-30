import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
  Dimensions,
  Image,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

const transactions = [
  {
    id: "1",
    title: "Apple Store",
    subtitle: "Entertainment",
    amount: "- $5.99",
    type: "apple",
  },
  {
    id: "2",
    title: "Spotify",
    subtitle: "Music",
    amount: "- $12.99",
    type: "spotify",
  },
  {
    id: "3",
    title: "Money Transfer",
    subtitle: "Transaction",
    amount: "$300",
    type: "transfer",
    highlight: true,
  },
];

const StatisticsScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const [activeMonth, setActiveMonth] = useState("Jan");

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* ================= HEADER ================= */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.headerIcon} onPress={() => navigation.goBack()}>
            <Feather
              name="chevron-left"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.header}>Statistics</Text>

          <TouchableOpacity style={styles.headerIcon}>
            <Feather
              name="bell"
              size={18}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* ================= BALANCE ================= */}
        <Text style={styles.subTitle}>Current Balance</Text>
        <Text style={styles.balance}>$8,545.00</Text>

        {/* ================= GRAPH IMAGE ================= */}
        <View style={styles.graphBox}>
          {/* Grid lines */}
          {[...Array(6)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.gridLine,
                { left: (i / 5) * (width - 40) },
              ]}
            />
          ))}

          {/* Graph Image */}
          <Image
            source={require("../assets/graph.png")} // 👈 tumhari image
            style={styles.graphImage}
            resizeMode="contain"
          />

          {/* Active Dot */}
          <View style={styles.dotOuter}>
            <View style={styles.dotInner} />
          </View>
        </View>

        {/* ================= MONTHS ================= */}
        <View style={styles.monthRow}>
          {months.map((m) => (
            <TouchableOpacity
              key={m}
              style={[
                styles.monthItem,
                activeMonth === m && styles.activeMonth,
              ]}
              onPress={() => setActiveMonth(m)}
            >
              <Text
                style={[
                  styles.monthText,
                  activeMonth === m && styles.activeMonthText,
                ]}
              >
                {m}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ================= TRANSACTION HEADER ================= */}
        <View style={styles.transactionHeader}>
          <Text style={styles.transactionTitle}>Transaction</Text>
          <Text style={styles.sellAll}>See All</Text>
        </View>

        {/* ================= TRANSACTION LIST ================= */}
        {transactions.map((item) => (
          <View key={item.id} style={styles.transactionRow}>
            <View style={styles.iconBox}>
              {item.type === "apple" && (
                <FontAwesome
                  name="apple"
                  size={20}
                  color={theme.colors.textPrimary}
                />
              )}

              {item.type === "spotify" && (
                <MaterialCommunityIcons
                  name="spotify"
                  size={22}
                  color="#1DB954"
                />
              )}

              {item.type === "transfer" && (
                <Feather
                  name="download"
                  size={20}
                  color={theme.colors.textPrimary}
                />
              )}
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.transactionName}>{item.title}</Text>
              <Text style={styles.transactionSub}>{item.subtitle}</Text>
            </View>

            <Text
              style={[
                styles.amount,
                item.highlight && { color: theme.colors.primary },
              ]}
            >
              {item.amount}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default StatisticsScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      padding: 20,
      paddingBottom: 40,
    },

    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 24,
    },

    header: {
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

    subTitle: {
      color: theme.colors.textMuted,
      textAlign: "center",
      marginTop: 6,
    },

    balance: {
      fontSize: 28,
      color: theme.colors.textPrimary,
      textAlign: "center",
      marginVertical: 12,
      fontWeight: "700",
    },

    /* GRAPH */
    graphBox: {
      height: 170,
      marginVertical: 20,
      justifyContent: "center",
    },

    gridLine: {
      position: "absolute",
      width: 1,
      height: "100%",
      backgroundColor: theme.colors.border,
      opacity: 0.35,
    },

    graphImage: {
      width: "100%",
      height: 130,
      alignSelf: "center",
    },

    dotOuter: {
      position: "absolute",
      top: 62,
      left: width * 0.55,
      width: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: theme.colors.background,
      borderWidth: 3,
      borderColor: theme.colors.primary,
      justifyContent: "center",
      alignItems: "center",
    },

    dotInner: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: theme.colors.primary,
    },

    /* MONTHS */
    monthRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 28,
    },

    monthItem: {
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderRadius: 14,
    },

    activeMonth: {
      backgroundColor: theme.colors.primary,
    },

    monthText: {
      color: theme.colors.textMuted,
      fontSize: 12,
    },

    activeMonthText: {
      color: "#FFFFFF",
      fontWeight: "600",
    },

    transactionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 16,
    },

    transactionTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    sellAll: {
      color: theme.colors.primary,
    },

    transactionRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 18,
    },

    iconBox: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 12,
    },

    transactionName: {
      color: theme.colors.textPrimary,
      fontWeight: "500",
    },

    transactionSub: {
      color: theme.colors.textMuted,
      fontSize: 12,
      marginTop: 2,
    },

    amount: {
      color: theme.colors.textPrimary,
      fontWeight: "600",
    },
  });
