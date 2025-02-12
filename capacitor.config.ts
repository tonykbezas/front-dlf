import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.deleyf.app",
  appName: "deleyf-app",
  webDir: "dist",
  android: {
    allowMixedContent: true
  }
};

export default config;
