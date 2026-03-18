import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { Card, Button } from 'heroui-native';
import { useNavigation } from '@react-navigation/native';
import CardExample from '../components/CardExample';

export default function CardsScreen() {
  const navigation = useNavigation<any>();
  return (
    <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>
      <View className="px-5 py-8 gap-6 pb-20">

        {/* Header Section */}
        <View className="mb-2">
          <Text className="text-3xl font-bold text-gray-900">Featured items</Text>
          <Text className="text-base text-gray-500 mt-1">Discover our new collections for your home.</Text>
        </View>

        {/* 1. Component ที่เรียกมาจาก CardExample */}
        <CardExample />

        {/* 2. Card สไตล์ Dark Mode */}
        <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Login')}>
          <Card className="bg-zinc-900 border-0">
            <View className="gap-4">
              <Card.Body className="mb-4">
                <View className="gap-1 mb-2">
                  <Card.Title className="text-cyan-400">$890</Card.Title>
                  <Card.Title className="text-white">Minimalist Desk • Office Series</Card.Title>
                </View>
                <Card.Description className="text-gray-400">
                  Elevate your workspace with this premium minimalist desk. Features hidden cable management and a sleek matte finish.
                </Card.Description>
              </Card.Body>
              <Card.Footer className="gap-3 flex-row">
                <Button variant="primary" className="bg-cyan-500">Buy now</Button>
                <Button variant="ghost" className="bg-zinc-800">
                  <Button.Label className="text-cyan-400">Add to wishlist ❤️</Button.Label>
                </Button>
              </Card.Footer>
            </View>
          </Card>
        </TouchableOpacity>

        {/* 3. Card สไตล์ Flat & Clean */}
        <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Login')}>
          <Card className="border border-gray-200 shadow-sm bg-white">
            <View className="gap-4">
              <Card.Body className="mb-4">
                <View className="gap-1 mb-2">
                  <Card.Title className="text-emerald-600 font-bold">$120</Card.Title>
                  <Card.Title className="text-gray-800">Ceramic Vase • Decor</Card.Title>
                </View>
                <Card.Description className="text-gray-600">
                  Handcrafted ceramic vase from Italy, perfect for dried flowers or as a standalone centerpiece in your living room.
                </Card.Description>
              </Card.Body>
              <Card.Footer className="gap-3 flex-row justify-end">
                <Button variant="ghost" className="bg-emerald-50">
                  <Button.Label className="text-emerald-700">Quick Shop 🛒</Button.Label>
                </Button>
              </Card.Footer>
            </View>
          </Card>
        </TouchableOpacity>

        {/* 4. Card แบบโปรโมชั่นพิเศษ */}
        <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Login')}>
          <Card className="bg-linear-to-br from-indigo-500 to-purple-600 border-0">
            <View className="gap-4">
              <Card.Body className="mb-4">
                <View className="gap-1 mb-2">
                  <Card.Title className="text-white opacity-80 uppercase tracking-widest text-xs">Special Offer</Card.Title>
                  <Card.Title className="text-white text-2xl">Save 30% Today!</Card.Title>
                </View>
                <Card.Description className="text-indigo-100">
                  Use code "HELLO2026" at checkout to receive a 30% discount on any furniture item in the store. Valid until Sunday.
                </Card.Description>
              </Card.Body>
              <Card.Footer className="gap-3 flex-row">
                <Button variant="primary" className="bg-white">
                  <Button.Label className="text-indigo-600 font-bold">Claim Offer ✨</Button.Label>
                </Button>
              </Card.Footer>
            </View>
          </Card>
        </TouchableOpacity>

      </View>
    </ScrollView >
  );
}
