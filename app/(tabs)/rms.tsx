import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function rms() {
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-xl font-bold text-blue-500 mb-4">
        Resource Management System
      </Text>
      <Text className="text-gray-600">
        Manage your academic resources and materials here
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({});
