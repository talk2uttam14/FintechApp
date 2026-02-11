import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginMobileScreen from '../Screens/Login/LoginMobileScreen';
import LoginPinScreen from '../Screens/Login/LoginPinScreen';
import { ROUTES } from './Routes';
import { useAuthVM } from '../ViewModels/userAuthViewModel';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.MOBILE} component={LoginMobileScreen} />
      <Stack.Screen name={ROUTES.PIN} component={LoginPinScreen} />
    </Stack.Navigator>
  );
}
