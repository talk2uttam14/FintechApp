/**
 * Login Screen Component
 * @format
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
} from 'react-native';
import { Images, SVGs } from '../../assets';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SubmitButton } from '../../components';
import FloatingPhoneInput from '../../components/FloatingPhoneInput';
import { useNavigation } from '@react-navigation/native';
import { ROUTES } from '../../Navigation/Routes';
import { useAuthVM } from '../../ViewModels/userAuthViewModel';

function LoginMobileScreen() {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const insets = useSafeAreaInsets();
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const navigation = useNavigation();
  const { login } = useAuthVM();

  const handleLogin = async () => {
    // Simple validation
    if (!mobile.trim()) {
      Alert.alert('Error', 'Please enter your mobile number');
      return;
    }

    if (!password.trim()) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }

    setIsLoading(true);

    // Simulate API call (replace with real API later)
    setTimeout(() => {
      setIsLoading(false);
      login()
      // Alert.alert('Success', 'Login successful!');
      // navigation.navigate('DemoScreen' as never);
    }, 1500);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={StyleSheet.absoluteFill}>
          <SVGs.LoginBG
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
          />
        </View>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.container}>
            {/* <View style={StyleSheet.absoluteFill}>
            <SVGs.LoginBG width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
          </View> */}
            <View
              style={[
                styles.content,
                {
                  paddingTop: Math.max(insets.top, 5),
                  paddingBottom: insets.bottom,
                },
              ]}
            >
              {/* Header */}
              <View style={styles.languageHeader}>
                <TouchableOpacity
                  style={styles.languageButton}
                  onPress={() => setIsLanguageOpen(!isLanguageOpen)}
                >
                  <Text style={styles.languageTitle}>
                    {language === 'en' ? 'English' : 'Arabic'}
                  </Text>
                  <SVGs.arrow_down style={{ margin: 5, marginBottom: 10 }} />
                </TouchableOpacity>

                {/* Dropdown menu */}
                {isLanguageOpen && (
                  <View style={styles.languageDropdown}>
                    {language !== 'en' && (
                      <TouchableOpacity
                        style={styles.dropdownItem}
                        onPress={() => {
                          setLanguage('en');
                          setIsLanguageOpen(false);
                          // TODO: update app language
                        }}
                      >
                        <Text style={styles.languageTitle}>English</Text>
                      </TouchableOpacity>
                    )}
                    {language !== 'ar' && (
                      <TouchableOpacity
                        style={styles.dropdownItem}
                        onPress={() => {
                          setLanguage('ar');
                          setIsLanguageOpen(false);
                          // TODO: update app language
                        }}
                      >
                        <Text style={styles.languageTitle}>Arabic</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>

              <View style={styles.header}>
                <Image source={Images.global_pay_logo} style={styles.logo} />
                <Text style={styles.title}>Welcome to Global Pay</Text>
                <Text style={styles.subtitle}>Login</Text>
              </View>

              {/* Form */}
              <View style={styles.form}>
                {/* Email Input */}
                <FloatingPhoneInput
                  value={mobile}
                  onChangeText={setMobile}
                  disabled={isLoading}
                />

                {/* Password Input */}
                <View style={styles.inputContainer}>
                  <View style={styles.passwordContainer}>
                    <TextInput
                      style={styles.passwordInput}
                      placeholder="Enter PIN"
                      placeholderTextColor="#999"
                      value={password}
                      onChangeText={text => {
                        const digitsOnly = text.replace(/[^0-9]/g, '');
                        if (digitsOnly.length <= 4) {
                          setPassword(digitsOnly);
                        }
                      }}
                      secureTextEntry={!isPasswordVisible}
                      autoCapitalize="none"
                      editable={!isLoading}
                    />
                    <TouchableOpacity
                      style={styles.eyeIcon}
                      onPress={() => {
                        console.log(password);
                        setIsPasswordVisible(!isPasswordVisible);
                      }}
                      disabled={isLoading}
                    >
                      <Text style={styles.eyeIconText}>
                        {isPasswordVisible ? '👁️' : '👁️‍🗨️'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.languageHeader}>
                  <TouchableOpacity onPress={() => console.log('Forgot PIN')}>
                    <Text style={styles.forgotPinTitle}>Forgot PIN ?</Text>
                  </TouchableOpacity>
                </View>

                {/* Login Button */}
                <SubmitButton
                  title="Login"
                  onPress={handleLogin}
                  loading={isLoading}
                  variant="primary"
                  size="medium"
                />
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
        <View style={styles.dontHaveAccountContainer}>
          <Text style={styles.dontHaveAccountTitle}>
            Don't have an account?
          </Text>
          <Text style={styles.dontHaveAccountTitle}>Register now</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#fff',
  },

  prefixText: {
    fontSize: 16,
    color: '#333',
    marginRight: 8,
  },

  phoneInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: '#000',
  },

  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'flex-start',
  },
  dontHaveAccountContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  dontHaveAccountTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  languageTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  forgotPinTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: '#FFFFFF',
    marginBottom: 40,
  },
  logo: {
    width: '70%',
    height: 90,
    marginTop: 20,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 40,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1A1A1A',
    backgroundColor: '#FAFAFA',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
  },
  passwordInput: {
    flex: 1,
    height: 52,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1A1A1A',
  },
  eyeIcon: {
    paddingRight: 16,
    paddingLeft: 8,
  },
  eyeIconText: {
    fontSize: 20,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageHeader: {
    marginTop: 5,
    alignItems: 'flex-end',
    position: 'relative', // important for absolute dropdown
  },
  languageDropdown: {
    position: 'absolute', // overlay
    top: 28, // distance from header text
    right: 0, // align to the right
    backgroundColor: '#FFFFFF22',
    borderRadius: 8,
    overflow: 'hidden',
    zIndex: 100, // make sure it's above other content
  },
  dropdownItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});

export default LoginMobileScreen;
