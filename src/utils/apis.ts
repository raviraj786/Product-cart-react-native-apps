export const ProductsItems = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    return data.map((item: any) => ({
      id: String(item.id),
      title: item.title,
      price: item.price,
      image: item.image,
      rating: item.rating,
      description: item.description,
    }));
  } catch (error) {
    console.log(error);
    return [];
  }
};
