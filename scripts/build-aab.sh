#!/usr/bin/env bash
# Build AAB release Probify. Membaca password dari ~/.probify-keystore.env.
# Jalankan: bash scripts/build-aab.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

ENV_FILE="$HOME/.probify-keystore.env"
if [ ! -f "$ENV_FILE" ]; then
  echo "Error: $ENV_FILE tidak ada. Buat dengan: KEYSTORE_PASSWORD=... KEY_ALIAS=probify" >&2
  exit 1
fi
# shellcheck disable=SC1091
source "$ENV_FILE"

export JAVA_HOME="${JAVA_HOME:-D:/Android/jdk-21.0.5+11}"
export ANDROID_HOME="${ANDROID_HOME:-D:/Android/sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$JAVA_HOME/bin:$PATH"

cat > android/keystore.properties <<EOF
storeFile=release.keystore
storePassword=$KEYSTORE_PASSWORD
keyAlias=$KEY_ALIAS
keyPassword=$KEYSTORE_PASSWORD
EOF

npm run build
npx cap sync android
cd android && ./gradlew bundleRelease --no-daemon -q
echo ""
echo "AAB: $ROOT/android/app/build/outputs/bundle/release/app-release.aab"
ls -la "$ROOT/android/app/build/outputs/bundle/release/app-release.aab"
