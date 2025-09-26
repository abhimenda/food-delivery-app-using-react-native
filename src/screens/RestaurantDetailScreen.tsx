import React, { useMemo } from "react";
import { View, FlatList, Image } from "react-native";
import { Appbar, Button, Card, IconButton, Text } from "react-native-paper";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { mockMenuItems, mockRestaurants } from "../services/mockData";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";

type ScreenRoute = RouteProp<RootStackParamList, "RestaurantDetail">;

export default function RestaurantDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<ScreenRoute>();
  const { restaurantId } = route.params;
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const restaurant = useMemo(() => mockRestaurants.find((r) => r.id === restaurantId), [restaurantId]);
  const items = useMemo(() => mockMenuItems.filter((m) => m.restaurantId === restaurantId), [restaurantId]);

  if (!restaurant) return null;

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={restaurant.name} />
        <Appbar.Action
          icon={isFavorite(restaurantId) ? "heart" : "heart-outline"}
          onPress={() => toggleFavorite(restaurantId)}
        />
      </Appbar.Header>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12, paddingBottom: 120 }}
        ListHeaderComponent={() => (
          <Card style={{ marginBottom: 12 }}>
            <Card.Cover source={{ uri: restaurant.image }} />
            <Card.Title title={restaurant.name} subtitle={`${restaurant.rating} • ${restaurant.categories.join(" • ")}`} />
          </Card>
        )}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 12 }}>
            <Image source={{ uri: item.image }} style={{ width: "100%", height: 150 }} />
            <Card.Content>
              <Text variant="titleMedium">{item.name}</Text>
              <Text>{item.description}</Text>
              <Text style={{ marginTop: 6 }}>${item.price.toFixed(2)}</Text>
            </Card.Content>
            <Card.Actions>
              <Button
                mode="contained"
                onPress={() =>
                  addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, restaurantId })
                }
              >
                Add to Cart
              </Button>
            </Card.Actions>
          </Card>
        )}
      />
    </View>
  );
}


