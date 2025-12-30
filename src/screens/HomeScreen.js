import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Dimensions,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");
const CARD_HEIGHT = Math.min(height * 0.27, 220);

const transactions = [
  {
    title: "Apple Store",
    subtitle: "Entertainment",
    amount: "- $5.99",
    negative: true,
    type: "apple",
  },
  {
    title: "Spotify",
    subtitle: "Music",
    amount: "- $12.99",
    negative: true,
    type: "spotify",
  },
  {
    title: "Money Transfer",
    subtitle: "Transaction",
    amount: "$300",
    negative: false,
    type: "transfer",
  },
  {
    title: "Grocery",
    subtitle: "Shopping",
    amount: "- $88",
    negative: true,
    type: "grocery",
  },
];

const HomeScreen = () => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={require("../assets/u1.png")} style={styles.avatar} />
            <View>
              <Text style={styles.welcome}>Welcome back,</Text>
              <Text style={styles.name}>Tanya Myroniuk</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.search}
            onPress={() => navigation.navigate("Search")}
          >
            <Feather
              name="search"
              size={18}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* ================= CARD ================= */}
        <View style={styles.card}>
          {/* World map background */}
          <Image
            source={require("../assets/world_map.png")}
            style={styles.worldMap}
          />

          {/* Blue foreground shape */}
          <Image
            source={require("../assets/blue_shape.png")}
            style={styles.blueShape}
          />

          <View style={styles.cardTop}>
            <Image source={require("../assets/chip.png")} style={styles.chip} />
            <Image source={require("../assets/wifi.png")} style={styles.wifi} />
          </View>

          <Text style={styles.cardNumber}>4562 1122 4595 7852</Text>

          <View style={styles.cardBottom}>
            <View>
              <Text style={styles.cardName}>AR Jonson</Text>

              <View style={styles.cardRow}>
                <View>
                  <Text style={styles.cardLabel}>Expiry Date</Text>
                  <Text style={styles.cardValue}>24/2000</Text>
                </View>

                <View style={{ marginLeft: 28 }}>
                  <Text style={styles.cardLabel}>CVV</Text>
                  <Text style={styles.cardValue}>6986</Text>
                </View>
              </View>
            </View>

            <View style={styles.masterWrap}>
              <Image
                source={require("../assets/mastercard.png")}
                style={styles.master}
              />
              <Text style={styles.masterText}>Mastercard</Text>
            </View>
          </View>
        </View>

        {/* ================= ACTIONS ================= */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => navigation.navigate("SendMoneyScreen")}
          >
            <View style={styles.actionIcon}>
              <Feather
                name="arrow-up"
                size={24}
                color={"#fff"}
              />
            </View>
            <Text style={styles.actionText}>Sent</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={() => navigation.navigate("RequestMoneyScreen")}>
            <View style={styles.actionIcon}>
              <Feather
                name="arrow-down"
                size={24}
                color={"#fff"}
              />
            </View>
            <Text style={styles.actionText}>Receive</Text>
          </TouchableOpacity>
          <View style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Feather
                name="dollar-sign"
                size={24}
                color={"#fff"}
              />
            </View>
            <Text style={styles.actionText}onPress={() => navigation.navigate("CategoryChart")}>Loan</Text>
          </View>
          <View style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Feather
                name="upload"
                size={24}
                color={"#fff"}
              />
            </View>
            <Text style={styles.actionText}>Topup</Text>
          </View>
        </View>

        {/* ================= TRANSACTION HEADER ================= */}
        <View style={styles.txHeader}>
          <Text style={styles.txTitle}>Transaction</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("TransactionHistory")}
          >
            <Text style={styles.txAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* ================= TRANSACTIONS ================= */}
        {transactions.map((tx, i) => (
          <View key={i} style={styles.txItem}>
            <View style={styles.txLeft}>
              <View style={styles.txIcon}>
                {tx.type === "apple" && (
                  <FontAwesome
                    name="apple"
                    size={20}
                    color={theme.colors.textPrimary}
                  />
                )}
                {tx.type === "spotify" && (
                  <MaterialCommunityIcons
                    name="spotify"
                    size={22}
                    color="#1DB954"
                  />
                )}
                {tx.type === "transfer" && (
                  <Feather
                    name="download"
                    size={20}
                    color={theme.colors.textPrimary}
                  />
                )}
                {tx.type === "grocery" && (
                  <Feather
                    name="shopping-cart"
                    size={20}
                    color={theme.colors.textPrimary}
                  />
                )}
              </View>

              <View>
                <Text style={styles.txName}>{tx.title}</Text>
                <Text style={styles.txSub}>{tx.subtitle}</Text>
              </View>
            </View>

            <Text
              style={[
                styles.txAmount,
                {
                  color: tx.negative
                    ? theme.colors.textPrimary
                    : theme.colors.primary,
                },
              ]}
            >
              {tx.amount}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: theme.colors.background },
    scroll: { padding: 16, paddingBottom: 40 },

    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 24,
    },
    headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
    avatar: {
      width: width * 0.11,
      height: width * 0.11,
      borderRadius: width * 0.055,
    },
    welcome: { fontSize: 12, color: theme.colors.textSecondary },
    name: { fontSize: 16, fontWeight: "600", color: theme.colors.textPrimary },
    search: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
    },

    card: {
      minHeight: CARD_HEIGHT,
      borderRadius: 24,
      backgroundColor: "#202A45",
      padding: 16,
      marginBottom: 26,
      overflow: "hidden",
    },
    worldMap: {
      position: "absolute",
      width: "120%",
      height: "120%",
      top: "-10%",
      left: "-10%",
      opacity: 0.22,
    },
    blueShape: {
      position: "absolute",
      right: -40,
      bottom: -30,
      width: 220,
      height: 220,
      resizeMode: "contain",
      opacity: 0.9,
    },

    cardTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 18,
    },
    chip: { width: 36, height: 26, resizeMode: "contain" },
    wifi: { width: 22, height: 22, resizeMode: "contain" },

    cardNumber: {
      color: "#FFFFFF",
      fontSize: 30,
      letterSpacing: 2,
      marginBottom: 20,
    },
    cardBottom: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginTop: 10,
    },
    cardName: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "500",
      marginBottom: 8,
    },
    cardRow: { flexDirection: "row" },
    cardLabel: { color: "#C7C9FF", fontSize: 11 },
    cardValue: { color: "#FFFFFF", fontSize: 12, marginTop: 2 },

    masterWrap: { alignItems: "flex-end" },
    master: { width: 44, height: 28, resizeMode: "contain" },
    masterText: { color: "#FFFFFF", fontSize: 11, opacity: 0.9 },

    actions: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 28,
    },
    actionItem: { alignItems: "center", width: "22%" },
    actionIcon: {
      width: Math.min(width * 0.14, 56),
      height: Math.min(width * 0.14, 56),
      borderRadius: Math.min(width * 0.07, 28),
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 6,
    },
    actionText: { fontSize: 12, color: theme.colors.textSecondary },

    txHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 16,
    },
    txTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },
    txAll: { color: theme.colors.primary, fontSize: 14 },

    txItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
    },
    txLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
    txIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
    },
    txName: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.colors.textPrimary,
    },
    txSub: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },
    txAmount: { fontSize: 14, fontWeight: "600" },
  });
