import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dccarroll.mathtime',
  appName: 'Math Time',
  webDir: 'dist',
  backgroundColor: '#fef9f0',
  ios: {
    contentInset: 'always',
  },
};

export default config;
