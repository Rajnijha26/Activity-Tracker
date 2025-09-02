@echo off
echo Installing Expo CLI and dependencies...
npm install -g @expo/cli
npm install

echo.
echo Creating app icons...
echo Open create-icons.html in your browser and download the generated icons to the assets folder

echo.
echo Starting Expo development server...
echo.
echo Instructions for Expo Go:
echo 1. Install Expo Go app on your phone from App Store/Play Store
echo 2. Make sure your phone and computer are on the same WiFi network
echo 3. Scan the QR code that appears with Expo Go app
echo 4. Your app will load on your phone instantly!
echo.
echo For building APK:
echo Run: expo build:android -t apk
echo.

expo start

pause