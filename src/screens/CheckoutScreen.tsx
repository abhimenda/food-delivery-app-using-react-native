import React, { useState } from "react";
import { View } from "react-native";
import { Appbar, Button, HelperText, Snackbar, Text, TextInput } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import { postOrder } from "../services/api";

export default function CheckoutScreen() {
  const navigation = useNavigation();
  const { total, clear } = useCart();
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("");
  const [placing, setPlacing] = useState(false);
  const [snack, setSnack] = useState<string | null>(null);

  const valid = address.trim().length > 5 && payment.trim().length > 3;

  const placeOrder = async () => {
    try {
      setPlacing(true);
      const itemsPayload = items.map((i) => ({
        menuItemId: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      }));
      await postOrder({ items: itemsPayload, address, paymentRef: payment || "mock" });
      clear();
      navigation.reset({ index: 0, routes: [{ name: "Tabs" as never }] });
    } catch (e) {
      setSnack("Failed to place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Checkout" />
      </Appbar.Header>
      <View style={{ padding: 16 }}>
        <Text variant="titleMedium">Delivery Address</Text>
        <TextInput
          value={address}
          onChangeText={setAddress}
          placeholder="123 Main St"
          mode="outlined"
          style={{ marginTop: 8 }}
        />
        <HelperText type={address && address.trim().length <= 5 ? "error" : "info"}>
          {address && address.trim().length <= 5 ? "Address is too short" : "Provide a valid address for mock delivery"}
        </HelperText>

        <Text variant="titleMedium" style={{ marginTop: 16 }}>
          Payment (mock)
        </Text>
        <TextInput value={payment} onChangeText={setPayment} placeholder="Card ending 4242" mode="outlined" style={{ marginTop: 8 }} />
        <HelperText type={payment && payment.trim().length <= 3 ? "error" : "info"}>
          {payment && payment.trim().length <= 3 ? "Enter a mock payment ref" : "No real payment processed"}
        </HelperText>

        <Text variant="titleMedium" style={{ marginTop: 16 }}>
          Total: ${total.toFixed(2)}
        </Text>

        <Button mode="contained" style={{ marginTop: 16 }} disabled={!valid || placing} loading={placing} onPress={placeOrder}>
          Place Order
        </Button>
      </View>
      <Snackbar visible={!!snack} onDismiss={() => setSnack(null)} duration={3000}>
        {snack}
      </Snackbar>
    </View>
  );
}


