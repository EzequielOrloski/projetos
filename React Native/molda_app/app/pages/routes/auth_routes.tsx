import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginPage from '../login';

const Auth = createStackNavigator();

const AuthRoutes: React.FC = () => {

  return (
    <Auth.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#0F4C75' },
      }}
    >
      <Auth.Screen name="SignIn" component={LoginPage} />
    </Auth.Navigator>
  );
};

export default AuthRoutes;
