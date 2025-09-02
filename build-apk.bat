@echo off
echo Installing Capacitor...
npm install

echo Initializing Capacitor...
npx cap init "Activity Tracker" "com.activitytracker.app" --web-dir="."

echo Adding Android platform...
npx cap add android

echo Syncing files...
npx cap sync

echo Opening Android Studio...
npx cap open android

echo.
echo Instructions:
echo 1. Android Studio will open
echo 2. Wait for Gradle sync to complete
echo 3. Click "Build" menu > "Build Bundle(s) / APK(s)" > "Build APK(s)"
echo 4. APK will be in: android/app/build/outputs/apk/debug/
echo.
pause