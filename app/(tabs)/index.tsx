import RenderHtml from "@native-html/render";
import { useWindowDimensions, View } from "react-native";

const source = {
  html: `
<p style='text-align:center;'>
  Hello World!
</p>`,
};

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  return (
    <View style={{ marginTop: 100 }}>
      <RenderHtml contentWidth={width} source={source} />
    </View>
  );
}
