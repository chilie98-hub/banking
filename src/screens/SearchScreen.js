import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const DATA = [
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
    title: "Money Transfer",
    subtitle: "Transaction",
    amount: "$300",
    type: "transfer",
    negative: false,
  },
  {
    id: "7",
    title: "Apple Store",
    subtitle: "Entertainment",
    amount: "- $5.99",
    type: "apple",
    negative: true,
  },
  {
    id: "8",
    title: "Spotify",
    subtitle: "Music",
    amount: "- $12.99",
    type: "spotify",
    negative: true,
  },
];

const SearchScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const [query, setQuery] = useState("");

  const filteredData = DATA.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={styles.left}>
        <View style={styles.iconWrap}>
          {item.type === "apple" && (
            <FontAwesome
              name="apple"
              size={20}
              color={scheme === "dark" ? "#FFFFFF" : "#000000"}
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
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      </View>

      <Text
        style={[
          styles.amount,
          { color: item.negative ? theme.colors.textPrimary : theme.colors.primary },
        ]}
      >
        {item.amount}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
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

          <Text style={styles.headerTitle}>Search</Text>

          <TouchableOpacity onPress={() => setQuery("")}>
            <Feather
              name="x"
              size={20}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* ================= SEARCH BOX ================= */}
        <View style={styles.searchBox}>
          <Feather
            name="search"
            size={18}
            color={theme.colors.textSecondary}
          />

          <TextInput
            style={styles.input}
            placeholder="Search"
            placeholderTextColor={theme.colors.textSecondary}
            value={query}
            onChangeText={setQuery}
          />

          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery("")}>
             <Feather
              name="x"
              size={20}
              color={theme.colors.textPrimary}
            />
            </TouchableOpacity>
          )}
        </View>

        {/* ================= LIST ================= */}
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default SearchScreen;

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

    /* HEADER */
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

    /* SEARCH */
    searchBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.card,
      borderRadius: 14,
      paddingHorizontal: 12,
      height: 48,
      marginBottom: 12,
    },

    input: {
      flex: 1,
      marginLeft: 8,
      fontSize: 14,
      color: theme.colors.textPrimary,
    },

    /* ITEM */
    item: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderColor: theme.colors.border,
    },

    left: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },

    iconWrap: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
    },

    title: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.colors.textPrimary,
    },

    subtitle: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },

    amount: {
      fontSize: 14,
      fontWeight: "600",
    },
  });
