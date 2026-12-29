import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.memefight.dojo',
  appName: 'Meme Fight',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#0E0B1E',
    allowMixedContent: false,
  },
};

export default config;
