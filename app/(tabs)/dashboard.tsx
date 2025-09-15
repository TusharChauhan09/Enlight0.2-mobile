import Banner from "@/components/Banner";
import { View } from "react-native";

const banners = [
  {
    id: 1,
    title: "Announce",
    // icon: require("../assets/images/react-logo.png"),
  },
  {
    id: 2,
    title: "Fee Statements",
    // icon: require("../assets/images/"),
  },
  {
    id: 3,
    title: "Attendence",
    // icon: require("../assets/images/"),
  },
  {
    id: 4,
    title: "Assignement",
    // icon: require("../assets/images/"),
  },
  {
    id: 5,
    title: "Result",
    // icon: require("../assets/images/"),
  },
  {
    id: 6,
    title: "Exams",
    // icon: require("../assets/images/"),
  },
];

export default function Index() {
  return (
    <View className="m-10 flex flex-row flex-wrap justify-between gap-5">
      {banners.map((banner) => (
        <Banner title={banner.title} key={banner.id} />
      ))}
    </View>
  );
}
