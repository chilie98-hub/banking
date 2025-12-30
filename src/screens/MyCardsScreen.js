import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Dimensions,
  PanResponder,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");
const CARD_HEIGHT = Math.min(height * 0.27, 220);
const SLIDER_WIDTH = width - 64;
const MAX_AMOUNT = 10000;

const MyCardsScreen = () => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);
  const navigation = useNavigation();

  const [amount, setAmount] = useState(8545);
  const sliderStartX = useRef((amount / MAX_AMOUNT) * SLIDER_WIDTH);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        let x = Math.min(
          Math.max(0, sliderStartX.current + gesture.dx),
          SLIDER_WIDTH
        );
        const value = Math.round((x / SLIDER_WIDTH) * MAX_AMOUNT);
        setAmount(value);
      },
    })
  ).current;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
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

          <Text style={styles.headerTitle}>My Cards</Text>

          <TouchableOpacity onPress={() => navigation.navigate("AllCards")}>
            <Feather
              name="plus"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* ================= CARD ================= */}
        <View style={styles.cardWrapper}>
          <View style={styles.card}>
            {/* BACKGROUND */}
            <Image
              source={require("../assets/world_map.png")}
              style={styles.worldMap}
            />

            {/* FRONT SHAPE (ONLY POSITION DECIDED) */}
            <Image
              source={require("../assets/blue_shape.png")}
              style={styles.blueShape}
              blurRadius={18}
            />

            {/* CONTENT */}
            <View style={styles.cardTop}>
              <Image
                source={require("../assets/chip.png")}
                style={styles.chip}
              />
              <Image
                source={require("../assets/wifi.png")}
                style={styles.wifi}
              />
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
        </View>

        {/* ================= TRANSACTIONS ================= */}
        {[
          { title: "Apple Store", sub: "Entertainment", amount: "- $5.99", type: "apple" },
          { title: "Spotify", sub: "Music", amount: "- $12.99", type: "spotify" },
          { title: "Grocery", sub: "Shopping", amount: "- $88", type: "grocery" },
        ].map((item, index) => (
          <View key={index} style={styles.txItem}>
            <View style={styles.txLeft}>
              <View style={styles.txIcon}>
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
                    size={20}
                    color="#1DB954"
                  />
                )}
                {item.type === "grocery" && (
                  <Feather
                    name="shopping-cart"
                    size={20}
                    color={theme.colors.textPrimary}
                  />
                )}
              </View>

              <View>
                <Text style={styles.txTitle}>{item.title}</Text>
                <Text style={styles.txSub}>{item.sub}</Text>
              </View>
            </View>

            <Text style={styles.txAmount}>{item.amount}</Text>
          </View>
        ))}

        {/* ================= MONTHLY LIMIT ================= */}
        <Text style={styles.limitTitle}>Monthly spending limit</Text>

        <View style={styles.limitBox}>
          <Text style={styles.limitAmount}>
            Amount: ${amount.toLocaleString()}
          </Text>

          <View style={styles.sliderTrack}>
            <View
              style={[
                styles.sliderFill,
                { width: `${(amount / MAX_AMOUNT) * 100}%` },
              ]}
            />
            <View
              style={[
                styles.sliderThumb,
                { left: (amount / MAX_AMOUNT) * SLIDER_WIDTH - 7 },
              ]}
              {...panResponder.panHandlers}
            />
          </View>

          <View style={styles.limitLabels}>
            <Text style={styles.limitText}>$0</Text>
            <Text style={styles.limitText}>$4,600</Text>
            <Text style={styles.limitText}>$10,000</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyCardsScreen;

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

    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },

    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    cardWrapper: {
      marginBottom: 20,
    },

    card: {
      minHeight: CARD_HEIGHT,
      borderRadius: 24,
      backgroundColor: "#202A45",
      padding: 16,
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

    /* 🔵 FRONT SHAPE — ONLY SPACE DECIDED */
    blueShape: {
      position: "absolute",
      right: -40,
      bottom: -30,
      width: 200,
      height: 200,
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

    txTitle: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.colors.textPrimary,
    },

    txSub: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },

    txAmount: {
      fontSize: 14,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    limitTitle: {
      marginTop: 22,
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    limitBox: {
      marginTop: 12,
      backgroundColor: theme.colors.card,
      borderRadius: 16,
      padding: 16,
    },

    limitAmount: {
      color: theme.colors.textPrimary,
      marginBottom: 12,
    },

    sliderTrack: {
      height: 4,
      backgroundColor: theme.colors.border,
      borderRadius: 2,
      marginBottom: 10,
    },

    sliderFill: {
      height: 4,
      backgroundColor: theme.colors.primary,
      borderRadius: 2,
    },

    sliderThumb: {
      position: "absolute",
      top: -5,
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: theme.colors.primary,
    },

    limitLabels: {
      flexDirection: "row",
      justifyContent: "space-between",
    },

    limitText: {
      fontSize: 12,
      color: theme.colors.textSecondary,
    },
  });
