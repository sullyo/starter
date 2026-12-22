import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { useUnistyles } from "react-native-unistyles";

export function Icon({
  name,
  size = 20,
  color
}: {
  name: SymbolViewProps["name"];
  size?: number;
  color?: string;
}) {
  const { theme } = useUnistyles();
  return <SymbolView name={name} size={size} tintColor={color ?? theme.colors.foreground} />;
}
