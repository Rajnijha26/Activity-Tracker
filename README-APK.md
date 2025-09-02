# Build APK Instructions

## Prerequisites
1. Install Node.js: https://nodejs.org
2. Install Android Studio: https://developer.android.com/studio
3. Install Java JDK 11 or higher

## Quick Build (Windows)
1. Double-click `build-apk.bat`
2. Wait for Android Studio to open
3. In Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s)
4. APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

## Manual Build
```bash
npm install
npx cap init "Activity Tracker" "com.activitytracker.app" --web-dir="."
npx cap add android
npx cap sync
npx cap open android
```

## Install APK
1. Enable "Unknown Sources" in Android settings
2. Transfer APK to phone
3. Tap APK file to install

## Troubleshooting
- If Gradle sync fails: File > Sync Project with Gradle Files
- If build fails: Build > Clean Project, then rebuild
- Minimum Android version: API 22 (Android 5.1)