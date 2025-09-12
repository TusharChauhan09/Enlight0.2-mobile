import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function happenings() {
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-lg font-bold text-gray-800">Latest Happenings</Text>
      <Text className="text-gray-600 mt-2">
        Stay updated with the latest events and news
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({});
