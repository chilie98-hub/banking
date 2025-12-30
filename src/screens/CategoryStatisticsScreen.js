import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { LightTheme, DarkTheme } from "../theme/theme";

const RADIUS = 80;
const STROKE = 10;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const CategoryStatisticsScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* ================= CATEGORY CHART ================= */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Category Chart</Text>

        <View style={styles.chartWrap}>
          <Svg width={200} height={200}>
            <Circle
              cx="100"
              cy="100"
              r={RADIUS}
              stroke="#F472B6"
              strokeWidth={STROKE}
              strokeDasharray={`${CIRCUMFERENCE * 0.25} ${CIRCUMFERENCE}`}
              fill="none"
              strokeLinecap="round"
            />
            <Circle
              cx="100"
              cy="100"
              r={RADIUS}
              stroke="#A78BFA"
              strokeWidth={STROKE}
              strokeDasharray={`${CIRCUMFERENCE * 0.2} ${CIRCUMFERENCE}`}
              strokeDashoffset={-CIRCUMFERENCE * 0.27}
              fill="none"
              strokeLinecap="round"
            />
            <Circle
              cx="100"
              cy="100"
              r={RADIUS}
              stroke="#6EE7B7"
              strokeWidth={STROKE}
              strokeDasharray={`${CIRCUMFERENCE * 0.1} ${CIRCUMFERENCE}`}
              strokeDashoffset={-CIRCUMFERENCE * 0.5}
              fill="none"
              strokeLinecap="round"
            />
          </Svg>

          <View style={styles.chartCenter}>
            <Text style={styles.percent}>55%</Text>
            <Text style={styles.chartLabel}>Transaction</Text>
          </View>
        </View>

        {/* ================= LEGEND ================= */}
        <View style={styles.legend}>
          <LegendItem color="#F472B6" label="Transaction" />
          <LegendItem color="#6EE7B7" label="Transfer" />
          <LegendItem color="#22D3EE" label="Travel" />
          <LegendItem color="#C084FC" label="Food" />
          <LegendItem color="#FDBA74" label="Shopping" />
          <LegendItem color="#86EFAC" label="Car" />
        </View>
      </View>

      {/* ================= TRANSACTION HISTORY ================= */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Transaction History</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subTitle}>Today</Text>

      <TransactionItem
        icon="apple"
        title="Apple Store"
        sub="Entertainment"
        amount="- $5.99"
        negative
      />

      <TransactionItem
        icon="spotify"
        title="Spotify"
        sub="Music"
        amount="- $12.99"
        negative
      />

      <Text style={styles.subTitle}>Last 7 Day</Text>

      <TransactionItem
        icon="spotify"
        title="Spotify"
        sub="Music"
        amount="- $12.99"
        negative
      />
    </ScrollView>
  );
};

export default CategoryStatisticsScreen;

/* ================= COMPONENTS ================= */

const LegendItem = ({ color, label }) => (
  <View style={stylesStatic.legendItem}>
    <View style={[stylesStatic.dot, { backgroundColor: color }]} />
    <Text style={stylesStatic.legendText}>{label}</Text>
  </View>
);

const TransactionItem = ({ icon, title, sub, amount, negative }) => (
  <View style={stylesStatic.txItem}>
    <View style={stylesStatic.txLeft}>
      <View style={stylesStatic.txIcon}>
        {icon === "apple" && <FontAwesome name="apple" size={20} />}
        {icon === "spotify" && (
          <MaterialCommunityIcons
            name="spotify"
            size={20}
            color="#1DB954"
          />
        )}
      </View>

      <View>
        <Text style={stylesStatic.txTitle}>{title}</Text>
        <Text style={stylesStatic.txSub}>{sub}</Text>
      </View>
    </View>

    <Text
      style={[
        stylesStatic.txAmount,
        negative && stylesStatic.negative,
      ]}
    >
      {amount}
    </Text>
  </View>
);

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: 16,
    },

    card: {
      backgroundColor: theme.colors.card,
      borderRadius: 20,
      padding: 20,
      marginBottom: 24,
    },

    cardTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.textPrimary,
      marginBottom: 16,
    },

    chartWrap: {
      alignItems: "center",
      justifyContent: "center",
    },

    chartCenter: {
      position: "absolute",
      alignItems: "center",
    },

    percent: {
      fontSize: 28,
      fontWeight: "700",
      color: theme.colors.textPrimary,
    },

    chartLabel: {
      fontSize: 13,
      color: theme.colors.textSecondary,
    },

    legend: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: 20,
      justifyContent: "space-between",
    },

    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },

    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    seeAll: {
      color: theme.colors.primary,
      fontSize: 14,
    },

    subTitle: {
      fontSize: 13,
      color: theme.colors.textSecondary,
      marginVertical: 12,
    },
  });

const stylesStatic = StyleSheet.create({
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
    marginBottom: 10,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },

  legendText: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  txItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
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
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },

  txTitle: {
    fontSize: 14,
    fontWeight: "500",
  },

  txSub: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  txAmount: {
    fontSize: 14,
    fontWeight: "600",
  },

  negative: {
    color: "#111827",
  },
});
