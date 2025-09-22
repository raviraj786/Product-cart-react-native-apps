import React, { useMemo } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";
import {
  Button,
  Card,
  Divider,
  Text,
  useTheme,
} from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import {
  addToCart,
  clearCart,
  removeFromCart,
} from "../store/slices/cartSlice";

export default function CartScreen() {
  const dispatch = useDispatch();
  const cart = useSelector((s: RootState) => s.cart);
  const items = cart.items;
  const theme = useTheme();

  
  const totalPrice = useMemo(
    () =>
      items.reduce((sum, it) => sum + it.price * (it.quantity ?? 1), 0),
    [items]
  );

  const renderItem = ({ item }: any) => (
    <Animatable.View
      animation="fadeInUp"
      duration={500}
      style={{ marginVertical: 6 }}
    >
      <Card style={styles.card}>
        <View style={styles.row}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>₹{item.price.toFixed(2)}</Text>
            <Text style={styles.qty}>Qty: {item.quantity}</Text>

          
            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() =>
                  dispatch(removeFromCart({ id: item.id }))
                }
              >
                <Text style={styles.qtyBtnText}>-</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() =>
                  dispatch(
                    addToCart({
                      id: item.id,
                      title: item.title,
                      price: item.price,
                      image: item.image,
                    })
                  )
                }
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Card>
    </Animatable.View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f9f9f9" }}>
  
      <View style={styles.header}>
        <Text style={styles.headerText}>
          Total items: {items.length}
        </Text>
        <Button
          mode="outlined"
          textColor={theme.colors.error}
          onPress={() => dispatch(clearCart())}
        >
          Clear Cart
        </Button>
      </View>

      <Divider />

   
      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
      />

     
      <Animatable.View
        animation="fadeInUp"
        duration={500}
        style={styles.footer}
      >
        <Text style={styles.totalText}>
          Total: ₹{totalPrice.toFixed(2)}
        </Text>
        <Button
          mode="contained"
          onPress={() => alert("Proceed to Checkout")}
          style={styles.checkoutBtn}
        >
          Checkout
        </Button>
      </Animatable.View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  headerText: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 4,
     color:'#000'
  },
  card: {
    borderRadius: 8,
    backgroundColor: "#fff",
    padding: 8,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    borderRadius: 8,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    
  },
  price: {
    fontSize: 13,
    color: "green",
    marginVertical: 2,
  },
  qty: {
    fontSize: 12,
    color: "#555",
  },
  qtyRow: {
    flexDirection: "row",
    marginTop: 6,
  },
  qtyBtn: {
    backgroundColor: "#eee",
    borderRadius: 6,
    padding: 6,
    marginHorizontal: 4,
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color:'#000'
  },
  checkoutBtn: {
    borderRadius: 8,
    paddingVertical: 6,
  },
});
