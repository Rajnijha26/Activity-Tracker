@echo off
echo Building Activity Tracker APK...

REM Check if Capacitor is installed
if not exist "node_modules\@capacitor\cli" (
    echo Installing Capacitor dependencies...
    npm install
)

REM Sync web assets to Android
echo Syncing web assets...
npx cap sync android

REM Build the Android APK
echo Building APK...
cd android
gradlew assembleDebug

REM Check if build was successful
if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo.
    echo ✅ APK built successfully!
    echo Location: android\app\build\outputs\apk\debug\app-debug.apk
    echo.
    echo You can now install this APK on your phone.
) else (
    echo ❌ APK build failed. Check the error messages above.
)

cd ..
pause