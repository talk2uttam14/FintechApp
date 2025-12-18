/**
 * SubmitButton Component
 * A reusable button component that works on iOS, Android, and Web
 * @format
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';

export interface SubmitButtonProps {
  /** Button text/label */
  title: string;
  /** Function to call when button is pressed */
  onPress: () => void;
  /** Show loading spinner */
  loading?: boolean;
  /** Disable the button */
  disabled?: boolean;
  /** Custom button style */
  style?: ViewStyle;
  /** Custom text style */
  textStyle?: TextStyle;
  /** Button variant: 'primary' (default) or 'secondary' */
  variant?: 'primary' | 'secondary';
  /** Button size: 'small', 'medium' (default), or 'large' */
  size?: 'small' | 'medium' | 'large';
}

/**
 * SubmitButton - A cross-platform button component
 * 
 * Works on:
 * - iOS ✅
 * - Android ✅
 * - Web ✅ (when react-native-web is set up)
 * 
 * @example
 * <SubmitButton
 *   title="Submit"
 *   onPress={() => console.log('Pressed')}
 *   loading={false}
 * />
 */
function SubmitButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  style,
  textStyle,
  variant = 'primary',
  size = 'medium',
}: SubmitButtonProps) {
  // Determine if button should be disabled
  const isDisabled = disabled || loading;

  // Get styles based on variant and size
  const buttonStyles = [
    styles.button,
    styles[variant],
    styles[`${size}Button`],
    isDisabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    isDisabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      // Web-specific props
      {...(Platform.OS === 'web' && {
        role: 'button',
        accessibilityRole: 'button',
      })}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#FFFFFF' : '#007AFF'}
          size={size === 'small' ? 'small' : 'small'}
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    // Web-specific styles
    ...(Platform.OS === 'web' && {
      cursor: 'pointer',
      userSelect: 'none',
      outline: 'none',
    }),
  },
  // Variants
  primary: {
    backgroundColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  secondary: {
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  // Sizes
  smallButton: {
    height: 40,
    paddingHorizontal: 16,
  },
  mediumButton: {
    height: 52,
    paddingHorizontal: 24,
  },
  largeButton: {
    height: 60,
    paddingHorizontal: 32,
  },
  // Text styles
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  secondaryText: {
    color: '#1A1A1A',
  },
  smallText: {
    fontSize: 14,
  },
  mediumText: {
    fontSize: 16,
  },
  largeText: {
    fontSize: 18,
  },
  // Disabled state
  disabled: {
    opacity: 0.6,
    ...(Platform.OS === 'web' && {
      cursor: 'not-allowed' as any,
    }),
  },
  disabledText: {
    opacity: 0.8,
  },
});

export default SubmitButton;

