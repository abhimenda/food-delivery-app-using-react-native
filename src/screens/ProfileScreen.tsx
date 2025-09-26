import React from "react";
import { View, FlatList } from "react-native";
import { Appbar, IconButton, List, Text } from "react-native-paper";
import { useThemeMode } from "../context/ThemeContext";
import { useFavorites } from "../context/FavoritesContext";
import { mockRestaurants } from "../services/mockData";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const { isDark, toggleTheme } = useThemeMode();
  const { favoriteRestaurantIds, toggleFavorite, isFavorite } = useFavorites();
  const navigation = useNavigation();
  const favoriteRestaurants = mockRestaurants.filter((r) => favoriteRestaurantIds.includes(r.id));
  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Profile" />
      </Appbar.Header>
      <List.Section>
        <List.Subheader>Appearance</List.Subheader>
        <List.Item
          title="Dark Mode"
          right={() => (
            <IconButton
              icon={isDark ? "weather-night" : "white-balance-sunny"}
              onPress={toggleTheme}
              accessibilityLabel="Toggle dark mode"
            />
          )}
        />
      </List.Section>
      <List.Section>
        <List.Subheader>Favorites</List.Subheader>
        {favoriteRestaurants.length === 0 ? (
          <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
            <Text>No favorites yet</Text>
          </View>
        ) : (
          <FlatList
            data={favoriteRestaurants}
            keyExtractor={(r) => r.id}
            renderItem={({ item }) => (
              <List.Item
                title={item.name}
                description={`${item.rating} • ${item.categories.join(" • ")}`}
                onPress={() => navigation.navigate("RestaurantDetail" as never, { restaurantId: item.id } as never)}
                right={() => (
                  <IconButton
                    icon={isFavorite(item.id) ? "heart" : "heart-outline"}
                    onPress={() => toggleFavorite(item.id)}
                    accessibilityLabel="Unfavorite"
                  />
                )}
              />
            )}
          />
        )}
      </List.Section>
      <View style={{ padding: 16 }}>
        <Text>Build: Food Delivery App (Demo)</Text>
      </View>
    </View>
  );
}


