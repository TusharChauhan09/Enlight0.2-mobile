import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function quickquiz() {
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-xl font-bold text-green-500 mb-4">Quick Quiz</Text>
      <Text className="text-gray-600">
        Test your knowledge with quick quizzes and assessments
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({});
