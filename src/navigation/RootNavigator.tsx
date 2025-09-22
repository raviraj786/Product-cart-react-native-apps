import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import CartScreen from "../screen/CartScreen";
import HomeTabs from "../screen/HomeTabs";
import ProductDetails from "../screen/ProductDetails";
import UserDetailScreen from "../screen/UserDetailScreen";



export type RootStackParamList = {
  Tabs: undefined;
  UserDetails: { id: string };
  ProductDetails : {id : string};
  Cart : {id :string};
};



const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  return (
    <Stack.Navigator >
      <Stack.Screen
       name="Tabs"
        component={HomeTabs}
        options={{ headerShown: false }}
      />
           <Stack.Screen name="UserDetails" component={UserDetailScreen} options={{ title: 'User Details' }} />
           <Stack.Screen name="ProductDetails" component={ProductDetails} options={{ title: 'Product Details' }} />
           <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Product Cart' }} /> 

    </Stack.Navigator>
  );
}

export default RootNavigator;