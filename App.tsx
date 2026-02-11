/**
 * FintechApp - Main Application Component
 * @format
 */
import { AuthProvider } from './src/ViewModels/userAuthViewModel';
import AppNavigator from './src/App/AppNavigatior';

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
