# simple-weather

A minimal Android weather app for the current location: weather now, the next 12 hours and the next 7 days. Temperature, rain (l/m² and chance), sunshine and UV index, in German.

Weather data: [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0). No API key needed.

## Tech

TypeScript, React Native with Expo, `expo-location`, `react-native-svg`. Tests with Jest and React Native Testing Library, lint and format with Biome.

## Development

Requirements: Node 22 (see `.nvmrc`).

```sh
npm install
npm start          # then scan the QR code with the Expo Go app on your phone
```

| Command                             | What it does                    |
| ----------------------------------- | ------------------------------- |
| `npm test`                          | Run all tests                   |
| `npm run typecheck`                 | Type check                      |
| `npm run lint` / `npm run lint:fix` | Check / fix lint and formatting |
| `npm run check`                     | All of the above, as in CI      |

## Releasing an APK

Pushing a version tag builds a signed APK on GitHub Actions and attaches it to a GitHub Release:

```sh
git tag v1.0.0
git push origin v1.0.0
```

The version code Android uses for updates is derived from the tag (`v1.2.3` → `10203`), so every new tag must be higher than the last.

To install: open the release page on your phone, download `simple-weather-<version>.apk` and allow installing apps from your browser when asked.

### One-time setup: signing key

Android only installs an update when it is signed with the same key as the installed app.

1. Create a keystore (requires a JDK):

   ```sh
   keytool -genkeypair -v -keystore simple-weather.keystore -alias simple-weather \
     -keyalg RSA -keysize 4096 -validity 10000
   ```

2. **Back up the keystore and its passwords** (e.g. in a password manager). If you lose them, you have to uninstall the app before you can install the next version.
3. In the GitHub repository, go to _Settings → Secrets and variables → Actions_ and add:

   | Secret                      | Value                                                                 |
   | --------------------------- | --------------------------------------------------------------------- |
   | `ANDROID_KEYSTORE_BASE64`   | output of `base64 -w0 simple-weather.keystore`                        |
   | `ANDROID_KEYSTORE_PASSWORD` | keystore password                                                     |
   | `ANDROID_KEY_ALIAS`         | `simple-weather`                                                      |
   | `ANDROID_KEY_PASSWORD`      | key password (same as the keystore password unless you chose another) |

Never commit the keystore; `.gitignore` excludes `*.keystore`.

## Dependency updates

Dependabot (`.github/dependabot.yml`) opens weekly pull requests for npm packages and GitHub Actions. Packages that belong to the Expo SDK only get patch updates from Dependabot; upgrade the SDK by hand:

```sh
npx expo install expo@latest
npx expo install --fix
npm run check
```

**Security updates** are switched on in the repository settings, not in the file: _Settings → Code security → Dependabot alerts_ and _Dependabot security updates_.

## License

[MIT](LICENSE)
