# Simple Notes by AIR Inc.

Simple Notes is a web-first notes app with an Android app wrapper.

## Android preview

GitHub Actions builds a debug APK and attaches it to the GitHub Release. Download `Simple-Notes-Android.apk` from Releases and install it on your Android device. The preview APK is for testing and is not Play Store signed.

## Web app

The website is deployed on Vercel. The app stores notes locally and supports optional username/password sign-in and Supabase cloud sync.

## Build Android locally

Install Node.js 20, Java 17, Android SDK platform 35 and build tools 35.0.0.

```bash
npm install
mkdir -p dist
cp index.html manifest.webmanifest sw.js dist/
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

Made by AIR Inc.
