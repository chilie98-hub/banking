import React, { useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { onboardingData } from "../data/onboardingData";
import { LightTheme, DarkTheme } from "../theme/theme";

const { width, height } = Dimensions.get("window");

const OnboardingScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      navigation.replace("SignIn");
    }
  };

  const onViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            {/* Illustration */}
            <Image source={item.image} style={styles.image} />

            {/* Dots */}
            <View style={styles.dotsContainer}>
              {onboardingData.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    {
                      backgroundColor:
                        index === currentIndex
                          ? theme.colors.primary
                          : theme.colors.dotInactive,
                      width: index === currentIndex ? 18 : 8,
                    },
                  ]}
                />
              ))}
            </View>

            {/* Title */}
            <Text
              style={[
                styles.title,
                { color: theme.colors.textPrimary },
              ]}
            >
              {item.title}
            </Text>

            {/* Description */}
            <Text
              style={[
                styles.description,
                { color: theme.colors.textSecondary },
              ]}
            >
              {item.description}
            </Text>
          </View>
        )}
      />

      {/* Bottom Button */}
      <View style={styles.bottomArea}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  slide: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: height * 0.1, // 🔥 Figma-like vertical balance
  },

  image: {
    width: "100%",
    height: 280,
    resizeMode: "contain",
  },

  dotsContainer: {
    flexDirection: "row",
    marginTop: 24,
    marginBottom: 32,
  },

  dot: {
    height: 8,
    borderRadius: 8,
    marginHorizontal: 4,
  },

  title: {
    fontSize: 28,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
  },

  description: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 10,
  },

  bottomArea: {
    paddingHorizontal: 24,
    paddingBottom: 30,
  },

  button: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
