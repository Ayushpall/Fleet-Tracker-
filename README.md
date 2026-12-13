# India Fleet Routes

Search any Indian city/state/port, inspect latitude, longitude and altitude, build & optimize multi-stop road routes, simulate live fleet vehicles, and track a vehicle live by GPS.

## Run locally
    npm install
    npm start
Then open `http://localhost:4173`.

## Publish live on GitHub Pages
1. Push this folder to a GitHub repository (`main` branch).
2. In your GitHub repo go to **Settings > Pages** and set **Source** to **GitHub Actions** (the workflow in `.github/workflows/deploy-pages.yml` also attempts auto-enablement).
3. On every push to `main`, GitHub Actions runs `npm install` (building `www/lib`) and publishes `www/` to `https://<your-username>.github.io/<repo-name>/`.

## Get the Android APK (no Android Studio needed)
1. Create a GitHub repo and push this folder to it.
2. Open the repo > Actions > "Build APK" (runs on every push, or click "Run workflow").
3. When it finishes, download `india-fleet-routes-apk` from the run page, unzip, and install `app-debug.apk` on your phone (allow "install unknown apps").

## Build locally (needs Node 20, JDK 21, Android SDK)
    npm install
    npx cap add android
    # add ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION to android/app/src/main/AndroidManifest.xml
    npx cap sync android
    cd android && ./gradlew assembleDebug

## Notes
- Map tiles: OpenStreetMap + Esri satellite. Search: built-in list (offline) + Nominatim. Routes: public OSRM server. Altitude: Open-Meteo.
- These public services are fine for testing. For a production fleet, use paid/self-hosted tiles, geocoding and routing.
