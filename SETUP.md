# BakePorter — Setup Guide

A Porter-style cake delivery app built with React Native CLI + Firebase.

## Prerequisites

- Node.js 18+
- Xcode 14+ (iOS)
- Android Studio + SDK (Android)
- React Native CLI: `npm install -g react-native-cli`
- Firebase account

---

## 1. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com) → Create project "BakePorter"
2. Enable **Authentication** → Email/Password sign-in
3. Enable **Firestore Database** → Start in production mode
4. Enable **Storage** (for cake images)
5. Add your security rules from `firestore.rules`

### Android
- Add an Android app in Firebase → download `google-services.json`
- Place it at `android/app/google-services.json`

### iOS
- Add an iOS app in Firebase → download `GoogleService-Info.plist`
- Place it at `ios/BakePorter/GoogleService-Info.plist`

---

## 2. Install Dependencies

```bash
npm install

# iOS only
cd ios && pod install && cd ..
```

---

## 3. Android Setup

In `android/build.gradle`, add inside `buildscript > dependencies`:
```groovy
classpath 'com.google.gms:google-services:4.4.1'
```

In `android/app/build.gradle`, add at the bottom:
```groovy
apply plugin: 'com.google.gms.google-services'
```

---

## 4. iOS Setup

In `ios/BakePorter/AppDelegate.mm`, import and initialize Firebase:
```objc
#import <Firebase.h>

// Inside didFinishLaunchingWithOptions, before return YES:
[FIRApp configure];
```

---

## 5. Google Maps (Optional, for delivery map view)

Add your Maps API key to:
- **Android**: `android/app/src/main/AndroidManifest.xml`
  ```xml
  <meta-data android:name="com.google.android.geo.API_KEY" android:value="YOUR_KEY"/>
  ```
- **iOS**: `ios/BakePorter/AppDelegate.mm` via `GMSServices provideAPIKey:`

---

## 6. Run the App

```bash
# Start Metro
npm start

# iOS
npm run ios

# Android
npm run android
```

---

## 7. Seed Initial Data

To add sample cakes to Firestore, create documents in the `cakes` collection:
```json
{
  "name": "Chocolate Truffle",
  "description": "Rich dark chocolate layers with silky ganache.",
  "price": 650,
  "imageURL": "https://example.com/chocolate-truffle.jpg",
  "category": "Chocolate",
  "rating": 4.8,
  "reviewCount": 124,
  "available": true,
  "preparationTimeMinutes": 90,
  "tags": ["bestseller", "chocolate", "truffle"]
}
```

---

## 8. Create Admin User

1. Register a user through the app
2. In Firestore → `users` collection → find that document
3. Change `role` from `"customer"` to `"admin"`

---

## App Flows

### Customer
Home → Browse Cakes → Cake Detail → Cart → Checkout → Order Tracking

### Delivery Partner
Login → Go Online → Accept Order → Navigate → Mark Delivered

### Admin
Dashboard → Manage Orders (advance status) → Manage Cakes (CRUD) → Manage Users
