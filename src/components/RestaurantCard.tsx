import React from "react";
import { Image } from "react-native";
import { Card } from "react-native-paper";

export default function RestaurantCard({
  name,
  image,
  subtitle,
  onPress,
}: {
  name: string;
  image: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Card onPress={onPress} style={{ marginBottom: 12 }}>
      <Image source={{ uri: image }} style={{ width: "100%", height: 140 }} />
      <Card.Title title={name} subtitle={subtitle} />
    </Card>
  );
}


