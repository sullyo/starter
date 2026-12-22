import { StyleSheet } from "react-native-unistyles";

import { darkColors, lightColors, radius, space, type } from "./tokens";

const shared = { radius, space, type };
const themes = {
  light: { ...shared, colors: lightColors },
  dark: { ...shared, colors: darkColors }
};
const breakpoints = { xs: 0, sm: 400, md: 700 };

type AppThemes = typeof themes;
type AppBreakpoints = typeof breakpoints;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({ themes, breakpoints, settings: { adaptiveThemes: true } });
