# Maestro Playground

UI test flows for iOS and Android using [Maestro](https://maestro.mobile.dev).

## Prerequisites

- [Maestro CLI](https://docs.maestro.dev/getting-started/installing-maestro) installed
- For iOS: Xcode + an iOS simulator booted
- For Android: Android Studio + an Android emulator running

```bash
# Install Maestro CLI
curl -Ls "https://get.maestro.mobile.dev" | bash
```

## Project Structure

```
.
├── flows/
│   ├── ios/
│   │   ├── elements/           # Page Object Model — element selectors (JS)
│   │   │   ├── ContactsListPage.js
│   │   │   ├── NewContactFormPage.js
│   │   │   ├── ContactDetailPage.js
│   │   │   └── loadElements.yaml
│   │   ├── utils/
│   │   │   └── generateContactData.js   # Faker-based test data generation
│   │   └── tests/
│   │       ├── add_new_contact.yaml
│   │       └── safari/
│   │           └── duckduckgo_maestro_blog.yaml
│   └── android/
│       └── tests/
│           └── chrome/
│               └── duckduckgo_maestro_blog.yaml
└── README.md
```

## Running Tests

### Run all iOS tests
```bash
maestro test flows/ios/tests/
```

### Run all Android tests
```bash
maestro test flows/android/tests/
```

### Run a single flow
```bash
maestro test flows/ios/tests/add_new_contact.yaml
maestro test flows/ios/tests/safari/duckduckgo_maestro_blog.yaml
maestro test flows/android/tests/chrome/duckduckgo_maestro_blog.yaml
```

### Run by tag
```bash
maestro test --include-tags smoke         # all smoke tests
maestro test --include-tags ios           # iOS tests only
maestro test --include-tags android       # Android tests only
maestro test --include-tags search        # search flows across platforms
```

## Test Flows

| Flow | Platform | Tags |
|------|----------|------|
| Add New Contact | iOS | `contacts` `ios` `smoke` |
| DuckDuckGo — Search Maestro Blog | iOS (Safari) | `safari` `ios` `search` `smoke` |
| DuckDuckGo — Search Maestro Blog | Android (Chrome) | `chrome` `android` `search` `smoke` |

## Architecture

### Page Object Model (iOS)

Element selectors are centralised in `ios/elements/` as JavaScript objects and loaded at the start of each test via `loadElements.yaml`. Tests reference selectors as `${output.pageName.elementName}` rather than hardcoding strings.

```
flows/ios/elements/ContactsListPage.js   →  output.contactsListPage.addButton
flows/ios/elements/NewContactFormPage.js →  output.newContactFormPage.firstName, .lastName, .addPhone, .doneButton
flows/ios/elements/ContactDetailPage.js  →  output.contactDetailPage.backButton
```

If a label or ID changes in the app, update it in the relevant `.js` file — no test files need to change.

### Test Data

`flows/ios/utils/generateContactData.js` uses Maestro's built-in [Faker](https://docs.maestro.dev/maestro-flows/javascript/generate-synthetic-data) object to produce random names and phone numbers on every run:

```javascript
output.firstName = faker.name().firstName();
output.lastName  = faker.name().lastName();
output.phone     = faker.phoneNumber().cellPhone();
output.fullName  = output.firstName + ' ' + output.lastName;
```

## Troubleshooting

**`Unable to launch app com.apple.MobileAddressBook`**
You are running an iOS flow against an Android device. Use `maestro test flows/ios/tests/` or `--include-tags ios`.

**`Failed to connect to /127.0.0.1:22087`**
The XCTest runner dropped. Restart it:
```bash
TEST_RUNNER_PORT=22087 xcodebuild test-without-building \
  -xctestrun <path-to.xctestrun> \
  -destination id=<simulator-udid>
```
