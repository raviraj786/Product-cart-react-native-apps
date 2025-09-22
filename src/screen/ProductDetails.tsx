import { RouteProp, useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { RootStackParamList } from "../navigation/RootNavigator";
import { addToCart, removeFromCart } from "../store/slices/cartSlice";

type Props = { route: RouteProp<RootStackParamList, "ProductDetails"> };

export default function ProductDetails({ route }: Props) {
  const dispatch = useDispatch();
  const cart = useSelector((state: any) => state.cart.items);
  const { product } = route.params;
  const nav = useNavigation();
  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found!</Text>
      </View>
    );
  }

  const isInCart = cart.some((c: any) => c.id === product.id);

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>₹{product.price}</Text>
      <Text style={styles.rating}>
        ⭐ {product.rating.rate} ({product.rating.count})
      </Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.actions}>
        <Button
          mode="contained"
          onPress={() =>
            dispatch(
              addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
              })
            )
          }
          disabled={isInCart}
        >
          {isInCart ? "In Cart" : "Add to Cart"}
        </Button>

        {isInCart && (
          <Button
            mode="outlined"
            onPress={() => dispatch(removeFromCart({ id: product.id }))}
          >
            Remove
          </Button>
        )}
      </View>
{/* 
      <TouchableOpacity
        style={{
          borderWidth: 1,
          backgroundColor: "#000",
          justifyContent: "center",
          height: 50,
          alignItems: "center",
          borderRadius: 5,
          marginTop:70
        }}
        
         onPress={() => nav.navigate("Cart")}
      >
        <Text style={{ color: "#fff" }}  >Go to Card Screen</Text>
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    color: "green",
    marginBottom: 8,
  },
  rating: {
    fontSize: 14,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#555",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },
});
