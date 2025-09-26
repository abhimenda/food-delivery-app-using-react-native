import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MD3DarkTheme, MD3LightTheme, Provider as PaperProvider } from "react-native-paper";
import { DarkTheme as NavigationDarkTheme, DefaultTheme as NavigationDefaultTheme, Theme } from "@react-navigation/native";

type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
  paperTheme: typeof MD3LightTheme;
  navTheme: Theme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("theme:isDark").then((v) => setIsDark(v === "true"));
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("theme:isDark", String(isDark));
  }, [isDark]);

  const paperTheme = isDark ? MD3DarkTheme : MD3LightTheme;
  const navTheme = isDark ? NavigationDarkTheme : NavigationDefaultTheme;

  const value = useMemo(
    () => ({ isDark, toggleTheme: () => setIsDark((d) => !d), paperTheme, navTheme }),
    [isDark, paperTheme, navTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeMode must be used within ThemeProvider");
  return ctx;
}


