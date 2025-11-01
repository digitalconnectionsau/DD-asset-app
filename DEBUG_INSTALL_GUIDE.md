# Debug APK Installation Guide

## 🚀 Debug Version Ready!

Your kiosk app with error logging is ready for testing. This version includes:

✅ **Error Boundary**: Catches React errors and shows details  
✅ **Console Logging**: Detailed logs to help debug crashes  
✅ **Platform Info**: Shows Android version and device details  
✅ **Test Buttons**: Buttons to test functionality and intentional crashes  
✅ **Exit Functionality**: Multiple ways to exit the app for testing  
✅ **Minimal Permissions**: Only requires INTERNET permission  

## 🔐 **Permissions Required**

The app only needs **one permission**:
- **INTERNET**: For basic React Native functionality (no network requests made)

**No special permissions needed!** The app will install and run without requesting dangerous permissions.

## 🚪 **How to Exit the App**

### Method 1: Direct Exit Button (Easiest)
- Look for the **orange "Exit App (Debug)"** button
- Tap it and confirm to exit

### Method 2: Hidden Exit (Tap Title 5 Times)
- Tap the "Kiosk Debug Mode" title **5 times**
- You'll see a counter (1/5, 2/5, etc.)
- After 5 taps, press the **back button** to exit

### Method 3: Force Stop (Emergency)
- Go to Settings > Apps > Find the kiosk app
- Tap "Force Stop"

## 📱 **How to Install on Your Tablet**

### Option 1: Direct Transfer (Recommended)
1. **Copy APK to tablet**: Transfer `android/app/build/outputs/apk/release/app-release.apk` to your tablet
2. **Enable Unknown Sources**: 
   - Go to Settings > Security > Unknown Sources (Enable)
   - Or Settings > Apps & notifications > Special app access > Install unknown apps
3. **Install**: Open file manager, find the APK, and tap to install
4. **Test**: Launch the app and check if it shows the debug interface

### Option 2: ADB Install (If you have USB debugging enabled)
```bash
# Connect tablet via USB
adb devices

# Install APK
adb install android/app/build/outputs/apk/release/app-release.apk

# View logs while testing
adb logcat | grep -E "(ReactNativeJS|System.err)"
```

## 🔍 **What to Look For**

### If the App Launches Successfully:
- Should show "Kiosk Debug Mode" title
- Shows platform information (Android version)
- Has "Test Logging" and "Test Crash" buttons
- Status should show "App loaded successfully!"

### If the App Still Crashes:
- Try the "Test Crash" button to see if error boundary works
- If you have ADB access, run: `adb logcat | grep -E "(ReactNativeJS|AndroidRuntime)"`
- Look for any error messages in the device logs

## 🐛 **Debug Information**

The app now logs detailed information to help us understand what's happening:

1. **App Startup Logs**: Shows each step of initialization
2. **Platform Details**: Android version and device info
3. **Error Boundary**: Catches and displays React component errors
4. **Console Logging**: All errors are logged to console

## 📊 **APK Details**
- **File**: `app-release.apk` (46MB)
- **Package**: `com.digitalconnections.doomsdaytest`
- **Version**: 1.0
- **Target**: Android 15/16+ tablets

## 🔧 **Troubleshooting**

If you can't get the APK to your tablet:
1. Email it to yourself and download on tablet
2. Use Google Drive or cloud storage
3. Use a USB cable and file transfer
4. Use ADB if USB debugging is enabled

Let me know what happens when you try this version!