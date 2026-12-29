# Cloudpost

Fly a mail balloon through a floating castle. Plan 24 deliveries across one-use routes and uncover the story of a missing pilot.

[Play in browser](https://raresportan.github.io/cloudpost/)

![Cloudpost gameplay screenshot](Dispatch.png)

## Install for offline play

Open [the game](https://raresportan.github.io/cloudpost/) online and wait for **Ready to play offline**. You can install it from Chrome or Edge, or choose **File → Add to Dock** in Safari on Mac. Open the installed game once online to cache its files. Progress is saved on your device.

## How to play

Gold routes lead to the stops you can reach now. Ivory routes remain open for later. Each route closes after one crossing. Visit envelopes to collect the mail, deliver to the matching houses and reach the green flag. The target is the shortest possible flight. Extra moves are allowed.

Z undoes a move, R resets the route, H gives a hint, J opens the flight log and M toggles wind effects. Use Control-Command-F for full screen. Your current route, undos and best scores save locally. Starting another flight replaces your current route.

The view rises through six districts on one continuous painting, from the airship docks to the crown towers. Press V to scroll through the landscape uncovered so far, then V or Escape to fly again. The final flight reveals the summit.

The map uses five overlapping 1512-pixel-wide illustrations in src/ridge0.png through src/ridge4.png. Their boundaries in src/cuts.js come from work/joins.swift. Landmark positions in src/atlas.js use pixels in the original 724 × 2172 artwork. Saves from the earlier single-screen map retain their letters and flight number. Changed routes reset move records and any unfinished route.

## Build

Run `./build.sh` with macOS command line tools. The included routes are reproducible with `node generate.cjs`. The solver enumerates legal trails while tracking undelivered letters, bag capacity and open routes.

To test with separate preferences, run `./build.sh -D TEST` followed by `./Cloudpost.app/Contents/MacOS/Cloudpost` twice from this directory. Rebuild with `./build.sh` for normal play.

## Browser build

Run `./build-web.sh` with Python 3 installed, then `python3 -m http.server 8000 --directory dist`. Open [the local game](http://localhost:8000/). Pushes to `main` deploy the browser build to GitHub Pages.

For the native Mac version, run `./build.sh` and open **Cloudpost.app**.
