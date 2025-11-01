/**
 * Kiosk Mode Helper - Android
 * Handles immersive mode and screen locking functionality
 */

import {
  StatusBar,
  BackHandler,
  Dimensions,
  NativeModules,
} from 'react-native';

class KioskModeHelper {
  private backHandler: any = null;

  // Initialize kiosk mode
  initialize() {
    this.enableImmersiveMode();
    this.preventBackNavigation();
    this.lockOrientation();
  }

  // Enable immersive full-screen mode
  enableImmersiveMode() {
    StatusBar.setHidden(true, 'none');
    
    // Try to hide navigation bars if possible
    try {
      if (NativeModules.StatusBarManager) {
        NativeModules.StatusBarManager.setHidden(true);
      }
    } catch (error) {
      console.log('StatusBar management not available:', error);
    }
  }

  // Prevent back button navigation
  preventBackNavigation() {
    this.backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Return true to prevent default behavior
      return true;
    });
  }

  // Lock to landscape orientation (implement based on device)
  lockOrientation() {
    // This will be handled by AndroidManifest.xml settings
    console.log('Orientation locked via AndroidManifest.xml');
  }

  // Keep screen awake (basic implementation)
  keepScreenAwake() {
    // This would typically use native modules
    // For now, we'll rely on app settings
    console.log('Screen wake lock requested');
  }

  // Cleanup when component unmounts
  cleanup() {
    StatusBar.setHidden(false, 'slide');
    if (this.backHandler) {
      this.backHandler.remove();
    }
  }

  // Get screen dimensions for responsive design
  getScreenDimensions() {
    return Dimensions.get('window');
  }
}

export default new KioskModeHelper();