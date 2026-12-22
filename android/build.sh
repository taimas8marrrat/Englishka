#!/usr/bin/env bash
# Builds the Android app from app/. No Gradle and no libraries: only the Android SDK (platform 34, build-tools 35.0.0) and a JDK 17+.
#   android/build.sh debug     -> android/out/Englishka-debug.apk, for tests, throwaway key
#   android/build.sh release   -> android/out/Englishka.apk; needs KEYSTORE (path) and KEYSTORE_PASS
# The release key is never stored in the repository. Every release must use the same key, or phones refuse the update.
set -euo pipefail
cd "$(dirname "$0")"
MODE=${1:-debug}
SDK=${ANDROID_HOME:?set ANDROID_HOME}
BT=$SDK/build-tools/35.0.0; JAR=$SDK/platforms/android-34/android.jar
source version.txt
rm -rf out; mkdir -p out/{classes,assets,dex}
cp -r ../app out/assets/app
rm -f out/assets/app/sw.js
"$BT/aapt2" compile --dir res -o out/res.zip
FLAGS=(); [ "$MODE" = debug ] && FLAGS+=(--debug-mode)
"$BT/aapt2" link -o out/base.apk -I "$JAR" --manifest AndroidManifest.xml -A out/assets --min-sdk-version 29 --target-sdk-version 34 \
  --version-code "$CODE" --version-name "$NAME" "${FLAGS[@]}" out/res.zip
javac -nowarn -Xlint:-options -encoding UTF-8 -source 11 -target 11 -XDstringConcat=inline -cp "$JAR" -d out/classes $(find src -name '*.java')
"$BT/d8" --release --min-api 29 --lib "$JAR" --output out/dex $(find out/classes -name '*.class')
(cd out/dex && zip -q ../base.apk classes.dex)
"$BT/zipalign" -f 4 out/base.apk out/aligned.apk
if [ "$MODE" = release ]; then
  OUT=out/Englishka.apk
  "$BT/apksigner" sign --ks "${KEYSTORE:?}" --ks-pass env:KEYSTORE_PASS --out $OUT out/aligned.apk
else
  OUT=out/Englishka-debug.apk
  keytool -genkeypair -keystore out/debug.jks -storepass android -alias debug -keyalg RSA -validity 10000 -dname CN=debug 2>/dev/null
  "$BT/apksigner" sign --ks out/debug.jks --ks-pass pass:android --out $OUT out/aligned.apk
fi
"$BT/apksigner" verify --min-sdk-version 29 $OUT
ls -l $OUT
