#!/bin/sh
set -eu
cd "$(dirname "$0")"
app="Cloudpost.app"
dest="$app/Contents"
mkdir -p "$dest/MacOS" "$dest/Resources"
cp src/Info.plist "$dest/"
cp src/*.html src/*.css src/*.js src/ridge*.png src/balloon.png src/*.icns "$dest/Resources/"
swiftc -O -module-cache-path "${TMPDIR:-/tmp}/CloudpostModules" src/main.swift -o "$dest/MacOS/Cloudpost" "$@"
codesign --force --sign - "$app"
codesign --verify --strict --deep "$app"
if [ "${2:-}" = TEST ]; then
  sed -i '' 's/games.astra.cloudpost/games.astra.cloudpostQA/' "$dest/Info.plist"
  cat work/qa.js >> "$dest/Resources/game.js"
  codesign --force --sign - "$app"
fi
