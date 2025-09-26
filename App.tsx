import "react-native-gesture-handler";
import "react-native-reanimated";
import React from "react";
import "react-native-gesture-handler"
import { NavigationContainer, DefaultTheme as NavigationDefaultTheme } from "@react-navigation/native";
import { Provider as PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/RootNavigator";
import { CartProvider } from "./src";
import { ThemeProvider, useThemeMode } from "./src/context/ThemeContext";
import { FavoritesProvider } from "./src/context/FavoritesContext";

function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <InnerProviders>{children}</InnerProviders>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function InnerProviders({ children }: { children: React.ReactNode }) {
  const { paperTheme, navTheme } = useThemeMode();
  return (
    <PaperProvider theme={paperTheme}>
      <FavoritesProvider>
        <CartProvider>
          <NavigationContainer theme={navTheme}>{children}</NavigationContainer>
        </CartProvider>
      </FavoritesProvider>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}


