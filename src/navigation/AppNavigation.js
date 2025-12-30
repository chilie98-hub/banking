import React from "react";
import { useColorScheme } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { NavigationLightTheme, NavigationDarkTheme } from "../theme/theme";

import SplashScreen from "../screens/SplashScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import SignInScreen from "../screens/SignInScreen";
import SignUpScreen from "../screens/SignUpScreen";
import SendMoneyScreen from "../screens/SendMoneyScreen";
import BottomTabs from "./BottomTabs"; 
import SearchScreen from "../screens/SearchScreen";
import ProfileScreen from "../screens/ProfileScreen";
import EditProfileScreen from "../screens/EditProfileScreen";
import LanguageScreen from "../screens/LanguageScreen";
import ChangePasswordScreen from "../screens/ChangePasswordScreen";
import PrivacyPolicy from "../screens/PrivacyPolicy";
import AddNewCardScreen from "../screens/AddNewCardScreen";
import AllCardsScreen from "../screens/AllCardsScreen";
import CategoryStatisticsScreen from "../screens/CategoryStatisticsScreen";
import RequestMoneyScreen from "../screens/RequestMoneyScreen";

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  const scheme = useColorScheme();

  return (
    <NavigationContainer
      theme={scheme === "dark" ? NavigationDarkTheme : NavigationLightTheme}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
  <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Language" component={LanguageScreen} />
            <Stack.Screen name="AddNewCard" component={AddNewCardScreen} />
      <Stack.Screen name="AllCards" component={AllCardsScreen} />
      <Stack.Screen name="RequestMoneyScreen" component={RequestMoneyScreen} />
  <Stack.Screen
        name="CategoryChart"
        component={CategoryStatisticsScreen}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePasswordScreen}
      />
      <Stack.Screen
        name="TermsCondition"
        component={PrivacyPolicy          }
      />
        <Stack.Screen name="MainTabs" component={BottomTabs} />
        <Stack.Screen name="SendMoneyScreen" component={SendMoneyScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigation;
