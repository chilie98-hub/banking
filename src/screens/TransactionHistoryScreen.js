import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  useColorScheme,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const transactions = [
  {
    id: "1",
    title: "Apple Store",
    subtitle: "Entertainment",
    amount: "- $5.99",
    type: "apple",
    negative: true,
  },
  {
    id: "2",
    title: "Spotify",
    subtitle: "Music",
    amount: "- $12.99",
    type: "spotify",
    negative: true,
  },
  {
    id: "3",
    title: "Money Transfer",
    subtitle: "Transaction",
    amount: "$300",
    type: "transfer",
    negative: false,
  },
  {
    id: "4",
    title: "Grocery",
    subtitle: "Shopping",
    amount: "- $88",
    type: "grocery",
    negative: true,
  },
  {
    id: "5",
    title: "Apple Store",
    subtitle: "Entertainment",
    amount: "- $5.99",
    type: "netflix",
    negative: true,
  },
  {
    id: "6",
    title: "Spotify",
    subtitle: "Music",
    amount: "- $12.99",
    type: "spotify",
    negative: true,
  },
  {
    id: "7",
    title: "Money Transfer",
    subtitle: "Transaction",
    amount: "$300",
    type: "transfer",
    negative: false,
  },
  {
    id: "8",
    title: "Spotify",
    subtitle: "Music",
    amount: "- $12.99",
    type: "spotify",
    negative: true,
  },
  {
    id: "9",
    title: "Grocery",
    subtitle: "Shopping",
    amount: "- $88",
    type: "grocery",
    negative: true,
  },
];

const TransactionHistoryScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const renderItem = ({ item }) => (
    <View style={styles.txItem}>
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

          {item.type === "grocery" && (
            <Feather
              name="shopping-cart"
              size={20}
              color={theme.colors.textPrimary}
            />
          )}

          {item.type === "netflix" && (
            <MaterialCommunityIcons
              name="netflix"
              size={22}
              color="#E50914"
            />
          )}
        </View>

        <View>
          <Text style={styles.txName}>{item.title}</Text>
          <Text style={styles.txSub}>{item.subtitle}</Text>
        </View>
      </View>

      <Text
        style={[
          styles.txAmount,
          {
            color: item.negative
              ? theme.colors.textPrimary
              : theme.colors.primary,
          },
        ]}
      >
        {item.amount}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          {/* ================= HEADER ================= */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Feather
                name="chevron-left"
                size={22}
                color={theme.colors.textPrimary}
              />
            </TouchableOpacity>

            <Text style={styles.title}>Transaction History</Text>

            <TouchableOpacity style={styles.refresh}>
              <Feather
                name="refresh-ccw"
                size={18}
                color={theme.colors.textPrimary}
              />
            </TouchableOpacity>
          </View>

          {/* ================= TODAY ================= */}
          <View style={styles.todayHeader}>
            <Text style={styles.today}>Today</Text>
            <Text style={styles.seeAll}>See All</Text>
          </View>

          {/* ================= LIST ================= */}
          <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 40 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransactionHistoryScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    container: {
      flex: 1,
      paddingHorizontal: 16,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginVertical: 16,
    },

    title: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    refresh: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
    },

    todayHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8,
    },

    today: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    seeAll: {
      fontSize: 14,
      color: theme.colors.primary,
    },

    txItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
    },

    txLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },

    txIcon: {
      width: 44,
      height: 44,
      borderRadius: 22,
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

    txAmount: {
      fontSize: 14,
      fontWeight: "600",
    },
  });
