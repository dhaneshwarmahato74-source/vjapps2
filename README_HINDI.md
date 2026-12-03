# DK Edits VJ Player – Mac + Windows app

## Build (GitHub se, Mac+Windows ek saath)
1. GitHub pe private repo banao, is folder ki saari files (.github folder ke saath) upload/push karo.
2. Repo > Actions > "Build apps" > Run workflow.
3. 5-10 min baad Artifacts se download: Windows = .exe, Mac = .dmg.

## Apne computer pe build
    npm install
    npm start            # test run
    npm run dist:win     # Windows pe -> dist/*.exe
    npm run helper:mac && npm run dist:mac   # Mac pe -> dist/*.dmg

## Settings: src/config.js
URL (vj3.dkedits.in), expiry (abhi band), EXTENDED_ONLY, STRETCH, cursor hide, update check time, cache secret.

## Mac pe "damaged" aaye to
    xattr -cr "/Applications/DK Edits VJ Player.app"
phir right-click > Open.

## Mirror -> Extend (auto)
Windows: DisplaySwitch.exe /extend.  Mac: tools/unmirror.swift helper (GitHub build me apne aap banta hai).

## Shortcuts
Ctrl/Cmd + R ya F5 = reload,  Ctrl/Cmd + Q = band
