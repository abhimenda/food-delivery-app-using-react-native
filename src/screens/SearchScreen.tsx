import React, { useMemo, useState } from "react";
import { View, FlatList, Image } from "react-native";
import { Appbar, Card, Chip, IconButton, Searchbar, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { mockMenuItems, mockRestaurants } from "../services/mockData";
import { useFavorites } from "../context/FavoritesContext";

const categories = ["All", "Fast Food", "Veg", "Non-Veg", "Desserts"] as const;

export default function SearchScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const { isFavorite, toggleFavorite } = useFavorites();

  const restaurants = useMemo(() => {
    const byCategory = active === "All" ? mockRestaurants : mockRestaurants.filter((r) => r.categories.includes(active));
    if (!query) return byCategory;
    const q = query.toLowerCase();
    return byCategory.filter((r) => r.name.toLowerCase().includes(q));
  }, [active, query]);

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Discover" />
      </Appbar.Header>
      <View style={{ padding: 12 }}>
        <Searchbar placeholder="Search restaurants or dishes" value={query} onChangeText={setQuery} />
        <View style={{ flexDirection: "row", marginTop: 12, flexWrap: "wrap", gap: 8 }}>
          {categories.map((c) => (
            <Chip key={c} selected={active === c} onPress={() => setActive(c)} style={{ marginRight: 8, marginBottom: 8 }}>
              {c}
            </Chip>
          ))}
        </View>
      </View>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12, paddingBottom: 80 }}
        ListEmptyComponent={() => (
          <View style={{ padding: 24 }}>
            <Text>No restaurants found</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 12 }} onPress={() => navigation.navigate("RestaurantDetail", { restaurantId: item.id })}>
            <Card.Cover source={{ uri: item.image }} />
            <Card.Title
              title={item.name}
              subtitle={`${item.rating} • ${item.categories.join(" • ")}`}
              right={() => <FavoriteButton restaurantId={item.id} />}
            />
          </Card>
        )}
        ListHeaderComponent={() => (
          <View style={{ marginBottom: 12 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              Popular Items
            </Text>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={mockMenuItems.slice(0, 10)}
              keyExtractor={(i) => i.id}
              renderItem={({ item }) => (
                <Card style={{ width: 180, marginRight: 12 }}>
                  <Image source={{ uri: item.image }} style={{ width: 180, height: 110 }} />
                  <Card.Content>
                    <Text numberOfLines={1}>{item.name}</Text>
                    <Text>${item.price.toFixed(2)}</Text>
                  </Card.Content>
                </Card>
              )}
            />
          </View>
        )}
      />
    </View>
  );
}

function FavoriteButton({ restaurantId }: { restaurantId: string }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(restaurantId);
  return (
    <IconButton
      icon={fav ? "heart" : "heart-outline"}
      onPress={() => toggleFavorite(restaurantId)}
      accessibilityLabel="Toggle favorite"
    />
  );
}


