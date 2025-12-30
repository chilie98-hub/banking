import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { LightTheme, DarkTheme } from "../theme/theme";
import { CardContext } from "../context/CardContext";
import { SafeAreaView } from "react-native-safe-area-context";

const CARD_HEIGHT = 210;
const CARD_RADIUS = 24;
const STACK_OFFSET = 250;

const AllCardsScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);
  const { cards } = useContext(CardContext);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Feather
              name="chevron-left"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>All Cards</Text>
          <View style={{ width: 22 }} />
        </View>

        {/* CARD STACK */}
        {cards.map((card) => (
          <View key={card.id} style={styles.stackWrapper}>
            <Image
              source={require("../assets/blue_shape.png")}
              style={styles.sharedBlueShape}
            />

            {/* BACK CARD */}
            <View style={styles.backCard}>
            
              <Image
                source={require("../assets/backchip.png")}
                style={styles.backChip}
              />

              <Image
                source={require("../assets/world_map.png")}
                style={styles.backWorldMap}
              />

              <Text style={styles.backNumber}>{card.number}</Text>
              <Text style={styles.backName}>{card.name}</Text>

              <Text style={styles.backExpiry}>
                Expiry Date{"\n"}{card.expiry}
              </Text>

              <Text style={styles.visaText}>VISA</Text>
            </View>

            {/* FRONT CARD */}
            <View style={styles.frontCard}>
              {/* WORLD MAP */}
              <Image
                source={require("../assets/world_map.png")}
                style={styles.worldMap}
              />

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

              <Text style={styles.cardNumber}>{card.number}</Text>

              <View style={styles.cardBottom}>
                <View>
                  <Text style={styles.cardName}>{card.name}</Text>

                  <View style={styles.row}>
                    <View>
                      <Text style={styles.label}>Expiry Date</Text>
                      <Text style={styles.value}>{card.expiry}</Text>
                    </View>

                    <View style={{ marginLeft: 28 }}>
                      <Text style={styles.label}>CVV</Text>
                      <Text style={styles.value}>{card.cvv}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.brandWrap}>
                  <Image
                    source={require("../assets/mastercard.png")}
                    style={styles.brand}
                  />
                  <Text style={styles.brandText}>Mastercard</Text>
                </View>
              </View>
            </View>
          </View>
        ))}

        {/* ADD BUTTON */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("AddNewCard")}
        >
          <Text style={styles.addText}>Add Card +</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AllCardsScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      paddingHorizontal: 16,
      paddingBottom: 40,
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

    /* STACK */
    stackWrapper: {
      height: CARD_HEIGHT + STACK_OFFSET,
      marginBottom: 22,
    },

    /* SHARED BLUE SHAPE */
   sharedBlueShape: {
  position: "absolute",
  right: -60,
  top: STACK_OFFSET - 20, // 👈 stack ke saath align
  width: 260,
  height: 260,
  opacity: 0.9,
  zIndex: 1,
},

    /* BACK CARD */
 backCard: {
  position: "absolute",
  top: STACK_OFFSET,   // 👈 ONLY THIS
  left: 0,
  right: 0,
  height: CARD_HEIGHT,
  borderRadius: CARD_RADIUS,
  backgroundColor: "#1B1E3F",
  padding: 18,
  overflow: "hidden",
  zIndex: 1,
},


    backChip: {
      width: 36,
      height: 26,
      resizeMode: "contain",
      marginBottom: 18,
    },

    backWorldMap: {
      position: "absolute",
      width: "120%",
      height: "120%",
      top: "-10%",
      left: "-10%",
      opacity: 0.18,
    },

    backNumber: {
      fontSize: 22,
      color: "#FFFFFF",
      letterSpacing: 2,
      opacity: 0.85,
      marginBottom: 10,
    },

    backName: {
      fontSize: 14,
      color: "#FFFFFF",
      opacity: 0.7,
    },

    backExpiry: {
      marginTop: 10,
      fontSize: 12,
      color: "#C7C9FF",
    },

    visaText: {
      position: "absolute",
      right: 16,
      bottom: 16,
      fontSize: 16,
      fontWeight: "700",
      color: "#FFFFFF",
    },

    /* FRONT CARD */
 frontCard: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  height: CARD_HEIGHT,
  borderRadius: CARD_RADIUS,
  backgroundColor: "#202A45",
  padding: 18,
  overflow: "hidden",
  zIndex: 2,
},


    worldMap: {
      position: "absolute",
      width: "120%",
      height: "120%",
      top: "-10%",
      left: "-10%",
      opacity: 0.22,
    },

    cardTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 18,
    },

    chip: {
      width: 36,
      height: 26,
      resizeMode: "contain",
    },

    wifi: {
      width: 22,
      height: 22,
      resizeMode: "contain",
    },

    cardNumber: {
      color: "#FFFFFF",
      fontSize: 26,
      letterSpacing: 2,
      marginBottom: 16,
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

    row: {
      flexDirection: "row",
    },

    label: {
      fontSize: 11,
      color: "#C7C9FF",
    },

    value: {
      fontSize: 12,
      color: "#FFFFFF",
      marginTop: 2,
    },

    brandWrap: {
      alignItems: "flex-end",
    },

    brand: {
      width: 44,
      height: 28,
      resizeMode: "contain",
    },

    brandText: {
      fontSize: 11,
      color: "#FFFFFF",
      opacity: 0.9,
    },

    /* BUTTON */
    addButton: {
      height: 52,
      backgroundColor: theme.colors.primary,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 80,
    },

    addText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "600",
    },
  });
