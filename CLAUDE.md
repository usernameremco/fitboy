# Fitboy

Personal Dutch workout web app for the iPhone Home Screen. No build step and no dependencies to install:
everything is in `index.html`, with Three.js and fonts from a CDN. The repository is public.

- After changing a cached file (an animation, image, icon or voice clip), raise the version `V` in `sw.js`;
  otherwise phones keep the old copy. `index.html` itself is fetched from the network first.
- Progress is stored only on the device, in localStorage under `fitboy`. Keep old saved data working:
  add defaults or a migration (see `migrateDef`) instead of renaming fields.
- Check a change by serving the folder (`python3 -m http.server`) and opening `/?demo`, which shortens the timers.
- Animations are from Mixamo and may only be used inside this app. Do not offer them separately.
- UI text is Dutch. Never commit keys or personal data.
