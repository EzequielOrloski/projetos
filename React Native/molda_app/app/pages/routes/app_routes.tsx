import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import HomePage from '../home';
import ConfigPage from '../config';
import MarketplacePage from '../marketplace';
import MakerDetailPage from '../maker_detail';
import CheckoutPage from '../checkout';
import OrderStatus from '../order_status';

export type RootStackParamList = {
  Config: undefined;
  Marketplace: undefined;
  Home: undefined;
  Checkout: undefined;
  OrderStatus: undefined;
  MakerDetail: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppRoutes: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={HomePage}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Config"
        component={ConfigPage}
        options={{
          title: 'Ajustar Impressão',
          headerShown: true,
          headerStyle: {
            borderBottomWidth: 1,
          }
        }}
      />
      <Stack.Screen
        name="Marketplace"
        component={MarketplacePage}
        options={{
          title: 'Makers Próximos',
          headerShown: true,
          headerStyle: {
            borderBottomWidth: 1,
          }
        }}
      />
      <Stack.Screen
        name="MakerDetail"
        component={MakerDetailPage}
        options={{
          title: 'Makers',
          headerShown: true,
          headerStyle: {
            borderBottomWidth: 1,
          }
        }}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutPage}
        options={{
          title: 'Makers',
          headerShown: true,
          headerStyle: {
            borderBottomWidth: 1,
          }
        }}
      />
      <Stack.Screen
        name="OrderStatus"
        component={OrderStatus}
        options={{
          title: 'Makers',
          headerShown: true,
          headerStyle: {
            borderBottomWidth: 1,
          }
        }}
      />
    </Stack.Navigator>
  );
}

export default AppRoutes;