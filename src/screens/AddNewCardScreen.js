import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  useColorScheme,
  ScrollView,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { LightTheme, DarkTheme } from "../theme/theme";
import { CardContext } from "../context/CardContext";
import { SafeAreaView } from "react-native-safe-area-context";

const AddNewCardScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);
  const { addCard } = useContext(CardContext);

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handleCreateCard = () => {
    addCard({
      id: Date.now().toString(),
      name: name || "Card Holder",
      number: number || "XXXX XXXX XXXX XXXX",
      expiry: expiry || "MM/YY",
      cvv: cvv || "***",
      type: "mastercard",

      frontImage: "default-front",
      backImage: "default-back",
    });

    navigation.goBack();
  };const formatCardNumber = (text) => {
  const cleaned = text.replace(/\D+/g, "");

  const formatted = cleaned
    .replace(/(.{4})/g, "$1 ")
    .trim();

  return formatted;
};


  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Feather
              name="chevron-left"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Add New Card</Text>
          <View style={{ width: 22 }} />
        </View>

        <View style={styles.cardWrapper}>
          <Image
            source={require("../assets/world_map.png")}
            style={styles.worldMap}
          />

          <Image
            source={require("../assets/blue_shape.png")}
            style={styles.blueShape}
            blurRadius={18}
          />

          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Image source={require("../assets/chip.png")} style={styles.chip} />
              <Image source={require("../assets/wifi.png")} style={styles.wifi} />
            </View>

            <Text style={styles.cardNumber}>
              4562 1122 4595 7852
            </Text>

            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.cardName}>Card Holder</Text>

                <View style={styles.cardRow}>
                  <View>
                    <Text style={styles.cardLabel}>Expiry Date</Text>
                    <Text style={styles.cardValue}>MM/YY</Text>
                  </View>

                  <View style={{ marginLeft: 28 }}>
                    <Text style={styles.cardLabel}>CVV</Text>
                    <Text style={styles.cardValue}>***</Text>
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

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Cardholder Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholder="Tanya Myroniuk"
            placeholderTextColor={theme.colors.textMuted}
          />
        </View>

        <View style={styles.rowInputs}>
          <View style={{ flex: 1 }}>
            <Text style={styles.inputLabel}>Expiry Date</Text>
            <TextInput
              value={expiry}
              onChangeText={setExpiry}
              style={styles.input}
              placeholder="MM/YY"
              placeholderTextColor={theme.colors.textMuted}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.inputLabel}>4-digit CVV</Text>
            <TextInput
              value={cvv}
              onChangeText={setCvv}
              style={styles.input}
              placeholder="****"
              placeholderTextColor={theme.colors.textMuted}
              keyboardType="numeric"
              maxLength={4}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Card Number</Text>
          <TextInput
  value={number}
  onChangeText={(text) => setNumber(formatCardNumber(text))}
  style={styles.input}
  placeholder="4562 1122 4595 7852"
  placeholderTextColor={theme.colors.textMuted}
  keyboardType="numeric"
  maxLength={19}
/>

        </View>

        {/* ================= CREATE BUTTON ================= */}
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreateCard}
        >
          <Text style={styles.createText}>Create Card</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddNewCardScreen;
/*================ STYLES ================= */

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

    cardWrapper: {
      marginBottom: 24,
    },

    card: {
      minHeight: 220,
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

    blueShape: {
      position: "absolute",
      right: -40,
      bottom: -30,
      width: 220,
      height: 220,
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

    inputGroup: { marginBottom: 14 },

    rowInputs: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 14,
    },

    inputLabel: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginBottom: 6,
    },

    input: {
      height: 48,
      borderRadius: 12,
      backgroundColor: theme.colors.card,
      paddingHorizontal: 14,
      color: theme.colors.textPrimary,
      fontSize: 14,
    },

    createButton: {
      height: 52,
      backgroundColor: theme.colors.primary,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 20,
      marginBottom: 30,
    },

    createText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "600",
    },
  });
