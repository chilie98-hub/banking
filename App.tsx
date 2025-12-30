import React from "react";
import { StatusBar, useColorScheme } from "react-native";
import AppNavigation from "./src/navigation/AppNavigation";
import { CardProvider } from "./src/context/CardContext";

const App = () => {
  const scheme = useColorScheme();

  return (
    <CardProvider>
      <StatusBar
        barStyle={scheme === "dark" ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent
      />
      <AppNavigation />
    </CardProvider>
  );
};

export default App;
