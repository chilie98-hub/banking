import React from "react";
import { useColorScheme } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Feather from "react-native-vector-icons/Feather";

import { LightTheme, DarkTheme } from "../theme/theme";

import HomeStack from "./HomeStack";
import MyCardsScreen from "../screens/MyCardsScreen";
import StatisticsScreen from "../screens/StatisticsScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.border,
          height: 64,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          marginBottom: 6,
        },

        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,

        tabBarIcon: ({ color }) => {
          let iconName = "home";

          if (route.name === "HomeTab") iconName = "home";
          if (route.name === "CardsTab") iconName = "credit-card";
          if (route.name === "StatsTab") iconName = "pie-chart";
          if (route.name === "SettingsTab") iconName = "settings";

          return <Feather name={iconName} size={20} color={color} />;
        },
      })}
    >
      {/* HOME */}
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: "Home" }}
      />

      {/* MY CARDS */}
      <Tab.Screen
        name="CardsTab"
        component={MyCardsScreen}
        options={{ title: "My Cards" }}
      />

      {/* STATISTICS */}
      <Tab.Screen
        name="StatsTab"
        component={StatisticsScreen}
        options={{ title: "Statistics" }}
      />

      {/* SETTINGS */}
      <Tab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{ title: "Settings" }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;
