import React from 'react';
import { FlatList, TouchableOpacity, View, Text } from 'react-native';
import { Card } from 'heroui-native';
import { useNavigation } from '@react-navigation/native';

import { MENU_ITEMS, type MenuItem } from '../data/menuItems';

export default function MenuScreen() {
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: MenuItem }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => navigation.navigate(item.screen)}
    >
      <Card className="mb-4 bg-blue-100">
        <Card.Body className="gap-2">
          <View className="flex-row items-center justify-start gap-2">
            <Text className="text-2xl">{item.icon}</Text>
            <Text className="text-lg font-semibold text-gray-900 text-start">{item.label}</Text>
          </View>
          <View className="" >
          {item.info ? (
            <Text className="text-sm text-gray-500">{item.info}</Text>
          ) : null}
          </View>
        </Card.Body>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white px-5 pt-12">
      <Text className="text-4xl font-bold text-gray-900 mb-2">Main menu</Text>
      <Text className="text-base text-gray-500 mb-8">
        เลือกเมนูเพื่อไปยังหน้าต่าง ๆ ของแอป
      </Text>

      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-10"
      />
    </View>
  );
}
