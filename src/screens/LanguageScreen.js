import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  useColorScheme,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const LANGUAGES = [
  { id: "English", name: "English", flag: "🇺🇸" },
  { id: "Australia", name: "Australia", flag: "🇦🇺" },
  { id: "French", name: "French", flag: "🇫🇷" },
  { id: "Spanish", name: "Spanish", flag: "🇪🇸" },
  { id: "Vietnam", name: "Vietnam", flag: "🇻🇳" },
];

const LanguageScreen = ({ navigation, route }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  const current = route?.params?.selected || "English";
  const [selected, setSelected] = useState(current);
  const [search, setSearch] = useState("");

  const filtered = LANGUAGES.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ ONLY FIX IS HERE (NO REMOVE)
  const onSelect = (language) => {
    setSelected(language);

    // pass value back safely
    navigation.setParams({ language });

    // go back safely (NO navigate)
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons
              name="chevron-back"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
          <Text style={styles.title}>Language</Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={18}
            color={theme.colors.textMuted}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Language"
            placeholderTextColor={theme.colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* LIST */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.row}
              onPress={() => onSelect(item.name)}
            >
              <View style={styles.left}>
                <Text style={styles.flag}>{item.flag}</Text>
                <Text style={styles.language}>{item.name}</Text>
              </View>

              {selected === item.name && (
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={theme.colors.primary}
                />
              )}
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default LanguageScreen;

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: 1,
      paddingHorizontal: 20,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 16,
    },
    title: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
      marginLeft: 12,
    },
    searchBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      paddingHorizontal: 14,
      height: 46,
      marginBottom: 16,
    },
    searchInput: {
      flex: 1,
      marginLeft: 8,
      fontSize: 14,
      color: theme.colors.textPrimary,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 16,
    },
    left: {
      flexDirection: "row",
      alignItems: "center",
    },
    flag: {
      fontSize: 26,
      marginRight: 12,
    },
    language: {
      fontSize: 15,
      color: theme.colors.textPrimary,
    },
  });
