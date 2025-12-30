import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  useColorScheme,
  Dimensions,
  ImageBackground,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");
const CARD_HEIGHT = Math.min(height * 0.3, 230);

const USERS = [
  { id: "add", name: "Add", avatar: null },
  { id: "1", name: "Yamilet", avatar: require("../assets/u1.png") },
  { id: "2", name: "Alexa", avatar: require("../assets/u1.png") },
  { id: "3", name: "Yakub", avatar: require("../assets/u1.png") },
  { id: "4", name: "Krishna", avatar: require("../assets/u1.png") },
];

const SendMoneyScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const [amount, setAmount] = useState("36.00");
  const [selected, setSelected] = useState("1");

  return (
    <SafeAreaView style={styles.safe}>
      {/* ===== BACKGROUND LAYER (BEHIND EVERYTHING) ===== */}
      <View style={styles.backgroundLayer} pointerEvents="none">
        <Image
          source={require("../assets/blue_shape.png")}
          style={styles.bgRight}
        />
        <Image
          source={require("../assets/blue_shape.png")}
          style={styles.bgLeft}
        />
      </View>

      {/* ===== CONTENT LAYER ===== */}
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Feather name="chevron-left" size={22} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Send Money</Text>
          <View style={{ width: 22 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* ================= CARD ================= */}
          <View style={styles.card}>
            <ImageBackground
              source={require("../assets/world_map.png")}
              style={StyleSheet.absoluteFill}
              imageStyle={{ opacity: 0.25 }}
            />

            <View style={styles.cardTop}>
              <Image source={require("../assets/chip.png")} style={styles.chip} />
              <Image source={require("../assets/wifi.png")} style={styles.wifi} />
            </View>

            <Text style={styles.cardNumber}>4562 1122 4595 7852</Text>

            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.cardName}>AR Jonson</Text>
                <View style={styles.row}>
                  <View>
                    <Text style={styles.label}>Expiry Date</Text>
                    <Text style={styles.value}>24/2000</Text>
                  </View>
                  <View style={{ marginLeft: 28 }}>
                    <Text style={styles.label}>CVV</Text>
                    <Text style={styles.value}>6986</Text>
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

          {/* SEND TO */}
          <View style={styles.sendToBox}>
            <Text style={styles.sectionTitle}>Send to</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {USERS.map((u) => (
                <TouchableOpacity
                  key={u.id}
                  style={styles.userItem}
                  onPress={() => setSelected(u.id)}
                >
                  {u.id === "add" ? (
                    <View style={styles.addCircle}>
                      <Feather name="plus" size={22} color={theme.colors.primary} />
                    </View>
                  ) : (
                    <Image source={u.avatar} style={styles.avatar} />
                  )}
                  <Text
                    style={[
                      styles.userName,
                      selected === u.id && styles.userSelected,
                    ]}
                  >
                    {u.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* AMOUNT */}
          <View style={styles.amountBox}>
            <View>
              <Text style={styles.amountLabel}>Enter Your Amount</Text>
              <View style={styles.amountRow}>
                <Text style={styles.currency}>USD</Text>
                <TextInput
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  style={styles.amountInput}
                />
              </View>
            </View>
            <Text style={styles.changeCurrency}>Change Currency?</Text>
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.sendBtn}>
          <Text style={styles.sendText}>Send Money</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SendMoneyScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    /* ===== BACKGROUND ===== */
    backgroundLayer: {
      ...StyleSheet.absoluteFillObject,
    },

    bgRight: {
      position: "absolute",
      right: -width * 0.45,
      top: height * 0.18,
      width: width * 1.2,
      height: width * 1.2,
      opacity: 0.35,
    },

    bgLeft: {
      position: "absolute",
      left: -width * 0.6,
      bottom: -height * 0.1,
      width: width * 1.3,
      height: width * 1.3,
      opacity: 0.25,
    },

    /* ===== CONTENT ===== */
    container: {
      flex: 1,
      paddingHorizontal: 16,
    },

    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginVertical: 16,
    },

    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#FFFFFF",
    },

    card: {
      height: CARD_HEIGHT,
      borderRadius: 24,
      backgroundColor: "#181d3fff",
      padding: 20,
      marginBottom: 24,
      overflow: "hidden",
    },

    cardTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 24,
    },

    chip: { width: 38, height: 28, resizeMode: "contain" },
    wifi: { width: 22, height: 22, resizeMode: "contain" },

    cardNumber: {
      color: "#FFFFFF",
      fontSize: 30,
      letterSpacing: 2,
      marginBottom: 22,
      marginTop:1,
    },

    cardBottom: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginTop:20,
    },

    cardName: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "500",
      marginBottom: 10,
    },

    row: { flexDirection: "row" },

    label: { fontSize: 11, color: "#C7C9FF" },
    value: { fontSize: 12, color: "#FFFFFF", marginTop: 2 },

    masterWrap: { alignItems: "flex-end" },

    master: { width: 46, height: 26, resizeMode: "contain", marginBottom: 4 },

    masterText: { color: "#FFFFFF", fontSize: 12, lineHeight: 14 },

    sendToBox: {
      backgroundColor: theme.colors.card,
      borderRadius: 16,
      padding: 14,
      marginBottom: 20,
    },

    sectionTitle: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.colors.textPrimary,
      marginBottom: 12,
    },

    userItem: { alignItems: "center", marginRight: 14 },
    avatar: { width: 46, height: 46, borderRadius: 23, marginBottom: 6 },

    addCircle: {
      width: 46,
      height: 46,
      borderRadius: 23,
      borderWidth: 1.5,
      borderColor: theme.colors.primary,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 6,
    },

    userName: { fontSize: 12, color: theme.colors.textSecondary },
    userSelected: { color: theme.colors.primary, fontWeight: "600" },

    amountBox: {
      backgroundColor: theme.colors.card,
      borderRadius: 16,
      height:80,
      padding: 16,
      marginBottom: 30,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
    },

    amountLabel: { fontSize: 12,top:-10, color: theme.colors.textSecondary },
    amountRow: { flexDirection: "row", alignItems: "flex-end" },

    currency: { fontSize: 25,fontWeight:"600", color: theme.colors.textMuted, marginRight: 8 },

    amountInput: {
      fontSize: 22,
      fontWeight: "600",
      color: theme.colors.textPrimary,
      padding: 2,
    },

    changeCurrency: { fontSize: 12, color: "#FF4D4F",bottom:35 },

    sendBtn: {
      height: 54,
      backgroundColor: theme.colors.primary,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 20,
    },

    sendText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  });
