import React, { useState } from 'react';
import { Alert, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Button } from 'heroui-native';
import { useNavigation } from '@react-navigation/native';


export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  return (
    <View className="flex-1 bg-white px-6 justify-center">
      {/* Back Button */}
      <TouchableOpacity
        className="absolute top-12 left-6 z-10"
        onPress={() => navigation.goBack()}
      >
        <Text className="text-gray-500 text-lg">← Back</Text>
      </TouchableOpacity>

      <View className="mt-10">
        <Text className="text-4xl font-bold text-gray-900 mb-2">Welcome Back!</Text>
        <Text className="text-base text-gray-500 mb-10">Sign in to continue to your account.</Text>

        {/* Form Fields */}
        <View className="gap-5">
          <View>
            <Text className="text-sm font-semibold text-gray-700 mb-2">Email Address</Text>
            <TextInput
              className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
              placeholder="Enter your email"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View>
            <Text className="text-sm font-semibold text-gray-700 mb-2">Password</Text>
            <TextInput
              className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
              placeholder="Enter your password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity className="mt-2 self-end">
              <Text className="text-indigo-600 font-medium text-sm">Forgot Password?</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Button */}
        <Button
          variant="primary"
          className="bg-indigo-600 mt-8 rounded-xl h-14"
          onPress={() => {
            // 1. แสดง Alert ก่อน หรือ หลัง ตามต้องการ
            Alert.alert('Success', 'Login Successful! (Mock)');

            // 2. สั่งเปลี่ยนหน้า
            navigation.navigate('Cards');
          }}
        >
          <Button.Label className="text-white font-bold text-lg">Sign In</Button.Label>
        </Button>

        {/* Sign Up Link */}
        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-500 text-sm">Don't have an account? </Text>
          <TouchableOpacity>
            <Text className="text-indigo-600 font-bold text-sm">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
