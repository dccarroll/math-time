# App Store Submission Checklist

Reference for filling out App Store Connect forms when submitting Math Time. The repo-side work is done; this file covers the parts that only exist in the App Store Connect web UI.

## App Information

- **Name:** Math Time
- **Subtitle (30 char max):** Multiplication for kids
- **Bundle ID:** `com.dccarroll.mathtime` (already set in Xcode)
- **SKU (any unique string):** `mathtime-ios-1`
- **Primary language:** English (U.S.)
- **Privacy policy URL:** `https://dccarroll.github.io/math-time/privacy.html`
- **Support URL:** `https://dccarroll.github.io/math-time/` (the live game page works as a support URL for a no-backend app; or set up a GitHub issues link)
- **Marketing URL (optional):** same as Support URL

## Category

- **Primary:** Education
- **Secondary:** Games → Family (optional but helps discovery)
- **Kids Category age band:** 6–8 (the math fits ages 6–10; 6–8 is the closest band)

> The Kids Category requires the privacy policy URL above and forbids third-party analytics/ads — both already satisfied.

## Pricing & Availability

- **Price:** Free (recommended for v1)
- **Availability:** All countries/regions

## Age Rating Questionnaire

Apple's questionnaire — answer every category **None**:

- Cartoon or fantasy violence — **None**
- Realistic violence — **None**
- Sexual content or nudity — **None**
- Profanity or crude humor — **None**
- Alcohol, tobacco, or drug use — **None**
- Mature/suggestive themes — **None**
- Horror/fear themes — **None**
- Prolonged graphic or sadistic violence — **None**
- Gambling — **None**
- Unrestricted web access — **No**
- User-generated content — **No**
- Made for Kids — **Yes** (Ages 6–8)

Result: **Rated 4+**.

## App Privacy ("Data Not Collected")

Under **App Privacy → Data Types**, select:

- **Do you or your third-party partners collect data from this app?** → **No**

That's it. No further questions appear once you select No. The privacy policy URL still needs to be filled in (see App Information above) — it's required for the Kids Category even when no data is collected.

If App Store Connect insists on confirming specifics anyway, the truthful answers are:

- Contact info — Not Collected
- Health & Fitness — Not Collected
- Financial Info — Not Collected
- Location — Not Collected
- Sensitive Info — Not Collected
- Contacts — Not Collected
- User Content — Not Collected
- Browsing History — Not Collected
- Search History — Not Collected
- Identifiers — Not Collected
- Purchases — Not Collected
- Usage Data — Not Collected
- Diagnostics — Not Collected
- Other Data — Not Collected

## Content Rights

- **Does your app contain, show, or access third-party content?** → **No**

## Export Compliance (Encryption)

- **Does your app use encryption?** → **No**
  (Math Time uses no custom cryptography. The only encryption involved is the OS-level HTTPS used by Apple's own update mechanism, which is exempt.)

Add this to `Info.plist` to avoid being asked on every build upload:

```xml
<key>ITSAppUsesNonExemptEncryption</key>
<false/>
```

(Optional — already documented; only add if you don't want the prompt during every TestFlight upload.)

## Screenshots

Apple requires screenshots at **two sizes** at minimum. As of 2026:

1. **6.9" iPhone display (iPhone 16 Pro Max)** — 1320 × 2868 px
2. **13" iPad display (iPad Pro M4)** — 2064 × 2752 px

Capture from the simulator with **⌘S** (saves a .png to the Desktop) on these device profiles:

- iPhone 16 Pro Max
- iPad Pro 13" (M4)

Aim for 4–6 screenshots per size, covering:

1. Title screen ("Math Time! · Let's Play!")
2. Level Select with several tables unlocked + coins visible
3. A quiz mid-question (a × b = ? with the number pad)
4. Results screen showing a perfect round + coins earned
5. Shop screen showing pets or themes
6. (Optional) Rainbow Review prompt

Tip: before screenshotting, dispatch `RESET_GAME` and then play through to a state where you have ~500 coins, 3–4 tables completed, and one pet/theme owned. Makes the shop and level select look populated.

## App Review Information

- **Sign-in required:** No
- **Demo account:** Not applicable
- **Contact info:** dccarroll@gmail.com
- **Notes for reviewer:**
  > Math Time is a single-player multiplication practice game for children. There is no sign-in, no networking, no in-app purchases, and no ads. All game progress is stored locally on the device. Reviewer can launch the app and play immediately — tap "Let's Play!" and answer multiplication questions to earn coins.

## Submission Order

1. **Archive in Xcode** — Product → Archive (with a "Generic iOS Device" or any iOS device destination selected, not a simulator).
2. **Upload to App Store Connect** via the Organizer window.
3. **TestFlight first** — invite yourself and 1–2 family members. Run the app on a real iPad for at least a couple of sessions.
4. **Fill in everything above** in App Store Connect.
5. **Add the build** to the version under "Build" section.
6. **Submit for Review**.

Review typically takes 24–48 hours for a no-backend, no-IAP, Kids Category app like this one.

## After-Approval Reminders

- Set up version numbers correctly for the next release: bump `MARKETING_VERSION` (e.g. 1.0 → 1.1) and `CURRENT_PROJECT_VERSION` (1 → 2) in Xcode before each new TestFlight build.
- Save data lives in iOS app preferences and survives app updates, but a user who deletes the app loses progress. The web export/import is the escape hatch.
