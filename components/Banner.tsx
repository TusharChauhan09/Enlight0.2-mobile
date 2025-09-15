import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";

type Props = {
  icon?: React.ReactNode;
  title: string;
};

export default function Banner({ icon, title }: Props) {
  return (
    <View className="flex flex-col justify-center bg-[#FFFBEF] min-w-[100px] max-w-[100px]  min-h-40 max-h-40 border border-orange-600 rounded-xl ">
      <View className="flex flex-row justify-center items-center h-3/5">
        <Image source={require('../assets/images/react-logo.png')} style={{width: 50, height: 50}} />
      </View>
      <View className="flex flex-row justify-center items-center mt-5 h-2/5">
        <Text className="bg-[#FFC68A] px-1.5 py-1 text-wrap rounded-md flex items-center justify-center text-sm ">{title}</Text>
      </View>
    </View>
  );
}


