import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from '../Navigation/AuthNavigator';
import HomeNavigator from '../Navigation/HomeNavigator';
import { useAuthVM } from '../ViewModels/userAuthViewModel';

export default function AppNavigator() {
  const { isLoggedIn } = useAuthVM();

  return (
    <NavigationContainer>
      {isLoggedIn ? <HomeNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
