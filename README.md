# GymTrack — APK Build Guide

## Requisitos previos

1. **Node.js 18+** → https://nodejs.org
2. **Android Studio** → https://developer.android.com/studio
   - Android SDK (API 34) + Build-Tools
3. **JDK 17+** (Android Studio lo incluye)

---

## Pasos para compilar el APK

### 1. Instalar dependencias
```bash
npm install
```

### 2. Sincronizar Capacitor
```bash
npm run sync
```

### 3. Abrir en Android Studio
```bash
npx cap open android
```

### 4. Build → Build APK(s)
APK generado en:
`android/app/build/outputs/apk/debug/app-debug.apk`

---

## APK de Release

```bash
# Generar keystore (solo una vez)
keytool -genkey -v -keystore gymtrack.keystore \
  -alias gymtrack -keyalg RSA -keysize 2048 -validity 10000
```
Luego: **Build → Generate Signed Bundle / APK** en Android Studio.

---

## Actualizar tras cambios

```bash
npm run sync   # re-compila y sincroniza
```
Luego Build APK en Android Studio.

---

## Instalar directo al celular (USB)

```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Info del proyecto

| Campo       | Valor              |
|-------------|-------------------|
| App ID      | com.gymtrack.app  |
| SDK mínimo  | Android 6.0 (22)  |
| Orientación | Portrait          |
| Datos       | localStorage      |
