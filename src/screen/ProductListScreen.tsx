import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  ListRenderItem,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Button, Card } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../store/slices/cartSlice";
import { ProductsItems } from "../utils/apis";

type Item = {
  id: string;
  title: string;
  image: string;
  price: number;
  rating: { rate: number; count: number };
};

export default function ProductListScreen() {
  const dispatch = useDispatch();
  const cart = useSelector((state: any) => state.cart.items);

  const nav = useNavigation();
  const [fullProducts, setFullProducts] = useState<Item[]>([]);
 
  const [filteredProducts, setFilteredProducts] = useState<Item[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const pageSize = 10;

 
  useEffect(() => {
    ProductsItems().then((data) => {
      setFullProducts(data);
      setFilteredProducts(data.slice(0, pageSize));
    });
  }, []);


  const loadMore = useCallback(() => {
    const nextPage = page + 1;
    const start = (nextPage - 1) * pageSize;
    const end = nextPage * pageSize;

    const newItems = fullProducts
      .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
      .slice(start, end);

    if (newItems.length > 0) {
      setFilteredProducts((prev) => [...prev, ...newItems]);
      setPage(nextPage);
    }
  }, [page, fullProducts, search]);

  const handleSearch = (text: string) => {
    setSearch(text);
    setPage(1);

    const filtered = fullProducts
      .filter((p) => p.title.toLowerCase().includes(text.toLowerCase()))
      .slice(0, pageSize);

    setFilteredProducts(filtered);
  };

  
  const renderItem: ListRenderItem<Item> = useCallback(
    ({ item }) => {
      const isInCart = cart.some((c: any) => c.id === item.id);

      return (
        <Card style={styles.card} 
        
         onPress={() => nav.navigate("ProductDetails" as any, { product: item })}
        >
          <Image style={styles.productImage} source={{ uri: item.image }} />
          <View style={styles.productInfo}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.price}>₹{item.price}</Text>
            <Text style={styles.rating}>
              ⭐ {item.rating.rate} ({item.rating.count})
            </Text>

            <View style={styles.actions}>
              <Button
                mode="contained"
                onPress={() =>
                  dispatch(addToCart({ id: item.id, title: item.title, price: item.price ,  image : item.image}))
                }
                disabled={isInCart}
              >
                {isInCart ? "In Cart" : "Add to Cart"}
              </Button>

              {isInCart && (
                <Button
                  mode="outlined"
                  onPress={() => dispatch(removeFromCart({id: item.id}))}
                >
                  Remove
                </Button>
              )}
            </View>
          </View>
        </Card>
      );
    },
    [cart, dispatch]
  );

  const keyExtractor = useCallback((item: Item) => String(item.id), []);

  return (
    <View style={{ flex: 1, padding: 8 }}>
  
      <TextInput
        placeholder="Search products..."
        value={search}
        onChangeText={handleSearch}
        style={styles.searchInput}
      />

      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={2} 
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchInput: {
    height: 40,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  productImage: {
    width: "100%",
    height: 150,
    resizeMode: "contain",
    backgroundColor: "#f9f9f9",
  },
  productInfo: {
    padding: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: "green",
    marginBottom: 4,
  },
  rating: {
    fontSize: 12,
    color: "#888",
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'column',
    justifyContent: "space-between",
  },
});
