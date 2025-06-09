import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.deleyf.app",
  appName: "Deleyf v1.0.1",
  webDir: "dist",
  // backgroundColor: '#150d30',
  zoomEnabled: true,
  android: {
    allowMixedContent: true,
    zoomEnabled: true,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: "DARK",
    },
  },
};

export default config;
