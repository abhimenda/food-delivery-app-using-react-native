import React from "react";
import { View, FlatList, Image } from "react-native";
import { Appbar, Button, IconButton, List, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import { postOrder } from "../services/api";

export default function CartScreen() {
  const navigation = useNavigation();
  const { items, total, increment, decrement, remove, clear } = useCart();
  const [placing, setPlacing] = React.useState(false);

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Cart" />
        {items.length > 0 && <Appbar.Action icon="delete" onPress={clear} />}
      </Appbar.Header>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12, paddingBottom: 120 }}
        ListEmptyComponent={() => (
          <View style={{ padding: 24, alignItems: "center" }}>
            <Text>Your cart is empty</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <List.Item
            title={item.name}
            description={`$${item.price.toFixed(2)} • Qty: ${item.quantity}`}
            left={() => (
              <Image source={{ uri: item.image }} style={{ width: 48, height: 48, borderRadius: 8, marginRight: 8 }} />
            )}
            right={() => (
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <IconButton icon="minus" onPress={() => decrement(item.id)} />
                <IconButton icon="plus" onPress={() => increment(item.id)} />
                <IconButton icon="close" onPress={() => remove(item.id)} />
              </View>
            )}
          />
        )}
      />
      <View style={{ padding: 16, borderTopWidth: 1, borderColor: "#eee" }}>
        <Text variant="titleMedium">Total: ${total.toFixed(2)}</Text>
        <Button mode="contained" style={{ marginTop: 8 }} disabled={!items.length || placing} onPress={() => navigation.navigate("Checkout" as never)}>
          Proceed to Checkout
        </Button>
      </View>
    </View>
  );
}


