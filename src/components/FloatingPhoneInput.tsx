import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Animated,
    TextInputProps,
} from 'react-native';

const OMAN_MOBILE_REGEX = /^[79]\d{7}$/;



interface Props {
    value: string;
    onChangeText: (text: string) => void;
    disabled?: boolean;
}

const FloatingPhoneInput: React.FC<Props> = ({
    value,
    onChangeText,
    disabled = false,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [error, setError] = useState('');
    const animatedLabel = useRef(new Animated.Value(value ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(animatedLabel, {
            toValue: isFocused || value ? 1 : 0,
            duration: 150,
            useNativeDriver: false,
        }).start();
    }, [isFocused, value]);

    const validate = (text: string) => {
        if (!text) {
            setError('');
            return;
        }

        if (!OMAN_MOBILE_REGEX.test(text)) {
            setError('Enter valid 8 digit Oman number');
        } else {
            setError('');
        }
    };

    const labelStyle = {
        top: animatedLabel.interpolate({
            inputRange: [0, 1],
            outputRange: [18, 8],
        }),
        fontSize: animatedLabel.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 12],
        }),
    };

    return (
        <View style={styles.wrapper}>
            <View
                style={[
                    styles.container,
                    isFocused && styles.focusBorder,
                    error && styles.errorBorder,
                ]}
            >
                <Text style={styles.prefix}>+968</Text>

                <View style={{ flex: 1 }}>
                    <Animated.Text style={[styles.label, labelStyle]}>
                        Mobile Number
                    </Animated.Text>

                    <TextInput
                        value={value}
                        style={styles.input}
                        keyboardType="number-pad"
                        maxLength={8}
                        editable={!disabled}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => {
                            setIsFocused(false);
                            validate(value);
                        }}
                        onChangeText={(text) => {
                            onChangeText(text);
                            validate(text);
                        }}
                    />
                </View>
            </View>

            {!!error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};
const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 20,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        height: 56,
    },
    focusBorder: {
        borderColor: '#4A90E2',
    },
    errorBorder: {
        borderColor: '#FF3B30',
    },
    prefix: {
        fontSize: 16,
        marginRight: 6,
        color: '#333',
    },
    label: {
        flexDirection: 'row',
        alignItems: 'center',
        left: 0,
        color: '#999'
    },
    input: {
        height: 40,
        fontSize: 16,
        color: '#000',
        paddingTop: 0,
    },
    errorText: {
        color: '#FF3B30',
        fontSize: 12,
        marginTop: 10,
    },
});

export default FloatingPhoneInput;
