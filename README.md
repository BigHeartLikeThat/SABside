<div align="center">
  <h1>
    <img src="assets/logo_sabside.svg" alt="SABside logo" width="256" height="256" />
    <br/>SABside ✨ The side panel for SABnzbd
  </h1>

![Features highlight](https://readme-typing-svg.demolab.com?font=Open+Sans&size=20&weight=500&duration=1000&pause=1700&color=FFB300&background=181A1B&width=350&height=34&center=true&vCenter=true&lines=1+%E2%9C%A6+Easy+multi-server+management;2+%E2%9C%A6+Per-server+speeds+and+stats;3+%E2%9C%A6+Better+storage+monitoring;4+%E2%9C%A6+Clean+customizable+panel;5+%E2%9C%A6+Enjoy+SABnzbd+UI+now!+%F0%9F%A4%93;This+is...+SABside,+with+a+big+%F0%9F%92%9B;...and+you're+going+to+%F0%9F%92%9B+it!;%20)
<br>Designed for those who want to see more and take better control of their Usenet setup 👍

![License](https://img.shields.io/github/license/BigHeartLikeThat/SABside)
![Release](https://img.shields.io/github/tag/BigHeartLikeThat/SABside)
![Last Commit](https://img.shields.io/github/last-commit/BigHeartLikeThat/SABside)
![Size](https://img.shields.io/github/size/BigHeartLikeThat/SABside/sabside.user.js)

![Stars](https://img.shields.io/github/stars/BigHeartLikeThat/SABside)
[![GF-Installs:T](https://img.shields.io/greasyfork/dt/587746?label=GF%20installs)](https://greasyfork.org/scripts/587746)

✨ <a href="#-features">Features</a> |
🚀 <a href="#-getting-started">Getting started</a> |
📖 <a href="#-usage--tips">Usage & Tips</a> |
📌 <a href="#-additional-notes">Additional notes</a> |
🌱 <a href="#-contribute">Contribute</a>

[![SABside preview](assets/screenshots/sabside_banner.jpg)](https://github.com/BigHeartLikeThat/SABside/blob/main/assets/screenshots/sabside_overview.jpg)

[More screenshots](https://github.com/BigHeartLikeThat/SABside/tree/main/assets/screenshots) (may not be up to date)

</div>

&nbsp;

# ✨ Features

- Manage the servers On/Off 👮 directly from the queue: [switch servers & change priorities](#-usage--tips) on the fly! ✈️
- Instant speed bar 🚥 for each server/location with [customizable style](https://codepen.io/editor/BigHeartLikeThat/pen/019f719b-c741-7d7e-a30a-77a5bb1e3490) 🌈
- Customizable displayable characters ([emoji support](https://emojiterra.com/)) based on minimum 🐢 and/or maximum ⚡ speed thresholds, optionally for specified durations/delays 🕑
- Customizable polling/fetching interval 🔄 and ignore threshold to exclude insignificant speed values (e.g. requests without real data) 🫣
- Peak cursor 🔼 with optional and customizable persistent freeze duration ❄️🕑 (optional)
- Separate collapsible sections 📂 for storage and enabled/disabled servers
- Auto-grouping servers 📂 based on display names (optional)
- Hide unwanted servers by character(s) filter (optional)
- Storage info 💾 with state icons ✔️, early warning system ⚠️ with customizable threshold and queued items extraction anticipation
- Many useful details displayed on hover/tooltips 💬 like legends, periodic stats (d, w, m, y) with articles completion, quotas... (some optional) 📊✅
  <br>╰➤ Powered by [Hint.css](https://github.com/chinchang/hint.css) (credit: [Kushagra Gour](https://github.com/chinchang) and contributors)
- Settings explanations 📋 via modals
- Direct access link 🔗 to SABnzbd's server configuration page
- Freely positionable, resizable and collapsible panel ✨
- User preferences are persistent 💾 using your script manager's store (i.e. [GM API](https://wiki.greasespot.net/GM.setValue))

&nbsp;

# 🚀 Getting started

[![](https://github.com/BigHeartLikeThat/SABside/blob/main/assets/button_greasyfork.png)](https://greasyfork.org/scripts/587746)

## Basic setup

1. First, you need a script manager within your favorite browser: [Greasemonkey](https://www.greasespot.net/) or [Violentmonkey](https://violentmonkey.github.io/) recommended.

2. Install the SABside userscript from [GreasyFork](https://greasyfork.org/scripts/587746). Don't install it from GitHub if you want benefits auto update.

3. In SABnzbd, make sure that **Configuration > General > Settings > [Maximum line speed](https://sabnzbd.org/wiki/configuration/5.2/general#toc2)** (`bandwidth_max_value`) is set  to allow SABside speed bar calculation and display.

4. If you want to take advantage of automatic grouping feature, be sure to enable the advanced options so you can rename your existing servers: **Configuration > Servers > Advanced options** (top right)

5. Then copy your **API key** from **Configuration > General > Security** to paste it into SABside settings, and Save.

### Required for custom domain/port (local or remote)

By default, SABside only targets the default SABnzbd host and port (`127.0.0.1:8080`, `localhost:8080`). **You will need to update the `@match` values to match your own setup.**

> [!CAUTION]
> `@match` is not and cannot be made persistent, so **your value will be overridden at each update** and needs to be set again after.<br>
> Read the [Disclaimer](#disclaimer) for a better understanding of this approach.

## Optional - For large screen resolutions

To limit or avoid overlap with the SABnzbd interface, it is highly recommended to disable **Always use full screen width** (`displayFullWidth`) option in SABnzbd's **Status and interface options**. Full width for SABnzbd is useless on large screens anyway.

## Optional - For more accurate Storage info

It is recommended to enable **[Pause downloading during post-processing](https://sabnzbd.org/wiki/configuration/5.2/switches#toc3)** (`pause_on_post_processing`) option in **Configuration > Switches > Post processing**.

This makes the calculation of the Queued value (optimized for this script) more accurate in SABside Storage section, since it takes into account the volume consumed on the drive during file extraction (only for NZBs with a status of Downloading, excluding Paused).

> [!NOTE]
> SABside act as if the files were scheduled to be extracted after each download. Any download, enven non-archived and even if you have explicitly disabled auto-extraction after download.

&nbsp;

# 📖 Usage & Tips

## Force refresh

For optimization purposes, some automatic refresh mechanisms in SABside are put on hold when there is no activity in the queue or when SABnzbd is paused. This particularly affects server stats and storage info. If necessary, the refresh button at the top of the panel allows you to force a poll/fetch of this data (especially if you have explicitly paused auto polling).

> [!NOTE]
> In certain cases—particularly when changing settings—this feature may not be enough, and a full page refresh may be necessary.

## Servers quick On/Off switch

Very simple:

- To Enable: click on the server name from the 🔴 Disabled servers section.
- To Disable: click on the server name from the 🟢 Enabled servers section.

## Servers priorities quick edit

Easy too: just click on the priority square (before a server name in the list), set a new value, then press Enter or click anywhere to apply (press Esc to cancel).

> [!NOTE]
> After applying a new value, queue activity is briefly suspended to force the daemon to reload the servers list and new priorities.
> If several servers have the same priority number, priorities will then be managed as usual by SABnzbd (i.e. alphabetical order).

## Allow load SABside outside the queue page

By default, SABside is displayed only on the queue page, where it is deemed necessary. But if you want to display SABside panel from any page of SABnzbd UI, you can add a wildcard at the end of @match URL. Example: `@match        http://localhost:8080/*`

> [!IMPORTANT]
> Remember that any change directly in the script will be lost to the next update.

## Custom style

> [!TIP]
> To change or create your speed bar linear-gradient, check [some examples](https://codepen.io/editor/BigHeartLikeThat/pen/019f719b-c741-7d7e-a30a-77a5bb1e3490), then paste your `background:` property in the settings textarea.<br>
> Get more info about supported formats in the settings modal from SABside.

Any other custom style overrides can be performed non-destructive / update-resistant using specific tool like [Stylus](https://github.com/openstyles/stylus).

&nbsp;

# 📌 Additional notes

## About graceful shutdown

SABnzbd performs a graceful shutdown of connections as possible. This means that requests sent to the servers before the shutdown signal will be honored, and the associated content will be downloaded. In practice, this means that downloads may continue for a few seconds after the shutdown signal is sent, which also explains why SABside continues to display positive speeds (even though the SABnzbd graph bar displays 0...) until all connections have actually stopped.

## Known issues

- Some tooltips may be cut off the panel (depending on your setup).

- Except for first run, panel can doesn't display from a compact viewport, needs to expand to display it again.

- If you use DarkReader on Chromium-based browser, expect some unwanted overrides (recommended to add SABnzbd as exclusion).

- Server switches can cause some queue warning messages (without consequences).
- In rare scenarios, you may need to reload the page to see expected changes in SABside<br>
  (e.g. "No servers configured" message may persist even after the servers have been re-enabled or API key saved).

- And any [other reported issues](https://github.com/BigHeartLikeThat/SABside/issues) by users.

## Disclaimer

Before reporting issues, keep all this in mind:

- **Firefox-based first** — Full Firefox-based browsers compatibility support, DarkReader (any mode) included.

- **Remote instances** — No guarantee of full stability over remote connections, depends on many factors.

- **Stats polling** — Stats calculation can be resource-heavy. Any value under 10–15s is not recommended.

- **Custom configs / post-processing scripts** — These scenarios have not been tested and may cause potentially undesirable effects.

- **No i18n by design** — Strings are and will still hardcoded in English to keep the UI (and code) compact.

- **Limited by design** — It's a userscript, and does not intend to become full-featured dashboard. Please keep this in mind before ask any new feature.

- **Vibe coded** — This script is primarily coded using automated tools, with some parts coded or optimized by human hand.

&nbsp;

# 🌱 Contribute

You can contribute by joining the [discussions](https://github.com/BigHeartLikeThat/SABside/discussions), by reporting [issues](https://github.com/BigHeartLikeThat/SABside/issues) or/and by leaving your [feedback](https://greasyfork.org/scripts/587746/feedback).

&nbsp;

<div align="center">
Thank you for using and supporting SABside!

  ﮩﮩﮩ٨ـﮩﮩ٨ـ💛ﮩ٨ـﮩﮩ٨ـﮩ<br>

![💛 made](https://img.shields.io/badge/💛_made-222?style=for-the-badge)
![in EU](https://img.shields.io/badge/in_EU-003399?logo=europeanunion&style=for-the-badge)

![Signature](https://readme-typing-svg.demolab.com?font=Open+Sans&size=15&weight=400&duration=1500&pause=2500&color=FFF&background=181A1B&width=380&height=34&center=true&vCenter=true&lines=by+enthusiasts+%E2%80%94+who+are+certainly+a+bit+geeky...;who+want+to+better+observe+and+interpret+things...;and+control+them+better+as+well%2C+of+course!;...and+what+about+you%3F;treat+yourself+to+a+big+%F0%9F%92%9B;%20)

</div>
