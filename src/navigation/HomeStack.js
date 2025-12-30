import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import TransactionHistoryScreen from "../screens/TransactionHistoryScreen";

const Stack = createNativeStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* ================= HOME ================= */}
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="TransactionHistory"
        component={TransactionHistoryScreen}
      />

      {/* ================= CARDS ================= */}

      {/* ================= STATISTICS ================= */}
    

      {/* ================= PROFILE / SETTINGS ================= */}
    
    </Stack.Navigator>
  );
};

export default HomeStack;
