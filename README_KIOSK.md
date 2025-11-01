# Kiosk Mode Android App

A React Native kiosk application designed for Android tablets (specifically Lenovo tablets running Android 15/16). This app provides a full-screen, locked interface perfect for restaurant menus, directory systems, or any kiosk deployment where user navigation needs to be restricted.

## Features

- **Full Screen Mode**: Immersive experience with hidden system bars
- **Navigation Lock**: Prevents users from leaving the app or accessing system functions
- **Touch Optimized**: Responsive interface designed for tablet touch interaction
- **Landscape Orientation**: Locked landscape mode for consistent kiosk experience
- **Screen Wake Lock**: Keeps the screen active during use
- **Firebase App Distribution**: Ready for over-the-air testing and deployment

## Requirements

- React Native development environment setup
- Android SDK (API level 33+)
- Java Development Kit (JDK 11 or higher)
- Android device or emulator running Android 15/16
- Firebase project (for app distribution)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Android Setup

Make sure you have Android development environment configured:

- Android Studio with SDK
- Android SDK Build-Tools
- Android emulator or physical device

### 3. Start Metro Server

```bash
npm start
```

### 4. Run on Android

```bash
npm run android
```

## Kiosk Mode Configuration

The app includes several kiosk-specific configurations:

### Android Manifest Features
- Full screen theme
- Landscape orientation lock
- Wake lock permissions
- System alert window permissions

### App-Level Features
- Hardware back button disabled
- Status bar hidden
- Immersive full-screen mode
- Touch-friendly responsive design

## Firebase App Distribution Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Add your Android app to the project
3. Download `google-services.json` and place it in `android/app/`
4. Update the Firebase configuration in `src/config/firebase.ts`

### Building for Distribution

```bash
# Create release build
cd android
./gradlew assembleRelease
```

The APK will be available at:
`android/app/build/outputs/apk/release/app-release.apk`

## Customization

### Modifying Content
- Edit `App.tsx` to customize the menu items and interface
- Update styles in the StyleSheet to match your branding
- Add your own images and assets to the `assets/` directory

### Kiosk Behavior
- Modify `src/utils/KioskModeHelper.ts` to adjust kiosk-specific behavior
- Update Android manifest permissions as needed for your use case

## Tablet Optimization

This app is specifically optimized for:
- **Lenovo Android tablets**
- **Android 15/16**
- **Landscape orientation**
- **Touch interaction**
- **Large screen layouts**

## Development

### Project Structure
```
├── src/
│   ├── utils/
│   │   └── KioskModeHelper.ts    # Kiosk mode functionality
│   └── config/
│       └── firebase.ts           # Firebase configuration
├── android/                      # Android-specific files
├── App.tsx                       # Main application component
└── README.md                     # This file
```

### Testing on Device

1. Enable Developer Options on your Android tablet
2. Enable USB Debugging
3. Connect tablet via USB
4. Run `npm run android`

## Troubleshooting

### Common Issues

**Java Runtime Not Found**
- Install JDK 11 or higher
- Set JAVA_HOME environment variable

**Android SDK Issues**
- Ensure Android SDK is properly installed
- Set ANDROID_HOME environment variable
- Accept all SDK licenses: `sdkmanager --licenses`

**Device Not Detected**
- Enable USB Debugging on device
- Install device drivers on development machine
- Check connection: `adb devices`

### Performance Optimization

For best kiosk performance:
- Test on actual target hardware (Lenovo tablets)
- Monitor memory usage for long-running sessions
- Consider implementing automatic app restart features
- Test touch responsiveness across all screen areas

## Deployment

1. **Build Release APK**: `cd android && ./gradlew assembleRelease`
2. **Upload to Firebase App Distribution**
3. **Distribute to test devices**
4. **Install on kiosk tablets**

## Security Considerations

- App prevents navigation away from kiosk interface
- Hardware buttons are disabled or intercepted
- Consider additional device management for production deployment
- Test escape scenarios and implement appropriate restrictions

## License

This project is configured for kiosk deployment. Ensure compliance with all relevant licenses and terms of service for production use.