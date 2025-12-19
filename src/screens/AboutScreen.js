import { View, Text } from "react-native";
import { COLORS } from "../theme/colors";

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 16 }}>
      <Text style={{ color: "#fff", fontSize: 26, fontWeight: "700" }}>About</Text>
      <Text style={{ color: "#fff", marginTop: 12, lineHeight: 20 }}>
        Dit is een school project: Holiday App.
        {"\n"}- Regio kiezen (Noord/Midden/Zuid)
        {"\n"}- GPS regio bepalen
        {"\n"}- Schoolvakanties 2025-2027
        {"\n"}- Countdown naar eerstvolgende vakantie
      </Text>
    </View>
  );
}
