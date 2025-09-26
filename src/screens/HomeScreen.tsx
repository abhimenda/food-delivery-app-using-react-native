import React, { useMemo } from "react";
import { View, FlatList, Image } from "react-native";
import { Appbar, Card, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { mockRestaurants, mockMenuItems } from "../services/mockData";

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const restaurants = useMemo(() => mockRestaurants.slice(0, 10), []);
  const popular = useMemo(() => mockMenuItems.slice(0, 15), []);

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Home" />
      </Appbar.Header>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12, paddingBottom: 80 }}
        ListHeaderComponent={() => (
          <View style={{ marginBottom: 16 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              Popular Near You
            </Text>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={popular}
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
            <Text variant="titleMedium" style={{ marginTop: 16, marginBottom: 8 }}>
              Featured Restaurants
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 12 }} onPress={() => navigation.navigate("RestaurantDetail", { restaurantId: item.id })}>
            <Card.Cover source={{ uri: item.image }} />
            <Card.Title title={item.name} subtitle={`${item.rating} • ${item.categories.join(" • ")}`} />
          </Card>
        )}
      />
    </View>
  );
}


