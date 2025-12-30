import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LightTheme, DarkTheme } from "../theme/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const TermsConditionScreen = ({ navigation }) => {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? DarkTheme : LightTheme;
  const styles = createStyles(theme);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="chevron-back"
              size={22}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>PrivacyPolicy</Text>
        </View>

        {/* ================= CONTENT ================= */}
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.paragraph}>
            15.1 Thank you for visiting our Application Doctor 24×7 and enrolling
            as a member.
          </Text>

          <Text style={styles.paragraph}>
            15.2 Your privacy is important to us. To better protect your privacy,
            we are providing this notice explaining our policy with regards to
            the information you share with us. This privacy policy related to the
            information we collect, online from Application, received through
            the email, by fax or telephone, or in person or in any other way and
            retain and use for the purpose of providing you services. If you do
            not agree to the terms in this Policy, we kindly ask you not to use
            these portals and/or sign the contract document.
          </Text>

          <Text style={styles.paragraph}>
            15.3 In order to use the services of this Application, You are
            required to register yourself by verifying the authorised device.
            This Privacy Policy applies to your information that we collect and
            receive on and through Doctor 24×7; it does not apply to practices
            of businesses that we do not own or control or people we do not
            employ.
          </Text>

          <Text style={styles.paragraph}>
            15.4 By using this Application, you agree to the terms of this
            Privacy Policy.
          </Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default TermsConditionScreen;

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
      marginVertical: 16,
    },

    headerBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.colors.card,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 12,
    },

    headerTitle: {
      marginHorizontal:70,
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.textPrimary,
    },

    /* TEXT */
    paragraph: {
      fontSize: 14,
      lineHeight: 22,
      color: theme.colors.textSecondary,
      marginBottom: 16,
    },
  });
