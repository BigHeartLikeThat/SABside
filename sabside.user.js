// ==UserScript==
// @name         💛 SABside ✨ The side panel for SABnzbd
// @version      1.1.0-alpha.1
// @description  ➜ Easy multi-server management, per-server speeds and stats, better storage monitoring 🤓 All wrapped in a beautiful, clean and customizable panel ✨ Designed for those who want to see more and take better control of their Usenet setup 👍
// @icon         data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyBpZD0iZW1vamkiIHZpZXdCb3g9IjAgMCA3MiA3MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjQ2MDQ3NSwgMCwgMCwgMS40NjA0NzUsIC0xNi41NzcwOTksIC0xNS44NzU4NTIpIj4KICAgIDxwYXRoIGQ9Ik0gNTkuNSAyNSBDIDU5LjUgMTguMDk2IDUzLjkwNCAxMi41IDQ3IDEyLjUgQyA0Mi4yNDcgMTIuNSAzOC4xMTQgMTUuMTU0IDM2IDE5LjA2IEMgMzMuODg2IDE1LjE1NCAyOS43NTMgMTIuNSAyNSAxMi41IEMgMTguMDk2IDEyLjUgMTIuNSAxOC4wOTYgMTIuNSAyNSBDIDEyLjUgMjcuOTcgMTMuNTQgMzAuNjk0IDE1LjI3IDMyLjgzOSBMIDE1LjI2NiAzMi44NDIgTCAzNiA1OC41NCBMIDU2LjczNCAzMi44NDIgTCA1Ni43MyAzMi44MzkgQyA1OC40NiAzMC42OTQgNTkuNSAyNy45NyA1OS41IDI1IFoiIHN0eWxlPSJmaWxsOiByZ2IoMjU1LCAxNzksIDApOyIvPgogICAgPHBhdGggZD0iTSAzNi4wMjMgNTkuMDk0IEwgMjAuOTkzIDEyLjcwNSBMIDI5LjA4NCAxMi4zNzEgTCAzNS45ODkgMTguMDczIEwgNDMuMDk0IDEyLjM1OSBMIDUxLjA1NSAxMi43MDUgTCAzNi4wMjMgNTkuMDk0IFoiIGNsYXNzPSJsb2dvLWFycm93LWlubmVyIiBmaWxsPSIjRkZDQTI4IiBzdHlsZT0ic3Ryb2tlLXdpZHRoOiAxOyB0cmFuc2Zvcm0tYm94OiBmaWxsLWJveDsgdHJhbnNmb3JtLW9yaWdpbjogNTAlIDUwJTsiLz4KICAgIDxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTSA1OS41IDI1IEMgNTkuNSAxOC4wOTYgNTMuOTA0IDEyLjUgNDcgMTIuNSBDIDQyLjI0NyAxMi41IDM4LjExNCAxNS4xNTQgMzYgMTkuMDYgQyAzMy44ODYgMTUuMTU0IDI5Ljc1MyAxMi41IDI1IDEyLjUgQyAxOC4wOTYgMTIuNSAxMi41IDE4LjA5NiAxMi41IDI1IEMgMTIuNSAyNy45NyAxMy41NCAzMC42OTQgMTUuMjcgMzIuODM5IEwgMTUuMjY2IDMyLjg0MiBMIDM2IDU4LjU0IEwgNTYuNzM0IDMyLjg0MiBMIDU2LjczIDMyLjgzOSBDIDU4LjQ2IDMwLjY5NCA1OS41IDI3Ljk3IDU5LjUgMjUgWiIgc3R5bGU9InN0cm9rZTogcmdiKDAsIDAsIDApOyBzdHJva2Utd2lkdGg6IDJweDsiLz4KICA8L2c+Cjwvc3ZnPg==
// @author       BigHeartLikeThat
// @license      MIT
// @namespace    https://github.com/BigHeartLikeThat/SABside
// @match        http://127.0.0.1:8080/
// @match        http://localhost:8080/
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_getResourceText
// @grant        GM_addStyle
// @resource     hintCSS https://raw.githubusercontent.com/chinchang/hint.css/master/hint.base.min.css
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

// ═════════════════════════════════════════════════════════════════
// TABLE OF CONTENTS
// ═════════════════════════════════════════════════════════════════
//  1. CONFIG .......... API endpoints, intervals, limits
//  2. MODALS .......... Centralized modal/help content
//  3. STORAGE ......... GM_getValue / GM_setValue wrappers
//  4. STATE ........... Runtime state & defaults
//  5. HELPERS ......... Parsers, formatters, utilities
//  6. SCHEDULER ....... Task scheduling & backoff
//  7. POLLING ......... API polling orchestration
//  8. NETWORK ......... API key, fetch, auth recovery
//  9. CSS ............. Injected stylesheet
// 10. TEMPLATE ........ HTML template string with placeholders
// 11. TEMPLATE ENGINE . Tagged literal HTML factory
// 12. PRESENTERS ...... Business logic & state-to-view mapping
// 13. TEMPLATES ....... Pure HTML string generation (zero logic)
// 14. BASE SERVER VIEW  Shared DOM update logic for server lists
// 15. VIEWS ........... DOM injection & listeners
// 16. RENDER .......... Orchestrator (calls Presenters → Templates → Views)
// 17. UI .............. Panel, settings, interactions
// 18. MODAL ........... Lightweight modal system
// 19. ACTIONS ......... API actions & state mutations
// 20. CLEANUP ......... Resource disposal
// 21. INIT ............ Bootstrap & event wiring
// ═════════════════════════════════════════════════════════════════

    // ═════════════════════════════════════════════════════════════════
    // #region CONFIG
    // ═════════════════════════════════════════════════════════════════
    const CONFIG = {
        SABSIDE_VERSION: "1.1.0-alpha.1",
        MIN_FLOAT_WIDTH: 200,
        MIN_FLOAT_HEIGHT: 250,
        API: {
            QUEUE: '/api?mode=queue&output=json',
            STATUS: '/api?mode=status&skip_dashboard=1&calculate_performance=0&output=json',
            STATUS_FULL: '/api?mode=status&skip_dashboard=0&calculate_performance=0&output=json',
            SERVER_STATS: '/api?mode=server_stats&output=json',
            CONFIG_MISC: '/api?mode=get_config&section=misc&output=json',
            CONFIG_SERVERS: '/api?mode=get_config&section=servers&output=json'
        }
    };

    const hintCss = GM_getResourceText('hintCSS');
    if (hintCss) GM_addStyle(hintCss);

    //#endregion CONFIG

    // ═════════════════════════════════════════════════════════════════
    // #region MODALS
    // ═════════════════════════════════════════════════════════════════
    const MODALS = {
        apiKey: "This key allows SABside to communicate with SABnzbd.&#10;It can be found in SABnzbd > Settings > Security > API key.&#10;If you ever decide to regenerate it in SABnzbd, be sure to update it in SABside as well.",
        autoGroup: "Automatically groups servers is based on server display names: any start of server name which is identical to other one until break character is encountered. The break point characters are - ( [.&#10;If a server has the highest priority, its entire group will appear at the top of the list of enabled servers, but the individual priority of each server will always take precedence for downloads.",
        showServerStats: "Enable rich tooltips that displays server quota and statistics when the cursor hovers over their name.&#10;When enabled, additional poll is made to SABnzbd API to fetch theses data, calculated and displayed by SABside as:&#10;&#10;⚪ Quota (total)&#10;🟢 Data remaining&#10;🔴 Data used&#10;- - - - - - - - - - - - - - - - - - - - -&#10;∞ (all time) » (total data) ✓ (articles success rate) %&#10;Y(ear) » (total data in this period) ✓ // %&#10;M(onth) » // ✓ // %&#10;W(eek) » // ✓ // %&#10;D(ay) » // ✓ // %",
        showServerQuota: "Display the server quota directly on each server card when a quota is configured. Values are shown in SI units, like in the tooltips.\nIt does not affect the tooltip display (controlled by the option above).",
        invertServerQuota: "Choose how the quota is displayed on server cards (does not affect the tooltip display):\n- ☐ Shows used quota (GB/TB in SI, with %) only.\n- ☑ Shows remaining quota instead.",
        pollingInterval: "Refresh interval for server storage and speed data, in ms.&#10;Defines the frequency of API polling/fetching with SABnzbd and the calculation for displaying data in SABside.&#10;⚠️ A value lower than the recommended one can place a heavy load on both SABside and SABnzbd.&#10;- Default value (recommended): 1000 (ms)&#10;- Minimum value: 500 (ms)",
        statsPollingInterval: "Refresh interval for server stats only, in seconds.&#10;Defines the frequency of API polling/fetching with SABnzbd and the calculation for displaying data in SABside.&#10;Requirement: Load and display server quota/stats must be enabled.&#10;⚠️ A value lower than the recommended one can place a heavy load on both SABside and SABnzbd.&#10;- Default value (recommended): 30 (s)&#10;- Minimum value: 1 (s)",
        storageAlert: "Percentage of free space available before alert, in percent.&#10;Defined the threshold below which the warning icon appears to the right of storage bar.&#10;- Default value (recommended): 15 (%)&#10;- Minimum value: 5 (%)",
        ignoreThreshold: "Speed to ignore below this value, in K(B) or M(B).&#10;Defined the threshold below which any server still/become muted (grayed out), considered as inactive.&#10;- Default value (recommended): 1M&#10;- Minimum value: 0 (disabled / no threshold)&#10;Example of another proper value: 700K",
        peakFreeze: "Peak cursor freeze duration, in ms.&#10;Defines the duration which the cursor kept to last peak value measured and displayed on the server speed bar: the cursor do not go back to the left when speed value decrease. In each refresh, the cursor still always reevaluate and displayed to the higher value when speed value increase, without take care this parameter.&#10;- Default value: 3000 (ms)&#10;- No freeze/persistence (disabled): 0&#10;- Indefinite duration (experimental): -1",
        speedBarColor: "Background color to stylish the servers speed bars.&#10;A single/unique color (name, hex, rgb, rgba) or a linear-gradient can be set (with property name 'background:' accepted too) in valid standard CSS format.&#10;Examples of allowed formats:&#10;- red&#10;- #0288d1&#10;- rgb(95, 160, 27);&#10;- linear-gradient(90deg, rgba(115, 115, 115, 0.5) 3%, rgba(54, 163, 56, 1) 7%, rgba(0, 242, 255, 1) 55%, rgb(224, 0, 123) 100%)&#10;- background: linear-gradient(90deg, rgba(115, 115, 115, 0.5) 3%, rgba(0, 242, 255, 1) 100%)",
        hsCharacter: "Character (unicode/emoji accepted) to display when the conditions of threshold and delay listed opposite are satisfied. The field can be empty.",
        hsThreshold: "Minimum speed value to trigger the marker, in K(B) or M(B). Also dependent on the delay.&#10;- Default value: 50M&#10;- Minimum value: 0 (marker always displayed)",
        hsDelay: "Minimum delay to trigger the marker, in ms. Also dependent on the speed threshold.&#10;- Default value: 5000 (ms)&#10;- Minimum value: 0 (no delay / instant)",
        lsCharacter: "Character (unicode/emoji accepted) to display when the conditions of threshold and delay listed opposite are satisfied. The field can be empty.",
        lsThreshold: "Maximum speed value to trigger the marker, in K(B) or M(B). Also dependent on the delay.&#10;- Default value: 5M&#10;- Minimum value: 0 (disabled)",
        lsDelay: "Minimum delay to trigger the marker, in ms. Also dependent on the speed threshold.&#10;- Default value: 5000 (ms)&#10;- Minimum value: 0 (no delay / instant)",
        excludedServers: "Servers whose name contains any of the listed strings will be completely hidden from SABside (both enabled and disabled lists).&#10;- Multiple values allowed, separated by commas.&#10;- Case-insensitive.&#10;- Emojis are supported.&#10;- Leave empty to disable exclusion.&#10;&#10;Typical example of use: you want exclude your servers not used anymore and retained for stats archival purposes.&#10;Prefix applied: 🗃️"
    };

    //#endregion MODALS

    // ═════════════════════════════════════════════════════════════════
    // #region STORAGE
    // ═════════════════════════════════════════════════════════════════
    const Storage = {
        set(key, val) {
            try { GM_setValue('sabside_' + key, JSON.stringify(val)); } catch(e) {}
        },
        get(key, def) {
            try {
                const v = GM_getValue('sabside_' + key, undefined);
                return v !== undefined ? JSON.parse(v) : def;
            } catch(e) { return def; }
        },
    };

    //#endregion STORAGE

    // ═════════════════════════════════════════════════════════════════
    // #region STATE
    // ═════════════════════════════════════════════════════════════════
    const state = {
        hasRenderedOnce: false,
        isFetching: false,
        isUserPaused: false,
        appPaused: false,
        panelHidden: Storage.get('panelHidden', false),
        panelIsDragging: false,
        panelIsResizing: false,
        lastData: null,
        lastQueueData: null,
        serverStatsData: null,
        serverConfigMap: {},
        bandwidthMax: 100,
        pauseForced: "0",
        apiKey: Storage.get('apiKey', ''),
        statsPollingInterval: Storage.get('statsPollingInterval', 30),
        panelFloating: Storage.get('panelFloatingState', { x: null, y: null, w: 250, h: 600 }),
        pollingInterval: Storage.get('pollingInterval', 1000),
        highSpeedMarkerCharacter: Storage.get('highSpeedMarkerCharacter', '🔥'),
        highSpeedMarkerThreshold: Storage.get('highSpeedMarkerThreshold', 50),
        highSpeedMarkerDelay: Storage.get('highSpeedMarkerDelay', 5000),
        lowSpeedMarkerCharacter: Storage.get('lowSpeedMarkerCharacter', '❄️'),
        lowSpeedMarkerThreshold: Storage.get('lowSpeedMarkerThreshold', 5),
        lowSpeedMarkerDelay: Storage.get('lowSpeedMarkerDelay', 5000),
        ignoreThreshold: Storage.get('ignoreThreshold', 1),
        peakCursorFreeze: Number(Storage.get('peakCursorFreeze', 5000)) || 0,
        sectionEnabledCollapsed: Storage.get('sectionEnabledCollapsed', false),
        sectionDisabledCollapsed: Storage.get('sectionDisabledCollapsed', false),
        sectionStorageCollapsed: Storage.get('sectionStorageCollapsed', false),
        autoGroupServers: Storage.get('autoGroupServers', true),
        showServerStats: Storage.get('showServerStats', false),
        showServerQuotaInCards: Storage.get('showServerQuotaInCards', true),
        invertServerQuotaDisplay: Storage.get('invertServerQuotaDisplay', false),
        storageAlertThreshold: Storage.get('storageAlertThreshold', 15),
        speedBarColor: Storage.get('speedBarColor', 'linear-gradient(90deg,rgba(0, 0, 0, 0) 0%, rgba(75, 138, 39, 1) 25%, rgba(87, 144, 39, 1) 65%, rgba(174, 186, 35, 1) 100%);'),
        excludedServerNames: Storage.get('excludedServerNames', ''),
        panelDragOffsetX: 0,
        panelDragOffsetY: 0,
        panelResizeStartX: 0,
        panelResizeStartY: 0,
        panelResizeStartW: 0,
        panelResizeStartH: 0,
        panelResizeDirection: 'se',
        panelResizeStartLeft: 0,
        panelResizeStartTop: 0,
        highSpeedStates: {},
        slowSpeedStates: {},
        serverPeaks: {},
        flashedServers: {},
        narrowObserver: null,
        pauseBtnObserver: null,
        isConfiguring: false
    };

    //#endregion STATE

    // ═════════════════════════════════════════════════════════════════
    // #region HELPERS
    // ═════════════════════════════════════════════════════════════════
    const Helpers = {
        getScrollbarWidth() {
            return window.innerWidth - document.documentElement.clientWidth;
        },

        cleanSpeedBarColor(val) {
            if (!val) return '';
            return String(val)
                .trim()
                .replace(/^background(?:-color)?\s*:\s*/i, '')
                .replace(/;\s*$/g, '')
                .trim();
        },
        escapeHtml(str) {
            if (str == null) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },

        parseSpeedMbps(speedStr) {
            if (!speedStr || speedStr === '0' || speedStr === 0) return 0;
            const s = String(speedStr).trim();
            const num = parseFloat(s);
            if (isNaN(num)) return 0;
            if (/M/i.test(s)) return num;
            if (/G/i.test(s)) return num * 1024;
            if (/K/i.test(s)) return num / 1024;
            return num / 1024;
        },

        parseSizeToGB(sizeStr) {
            if (!sizeStr) return 0;
            const s = String(sizeStr).trim().replace(',', '.');
            const num = parseFloat(s);
            if (isNaN(num)) return 0;
            if (/P/i.test(s)) return num * 1024 * 1024;
            if (/T/i.test(s)) return num * 1024;
            if (/G/i.test(s)) return num;
            if (/M/i.test(s)) return num / 1024;
            if (/K/i.test(s)) return num / (1024 * 1024);
            return num;
        },

        formatSizeGB(gb) {
            if (gb >= 1024 * 1024) return (gb / (1024 * 1024)).toFixed(2) + ' P';
            if (gb >= 1024) return (gb / 1024).toFixed(2) + ' T';
            if (gb >= 1) return gb.toFixed(2) + ' G';
            if (gb >= 0.001) return (gb * 1024).toFixed(0) + ' M';
            return gb.toFixed(2) + ' G';
        },

        formatBytes(bytes) {
            if (!bytes || bytes <= 0) return '0 B';
            const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
            let i = 0, val = bytes;
            while (val >= 1024 && i < units.length - 1) { val /= 1024; i++; }
            return val.toFixed(i >= 4 ? 2 : 1) + ' ' + units[i];
        },

        formatBytesSI(bytes) {
            if (!bytes || bytes <= 0) return '0 B';
            const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
            let i = 0, val = bytes;
            while (val >= 1000 && i < units.length - 1) { val /= 1000; i++; }
            return val.toFixed(i >= 4 ? 2 : 1) + ' ' + units[i];
        },

        parseQuotaToBytes(quotaStr) {
            if (!quotaStr) return 0;
            const s = String(quotaStr).trim();
            if (!s || s === '0') return 0;
            const num = parseFloat(s);
            if (isNaN(num) || num <= 0) return 0;
            // SI (base 1000) → "6000G" devient 6 000 000 000 000 octets, affiché "6.00 TB"
            if (/P/i.test(s)) return num * 1e15;
            if (/T/i.test(s)) return num * 1e12;
            if (/G/i.test(s)) return num * 1e9;
            if (/M/i.test(s)) return num * 1e6;
            if (/K/i.test(s)) return num * 1e3;
            return num; // déjà en octets
        },

        parseDateKey(dateStr) {
            const [y, m, d] = dateStr.split('-').map(Number);
            return new Date(y, m - 1, d);
        },

        getToday() {
            const now = new Date();
            return new Date(now.getFullYear(), now.getMonth(), now.getDate());
        },

        sumArticlesOverDays(articlesObj, days) {
            const today = Helpers.getToday();
            const cutoff = new Date(today);
            cutoff.setDate(cutoff.getDate() - days);
            let sum = 0;
            for (const [date, val] of Object.entries(articlesObj || {})) {
                const d = Helpers.parseDateKey(date);
                if (d >= cutoff && d <= today) sum += (parseInt(val, 10) || 0);
            }
            return sum;
        },

        parseServerName(name) {
            if (!name) return { group: 'Unknown', sub: null, isGrouped: false };
            const patterns = [
                { regex: /^(.+?)\s+\(([^)]+)\)$/, sep: ' (' },
                { regex: /^(.+?)\s+\[([^\]]+)]$/, sep: ' [' },
                { regex: /^(.+?)\s+-\s+(.+)$/, sep: ' - ' }
            ];
            for (const p of patterns) {
                const m = name.match(p.regex);
                if (m) return { group: m[1].trim(), sub: m[2].trim(), isGrouped: true };
            }
            return { group: name.trim(), sub: null, isGrouped: false };
        },

        groupServers(servers) {
            const getPriority = (srv) => {
                const p = srv.serverpriority !== undefined ? srv.serverpriority : srv.priority;
                if (p === '?' || p === undefined || p === null) return 999;
                const n = parseInt(p, 10);
                return isNaN(n) ? 999 : n;
            };

            if (!state.autoGroupServers) {
                return servers.map((srv, idx) => ({
                    type: 'standalone',
                    data: { ...srv, _originalIndex: idx, _subName: null },
                    index: idx
                })).sort((a, b) => getPriority(a.data) - getPriority(b.data));
            }
            const groups = new Map();
            const standalone = [];
            servers.forEach((srv, idx) => {
                const parsed = Helpers.parseServerName(srv.servername);
                const enriched = { ...srv, _originalIndex: idx, _subName: parsed.sub };
                if (parsed.isGrouped) {
                    if (!groups.has(parsed.group)) groups.set(parsed.group, []);
                    groups.get(parsed.group).push(enriched);
                } else {
                    standalone.push(enriched);
                }
            });
            const result = [];
            standalone.forEach(s => result.push({ type: 'standalone', data: s, index: s._originalIndex }));
            groups.forEach((members, gName) => {
                if (members.length >= 2) {
                    result.push({ type: 'group', groupName: gName, servers: members });
                } else {
                    const s = members[0];
                    result.push({ type: 'standalone', data: { ...s, servername: s.servername, _subName: null }, index: s._originalIndex });
                }
            });
            result.sort((a, b) => {
                const pa = a.type === 'group'
                    ? Math.min(...a.servers.map(s => getPriority(s)))
                    : getPriority(a.data);
                const pb = b.type === 'group'
                    ? Math.min(...b.servers.map(s => getPriority(s)))
                    : getPriority(b.data);
                return pa - pb;
            });
            return result;
        },

        extractQueueDataLeft() {
            const selectors = [
                '[data-bind*="queueDataLeft"]',
                '.queue-data-left',
                '[data-bind*="text: queueDataLeft"]'
            ];
            for (const sel of selectors) {
                const el = document.querySelector(sel);
                if (el && el.textContent) {
                    const text = el.textContent.trim();
                    if (text && text.length > 0) return text;
                }
            }
            return null;
        },

        formatIgnoreThreshold(val) {
            if (val <= 0) return '0M';
            if (val < 1) return (Math.round(val * 1024 * 10) / 10) + 'K';
            return val + 'M';
        },

        flashServerState(serverName) {
            const key = serverName || 'Unknown';
            if (state.flashedServers[key]) {
                clearTimeout(state.flashedServers[key].timer);
            }
            state.flashedServers[key] = { timestamp: Date.now() };
            state.flashedServers[key].timer = setTimeout(() => {
                delete state.flashedServers[key];
                if (state.lastData) {
                    Render.render(state.lastData);
                    Render.renderDisabledServers();
                }
            }, 1300);
        },

        isServerExcluded(serverName) {
            if (!state.excludedServerNames) return false;
            const name = String(serverName || '').toLowerCase();
            const patterns = String(state.excludedServerNames)
                .split(',')
                .map(p => p.trim())
                .filter(p => p)
                .map(p => p.toLowerCase());
            if (!patterns.length) return false;
            return patterns.some(p => name.includes(p));
        }
    };

    //#endregion HELPERS

    // ═════════════════════════════════════════════════════════════════
    // #region SCHEDULER
    // ═════════════════════════════════════════════════════════════════
    const Scheduler = {
        timers: {},
        delays: {},
        baseDelay: 1000,
        maxDelay: 30000,

        set(name, fn, delay) {
            this.clear(name);
            const d = delay !== undefined ? delay : (this.delays[name] || this.baseDelay);
            this.timers[name] = setTimeout(async () => {
                try {
                    await fn();
                } catch(e) {
                    console.warn(`[SAB Monitor] Scheduler ${name} error:`, e);
                }
            }, d);
        },

        clear(name) {
            clearTimeout(this.timers[name]);
            delete this.timers[name];
        },

        setDelay(name, delay) {
            this.delays[name] = delay;
        },

        getDelay(name) {
            return this.delays[name] || this.baseDelay;
        },

        backoff(name) {
            const current = this.delays[name] || this.baseDelay;
            this.delays[name] = Math.min(current * 2, this.maxDelay);
            console.warn(`[SAB Monitor] Scheduler ${name} backing off to ${this.delays[name]}ms`);
        },

        resetDelay(name) {
            this.delays[name] = this.baseDelay;
        },

        isScheduled(name) {
            return !!this.timers[name];
        }
    };
    //#endregion SCHEDULER


    // ═════════════════════════════════════════════════════════════════
    // #region POLLING
    // ═════════════════════════════════════════════════════════════════
    const PollingManager = {
        async tickMain() {
            if (state.isFetching || state.panelHidden) {
                this.scheduleMain();
                return;
            }
            if (state.appPaused || state.isUserPaused) return;

            try {
                await Actions.fetchStatus(true);
                Scheduler.resetDelay('main');
            } catch (err) {
                Scheduler.backoff('main');
            } finally {
                this.scheduleMain();
            }
        },

        scheduleMain() {
            if (state.panelHidden || state.appPaused || state.isUserPaused) return;
            const delay = Math.max(state.pollingInterval, Scheduler.getDelay('main'));
            Scheduler.set('main', () => this.tickMain(), delay);
        },

        startMain() {
            this.stopMain();
            Scheduler.resetDelay('main');
            Scheduler.set('main', () => this.tickMain(), 100);
        },

        stopMain() {
            Scheduler.clear('main');
        },

        async tickStats() {
            if(state.panelHidden || (!state.showServerStats && !state.showServerQuotaInCards)) return;
            try {
                await Actions.fetchStatsOnly();
                Scheduler.resetDelay('stats');
            } catch (err) {
                Scheduler.backoff('stats');
            } finally {
                this.scheduleStats();
            }
        },

        scheduleStats() {
            if(state.panelHidden || (!state.showServerStats && !state.showServerQuotaInCards)) return;
            const intervalMs = (state.statsPollingInterval || 30) * 1000;
            const delay = Math.max(intervalMs, Scheduler.getDelay('stats'));
            Scheduler.set('stats', () => this.tickStats(), delay);
        },

        startStats() {
            this.stopStats();
            Scheduler.resetDelay('stats');
            this.scheduleStats();
        },

        stopStats() {
            Scheduler.clear('stats');
        },

        restartMain() {
            this.stopMain();
            this.startMain();
        },

        restartStats() {
            this.stopStats();
            if(state.showServerStats || state.showServerQuotaInCards) this.startStats();
        }
    };
    //#endregion POLLING

    // ═════════════════════════════════════════════════════════════════
    // #region NETWORK
    // ═════════════════════════════════════════════════════════════════
    const Network = {
        detectApiKeyFromPage() {
            if (typeof apiKey !== 'undefined' && apiKey) return apiKey;
            if (typeof SABnzbdStatus !== 'undefined' && SABnzbdStatus.apikey) return SABnzbdStatus.apikey;
            const scripts = document.querySelectorAll('script');
            for (const script of scripts) {
                const text = script.textContent || '';
                const match = text.match(/var\s+apiKey\s*=\s*["']([a-f0-9]+)["']/i);
                if (match) return match[1];
            }
            return null;
        },

        async getApiKey() {
            if (state.apiKey && /^[a-f0-9]+$/i.test(state.apiKey)) {
                return state.apiKey;
            }
            const detected = Network.detectApiKeyFromPage();
            if (detected && /^[a-f0-9]+$/i.test(detected)) {
                return detected;
            }
            return null;
        },

        isApiAuthError(response, data) {
            if (data && data.error && /apikey|authentication|auth|invalid.*key|not.*authorized/i.test(String(data.error))) return true;
            if (response && (response.status === 403 || response.status === 401)) return true;
            if (data && data.status === false && data.error) return true;
            return false;
        },

        async apiFetchWithAuth(url, options = {}) {
            let key = await Network.getApiKey();
            if (!key) throw new Error('API key not available');

            const separator = url.includes('?') ? '&' : '?';
            const fullUrl = `${url}${separator}apikey=${key}&_=${Date.now()}`;

            const response = await fetch(fullUrl, {
                credentials: 'same-origin',
                headers: { 'Accept': 'application/json', ...options.headers },
                ...options
            });

            let data = null;
            try { data = await response.json(); } catch(e) { data = null; }

            if (Network.isApiAuthError(response, data)) {
                console.warn('[SAB Monitor] API key rejected, attempting recovery...');

                const newKey = await Network.getApiKey();
                if (!newKey) throw new Error('API key not available after recovery attempt');

                const retryUrl = `${url}${separator}apikey=${newKey}&_=${Date.now()}`;
                const retryResponse = await fetch(retryUrl, {
                    credentials: 'same-origin',
                    headers: { 'Accept': 'application/json', ...options.headers },
                    ...options
                });

                let retryData = null;
                try { retryData = await retryResponse.json(); } catch(e) { retryData = null; }

                if (Network.isApiAuthError(retryResponse, retryData)) {
                    throw new Error('API key invalid after recovery attempt');
                }

                return { response: retryResponse, data: retryData };
            }

            return { response, data };
        },

        async fetchQueueData() {
            try {
                const result = await Network.apiFetchWithAuth(CONFIG.API.QUEUE);
                if (result.data && result.data.queue) {
                    state.lastQueueData = result.data;
                }
            } catch (e) {
                console.warn('[SAB Monitor] Unable to fetch queue:', e);
            }
        },

        async fetchBandwidthMax() {
            try {
                const result = await Network.apiFetchWithAuth(CONFIG.API.CONFIG_MISC);
                const data = result.data;
                if (data && data.config && data.config.misc && data.config.misc.bandwidth_max) {
                    const bw = String(data.config.misc.bandwidth_max).trim();
                    const num = parseFloat(bw);
                    if (!isNaN(num)) {
                        if (/K/i.test(bw)) state.bandwidthMax = num / 1024;
                        else if (/G/i.test(bw)) state.bandwidthMax = num * 1024;
                        else state.bandwidthMax = num;
                    }
                }
            } catch (e) {
                console.warn('[SAB Monitor] Unable to fetch bandwidth_max:', e);
            }
        },

        async fetchServerConfig() {
            try {
                const result = await Network.apiFetchWithAuth(CONFIG.API.CONFIG_SERVERS);
                const data = result.data;
                if (data && data.config && Array.isArray(data.config.servers)) {
                    data.config.servers.forEach(s => {
                        const key = s.displayname || s.name || 'Unknown';
                        state.serverConfigMap[key] = {
                            name: s.name || '',
                            host: s.host || '',
                            port: s.port || '',
                            enable: parseInt(s.enable, 10),
                            connections: parseInt(s.connections, 10) || 0,
                            priority: s.priority !== undefined ? parseInt(s.priority, 10) : '?',
                            quota: s.quota || '',
                            usageAtStart: parseInt(s.usage_at_start, 10) || 0
                        };
                    });
                }
            } catch (err) {
                console.error('[SAB Monitor] Error fetching server config:', err);
            }
        },

        async fetchServerStats() {
            try {
                const result = await Network.apiFetchWithAuth(CONFIG.API.SERVER_STATS);
                const data = result.data;
                if (data && data.servers) {
                    state.serverStatsData = data;
                    Render.renderDisabledServers();
                } else {
                    console.warn('[SAB Monitor] fetchServerStats: no data.servers in response');
                }
            } catch (err) {
                if (err.message && err.message.includes('API key invalid')) {
                    console.warn('[SAB Monitor] fetchServerStats: 403 Forbidden — server stats unavailable, panel remains functional');
                } else {
                    console.error('[SAB Monitor] Error server stats:', err);
                }
            }
        }
    };

    //#endregion NETWORK

    // ═════════════════════════════════════════════════════════════════
    // #region CSS
    // ═════════════════════════════════════════════════════════════════
    const CSS_STRING = `
/* ── Base & Panel ── */
#sabside-panel {
  position: fixed;
  background: #121212;
  color: #e0e0e0;
  font: 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 15px rgba(0,0,0,0.35);
  linear-gradient(90deg, rgba(115,115,115,0.5) 3%, rgba(54,163,56,1) 7%, rgba(0,242,255,1) 55%, rgba(238,0,255,1) 100%);
}
#sabside-panel.floating { top: auto; right: auto; resize: none; overflow: visible; }
#sabside-panel.floating .sabside-header { cursor: move; }
#sabside-panel.floating .sabside-content { overflow-y: auto; overflow-x: hidden; }

/* ── Header / Footer / Section headers ── */
.sabside-header, .sabside-footer, .sabside-section-header, .sabside-group-header, .sabside-modal-header {
  display: flex;
  align-items: center;
  user-select: none;
}
.sabside-header, .sabside-modal-header {
  background: #191a1c;
  padding: 10px;
  justify-content: space-between;
}
.sabside-footer {
  background: rgba(18,18,18,0.95);
  backdrop-filter: blur(2px);
  padding: 4px 12px;
  height: 28px;
  box-sizing: border-box;
  flex-shrink: 0;
  justify-content: space-between;
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 20;
}
.sabside-footer-left, .sabside-footer-center, .sabside-footer-right { display: flex; align-items: center; gap: 5px; }

.sabside-footer-center:hover .sabside-version { opacity: 1; }
.sabside-footer-center:hover .sabside-version > a { color: #f0ad4e; }
.sabside-footer-center:hover::before,
.sabside-footer-center:hover::after {
    content: '💛';
    animation: pulse-custom 1.2s ease-in-out infinite;
}
.heart-pulse-animation { display: inline-block; animation: pulse-custom 1.2s ease-in-out infinite; }
@keyframes pulse-custom {
  0% { transform: scale(1); }
  14% { transform: scale(1.080); }
  28% { transform: scale(1); }
  42% { transform: scale(1.2); }
  70% { transform: scale(1); }
  100% { transform: scale(1); }
}

.sabside-version { font-size: 10px; opacity: .5; }
.sabside-title { font-weight: 600; font-size: 13px; }
.sabside-controls { display: flex; align-items: center; gap: 8px; }

/* ── Buttons ── */
.sabside-btn, .sabside-settings-close, .sabside-modal-close {
  cursor: pointer;
  transition: color 0.2s;
  user-select: none;
}
.sabside-btn {
  font-size: 13px;
  color: rgba(255,255,255,0.6);
  line-height: 1;
}
.sabside-btn:hover, .sabside-btn:hover .glyphicon { color: rgba(255,255,255,1); }
.sabside-btn.active, .sabside-btn.active .glyphicon { color: #f0ad4e; }
.sabside-btn .glyphicon, .sabside-footer .glyphicon, .sabside-fullscreen-btn.glyphicon {
  color: rgba(255,255,255,0.85);
}

/* ── Content ── */
.sabside-content { flex: 1; min-height: 0; position: relative; overflow-y: auto; overflow-x: hidden; }
.sabside-loading { text-align: center; padding: 20px; color: #888; }

/* ── Sections ── */
.sabside-section { margin: 5px 0; }
.sabside-section-header {
  padding: 10px;
  background: #191a1c;
  cursor: pointer;
  transition: background 0.2s;section-toggle
}
.sabside-section-header:hover { opacity: 0.8 }
.sabside-section-toggle { font-size: 10px; color: #aaa; width: 24px; text-align: center; }
.sabside-section-title { font-weight: 600; font-size: 12px; color: #c0c0c0; letter-spacing: 0.4px; }
.sabside-section-body { padding: 6px 4px 2px; }

/* ── Toggles ── */
.sabside-toggle-collapsed::after {
  content: ''; display: inline-block; width: 0; height: 0;
  border-top: 5px solid transparent; border-bottom: 5px solid transparent;
  border-left: 7px solid #aaa; margin-left: 2px;
}
.sabside-toggle-expanded::after {
  content: ''; display: inline-block; width: 0; height: 0;
  border-left: 5px solid transparent; border-right: 5px solid transparent;
  border-top: 7px solid #aaa; margin-left: 2px;
}

/* ── Server Groups ── */
.sabside-server-group {
  margin-bottom: 8px;
  border: 1px solid #2a2a2a;
}
.sabside-group-header {
  background: #1f1f1f;
  padding: 8px 10px;
  font: 700 10px/1 sans-serif;
  color: #aaa;
  letter-spacing: 0.6px;
}
.sabside-group-items { padding: 6px; }
.sabside-group-header--disabled {  }
.sabside-group-items--disabled { padding: 4px; }

/* ── Server Items ── */
.sabside-server-item, .sabside-server-grouped {
  background: #161616;
  box-shadow: 1px 1px 3px 1px rgba(12, 12, 12, 0.8);
  margin-bottom: 6px;
  padding: 8px 8px 4px;
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
}
.sabside-server-item:last-child, .sabside-server-grouped:last-child { margin-bottom: 0; }
.sabside-server-item--disabled {
  padding: 6px 10px;
  background: #161616;
}
.sabside-server-item--disabled .sabside-server-header { margin-bottom: 0; }

@keyframes sabside-flash-fade {
  0%, 30% { background-color: rgba(255, 204, 50, 1); }
  100% { background-color: rgba(255, 204, 50, 0); }
}
.sabside-server-flash { animation: sabside-flash-fade 1s ease-out forwards; }

/* ── Server Header & Meta ── */
.sabside-server-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}
.sabside-server-name-left, .sabside-server-meta-right { display: flex; align-items: center; gap: 4px; }
.sabside-server-name-left { flex: 1; min-width: 0; }
.sabside-server-meta-right { flex-shrink: 0; white-space: nowrap; gap: 3px; }

/* ── Server Name ── */
.sabside-server-name {
  font-weight: 600;
  color: #f0f0f0;
  font-size: 12px;
  text-overflow: ellipsis;
  padding-left: 2px;
  cursor: pointer;
}
.sabside-server-name:hover { text-decoration: underline; }
.sabside-server-name--disabled, .sabside-name-null, .sabside-conn-null { color: #a1a1a1 !important; }

/* ── Server Quota ── */
.sabside-server-quota {
    padding-left: 24px;
    color: #9e9e9e;
}
.sabside-server-quota .quota-values {
    font-size: 10px;
    letter-spacing: .2px;
    padding-top: 2px;
}
.sabside-server-quota .quota-values::before {
    content: '▶';
    font-size: 7px;
    position: relative;
    top: -2px;
    padding: 0 5px;
}

/* ── Priority ── */
.sabside-server-priority {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #333335;
  color: #c0c0c0;
  font: 700 9px/1 sans-serif;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}
.sabside-server-priority--disabled { background: #2a2a2c; color: #777; }
.sabside-priority-editable { cursor: pointer; }
.sabside-priority-editable:hover { background: #444446; }
.sabside-priority-input {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #1f1f1f;
  color: #e0e0e0;
  font: 700 9px/1 sans-serif;
  width: 22px;
  height: 18px;
  border: 1px solid #555;
  text-align: center;
  padding: 0;
  flex-shrink: 0;
  -moz-appearance: textfield;
}
.sabside-priority-input::-webkit-outer-spin-button,
.sabside-priority-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }

/* ── Connections, Bullets, Markers ── */
.sabside-server-connections {
  font-family: "SF Mono", Monaco, "Cascadia Code", monospace;
  font-size: 11px;
  color: #888;
  min-width: 46px;
  text-align: right;
  letter-spacing: .2px;
}
.sabside-server-connections--disabled { font-size: 11px; color: #a1a1a1; }
.sabside-server-bullet {
  background: rgb(161, 161, 161);
  border-radius: 50%;
  width: 8px;
  height: 8px;
  margin: 0 0 0 3px;
}
.sabside-server-bullet:not(.sabside-name-null) {
  background: rgb(95, 160, 27);
  box-shadow: 0 0 0 0 rgba(95, 160, 27, 0.7);
  animation: pulse 1.8s ease-out infinite;
}
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(95, 160, 27, 0.7); }
  40% { box-shadow: 0 0 0 5px rgba(95, 160, 27, 0); }
  70% { box-shadow: 0 0 0 0 rgba(95, 160, 27, 0); }
  100% { box-shadow: 0 0 0 0 rgba(95, 160, 27, 0); }
}
@media (prefers-reduced-motion: reduce) { .pulse { animation: none; } }

.sabside-server-marker {
  display: inline-block;
  transform-origin: center;
}

/* ── Speed ── */
.sabside-server-speed {
  font-family: "SF Mono", Monaco, "Cascadia Code", monospace;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  width: 56px;
  text-align: right;
  flex-shrink: 0;
  transition: color 0.4s ease;
}
.sabside-speed-null { color: #a1a1a1 !important; }
.sabside-speed-arrow {
  display: inline-flex;
  margin: 0 4px;
  opacity: 0.7;
}
.sabside-chevron {
  display: inline-block;
  width: 4px;
  height: 4px;
  border-right: 2px solid currentColor;
  border-top: 2px solid currentColor;
  border-radius: 1px;
  transform: rotate(45deg);
  animation: sabside-chevron-breathe 1.7s ease-in-out infinite;
}
.sabside-chevron:nth-child(1) { animation-delay: 0s; }
.sabside-chevron:nth-child(2) { animation-delay: 0.15s; }
.sabside-chevron:nth-child(3) { animation-delay: 0.30s; }
.sabside-speed-arrow--muted,
.sabside-speed-arrow--muted .sabside-chevron {
  animation: none;
  opacity: 0.22;
}
@keyframes sabside-chevron-breathe {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 0.85; }
}

/* ── Speed Bar ── */
.sabside-speed-bar-row {
  display: flex;
  align-items: center;
  gap: 0;
  margin: 2px 0 4px;
  transition: opacity 0.3s ease;
}
.sabside-speed-bar-wrapper { position: relative; flex: 1; height: 6px; overflow: visible; }
.sabside-speed-bar-gradient {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: var(--sabside-gradient);
}
.sabside-speed-bar-mask {
  position: absolute;
  top: 0; right: 0;
  height: 100%;
  background: #1b1b1b;
  transition: width 0.75s cubic-bezier(0.25, 1.8, 0.5, 1);
}
.sabside-speed-bar-mask--null { background: #555; }

/* ── Peak Cursor ── */
.sabside-peak-cursor {
  position: absolute;
  top: -2px;
  transform: translateX(-50%);
  width: 0; height: 0;
  z-index: 3;
  transition: left 0.75s cubic-bezier(0.25, 1.8, 0.5, 1);
  cursor: help;
}
.sabside-peak-cursor::after {
  content: '';
  position: absolute;
  top: 8px; left: 0;
  transform: translateX(-50%);
  width: 0; height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-bottom: 5px solid #ccc;
}
.sabside-peak-cursor::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  transform: translateX(-50%);
  width: 2px; height: 8px;
  background: #ccc;
  border-radius: 1px 1px 0 0;
}
.sabside-peak-tooltip {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  background: #2a2a2c;
  color: #e0e0e0;
  font-size: 9px;
  padding: 2px 5px;
  border-radius: 3px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
  border: 1px solid #444446;
}
.sabside-peak-cursor:hover .sabside-peak-tooltip { opacity: 1; }

/* ── Storage ── */
.sabside-storage-bar-container { display: flex; align-items: center; gap: 4px; padding: 4px 2px; }
.sabside-storage-bar {
  flex: 1;
  height: 14px;
  display: flex;
  overflow: hidden;
  background: #1a1a1c;
  position: relative;
  margin-right: 4px;
}
.sabside-storage-segment {
  height: 100%;
  transition: width 0.6s cubic-bezier(0.25, 1.8, 0.5, 1);
  position: relative;
  cursor: help;
  min-width: 2px;
}
.sabside-storage-occupied { background: #8f2825; border-right: 1px solid rgba(255,255,255,0.15); }
.sabside-storage-remaining { background: #f2b627; border-right: 1px solid rgba(255,255,255,0.15); }
.sabside-storage-free { background: #5fa01b; }
.sabside-storage-okay { font-size: 14px; line-height: 1; color: #69f0ae; display: none; }
.sabside-storage-warning, .sabside-storage-error { font-size: 14px; line-height: 1; display: none; }

.sabside-storage-blink { animation: sabside-storage-blink-fade 1s ease-out infinite; }
@keyframes sabside-storage-blink-fade { 0%, 20% { opacity: 1; } 100% { opacity: 0.3; } }

.sabside-storage-details {
  display: grid;
  grid-template-columns: auto 1fr auto 1fr;
  gap: 2px 6px;
  align-items: baseline;
  font: 11px "SF Mono", Monaco, "Cascadia Code", monospace;
  color: #aaa;
  max-width: 250px;
  margin: 0 auto;
  padding: 6px 4px;
}
.sabside-panel-narrow .sabside-storage-details {
  grid-template-columns: auto auto;
  justify-content: center;
  gap: 2px 10px;
}
.sabside-panel-narrow .sabside-storage-label { text-align: right; justify-self: end; }
.sabside-panel-narrow .sabside-storage-value { text-align: left; justify-self: start; }
.sabside-storage-label { text-align: right; white-space: nowrap; }
.sabside-storage-value { text-align: left; }
.space-occupied { color: #8f2825; }
.space-remaining { color: #f2b627; }
.space-free { color: #2e7d32; }

/* ── Settings ── */
#sabside-view-settings { padding: 8px; }
.sabside-settings-title {
  font-weight: 600;
  font-size: 13px;
  color: #f0f0f0;
  margin-bottom: 12px;
  padding-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.sabside-settings-close { font-size: 14px; color: #777; line-height: 1; }
.sabside-settings-close:hover { color: #e0e0e0; }

.sabside-settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(70px, 1fr));
  gap: 8px 10px;
}
.sabside-settings-cell { display: flex; flex-direction: column; gap: 3px; }
.sabside-settings-cell.full-width { grid-column: 1 / -1; }
.sabside-settings-cell.checkbox-cell label {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 11px;
  color: #c0c0c0;
}
.sabside-settings-cell.checkbox-cell input { margin: 0; flex-shrink: 0; }
.sabside-settings-cell label { opacity: .8; line-height: 1.3; cursor: help; position: relative; }

.sabside-settings-cell > input:not([type="checkbox"]),
.sabside-settings-cell > textarea,
.sabside-settings-cell > select {
  background: #2a2a2c;
  border: none;
  padding: 3px 6px;
  color: #e0e0e0;
  font-family: monospace;
  font-size: 11px;
  box-sizing: border-box;
}
.sabside-settings-cell > input:not([type="checkbox"]) { width: 65px; min-width: 50px; max-width: 100%; }
.sabside-settings-cell > select { width: 70px; min-width: 60px; max-width: 100%; }
.sabside-settings-cell > textarea { width: 100%; height: 80px; resize: vertical; max-width: 250px; }

.sabside-settings-group-label {
  grid-column: 1 / -1;
  font-weight: 700;
  text-transform: uppercase;
  position: relative;
  display: inline-block;
  margin-top: 5px;
  padding-bottom: 3px;
}
.sabside-settings-group-label::before { content: "👇 "; }
.sabside-settings-group-label::after {
  content: "";
  position: absolute;
  left: 0; bottom: 0;
  width: 60%;
}

#sabside-settings-api-key {
    width: 100%;
    max-width: 250px;
    margin-bottom: 5px;
}

.sabside-settings-actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  max-width: 250px;
}
.sabside-settings-actions button {
  flex: 1;
  border: none;
  padding: 8px;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s;
  font-weight: 600;
}
.sabside-settings-actions button:first-child { background: #0288d1; color: #fff; }
.sabside-settings-actions button:first-child:hover { background: #0277bd; }
.sabside-settings-actions button:last-child { background: #333335; color: #e0e0e0; }
.sabside-settings-actions button:last-child:hover { background: #444446; }

#sabside-speed-bar-color-preview {
  width: 100%;
  height: 6px;
  margin-top: 6px;
  transition: background 0.3s ease;
  max-width: 250px;
}

/* ── States ── */
.sabside-state-pause { color: #f0ad4e; }
.sabside-state-wait { color: #888; }
.sabside-state-active { color: #5fa01b; }
.sabside-state-refresh { color: #888; transition: color 0.15s ease; }
#sabside-footer-side-state.sabside-refresh-pulse { color: #5fa01b; }
.sabside-refresh-pulse { animation: sabside-refresh-spin 0.4s ease-in-out; }
@keyframes sabside-refresh-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

/* ── Resize Handles (base + directions) ── */
.sabside-resize-handle {
  position: absolute;
  z-index: 30;
  transition: background 0.15s;
}
.sabside-resize-handle:hover { background: rgba(100,180,255,0.3); }
.sabside-resize-handle.n, .sabside-resize-handle.s { left: 10px; right: 10px; height: 6px; cursor: ns-resize; }
.sabside-resize-handle.w, .sabside-resize-handle.e { top: 10px; bottom: 10px; width: 6px; cursor: ew-resize; }
.sabside-resize-handle.n:hover, .sabside-resize-handle.s:hover,
.sabside-resize-handle.w:hover, .sabside-resize-handle.e:hover { background: rgba(100,180,255,0.2); }

.sabside-resize-handle.nw, .sabside-resize-handle.ne,
.sabside-resize-handle.sw, .sabside-resize-handle.se { width: 10px; height: 10px; }
.sabside-resize-handle.nw { top: 0; left: 0; cursor: nwse-resize; }
.sabside-resize-handle.n { top: 0; }
.sabside-resize-handle.ne { top: 0; right: 0; cursor: nesw-resize; }
.sabside-resize-handle.w { left: 0; }
.sabside-resize-handle.e { right: 0; }
.sabside-resize-handle.sw { bottom: 0; left: 0; cursor: nesw-resize; }
.sabside-resize-handle.s { bottom: 0; }
.sabside-resize-handle.se { bottom: 0; right: 0; cursor: nwse-resize; }

/* ── Fullscreen Button ── */
.sabside-fullscreen-btn {
  position: fixed;
  right: 0; top: 50%;
  transform: translateY(-50%);
  z-index: 99999;
  padding: 14px 20px;
  background: #2a2a2c;
  color: #fff;
  border-radius: 4px 0 0 4px;
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  opacity: 0.7;
  transition: opacity 0.2s;
}
.sabside-fullscreen-btn:hover { opacity: 1; }

/* ── Toast ── */
.sabside-toast-container {
  position: fixed;
  bottom: 20px; right: 20px;
  z-index: 100000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: none;
}
.sabside-toast {
  padding: 10px 16px;
  font: 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  box-shadow: 0 4px 12px rgba(0,0,0,0.35);
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
  pointer-events: auto;
  max-width: 280px;
  word-break: break-word;
  color: #fff;
}
.sabside-toast--success { background: #5fa01b; }
.sabside-toast--error { background: #8f2825; }
.sabside-toast.is-visible { opacity: 1; transform: translateY(0); }

/* ── Modal ── */
.sabside-modal-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.55);
  z-index: 100001;
  display: none;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(2px);
}
.sabside-modal {
  background: #1f1f1f;
  box-shadow: 0 8px 32px rgba(0,0,0,0.45);
  max-width: 420px;
  width: 90%;
  animation: sabside-modal-in 0.2s ease-out;
}
.sabside-modal.is-closing {
  animation: sabside-modal-out 0.2s ease-in forwards;
}
@keyframes sabside-modal-in {
  from { opacity: 0; transform: translateY(-16px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes sabside-modal-out {
  from { opacity: 1; transform: translateY(0) scale(1); }
  to { opacity: 0; transform: translateY(-16px) scale(0.97); }
}
.sabside-modal-header {  }
.sabside-modal-title { font-weight: 600; font-size: 13px; color: #f0f0f0; }
.sabside-modal-close { font-size: 18px; color: #888; line-height: 1; }
.sabside-modal-close:hover { color: #e0e0e0; }
.sabside-modal-body {
  padding: 14px 16px;
  font-size: 12px;
  line-height: 1.5;
  color: #c0c0c0;
  max-height: 60vh;
  overflow-y: auto;
  white-space: pre-line;
}
.sabside-modal-footer {
  padding: 10px 16px;
  text-align: right;
}
.sabside-modal-btn {
  background: #0288d1;
  color: #fff;
  border: none;
  padding: 6px 18px;
  font-size: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;
}
.sabside-modal-btn:hover { background: #0277bd; }

/* ── Label Help ── */
.sabside-label-help { cursor: help; color: #e0e0e0; transition: color 0.15s ease; }
.sabside-label-help:hover { color: #4fc3f7; }

/* ═════════════════════════════════════════════════════════════════
   HINT OVERRIDES
   ═════════════════════════════════════════════════════════════════ */
#sabside-panel [class*="hint--"][aria-label]::after {
  text-align: left;
  line-height: 1.4;
  font-family: monospace;
  font-size: 12px;
  font-weight: 400;
  background: #2a2a2c;
  color: #e0e0e0;
  border: 1px solid #444446;
  border-top-width: 2px;
  border-bottom-width: 2px;
}
#sabside-panel [class*="hint--"]:not([class*="hint--fit"])[aria-label]::after {
  white-space: pre-line;
}
#sabside-panel [class*="hint--"][class*="hint--fit"][aria-label]::after {
  width: auto;
  min-width: max-content;
  max-width: 280px;
  white-space: normal;
}
  `;

    //#endregion CSS

    // ═════════════════════════════════════════════════════════════════
    // #region TEMPLATE
    // ═════════════════════════════════════════════════════════════════
    const TEMPLATE = {
        html: `<div class="sabside-header">
    <span class="sabside-title">💛 SABside</span>
    <span class="sabside-controls">
        <span class="hint--bottom-left hint--medium sabside-btn" id="sabside-btn-refresh" aria-label="Force refresh of stats &amp; storage" role="tooltip"><span class="glyphicon glyphicon-refresh"></span></span>
        <span class="hint--bottom-left hint--fit sabside-btn" id="sabside-btn-pause" aria-label="Suspend API poll/fecth" role="tooltip"><span class="glyphicon glyphicon-pause"></span></span>
        <span class="hint--bottom-left hint--fit sabside-btn" id="sabside-btn-hide" aria-label="Minimize SABside" role="tooltip"><span class="glyphicon glyphicon-log-out"></span></span>
        <span class="hint--bottom-left hint--fit sabside-btn" id="sabside-btn-gear" aria-label="SABside settings" role="tooltip"><span class="glyphicon glyphicon-wrench"></span></span>
        <span class="hint--bottom-left hint--fit sabside-btn" id="sabside-btn-servers-settings" aria-label="Servers settings" role="tooltip"><a href="/config/server"><span class="glyphicon glyphicon-cog"></span></a></span>
    </span>
</div>
<div class="sabside-content" id="sabside-content">
    <div id="sabside-view-main">
        <!-- Storage Section -->
        <div class="sabside-section" id="sabside-section-storage">
            <div class="sabside-section-header" id="sabside-header-storage">
                <span class="sabside-section-toggle"></span>
                <span class="sabside-section-title">💾 Storage infos</span>
            </div>
            <div class="sabside-section-body" id="sabside-body-storage">
                <div class="sabside-storage-bar-container">
                    <div class="sabside-storage-bar" id="sabside-storage-bar">
                        <div class="sabside-storage-segment sabside-storage-occupied" id="sabside-storage-occupied"></div>
                        <div class="sabside-storage-segment sabside-storage-remaining" id="sabside-storage-remaining"></div>
                        <div class="sabside-storage-segment sabside-storage-free" id="sabside-storage-free"></div>
                    </div>
                    <span class="hint--bottom-left hint--medium sabside-storage-okay" id="sabside-storage-okay" aria-label="Storage available under the threshold" role="tooltip"><span class="glyphicon glyphicon-ok"></span></span>
                    <span class="hint--bottom-left hint--medium sabside-storage-warning" id="sabside-storage-warning-threshold" aria-label="Your storage threshold is exceeded" role="tooltip">⚠️</span>
                    <span class="hint--bottom-left hint--medium sabside-storage-warning" id="sabside-storage-warning-insufficient" aria-label="Insufficient effective storage to finalize queued operations" role="tooltip"><span class="sabside-storage-blink-target">⚠️</span></span>
                    <span class="hint--bottom-left hint--medium sabside-storage-error" id="sabside-storage-error-stopped" aria-label="Storage full: all operations have been forcibly suspended" role="tooltip"><span class="sabside-storage-blink-target">❌</span></span>
                </div>
                <div class="sabside-storage-details" id="sabside-storage-details"></div>
            </div>
        </div>
        <!-- Enabled Servers Section -->
        <div class="sabside-section" id="sabside-section-servers">
            <div class="sabside-section-header" id="sabside-header-servers">
                <span class="sabside-section-toggle"></span>
                <span class="sabside-section-title">🟢 Enabled servers</span>
            </div>
            <div class="sabside-section-body" id="sabside-body-servers">
                <div class="sabside-loading">Loading...</div>
            </div>
        </div>
        <!-- Disabled Servers Section -->
        <div class="sabside-section" id="sabside-section-disabled">
            <div class="sabside-section-header" id="sabside-header-disabled">
                <span class="sabside-section-toggle"></span>
                <span class="sabside-section-title">🔴 Disabled servers</span>
            </div>
            <div class="sabside-section-body" id="sabside-body-disabled" style="display:block;">
                <div class="sabside-loading">Loading...</div>
            </div>
        </div>
    </div>
    <div id="sabside-view-settings" style="display:none;">
        <div class="sabside-settings-title">
            <span>Settings</span>
            <span class="hint--bottom-left hint--fit sabside-settings-close" id="sabside-btn-close" aria-label="Cancel" role="tooltip">✕</span>
        </div>
            <div class="sabside-settings-grid">
                <div class="sabside-settings-cell full-width">
                    <label for="sabside-settings-api-key" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_API_KEY}}">SABnzbd API key</label>
                    <input type="text" id="sabside-settings-api-key" value="{{API_KEY}}" placeholder="Needed">
                </div>
                <div class="sabside-settings-cell checkbox-cell full-width">
                    <label>
                        <input type="checkbox" id="sabside-settings-auto-group" {{CHECKED_AUTO_GROUP}}>
                        <span class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_AUTO_GROUP}}">Panel servers auto-grouping</span>
                    </label>
                </div>
                <div class="sabside-settings-cell checkbox-cell full-width">
                    <label>
                        <input type="checkbox" id="sabside-settings-show-server-stats" {{CHECKED_SERVER_STATS}}>
                        <span class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_SHOW_SERVER_STATS}}">Load and display server quota/stats</span>
                    </label>
                </div>
                <div class="sabside-settings-cell checkbox-cell full-width">
                    <label>
                        <input type="checkbox" id="sabside-settings-show-server-quota" {{CHECKED_SERVER_QUOTA}}>
                        <span class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_SHOW_SERVER_QUOTA}}">Display server quota also on cards</span>
                    </label>
                </div>
                <div class="sabside-settings-cell checkbox-cell full-width">
                    <label>
                        <input type="checkbox" id="sabside-settings-invert-quota" {{CHECKED_INVERT_QUOTA}}>
                        <span class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_INVERT_QUOTA}}">Show remaining quota instead of used</span>
                    </label>
                </div>
                <div class="sabside-settings-group-label">Poll / Fetch intervals</div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-delay" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_POLLING}}">Storage & Speeds</label>
                    <input type="number" id="sabside-settings-delay" min="500" max="30000" step="100" value="{{POLLING_INTERVAL}}">
                </div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-stats-delay" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_STATS_POLLING}}">Servers stats</label>
                    <input type="number" id="sabside-settings-stats-delay" min="1" max="3600" step="1" value="{{STATS_POLLING_INTERVAL}}">
                </div>
                <div class="sabside-settings-group-label">Storage</div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-storage-alert" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_STORAGE_ALERT}}">Alert threshold</label>
                    <input type="number" id="sabside-settings-storage-alert" min="5" max="100" step="1" value="{{STORAGE_ALERT_THRESHOLD}}">
                </div>
                <div class="sabside-settings-group-label">Speed values and bars</div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-ignore-threshold" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_IGNORE_THRESHOLD}}">Ignore threshold</label>
                    <input type="text" id="sabside-settings-ignore-threshold" value="{{IGNORE_THRESHOLD}}">
                </div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-peak-freeze" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_PEAK_FREEZE}}">Peak freeze</label>
                    <input type="number" id="sabside-settings-peak-freeze" min="-1" step="1" value="{{PEAK_CURSOR_FREEZE}}">
                </div>
                <div class="sabside-settings-cell full-width">
                    <label for="sabside-settings-speed-bar-color" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_SPEED_BAR_COLOR}}">Speed bar color</label>
                    <textarea id="sabside-settings-speed-bar-color" rows="2" placeholder="linear-gradient(90deg,rgba(0, 0, 0, 0) 0%, rgba(75, 138, 39, 1) 25%, rgba(87, 144, 39, 1) 65%, rgba(174, 186, 35, 1) 100%)"></textarea>
                    <div id="sabside-speed-bar-color-preview"></div>
                </div>
                <div class="sabside-settings-group-label">High speed marker</div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-hs-character" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_HS_CHARACTER}}">Marker</label>
                    <input type="text" id="sabside-settings-hs-character" value="{{HIGH_SPEED_MARKER_CHARACTER}}" maxlength="10" placeholder="Optional">
                </div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-hs-threshold" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_HS_THRESHOLD}}">Min. speed</label>
                    <input type="text" id="sabside-settings-hs-threshold" value="{{HIGH_SPEED_MARKER_THRESHOLD}}">
                </div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-hs-delay" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_HS_DELAY}}">Delay</label>
                    <input type="number" id="sabside-settings-hs-delay" min="-1" step="1" value="{{HIGH_SPEED_MARKER_DELAY}}">
                </div>
                <div class="sabside-settings-group-label">Low speed marker</div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-ls-character" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_LS_CHARACTER}}">Marker</label>
                    <input type="text" id="sabside-settings-ls-character" value="{{LOW_SPEED_MARKER_CHARACTER}}" maxlength="10" placeholder="Optional">
                </div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-ls-threshold" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_LS_THRESHOLD}}">Max. speed</label>
                    <input type="text" id="sabside-settings-ls-threshold" value="{{LOW_SPEED_MARKER_THRESHOLD}}">
                </div>
                <div class="sabside-settings-cell">
                    <label for="sabside-settings-ls-delay" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_LS_DELAY}}">Delay</label>
                    <input type="number" id="sabside-settings-ls-delay" min="-1" step="1" value="{{LOW_SPEED_MARKER_DELAY}}">
                </div>
                <div class="sabside-settings-group-label">Excluded servers</div>
                <div class="sabside-settings-cell full-width">
                    <label for="sabside-settings-excluded-servers" class="sabside-label-help" title="Click to learn about this" data-help="{{HELP_EXCLUDED_SERVERS}}">Name contains</label>
                    <input type="text" id="sabside-settings-excluded-servers" value="{{EXCLUDED_SERVER_NAMES}}" placeholder="Optional">
                </div>
            </div>
        <div class="sabside-settings-actions">
            <button id="sabside-btn-save">Save</button>
            <button id="sabside-btn-cancel">Cancel</button>
        </div>
    </div>
    <div class="sabside-footer">
        <div class="sabside-footer-left">
            <span class="hint--top-right hint--fit sabside-footer-tooltip" aria-label="SABnzbd state" role="tooltip">
                <span class="glyphicon glyphicon-tasks sabside-footer-icon-base"></span>
            </span>
            »
            <span class="hint--top-right hint--fit sabside-footer-tooltip" id="sabside-footer-sab-state-wrapper" aria-label="" role="tooltip">
                <span id="sabside-footer-sab-state" class="sabside-footer-icon-state"></span>
            </span>
        </div>
        <div class="sabside-footer-center">
            <span class="hint--top hint--fit sabside-footer-tooltip" aria-label="More about SABside (GitHub)" role="tooltip">
                <span class="sabside-version"><a href="https://github.com/BigHeartLikeThat/SABside">{{SABSIDE_VERSION}}</a></span>
            </span>
        </div>
        <div class="sabside-footer-right">
            <span class="hint--top-left hint--fit sabside-footer-tooltip" aria-label="SABside state" role="tooltip">
                <span class="glyphicon glyphicon-signal sabside-footer-icon-base"></span>
            </span>
            »
            <span class="hint--top-left hint--fit sabside-footer-tooltip" id="sabside-footer-side-state-wrapper" aria-label="" role="tooltip">
                <span id="sabside-footer-side-state" class="sabside-footer-icon-state"></span>
            </span>
        </div>
    </div>
</div>
<!-- Modal -->
<div class="sabside-modal-overlay" id="sabside-modal-overlay" style="display:none;">
    <div class="sabside-modal">
        <div class="sabside-modal-header">
            <span class="sabside-modal-title" id="sabside-modal-title"></span>
            <span class="sabside-modal-close" id="sabside-modal-close">×</span>
        </div>
        <div class="sabside-modal-body" id="sabside-modal-body"></div>
        <div class="sabside-modal-footer">
            <button class="sabside-modal-btn" id="sabside-modal-ok">OK</button>
        </div>
    </div>
</div>
`,

        injectValues(html) {
            const esc = Helpers.escapeHtml;
            const values = {
                'API_KEY': esc(state.apiKey),
                'POLLING_INTERVAL': esc(state.pollingInterval),
                'STATS_POLLING_INTERVAL': esc(state.statsPollingInterval),
                'CHECKED_AUTO_GROUP': state.autoGroupServers ? 'checked' : '',
                'CHECKED_SERVER_STATS': state.showServerStats ? 'checked' : '',
                'CHECKED_SERVER_QUOTA': state.showServerQuotaInCards ? 'checked' : '',
                'CHECKED_INVERT_QUOTA': state.invertServerQuotaDisplay ? 'checked' : '',
                'HELP_SHOW_SERVER_QUOTA': MODALS.showServerQuota,
                'HELP_INVERT_QUOTA': MODALS.invertServerQuota,
                'STORAGE_ALERT_THRESHOLD': esc(state.storageAlertThreshold),
                'IGNORE_THRESHOLD': esc(Helpers.formatIgnoreThreshold(state.ignoreThreshold)),
                'PEAK_CURSOR_FREEZE': esc(state.peakCursorFreeze),
                'HIGH_SPEED_MARKER_CHARACTER': esc(state.highSpeedMarkerCharacter),
                'HIGH_SPEED_MARKER_THRESHOLD': esc(state.highSpeedMarkerThreshold + 'M'),
                'HIGH_SPEED_MARKER_DELAY': esc(state.highSpeedMarkerDelay),
                'LOW_SPEED_MARKER_CHARACTER': esc(state.lowSpeedMarkerCharacter),
                'LOW_SPEED_MARKER_THRESHOLD': esc(state.lowSpeedMarkerThreshold + 'M'),
                'LOW_SPEED_MARKER_DELAY': esc(state.lowSpeedMarkerDelay),
                'EXCLUDED_SERVER_NAMES': esc(state.excludedServerNames),
                'HELP_EXCLUDED_SERVERS': MODALS.excludedServers,
                'HELP_API_KEY': MODALS.apiKey,
                'HELP_AUTO_GROUP': MODALS.autoGroup,
                'HELP_POLLING': MODALS.pollingInterval,
                'HELP_STATS_POLLING': MODALS.statsPollingInterval,
                'HELP_STORAGE_ALERT': MODALS.storageAlert,
                'HELP_IGNORE_THRESHOLD': MODALS.ignoreThreshold,
                'HELP_PEAK_FREEZE': MODALS.peakFreeze,
                'HELP_SPEED_BAR_COLOR': MODALS.speedBarColor,
                'HELP_HS_CHARACTER': MODALS.hsCharacter,
                'HELP_HS_THRESHOLD': MODALS.hsThreshold,
                'HELP_HS_DELAY': MODALS.hsDelay,
                'HELP_LS_CHARACTER': MODALS.lsCharacter,
                'HELP_LS_THRESHOLD': MODALS.lsThreshold,
                'HELP_LS_DELAY': MODALS.lsDelay,
                'HELP_SHOW_SERVER_STATS': MODALS.showServerStats,
                'SABSIDE_VERSION': CONFIG.SABSIDE_VERSION
            };
            return html.replace(/{{(\w+)}}/g, (match, key) => {
                return values[key] !== undefined ? values[key] : match;
            });
        }
    };

    //#endregion TEMPLATE

    // ═════════════════════════════════════════════════════════════════
    // #region TEMPLATE ENGINE
    // ═════════════════════════════════════════════════════════════════
    const TemplateEngine = {
        html(strings, ...values) {
            return strings.reduce((acc, str, i) => {
                const val = values[i];
                if (val === undefined || val === null) return acc + str;
                if (typeof val === 'number') return acc + str + val;
                if (val && val.__safe) return acc + str + val.toString();
                return acc + str + Helpers.escapeHtml(String(val));
            }, '');
        },
        raw(str) {
            return { __safe: true, toString: () => str };
        }
    };

    //#endregion TEMPLATE ENGINE

    // ═════════════════════════════════════════════════════════════════
    // #region PRESENTERS
    // ═════════════════════════════════════════════════════════════════
    const ServerPresenter = {
        present(srv) {
            const name = srv.servername || 'Unknown';
            const displayName = srv._subName || name;
            const speed = srv.serverbps !== undefined ? srv.serverbps : '0';
            const config = state.serverConfigMap[name];
            const hostPort = (config && config.host) ? `${config.host}${config.port ? ':' + config.port : ''}` : '';

            let nameTooltipText = name;
            if (hostPort) nameTooltipText = '» ' + name + '\n' + hostPort;
            if (state.showServerStats) {
                const statsTooltip = Render.getServerStatsTooltip(name);
                nameTooltipText += '\n---------------------\n' + statsTooltip;
            }
            const nameTooltipAttr = Helpers.escapeHtml(nameTooltipText).replace(/\n/g, '&#10;');

            const isActive = srv.serveractive === true || srv.serveractive === 1;
            const hasError = srv.servererror && String(srv.servererror).trim() !== '';
            const speedM = Helpers.parseSpeedMbps(speed);
            const isNull = !hasError && (!isActive || speedM < state.ignoreThreshold);

            const maskPct = state.bandwidthMax > 0 ? Math.max(0, Math.min((1 - speedM / state.bandwidthMax) * 100, 100)) : 100;
            const showHsMarker = !isNull && Render.updateHighSpeedState(name, speedM);
            const lsActive = Render.updateLowSpeedState(name, speedM);
            const showLsMarker = !isNull && lsActive;
            const peakValue = Render.updatePeak(name, speedM, state.isUserPaused || state.appPaused);
            const peakDuration = Number(state.peakCursorFreeze) || 0;
            const showPeak = peakDuration !== 0 && peakValue > state.ignoreThreshold;
            const peakPct = state.bandwidthMax > 0 ? Math.min((peakValue / state.bandwidthMax) * 100, 100) : 0;

            const totalConn = srv.servertotalconn !== undefined ? srv.servertotalconn : (config ? config.connections : 0);
            const realActiveConn = Array.isArray(srv.serverconnections) ? srv.serverconnections.length : 0;
            const activeConn = isActive ? realActiveConn : 0;

            const priority = srv.serverpriority !== undefined ? srv.serverpriority : '?';
            const isEditablePriority = priority !== '?' && priority !== undefined && priority !== null;

            let bulletColor;
            if (hasError) bulletColor = '#c62828';
            else if (!isActive || speedM < state.ignoreThreshold) bulletColor = '#bbb';
            else bulletColor = '#5fa01b';

            let quotaDisplayText = null;
            if(state.showServerQuotaInCards){
                const quota = Render.getServerQuotaData(name);
                if(quota){
                    quotaDisplayText = state.invertServerQuotaDisplay
                        ? `${quota.formattedRemaining} ✦ ${quota.remainingPct} %`
                        : `${quota.formattedUsed} ✦ ${quota.usedPct} %`;
                    // quota.formattedTotal
                }
            }

            return {
                name, displayName, speed, speedM, isActive, hasError, isNull,
                nameTooltipAttr, hostPort,
                maskPct, showHsMarker, showLsMarker, peakValue, showPeak, peakPct,
                totalConn, activeConn, realActiveConn,
                priority, isEditablePriority,
                bulletColor,
                quotaDisplayText,
                isFlashed: !!state.flashedServers[name],
                isGrouped: !!srv._subName,
                highSpeedMarker: showHsMarker ? state.highSpeedMarkerCharacter : '',
                lowSpeedMarker: showLsMarker ? state.lowSpeedMarkerCharacter : '',
            };
        }
    };

    const DisabledServerPresenter = {
        present(srv) {
            const name = srv.servername || 'Unknown';
            const priority = srv.serverpriority !== undefined ? srv.serverpriority : '?';
            const totalConn = srv.servertotalconn !== undefined ? srv.servertotalconn : 0;
            const hostPort = (srv.host) ? `${srv.host}${srv.port ? ':' + srv.port : ''}` : '';

            let nameTooltipText = name;
            if (hostPort) nameTooltipText = '» ' + name + '\n' + hostPort;
            if (state.showServerStats) {
                const statsTooltip = Render.getServerStatsTooltip(name);
                nameTooltipText += '\n---------------------\n' + statsTooltip;
            }
            const nameTooltipAttr = Helpers.escapeHtml(nameTooltipText).replace(/\n/g, '&#10;');
            const isEditablePriority = priority !== '?' && priority !== undefined && priority !== null;

            return {
                name, priority, totalConn, hostPort, nameTooltipAttr, isEditablePriority,
                isFlashed: !!state.flashedServers[name],
            };
        }
    };

    const StoragePresenter = {
        present(data) {
            const status = data && data.status ? data.status : {};
            const diskspace1 = parseFloat(status.diskspace1) || 0;
            const diskspacetotal1 = parseFloat(status.diskspacetotal1) || 0;

            const queueDataLeftStr = Helpers.extractQueueDataLeft();
            let queueDataLeft = Helpers.parseSizeToGB(queueDataLeftStr);

            let downloadingTotalSize = 0;
            if (state.lastQueueData && state.lastQueueData.queue && Array.isArray(state.lastQueueData.queue.slots)) {
                state.lastQueueData.queue.slots.forEach(slot => {
                    if (slot.status === 'Downloading') {
                        const sizeMB = parseFloat(slot.mb) || 0;
                        downloadingTotalSize += sizeMB / 1024;
                    }
                });
            }
            queueDataLeft += downloadingTotalSize;

            const occupied = Math.max(0, diskspacetotal1 - diskspace1);
            const free = Math.max(0, diskspace1);
            const remaining = Math.max(0, queueDataLeft);
            const total = diskspacetotal1 > 0 ? diskspacetotal1 : (occupied + remaining + free) || 1;

            let occupiedPct = total > 0 ? (occupied / total) * 100 : 0;
            let remainingPct = total > 0 ? (remaining / total) * 100 : 0;
            let freePct = total > 0 ? (free / total) * 100 : 0;

            if (occupiedPct + remainingPct > 100) {
                remainingPct = Math.max(0, 100 - occupiedPct);
                freePct = 0;
            }

            const sum = occupiedPct + remainingPct + freePct;
            if (sum > 0 && Math.abs(sum - 100) > 0.1) {
                const factor = 100 / sum;
                occupiedPct *= factor;
                remainingPct *= factor;
                freePct *= factor;
            }

            const freeRatio = total > 0 ? (free / total) : 0;
            const alertRatio = state.storageAlertThreshold / 100;
            const isForcedPause = state.pauseForced === "1";
            const isInsufficient = !isForcedPause && remaining >= free;
            const isThresholdExceeded = !isForcedPause && !isInsufficient && freeRatio < alertRatio;

            return {
                occupiedPct, remainingPct, freePct,
                occupied, remaining, free, total: diskspacetotal1,
                isForcedPause, isInsufficient, isThresholdExceeded,
                formatted: {
                    occupied: Helpers.formatSizeGB(occupied),
                    remaining: Helpers.formatSizeGB(remaining),
                    free: Helpers.formatSizeGB(free),
                    total: Helpers.formatSizeGB(diskspacetotal1),
                }
            };
        }
    };

    //#endregion PRESENTERS

    // ═════════════════════════════════════════════════════════════════
    // #region TEMPLATES
    // ═════════════════════════════════════════════════════════════════
    const Templates = {

        storageDetails(p) {
            const { html, raw } = TemplateEngine;
            const queueLabel = p.total > 0
                ? html`<span class="hint--bottom-left hint--medium sabside-storage-label" aria-label="Remaining to fetch online + Local RAR extract projection for active NZBs" role="tooltip">Queued:</span>`
                : html`<span class="sabside-storage-label"></span>`;
            const queueValue = p.total > 0
                ? html`<span class="sabside-storage-value space-remaining" style="color:#f0ad4e">${p.formatted.remaining}</span>`
                : html`<span class="sabside-storage-value"></span>`;

            return html`
                <span class="sabside-storage-label">Occupied:</span>
                <span class="sabside-storage-value space-occupied" style="color:#e48683">${p.formatted.occupied}</span>
                ${raw(queueLabel)}${raw(queueValue)}
                <span class="sabside-storage-label">Total:</span>
                <span class="sabside-storage-value space-total">${p.formatted.total}</span>
                <span class="sabside-storage-label">Free:</span>
                <span class="sabside-storage-value space-free" style="color:#2e7d32">${p.formatted.free}</span>
            `;
        }
    };

    //#endregion TEMPLATES

    // ═════════════════════════════════════════════════════════════════
    // #region BASE SERVER VIEW
    // ═════════════════════════════════════════════════════════════════
    const BaseServerView = {
        _ensureFinalizer() {
            if (this._finalizer) return;
            const self = this;
            this._finalizer = new FinalizationRegistry((key) => {
                if (self._map && self._map.has(key)) {
                    self._map.delete(key);
                }
            });
        },

        update(container, structuredBlocks) {
            this._ensureFinalizer();
            const newKeys = new Set();
            const standaloneKeys = new Set();
            const groupedKeys = new Set();

            structuredBlocks.forEach(block => {
                if (block.type === 'standalone') {
                    standaloneKeys.add(block.presented.name);
                    newKeys.add(block.presented.name);
                } else {
                    newKeys.add(`group:${block.groupName}`);
                    block.servers.forEach(s => {
                        groupedKeys.add(s.presented.name);
                        newKeys.add(s.presented.name);
                    });
                }
            });

            for (const [key, node] of this._map) {
                if (!node.isConnected) {
                    this._map.delete(key);
                    this._prevData.delete(node);
                    continue;
                }
                if (groupedKeys.has(key) && !node.closest('.sabside-server-group')) {
                    node.remove();
                    this._map.delete(key);
                    this._prevData.delete(node);
                } else if (standaloneKeys.has(key) && node.closest('.sabside-server-group')) {
                    node.remove();
                    this._map.delete(key);
                    this._prevData.delete(node);
                }
            }

            if (!this._map.size && container.innerHTML.includes('Loading')) {
                container.innerHTML = '';
            }

            structuredBlocks.forEach(block => {
                if (block.type === 'standalone') {
                    const key = block.presented.name;
                    let node = this._map.get(key);
                    if (node && node.parentNode !== container) {
                        node.remove();
                        this._prevData.delete(node);
                        this._map.delete(key);
                        node = null;
                    }
                    if (!node) {
                        node = this._createNode(block.presented);
                        this._attachListeners(node);
                        container.appendChild(node);
                        this._map.set(key, node);
                        this._finalizer.register(node, key);
                    } else {
                        this._patchNode(node, block.presented);
                    }
                } else {
                    const groupKey = `group:${block.groupName}`;
                    newKeys.add(groupKey);
                    let groupNode = this._map.get(groupKey);
                    if (groupNode && groupNode.parentNode !== container) {
                        groupNode.remove();
                        this._prevData.delete(groupNode);
                        this._map.delete(groupKey);
                        groupNode = null;
                    }
                    if (!groupNode) {
                        groupNode = this._createGroupNode(block.groupName);
                        container.appendChild(groupNode);
                        this._map.set(groupKey, groupNode);
                        this._finalizer.register(groupNode, groupKey);
                    }
                    const itemsContainer = groupNode.querySelector('.sabside-group-items');
                    const itemKeys = new Set();
                    block.servers.forEach(s => {
                        const itemKey = s.presented.name;
                        itemKeys.add(itemKey);
                        let itemNode = this._map.get(itemKey);
                        if (itemNode && !itemsContainer.contains(itemNode)) {
                            itemNode.remove();
                            this._prevData.delete(itemNode);
                            this._map.delete(itemKey);
                            itemNode = null;
                        }
                        if (!itemNode) {
                            itemNode = this._createNode(s.presented, true);
                            this._attachListeners(itemNode);
                            itemsContainer.appendChild(itemNode);
                            this._map.set(itemKey, itemNode);
                            this._finalizer.register(itemNode, itemKey);
                        } else {
                            this._patchNode(itemNode, s.presented, true);
                        }
                    });
                    Array.from(itemsContainer.children).forEach(child => {
                        const childName = child.dataset.serverName;
                        if (childName && !itemKeys.has(childName)) {
                            child.remove();
                            this._map.delete(childName);
                            this._prevData.delete(child);
                        }
                    });
                }
            });

            Array.from(container.children).forEach(child => {
                let childKey = child.dataset.serverName;
                if (!childKey && child.classList.contains('sabside-server-group')) {
                    const header = child.querySelector('.sabside-group-header');
                    if (header) childKey = `group:${header.textContent}`;
                }
                if (childKey && !newKeys.has(childKey)) {
                    child.remove();
                    this._map.delete(childKey);
                    this._prevData.delete(child);
                }
            });

            for (const [key, node] of this._map) {
                if (!node.isConnected || !document.body.contains(node)) {
                    this._map.delete(key);
                    this._prevData.delete(node);
                }
            }

            const zombieSelector = this._isDisabledView
                ? '.sabside-server-item--disabled, .sabside-server-grouped'
                : '.sabside-server-item, .sabside-server-grouped';
            container.querySelectorAll(zombieSelector).forEach(node => {
                const name = node.dataset.serverName;
                if (name && this._map.get(name) !== node) {
                    node.remove();
                }
            });
            container.querySelectorAll('.sabside-server-group').forEach(node => {
                const header = node.querySelector('.sabside-group-header');
                const key = header ? `group:${header.textContent}` : null;
                if (key && this._map.get(key) !== node) {
                    node.remove();
                }
            });

            let prevNode = null;
            structuredBlocks.forEach(block => {
                if (block.type === 'standalone') {
                    const node = this._map.get(block.presented.name);
                    if (node && node.parentNode === container) {
                        const expectedNext = prevNode ? prevNode.nextElementSibling : container.firstElementChild;
                        const alreadyInPlace = (node === expectedNext) || (expectedNext === null && node === container.lastElementChild);
                        if (!alreadyInPlace) {
                            container.insertBefore(node, expectedNext);
                        }
                        prevNode = node;
                    }
                } else {
                    const groupKey = `group:${block.groupName}`;
                    const groupNode = this._map.get(groupKey);
                    if (groupNode && groupNode.parentNode === container) {
                        const expectedNext = prevNode ? prevNode.nextElementSibling : container.firstElementChild;
                        const alreadyInPlace = (groupNode === expectedNext) || (expectedNext === null && groupNode === container.lastElementChild);
                        if (!alreadyInPlace) {
                            container.insertBefore(groupNode, expectedNext);
                        }
                        prevNode = groupNode;
                        const itemsContainer = groupNode.querySelector('.sabside-group-items');
                        if (itemsContainer) {
                            let prevItem = null;
                            block.servers.forEach(s => {
                                const itemNode = this._map.get(s.presented.name);
                                if (itemNode && itemNode.parentNode === itemsContainer) {
                                    const expectedItemNext = prevItem ? prevItem.nextElementSibling : itemsContainer.firstElementChild;
                                    const itemInPlace = (itemNode === expectedItemNext) || (expectedItemNext === null && itemNode === itemsContainer.lastElementChild);
                                    if (!itemInPlace) {
                                        itemsContainer.insertBefore(itemNode, expectedItemNext);
                                    }
                                    prevItem = itemNode;
                                }
                            });
                        }
                    }
                }
            });
        },

        _createGroupNode(groupName) {
            const div = document.createElement('div');
            div.className = 'sabside-server-group';
            div.innerHTML = `
                <div class="sabside-group-header ${this._isDisabledView ? 'sabside-group-header--disabled' : ''}">${groupName}</div>
                <div class="sabside-group-items ${this._isDisabledView ? 'sabside-group-items--disabled' : ''}"></div>
            `;
            return div;
        },

        _attachListeners(node) {
            const nameEl = node.querySelector('.sabside-server-name');
            if (nameEl) nameEl.addEventListener('click', UI.handleServerNameClick);
            const priorityEl = node.querySelector('.sabside-priority-editable');
            if (priorityEl) priorityEl.addEventListener('click', UI.handlePriorityClick);
        }
    };

    //#endregion BASE SERVER VIEW

    // ═════════════════════════════════════════════════════════════════
    // #region VIEWS
    // ═════════════════════════════════════════════════════════════════
    const Views = {
        ServerList: Object.assign(Object.create(BaseServerView), {
            _map: new Map(),
            _prevData: new WeakMap(),
            _finalizer: null,
            _isDisabledView: false,

            _createNode(p, isGrouped = false) {
                const { html, raw } = TemplateEngine;
                const containerClass = isGrouped ? 'sabside-server-grouped' : 'sabside-server-item';
                const flashClass = p.isFlashed ? 'sabside-server-flash' : '';
                const nameNullClass = p.isNull ? 'sabside-name-null' : '';
                const maskNullClass = p.isNull ? 'sabside-speed-null-fill' : '';
                const speedNullClass = p.isNull ? 'sabside-speed-null' : '';
                const connNullClass = p.isNull ? 'sabside-conn-null' : '';
                const priorityBaseClass = p.isEditablePriority
                    ? 'sabside-server-priority sabside-priority-editable'
                    : 'sabside-server-priority';

                const priorityHtml = p.isEditablePriority
                    ? html`<span class="hint--top-right hint--medium ${priorityBaseClass}" data-server-name="${p.name}" data-server-enable="1" data-current-priority="${p.priority}" aria-label="Server priority" role="tooltip" title="Click to edit">${p.priority}</span>`
                    : html`<span class="hint--top-right hint--medium ${priorityBaseClass}" aria-label="Server priority" role="tooltip">${p.priority}</span>`;

                const peakCursor = p.showPeak
                    ? html`<div class="sabside-peak-cursor" style="left: ${p.peakPct}%;"><span class="sabside-peak-tooltip">${p.peakValue.toFixed(1)} M</span></div>`
                    : raw('');

                const emojiPrefix = (p.showHsMarker || p.showLsMarker)
                    ? html`<span class="sabside-server-marker">${p.highSpeedMarker}${p.showHsMarker && p.showLsMarker ? ' ' : ''}${p.lowSpeedMarker}</span>`
                    : raw('');

                const quotaHtml = p.quotaDisplayText
                    ? html`<span class="hint--bottom hint--medium" aria-label="Server quota" role="tooltip"><span class="quota-values">${p.quotaDisplayText}</span></span>`
                    : raw('');

                const wrapper = document.createElement('div');
                wrapper.innerHTML = html`
                    <div class="${containerClass} ${flashClass}" data-server-name="${p.name}">
                        <div class="sabside-server-header">
                            <div class="sabside-server-name-left">
                                ${raw(priorityHtml)}
                                <span class="hint--top-right hint--large sabside-server-name ${nameNullClass}" data-server-name="${p.name}" data-server-enable="1" title="Click to disable this server" aria-label="${raw(p.nameTooltipAttr)}" role="tooltip">${p.displayName}</span>
                            </div>
                            <div class="sabside-server-meta-right">
                                ${raw(emojiPrefix)}
                                <span class="hint--top-left hint--medium sabside-server-connections ${connNullClass}" aria-label="${raw('Connections&#10;(active/allowed)')}" role="tooltip">${p.activeConn}/${p.totalConn}</span>
                                <span class="hint--top-left hint--medium sabside-server-bullet ${nameNullClass}" aria-label="Server state" role="tooltip"></span>
                            </div>
                        </div>
                        <div class="sabside-server-quota">
                            ${raw(quotaHtml)}
                        </div>
                        <div class="sabside-speed-bar-row">
                            <div class="sabside-speed-bar-wrapper">
                                <div class="sabside-speed-bar-gradient"></div>
                                <div class="sabside-speed-bar-mask ${maskNullClass}" style="width: ${p.maskPct}%;"></div>
                                ${raw(peakCursor)}
                            </div>
                            <span class="sabside-speed-arrow ${p.isNull ? 'sabside-speed-arrow--muted' : ''}"><i class="sabside-chevron"></i><i class="sabside-chevron"></i><i class="sabside-chevron"></i></span>
                            <span class="hint--top-left hint--fit sabside-server-speed ${speedNullClass}" aria-label="Instant server speed" role="tooltip">${p.speed}</span>
                        </div>
                    </div>
                `;
                return wrapper.firstElementChild;
            },

            _patchNode(node, p, isGrouped = false) {
                const prev = this._prevData.get(node);
                if (prev) {
                    if (prev.speed === p.speed && prev.activeConn === p.activeConn &&
                        prev.totalConn === p.totalConn && prev.maskPct === p.maskPct &&
                        prev.peakPct === p.peakPct && prev.isFlashed === p.isFlashed &&
                        prev.bulletColor === p.bulletColor && prev.isNull === p.isNull &&
                        prev.showPeak === p.showPeak && prev.showHsMarker === p.showHsMarker &&
                        prev.showLsMarker === p.showLsMarker && prev.priority === p.priority &&
                        prev.nameTooltipAttr === p.nameTooltipAttr &&
                        prev.quotaDisplayText===p.quotaDisplayText) {
                        return;
                    }
                }
                this._prevData.set(node, {
                    speed: p.speed, activeConn: p.activeConn, totalConn: p.totalConn,
                    maskPct: p.maskPct, peakPct: p.peakPct, isFlashed: p.isFlashed,
                    bulletColor: p.bulletColor, isNull: p.isNull, showPeak: p.showPeak,
                    showHsMarker: p.showHsMarker, showLsMarker: p.showLsMarker,
                    priority: p.priority, nameTooltipAttr: p.nameTooltipAttr,
                    quotaDisplayText:p.quotaDisplayText
                });

                const containerClass = isGrouped ? 'sabside-server-grouped' : 'sabside-server-item';
                node.className = `${containerClass} ${p.isFlashed ? 'sabside-server-flash' : ''}`;

                const nameEl = node.querySelector('.sabside-server-name');
                if (nameEl) {
                    nameEl.textContent = p.displayName;
                    nameEl.className = `hint--top-right hint--large sabside-server-name ${p.isNull ? 'sabside-name-null' : ''}`;
                    nameEl.setAttribute('aria-label', (p.nameTooltipAttr || '').replace(/&#10;/g, '\n'));
                }

                const priorityEl = node.querySelector('.sabside-server-priority');
                if (priorityEl) {
                    priorityEl.textContent = p.priority;
                    if (priorityEl.dataset.currentPriority !== undefined) {
                        priorityEl.dataset.currentPriority = p.priority;
                    }
                }

                const connEl = node.querySelector('.sabside-server-connections');
                if (connEl) {
                    connEl.textContent = `${p.activeConn}/${p.totalConn}`;
                    connEl.className = `hint--top-left hint--medium sabside-server-connections ${p.isNull ? 'sabside-conn-null' : ''}`;
                }

                const bulletEl = node.querySelector('.sabside-server-bullet');
                if (bulletEl) {
                    bulletEl.className = `hint--top-left hint--small sabside-server-bullet ${p.isNull ? 'sabside-name-null' : ''}`;
                }

                const speedEl = node.querySelector('.sabside-server-speed');
                if (speedEl) {
                    speedEl.textContent = p.speed;
                    speedEl.className = `hint--top-left hint--fit sabside-server-speed ${p.isNull ? 'sabside-speed-null' : ''}`;
                }

                const maskEl = node.querySelector('.sabside-speed-bar-mask');
                if (maskEl) {
                    maskEl.style.width = `${p.maskPct}%`;
                    maskEl.className = `sabside-speed-bar-mask ${p.isNull ? 'sabside-speed-null-fill' : ''}`;
                }

                const arrowEl = node.querySelector('.sabside-speed-arrow');
                if (arrowEl) {
                    arrowEl.className = `sabside-speed-arrow ${p.isNull ? 'sabside-speed-arrow--muted' : ''}`;
                }

                let peakEl = node.querySelector('.sabside-peak-cursor');
                if (p.showPeak) {
                    if (!peakEl) {
                        const wrapper = node.querySelector('.sabside-speed-bar-wrapper');
                        if (wrapper) {
                            peakEl = document.createElement('div');
                            peakEl.className = 'sabside-peak-cursor';
                            peakEl.innerHTML = `<span class="sabside-peak-tooltip"></span>`;
                            wrapper.appendChild(peakEl);
                        }
                    }
                    if (peakEl) {
                        peakEl.style.left = `${p.peakPct}%`;
                        const tooltip = peakEl.querySelector('.sabside-peak-tooltip');
                        if (tooltip) tooltip.textContent = `${p.peakValue.toFixed(1)} M`;
                    }
                } else if (peakEl) {
                    peakEl.remove();
                }

                const metaRight = node.querySelector('.sabside-server-meta-right');
                if (metaRight) {
                    let emojiSpan = metaRight.querySelector('.sabside-server-marker');
                    if (!emojiSpan && (p.showHsMarker || p.showLsMarker)) {
                        emojiSpan = document.createElement('span');
                        emojiSpan.className = 'sabside-server-marker';
                        metaRight.insertBefore(emojiSpan, metaRight.firstElementChild);
                    }
                    if (emojiSpan) {
                        if (p.showHsMarker || p.showLsMarker) {
                            emojiSpan.textContent = `${p.highSpeedMarker}${p.showHsMarker && p.showLsMarker ? ' ' : ''}${p.lowSpeedMarker}`;
                        } else {
                            emojiSpan.remove();
                        }
                    }
                }
            }
        }),

        DisabledServer: Object.assign(Object.create(BaseServerView), {
            _map: new Map(),
            _prevData: new WeakMap(),
            _finalizer: null,
            _isDisabledView: true,

            _createNode(p, isGrouped = false) {
                const { html, raw } = TemplateEngine;
                const containerClass = isGrouped ? 'sabside-server-grouped' : 'sabside-server-item';
                const priorityClass = p.isEditablePriority
                    ? 'sabside-server-priority sabside-priority-editable sabside-server-priority--disabled'
                    : 'sabside-server-priority sabside-server-priority--disabled';
                const priorityData = p.isEditablePriority ? `data-server-name="${Helpers.escapeHtml(p.name)}" data-server-enable="0" data-current-priority="${Helpers.escapeHtml(p.priority)}"` : '';
                const priorityLabel = p.isEditablePriority ? 'Server priority (click to edit)' : 'Server priority';
                const flashClass = p.isFlashed ? 'sabside-server-flash' : '';

                const wrapper = document.createElement('div');
                wrapper.innerHTML = html`
                    <div class="${containerClass} sabside-server-item--disabled ${flashClass}" data-server-name="${p.name}">
                        <div class="sabside-server-header">
                            <div class="sabside-server-name-left">
                                <span class="hint--top-right hint--medium ${priorityClass}" ${raw(priorityData)} aria-label="${priorityLabel}" role="tooltip">${p.priority}</span>
                                <span class="hint--top-right hint--large sabside-server-name sabside-server-name--disabled" data-server-name="${p.name}" data-server-enable="0" title="Click to enable this server" aria-label="${raw(p.nameTooltipAttr)}" role="tooltip">${p.name}</span>
                            </div>
                            <div class="sabside-server-meta-right">
                                <span class="hint--top-left sabside-server-connections sabside-server-connections--disabled" aria-label="Connections allowed" role="tooltip">${p.totalConn}</span>
                            </div>
                        </div>
                    </div>
                `;
                return wrapper.firstElementChild;
            },

            _patchNode(node, p, isGrouped = false) {
                const prev = this._prevData.get(node);
                if (prev) {
                    if (prev.priority === p.priority && prev.totalConn === p.totalConn &&
                        prev.isFlashed === p.isFlashed && prev.nameTooltipAttr === p.nameTooltipAttr) {
                        return;
                    }
                }
                this._prevData.set(node, {
                    priority: p.priority, totalConn: p.totalConn,
                    isFlashed: p.isFlashed, nameTooltipAttr: p.nameTooltipAttr
                });

                const containerClass = isGrouped ? 'sabside-server-grouped' : 'sabside-server-item';
                node.className = `${containerClass} sabside-server-item--disabled ${p.isFlashed ? 'sabside-server-flash' : ''}`;

                const nameEl = node.querySelector('.sabside-server-name');
                if (nameEl) {
                    nameEl.textContent = p.name;
                    nameEl.setAttribute('aria-label', (p.nameTooltipAttr || '').replace(/&#10;/g, '\n'));
                }

                const priorityEl = node.querySelector('.sabside-server-priority');
                if (priorityEl) {
                    priorityEl.textContent = p.priority;
                    if (priorityEl.dataset.currentPriority !== undefined) {
                        priorityEl.dataset.currentPriority = p.priority;
                    }
                }

                const connEl = node.querySelector('.sabside-server-connections');
                if (connEl) {
                    connEl.textContent = p.totalConn;
                }

                const quotaDiv = node.querySelector('.sabside-server-quota');
                if(quotaDiv){
                    const quotaSpan = quotaDiv.querySelector('.quota-values');
                    if(p.quotaDisplayText){
                        if(quotaSpan){
                            quotaSpan.textContent = p.quotaDisplayText;
                        }
                        quotaDiv.style.display = '';
                    }else{
                        if(quotaSpan){
                            quotaSpan.textContent = '';
                        }
                        quotaDiv.style.display = 'none';
                    }
                } else if (quotaDiv){
                    quotaDiv.remove();
                }
            }
        }),

        Storage: {
            update(data) {
                const p = StoragePresenter.present(data);
                const body = document.getElementById('sabside-body-storage');
                if (!body) return;

                const els = {
                    okay: document.getElementById('sabside-storage-okay'),
                    warnThresh: document.getElementById('sabside-storage-warning-threshold'),
                    warnInsuff: document.getElementById('sabside-storage-warning-insufficient'),
                    errorStop: document.getElementById('sabside-storage-error-stopped'),
                };

                if (els.warnInsuff) {
                    const t1 = els.warnInsuff.querySelector('.sabside-storage-blink-target');
                    if (t1) t1.classList.remove('sabside-storage-blink');
                }
                if (els.errorStop) {
                    const t2 = els.errorStop.querySelector('.sabside-storage-blink-target');
                    if (t2) t2.classList.remove('sabside-storage-blink');
                }

                let active = null;
                if (p.isForcedPause) active = 'error';
                else if (p.isInsufficient) active = 'insufficient';
                else if (p.isThresholdExceeded) active = 'threshold';

                if (els.okay) els.okay.style.display = active === null ? 'inline' : 'none';
                if (els.warnThresh) els.warnThresh.style.display = active === 'threshold' ? 'inline' : 'none';
                if (els.warnInsuff) {
                    els.warnInsuff.style.display = active === 'insufficient' ? 'inline' : 'none';
                    const t1 = els.warnInsuff.querySelector('.sabside-storage-blink-target');
                    if (active === 'insufficient' && t1) t1.classList.add('sabside-storage-blink');
                }
                if (els.errorStop) {
                    els.errorStop.style.display = active === 'error' ? 'inline' : 'none';
                    const t2 = els.errorStop.querySelector('.sabside-storage-blink-target');
                    if (active === 'error' && t2) t2.classList.add('sabside-storage-blink');
                }

                this.setBar('sabside-storage-occupied', p.occupiedPct);
                this.setBar('sabside-storage-remaining', p.remainingPct);
                this.setBar('sabside-storage-free', p.freePct);

                const details = document.getElementById('sabside-storage-details');
                if (details) {
                    details.innerHTML = Templates.storageDetails(p);
                }
            },

            setBar(id, pct) {
                const el = document.getElementById(id);
                if (!el) return;
                el.style.width = pct + '%';
                el.style.display = pct > 0 ? 'block' : 'none';
            }
        }
    };

    //#endregion VIEWS

    // ═════════════════════════════════════════════════════════════════
    // #region RENDER
    // ═════════════════════════════════════════════════════════════════
    const Render = {
        findServerConfig(serverName) {
            if (state.serverConfigMap[serverName]) return state.serverConfigMap[serverName];
            const lowerName = String(serverName || '').toLowerCase();
            for (const [key, cfg] of Object.entries(state.serverConfigMap)) {
                if (key.toLowerCase() === lowerName) return cfg;
            }
            for (const [key, cfg] of Object.entries(state.serverConfigMap)) {
                const lowerKey = key.toLowerCase();
                if (lowerKey.includes(lowerName) || lowerName.includes(lowerKey)) return cfg;
            }
            return null;
        },

        findServerStats(serverName) {
            if (!state.serverStatsData || !state.serverStatsData.servers) return null;
            const statsKeys = Object.keys(state.serverStatsData.servers);

            if (state.serverStatsData.servers[serverName]) {
                return state.serverStatsData.servers[serverName];
            }

            const cfg = state.serverConfigMap[serverName];
            if (cfg) {
                if (cfg.name && state.serverStatsData.servers[cfg.name]) {
                    return state.serverStatsData.servers[cfg.name];
                }
                if (cfg.host && state.serverStatsData.servers[cfg.host]) {
                    return state.serverStatsData.servers[cfg.host];
                }
            }

            const lowerName = serverName.toLowerCase();
            for (const key of statsKeys) {
                if (key.toLowerCase() === lowerName) {
                    return state.serverStatsData.servers[key];
                }
            }

            for (const key of statsKeys) {
                const lowerKey = key.toLowerCase();
                if (lowerKey.includes(lowerName) || lowerName.includes(lowerKey)) {
                    return state.serverStatsData.servers[key];
                }
                const keyCfg = state.serverConfigMap[key];
                if (keyCfg) {
                    const cfgName = (keyCfg.name || '').toLowerCase();
                    const cfgHost = (keyCfg.host || '').toLowerCase();
                    if (cfgName && (cfgName.includes(lowerName) || lowerName.includes(cfgName))) {
                        return state.serverStatsData.servers[key];
                    }
                    if (cfgHost && (cfgHost.includes(lowerName) || lowerName.includes(cfgHost))) {
                        return state.serverStatsData.servers[key];
                    }
                }
            }
            return null;
        },

        getServerQuotaData(serverName){
            const server = Render.findServerStats(serverName);
            const cfg = Render.findServerConfig(serverName);
            if(!cfg || !cfg.quota){
                return null;
            }
            const quotaBytes = Helpers.parseQuotaToBytes(cfg.quota);
            if(quotaBytes <= 0){
                return null;
            }
            const consumed = server ? (server.total || 0) : 0;
            const usageAtStart = cfg.usageAtStart || 0;
            const quotaUsed = usageAtStart + consumed;
            const quotaRemaining = Math.max(0, quotaBytes - quotaUsed);
            const usedPct = Math.min(100, (quotaUsed / quotaBytes) * 100);
            const remainingPct = Math.max(0, 100 - usedPct);
            return {
                quotaTotal: quotaBytes,
                quotaUsed,
                quotaRemaining,
                usedPct: Math.round(usedPct),
                remainingPct: Math.round(remainingPct),
                formattedTotal: Helpers.formatBytesSI(quotaBytes),
                formattedUsed: Helpers.formatBytesSI(quotaUsed),
                formattedRemaining: Helpers.formatBytesSI(quotaRemaining)
            };
        },

        getServerStatsTooltip(serverName) {
            const server = Render.findServerStats(serverName);

            const quotaLines = [];
            const cfg = Render.findServerConfig(serverName);
            if (cfg && cfg.quota) {
                const quotaBytes = Helpers.parseQuotaToBytes(cfg.quota);
                if (quotaBytes > 0) {
                    const consumed = server ? (server.total || 0) : 0;
                    const usageAtStart = cfg.usageAtStart || 0;
                    const quotaUsed = usageAtStart + consumed;
                    const quotaRemaining = Math.max(0, quotaBytes - quotaUsed);
                    const usedPct = Math.min(100, (quotaUsed / quotaBytes) * 100);
                    const remainingPct = Math.max(0, 100 - usedPct);

                    quotaLines.push(
                        '⚪ ' + Helpers.formatBytesSI(quotaBytes) + ' (quota)'
                    );
                    quotaLines.push(
                        '🟢 ' + Helpers.formatBytesSI(quotaRemaining) +
                        ' (' + Math.round(remainingPct) + ' %)'
                    );
                    quotaLines.push(
                        '🔴 ' + Helpers.formatBytesSI(quotaUsed) +
                        ' (' + Math.round(usedPct) + ' %)'
                    );
                }
            }

            if (!server) {
                if (quotaLines.length) return quotaLines.join('\n');
                return 'No stats available for: ' + Helpers.escapeHtml(serverName);
            }

            const global = state.serverStatsData;
            const tried = server.articles_tried || {};
            const failed = server.articles_failed || {};

            const totalTried = Object.values(tried).reduce((a, b) => a + (parseInt(b, 10) || 0), 0);
            const totalFailed = Object.values(failed).reduce((a, b) => a + (parseInt(b, 10) || 0), 0);

            let serverYearBytes = server.year;
            if (serverYearBytes === undefined && server.daily) {
                const today = Helpers.getToday();
                const cutoff = new Date(today);
                cutoff.setDate(cutoff.getDate() - 365);
                let sum = 0;
                for (const [date, val] of Object.entries(server.daily)) {
                    const d = Helpers.parseDateKey(date);
                    if (d >= cutoff && d <= today) sum += (parseInt(val, 10) || 0);
                }
                serverYearBytes = sum;
            }
            if (serverYearBytes === undefined) serverYearBytes = 0;

            let globalYearBytes = global.year;
            if (globalYearBytes === undefined) {
                const today = Helpers.getToday();
                const cutoff = new Date(today);
                cutoff.setDate(cutoff.getDate() - 365);
                let sum = 0;
                for (const srv of Object.values(global.servers || {})) {
                    if (srv.daily) {
                        for (const [date, val] of Object.entries(srv.daily)) {
                            const d = Helpers.parseDateKey(date);
                            if (d >= cutoff && d <= today) sum += (parseInt(val, 10) || 0);
                        }
                    }
                }
                globalYearBytes = sum;
            }
            if (globalYearBytes === undefined) globalYearBytes = 0;

            const totalRate = totalTried > 0 ? (100 - Math.round((totalFailed / totalTried) * 100)) : 0;
            const yearTried = Helpers.sumArticlesOverDays(tried, 365);
            const yearFailed = Helpers.sumArticlesOverDays(failed, 365);
            const yearRate = yearTried > 0 ? (100 - Math.round((yearFailed / yearTried) * 100)) : 0;
            const monthTried = Helpers.sumArticlesOverDays(tried, 30);
            const monthFailed = Helpers.sumArticlesOverDays(failed, 30);
            const monthRate = monthTried > 0 ? (100 - Math.round((monthFailed / monthTried) * 100)) : 0;
            const weekTried = Helpers.sumArticlesOverDays(tried, 7);
            const weekFailed = Helpers.sumArticlesOverDays(failed, 7);
            const weekRate = weekTried > 0 ? (100 - Math.round((weekFailed / weekTried) * 100)) : 0;
            const dayTried = Helpers.sumArticlesOverDays(tried, 0);
            const dayFailed = Helpers.sumArticlesOverDays(failed, 0);
            const dayRate = dayTried > 0 ? (100 - Math.round((dayFailed / dayTried) * 100)) : 0;

            const lines = [];
            lines.push('∞ » ' + Helpers.formatBytes(server.total) + ((server.total || 0) > 0 ? ' ✓ ' + totalRate + ' %' : ''));
            lines.push('Y » ' + Helpers.formatBytes(serverYearBytes) + ((serverYearBytes || 0) > 0 ? ' ✓ ' + yearRate + ' %' : ''));
            lines.push('M » ' + Helpers.formatBytes(server.month) + ((server.month || 0) > 0 ? ' ✓ ' + monthRate + ' %' : ''));
            lines.push('W » ' + Helpers.formatBytes(server.week) + ((server.week || 0) > 0 ? ' ✓ ' + weekRate + ' %' : ''));
            lines.push('D » ' + Helpers.formatBytes(server.day) + ((server.day || 0) > 0 ? ' ✓ ' + dayRate + ' %' : ''));

            const statsText = lines.join('\n');
            if (quotaLines.length) {
                return quotaLines.join('\n') + '\n---------------------\n' + statsText;
            }
            return statsText;
        },

        renderDisabledServers() {
            const disabledBody = document.getElementById('sabside-body-disabled');
            if (!disabledBody) return;

            const disabledFromConfig = Object.entries(state.serverConfigMap)
                .filter(([_, cfg]) => cfg.enable === 0)
                .filter(([displayName,_])=>!Helpers.isServerExcluded(displayName))
                .map(([displayName, cfg]) => ({
                    servername: displayName,
                    serverpriority: cfg.priority !== undefined ? cfg.priority : '?',
                    serverbps: '0',
                    serveractive: false,
                    servererror: '',
                    servertotalconn: cfg.connections || 0,
                    host: cfg.host || '',
                    port: cfg.port || ''
                }));

            if (!disabledFromConfig.length) {
                if (Object.keys(state.serverConfigMap).length === 0) {
                    disabledBody.innerHTML = '<div class="sabside-loading" style="padding:8px;font-size:11px;">Loading…</div>';
                    return;
                }
                disabledBody.innerHTML = '<div class="sabside-loading" style="padding:8px;font-size:11px;">No disabled servers</div>';
                return;
            }

            const structured = Helpers.groupServers(disabledFromConfig);
            const presented = structured.map(block => {
                if (block.type === 'standalone') {
                    return { ...block, presented: DisabledServerPresenter.present(block.data) };
                }
                return {
                    ...block,
                    servers: block.servers.map(s => ({ ...s, presented: DisabledServerPresenter.present(s) }))
                };
            });

            Views.DisabledServer.update(disabledBody, presented);
        },

        render(data) {
            if (!data) data = { status: {} };
            state.hasRenderedOnce = true;
            state.lastData = data;
            const status = data.status || {};
            let servers = (status.servers || []).slice();

            servers = servers.filter(srv => {
                const cfg = state.serverConfigMap[srv.servername];
                if (cfg && cfg.enable === 0) return false;
                if (Helpers.isServerExcluded(srv.servername)) return false;
                return true;
            });

            const presentNames = new Set(servers.map(s => s.servername));
            Object.entries(state.serverConfigMap).forEach(([displayName, cfg]) => {
                if (cfg.enable === 1 && !presentNames.has(displayName) &&!Helpers.isServerExcluded(displayName)) {
                    servers.push({
                        servername: displayName,
                        serverbps: '0',
                        serveractive: false,
                        servererror: '',
                        servertotalconn: cfg.connections || 0,
                        serveractiveconn: 0,
                        serverpriority: cfg.priority !== undefined ? cfg.priority : '?',
                    });
                }
            });

            const serversBody = document.getElementById('sabside-body-servers');
            if (!serversBody) return;

            if (!servers.length) {
                serversBody.innerHTML = '<div class="sabside-loading">No servers configured</div>';
                return;
            }

            const structured = Helpers.groupServers(servers);
            const presented = structured.map(block => {
                if (block.type === 'standalone') {
                    return { ...block, presented: ServerPresenter.present(block.data) };
                }
                return {
                    ...block,
                    servers: block.servers.map(s => ({ ...s, presented: ServerPresenter.present(s) }))
                };
            });

            Views.ServerList.update(serversBody, presented);
            Views.Storage.update(data);
        },

        updatePeak(serverName, speedM, forceReset = false) {
            const duration = Number(state.peakCursorFreeze) || 0;
            if (duration === 0) return 0;
            const now = Date.now();
            const key = serverName || 'Unknown';
            if (forceReset) {
                if (state.serverPeaks[key]) state.serverPeaks[key].value = 0;
                return 0;
            }
            if (!state.serverPeaks[key]) state.serverPeaks[key] = { value: 0, timestamp: 0 };
            const st = state.serverPeaks[key];
            if (speedM > st.value) { st.value = speedM; st.timestamp = now; }
            else if (duration > 0) {
                const elapsed = now - st.timestamp;
                if (elapsed > duration) { st.value = speedM; st.timestamp = now; }
            }
            return st.value;
        },

        updateHighSpeedState(serverName, speedM) {
            const key = serverName || 'unknown';
            const now = Date.now();
            if (!state.highSpeedStates[key]) state.highSpeedStates[key] = { active: false, triggeredAt: 0, lastSeenAbove: 0 };
            const st = state.highSpeedStates[key];
            const aboveThreshold = speedM >= state.highSpeedMarkerThreshold;
            if (aboveThreshold) {
                st.lastSeenAbove = now;
                if (!st.active) {
                    if (state.highSpeedMarkerDelay <= 0) { st.active = true; st.triggeredAt = now; }
                    else {
                        if (!st.firstSeenAbove) st.firstSeenAbove = now;
                        const elapsedAbove = now - st.firstSeenAbove;
                        if (elapsedAbove >= state.highSpeedMarkerDelay) { st.active = true; st.triggeredAt = now; st.firstSeenAbove = null; }
                    }
                }
            } else {
                st.firstSeenAbove = null;
                if (st.active) {
                    if (state.highSpeedMarkerDelay === -1) { }
                    else if (state.highSpeedMarkerDelay === 0) { st.active = false; }
                    else {
                        const elapsedSinceTrigger = now - st.triggeredAt;
                        if (elapsedSinceTrigger >= state.highSpeedMarkerDelay) st.active = false;
                    }
                }
            }
            return st.active;
        },

        updateLowSpeedState(serverName, speedM) {
            const key = serverName || 'unknown';
            const now = Date.now();
            if (speedM < state.ignoreThreshold) {
                if (state.slowSpeedStates[key]) { state.slowSpeedStates[key].active = false; state.slowSpeedStates[key].firstSeenBelow = null; }
                return false;
            }
            if (!state.slowSpeedStates[key]) state.slowSpeedStates[key] = { active: false, triggeredAt: 0, lastSeenBelow: 0 };
            const st = state.slowSpeedStates[key];
            const belowThreshold = speedM <= state.lowSpeedMarkerThreshold;
            if (belowThreshold) {
                st.lastSeenBelow = now;
                if (!st.active) {
                    if (state.lowSpeedMarkerDelay <= 0) { st.active = true; st.triggeredAt = now; }
                    else {
                        if (!st.firstSeenBelow) st.firstSeenBelow = now;
                        const elapsedBelow = now - st.firstSeenBelow;
                        if (elapsedBelow >= state.lowSpeedMarkerDelay) { st.active = true; st.triggeredAt = now; st.firstSeenBelow = null; }
                    }
                }
            } else {
                st.firstSeenBelow = null;
                if (st.active) {
                    if (state.lowSpeedMarkerDelay === -1) { }
                    else if (state.lowSpeedMarkerDelay === 0) { st.active = false; }
                    else {
                        const elapsedSinceTrigger = now - st.triggeredAt;
                        if (elapsedSinceTrigger >= state.lowSpeedMarkerDelay) st.active = false;
                    }
                }
            }
            return st.active;
        }
    };

    //#endregion RENDER

    // ═════════════════════════════════════════════════════════════════
    // #region UI
    // ═════════════════════════════════════════════════════════════════
    const UI = {
        showToast(message, type) {
            let toastContainer = document.getElementById('sabside-toast-container');
            if (!toastContainer) {
                toastContainer = document.createElement('div');
                toastContainer.id = 'sabside-toast-container';
                toastContainer.className = 'sabside-toast-container';
                document.body.appendChild(toastContainer);
            }
            const toast = document.createElement('div');
            toast.className = `sabside-toast sabside-toast--${type}`;
            toast.textContent = message;
            toastContainer.appendChild(toast);
            requestAnimationFrame(() => toast.classList.add('is-visible'));
            setTimeout(() => {
                toast.classList.remove('is-visible');
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        },

        handleServerNameClick(e) {
            const target = e.target.closest('.sabside-server-name');
            if (!target) return;
            const displayName = target.dataset.serverName;
            const currentEnable = parseInt(target.dataset.serverEnable, 10);
            if (displayName && !isNaN(currentEnable)) {
                Actions.toggleServer(displayName, currentEnable);
            }
        },

        handlePriorityClick(e) {
            const span = e.target.closest('.sabside-priority-editable');
            if (!span) return;
            e.stopPropagation();

            const currentValue = span.textContent.trim();
            const displayName = span.dataset.serverName;
            const enable = span.dataset.serverEnable;

            const input = document.createElement('input');
            input.type = 'number';
            input.className = 'sabside-priority-input';
            input.value = currentValue;
            input.min = '0';
            input.max = '99';
            input.step = '1';
            input.dataset.serverName = displayName;
            input.dataset.serverEnable = enable;
            input.dataset.oldValue = currentValue;

            span.replaceWith(input);
            input.focus();
            input.select();

            input.addEventListener('blur', () => UI.commitPriorityEdit(input));
            input.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter') {
                    ev.preventDefault();
                    input.blur();
                } else if (ev.key === 'Escape') {
                    ev.preventDefault();
                    UI.cancelPriorityEdit(input);
                }
            });
        },

        async commitPriorityEdit(input) {
            if (!input || !input.parentNode) return;
            const newValue = parseInt(input.value, 10);
            const oldValue = parseInt(input.dataset.oldValue, 10);
            const displayName = input.dataset.serverName;
            const enable = input.dataset.serverEnable;

            const makeSpan = (val) => {
                const span = document.createElement('span');
                span.className = 'sabside-server-priority sabside-priority-editable' + (enable === '0' ? ' sabside-server-priority--disabled' : '') + ' hint--top-right';
                span.dataset.serverName = displayName;
                span.dataset.serverEnable = enable;
                span.dataset.currentPriority = val;
                span.setAttribute('aria-label', 'Server priority (click to edit)');
                span.setAttribute('role', 'tooltip');
                span.classList.add('hint--top-right');
                span.textContent = val;
                return span;
            };

            const span = makeSpan(!isNaN(newValue) ? newValue : oldValue);
            input.replaceWith(span);
            span.addEventListener('click', UI.handlePriorityClick);

            if (!isNaN(newValue) && newValue !== oldValue) {
                try {
                    await Actions.setServerPriority(displayName, newValue);
                } catch (err) {
                    const rollbackSpan = makeSpan(oldValue);
                    span.replaceWith(rollbackSpan);
                    rollbackSpan.addEventListener('click', UI.handlePriorityClick);
                }
            }
        },

        cancelPriorityEdit(input) {
            if (!input || !input.parentNode) return;
            const oldValue = input.dataset.oldValue;
            const displayName = input.dataset.serverName;
            const enable = input.dataset.serverEnable;

            const span = document.createElement('span');
            span.className = 'sabside-server-priority sabside-priority-editable' + (enable === '0' ? ' sabside-server-priority--disabled' : '') + ' hint--top-right hint--medium';
            span.dataset.serverName = displayName;
            span.dataset.serverEnable = enable;
            span.dataset.currentPriority = oldValue;
            span.setAttribute('aria-label', 'Server priority (click to edit)');
            span.setAttribute('role', 'tooltip');
            span.classList.add('hint--top-right hint--fit-medium');
            span.textContent = oldValue;

            input.replaceWith(span);
            span.addEventListener('click', UI.handlePriorityClick);
        },

        toggleSection(bodyId, stateKey, toggleSelector) {
            const currentState = Storage.get(stateKey, false);
            const newState = !currentState;
            Storage.set(stateKey, newState);
            const body = document.getElementById(bodyId);
            const toggle = document.querySelector(toggleSelector);
            if (body) body.style.display = newState ? 'none' : 'block';
            if (toggle) toggle.innerHTML = newState ? '<span class="sabside-toggle-collapsed"></span>' : '<span class="sabside-toggle-expanded"></span>';
            return newState;
        },

        createFullscreenButton() {
            let btn = document.getElementById('sabside-fullscreen-btn');
            if (btn) return btn;
            btn = document.createElement('button');
            btn.id = 'sabside-fullscreen-btn';
            btn.className = 'glyphicon glyphicon-fullscreen sabside-fullscreen-btn';
            btn.setAttribute('title', 'Restore SABside panel');
            btn.addEventListener('click', UI.showPanel);
            document.body.appendChild(btn);
            return btn;
        },

        hidePanel() {
            state.panelHidden = true;
            Storage.set('panelHidden', true);
            const panel = document.getElementById('sabside-panel');
            if (panel) panel.style.display = 'none';
            const fsBtn = document.getElementById('sabside-fullscreen-btn');
            if (fsBtn) fsBtn.style.display = 'flex';
            PollingManager.stopMain();
            PollingManager.stopStats();
        },

        showPanel() {
            state.panelHidden = false;
            Storage.set('panelHidden', false);
            const panel = document.getElementById('sabside-panel');
            if (panel) panel.style.display = 'flex';
            const fsBtn = document.getElementById('sabside-fullscreen-btn');
            if (fsBtn) fsBtn.style.display = 'none';
            if (!state.isUserPaused && !state.appPaused) {
                PollingManager.startMain();
            }
            Actions.manageStatsTimer(state.lastData);
        },

        applyPanelHiddenState() {
            const panel = document.getElementById('sabside-panel');
            const fsBtn = document.getElementById('sabside-fullscreen-btn');
            if (!panel || !fsBtn) return;
            if (state.panelHidden) { panel.style.display = 'none'; fsBtn.style.display = 'flex'; }
            else { panel.style.display = 'flex'; fsBtn.style.display = 'none'; }
        },

        updateFooter(data) {
            const sabStateEl = document.getElementById('sabside-footer-sab-state');
            const sabStateWrapper = document.getElementById('sabside-footer-sab-state-wrapper');
            const sideStateEl = document.getElementById('sabside-footer-side-state');
            const sideStateWrapper = document.getElementById('sabside-footer-side-state-wrapper');
            if (!sabStateEl || !sabStateWrapper || !sideStateEl || !sideStateWrapper) return;

            let isSabPaused = state.appPaused;
            let hasActiveDownload = false;
            if (data && data.status) {
                isSabPaused = isSabPaused || !!(data.status.paused || data.status.paused_all);
                if (Array.isArray(data.status.servers)) {
                    hasActiveDownload = data.status.servers.some(s => {
                        const speedM = Helpers.parseSpeedMbps(s.serverbps);
                        return s.serveractive && speedM >= state.ignoreThreshold;
                    });
                }
            }

            sabStateEl.className = 'sabside-footer-icon-state';
            sabStateEl.textContent = '';
            if (isSabPaused) {
                sabStateEl.classList.add('glyphicon', 'glyphicon-pause', 'sabside-state-pause');
                sabStateWrapper.setAttribute('aria-label', 'Paused');
            } else if (!hasActiveDownload) {
                sabStateEl.classList.add('glyphicon', 'glyphicon-time', 'sabside-state-wait');
                sabStateWrapper.setAttribute('aria-label', 'Waiting for active downloads');
            } else {
                sabStateEl.classList.add('glyphicon', 'glyphicon-download', 'sabside-state-active');
                sabStateWrapper.setAttribute('aria-label', 'Active download(s)');
            }

            sideStateEl.className = 'sabside-footer-icon-state';
            sideStateEl.textContent = '';
            if (state.isUserPaused) {
                sideStateEl.classList.add('glyphicon', 'glyphicon-pause', 'sabside-state-pause');
                sideStateWrapper.setAttribute('aria-label', 'Suspended');
            } else {
                sideStateEl.classList.add('glyphicon', 'glyphicon-refresh', 'sabside-state-refresh');
                sideStateWrapper.setAttribute('aria-label', 'Poll/Fetch data from API');
            }
        },

        pulseRefreshIcon() {
            const sideStateEl = document.getElementById('sabside-footer-side-state');
            if (!sideStateEl) return;
            if (state.isUserPaused) return;
            sideStateEl.classList.add('sabside-refresh-pulse');
            if (window._sabsideRefreshPulseTimer) clearTimeout(window._sabsideRefreshPulseTimer);
            window._sabsideRefreshPulseTimer = setTimeout(() => {
                sideStateEl.classList.remove('sabside-refresh-pulse');
            }, 250);
        },

        applySpeedBarColor() {
            const panel = document.getElementById('sabside-panel');
            if (panel) panel.style.setProperty('--sabside-gradient', state.speedBarColor);
        },

        togglePause() {
            const btn = document.getElementById('sabside-btn-pause');
            state.isUserPaused = !state.isUserPaused;
            if (state.isUserPaused) {
                btn.setAttribute('aria-label', 'Resume API poll/fetch');
                btn.classList.add('active');
                PollingManager.stopMain();
                PollingManager.stopStats();
                Actions.forceZeroRender();
            } else {
                btn.setAttribute('aria-label', 'Suspend API poll/fetch');
                btn.classList.remove('active');
                if (!state.appPaused && !state.panelHidden) {
                    PollingManager.startMain();
                }
            }
            UI.updateFooter(state.lastData);
        },

        updateSpeedBarColorPreview() {
            const input = document.getElementById('sabside-settings-speed-bar-color');
            const preview = document.getElementById('sabside-speed-bar-color-preview');
            if (!input || !preview) return;
            preview.style.background = Helpers.cleanSpeedBarColor(input.value);
        },

        showSettings() {
            document.getElementById('sabside-settings-api-key').value = state.apiKey;
            document.getElementById('sabside-view-main').style.display = 'none';
            document.getElementById('sabside-view-settings').style.display = 'block';
            document.getElementById('sabside-settings-delay').value = state.pollingInterval;
            document.getElementById('sabside-settings-stats-delay').value = state.statsPollingInterval;
            document.getElementById('sabside-settings-hs-threshold').value = state.highSpeedMarkerThreshold + 'M';
            document.getElementById('sabside-settings-hs-delay').value = state.highSpeedMarkerDelay;
            document.getElementById('sabside-settings-hs-character').value = state.highSpeedMarkerCharacter;
            document.getElementById('sabside-settings-ls-threshold').value = state.lowSpeedMarkerThreshold + 'M';
            document.getElementById('sabside-settings-ls-delay').value = state.lowSpeedMarkerDelay;
            document.getElementById('sabside-settings-ls-character').value = state.lowSpeedMarkerCharacter;
            document.getElementById('sabside-settings-ignore-threshold').value = Helpers.formatIgnoreThreshold(state.ignoreThreshold);
            document.getElementById('sabside-settings-peak-freeze').value = Number(state.peakCursorFreeze) || 0;
            document.getElementById('sabside-settings-storage-alert').value = state.storageAlertThreshold;
            const autoGroupCb = document.getElementById('sabside-settings-auto-group');
            if (autoGroupCb) autoGroupCb.checked = state.autoGroupServers;
            const serverStatsCb = document.getElementById('sabside-settings-show-server-stats');
            if (serverStatsCb) serverStatsCb.checked = state.showServerStats;
            const showQuotaCb = document.getElementById('sabside-settings-show-server-quota');
            if(showQuotaCb) showQuotaCb.checked = state.showServerQuotaInCards;
            const invertQuotaCb = document.getElementById('sabside-settings-invert-quota');
            if(invertQuotaCb) invertQuotaCb.checked = state.invertServerQuotaDisplay;
            const colorGradInput = document.getElementById('sabside-settings-speed-bar-color');
            if (colorGradInput) colorGradInput.value = state.speedBarColor || 'linear-gradient(90deg, rgba(115, 115, 115, 0.5) 3%, rgba(54, 163, 56, 1) 7%, rgba(0, 242, 255, 1) 55%, rgba(238, 0, 255, 1) 100%)';
            const excludedServersInput = document.getElementById('sabside-settings-excluded-servers');
            if (excludedServersInput) { excludedServersInput.value = state.excludedServerNames; }
            UI.updateSpeedBarColorPreview();
        },

        hideSettings() {
            document.getElementById('sabside-view-settings').style.display = 'none';
            document.getElementById('sabside-view-main').style.display = 'block';
        },

        saveSettings() {
            const apiKeyInput = document.getElementById('sabside-settings-api-key');
            if (apiKeyInput) {
                const newApiKey = apiKeyInput.value.trim();
                if (newApiKey !== state.apiKey) {
                    state.apiKey = newApiKey;
                    Storage.set('apiKey', newApiKey);
                }
            }
            let valPollingInterval = parseInt(document.getElementById('sabside-settings-delay').value, 10);
            if (!isNaN(valPollingInterval)) {
                state.pollingInterval = Math.max(500, Math.min(30000, valPollingInterval));
                Storage.set('pollingInterval', state.pollingInterval);
            }
            let valStatsPollingInterval = parseInt(document.getElementById('sabside-settings-stats-delay').value, 10);
            if (!isNaN(valStatsPollingInterval)) {
                state.statsPollingInterval = Math.max(1, Math.min(3600, valStatsPollingInterval));
                Storage.set('statsPollingInterval', state.statsPollingInterval);
            }
            const valHighSpeedMarkerThreshold = document.getElementById('sabside-settings-hs-threshold').value;
            let parsedHighSpeedMarkerThreshold = parseFloat(String(valHighSpeedMarkerThreshold).replace(/[^0-9.]/g, ''));
            if (!isNaN(parsedHighSpeedMarkerThreshold)) {
                state.highSpeedMarkerThreshold = Math.max(0, Math.min(99999, parsedHighSpeedMarkerThreshold));
                Storage.set('highSpeedMarkerThreshold', state.highSpeedMarkerThreshold);
            }
            let valHighSpeedMarkerDelay = parseInt(document.getElementById('sabside-settings-hs-delay').value, 10);
            if (!isNaN(valHighSpeedMarkerDelay)) {
                state.highSpeedMarkerDelay = Math.max(-1, Math.min(9999999, valHighSpeedMarkerDelay));
                Storage.set('highSpeedMarkerDelay', state.highSpeedMarkerDelay);
            }
            const valHighSpeedMarkerCharacter = document.getElementById('sabside-settings-hs-character').value;
            if (valHighSpeedMarkerCharacter !== undefined) {
                state.highSpeedMarkerCharacter = valHighSpeedMarkerCharacter;
                Storage.set('highSpeedMarkerCharacter', state.highSpeedMarkerCharacter);
            }
            const valLowSpeedMarkerThreshold = document.getElementById('sabside-settings-ls-threshold').value;
            let parsedLowSpeedMarkerThreshold = parseFloat(String(valLowSpeedMarkerThreshold).replace(/[^0-9.]/g, ''));
            if (!isNaN(parsedLowSpeedMarkerThreshold)) {
                state.lowSpeedMarkerThreshold = Math.max(0, Math.min(99999, parsedLowSpeedMarkerThreshold));
                Storage.set('lowSpeedMarkerThreshold', state.lowSpeedMarkerThreshold);
            }
            let valLowSpeedMarkerDelay = parseInt(document.getElementById('sabside-settings-ls-delay').value, 10);
            if (!isNaN(valLowSpeedMarkerDelay)) {
                state.lowSpeedMarkerDelay = Math.max(-1, Math.min(9999999, valLowSpeedMarkerDelay));
                Storage.set('lowSpeedMarkerDelay', state.lowSpeedMarkerDelay);
            }
            const valLowSpeedMarkerCharacter = document.getElementById('sabside-settings-ls-character').value;
            if (valLowSpeedMarkerCharacter !== undefined) { state.lowSpeedMarkerCharacter = valLowSpeedMarkerCharacter; Storage.set('lowSpeedMarkerCharacter', state.lowSpeedMarkerCharacter); }

            const valIgnoreThresh = document.getElementById('sabside-settings-ignore-threshold').value.trim();
            const matchIgnore = valIgnoreThresh.match(/^([0-9]*\.?[0-9]+)\s*([KkMm]?)$/);
            if (matchIgnore) {
                let num = parseFloat(matchIgnore[1]);
                let unit = matchIgnore[2].toUpperCase();
                if (!isNaN(num)) {
                    num = Math.max(0, num);
                    if (unit === 'K') state.ignoreThreshold = num / 1024;
                    else state.ignoreThreshold = num;
                    Storage.set('ignoreThreshold', state.ignoreThreshold);
                }
            }
            let valPeakCursorFreeze = parseInt(document.getElementById('sabside-settings-peak-freeze').value, 10);
            if (!isNaN(valPeakCursorFreeze)) {
                state.peakCursorFreeze = Math.max(-1, Math.min(9999999, valPeakCursorFreeze));
                Storage.set('peakCursorFreeze', state.peakCursorFreeze);
            }
            let valStorageAlert = parseInt(document.getElementById('sabside-settings-storage-alert').value, 10);
            if (!isNaN(valStorageAlert)) {
                state.storageAlertThreshold = Math.max(5, Math.min(100, valStorageAlert));
                Storage.set('storageAlertThreshold', state.storageAlertThreshold);
            }
            const autoGroupCb = document.getElementById('sabside-settings-auto-group');
            if (autoGroupCb) {
                state.autoGroupServers = autoGroupCb.checked;
                Storage.set('autoGroupServers', state.autoGroupServers);
            }
            const serverStatsCb = document.getElementById('sabside-settings-show-server-stats');
            if (serverStatsCb) {
                state.showServerStats = serverStatsCb.checked;
                Storage.set('showServerStats', state.showServerStats);
            }
            const showQuotaCb = document.getElementById('sabside-settings-show-server-quota');
            if (showQuotaCb) {
                state.showServerQuotaInCards = showQuotaCb.checked;
                Storage.set('showServerQuotaInCards', state.showServerQuotaInCards);
            }
            const invertQuotaCb = document.getElementById('sabside-settings-invert-quota');
            if (invertQuotaCb) {
                state.invertServerQuotaDisplay = invertQuotaCb.checked;
                Storage.set('invertServerQuotaDisplay', state.invertServerQuotaDisplay);
            }

            const excludedServersInput = document.getElementById('sabside-settings-excluded-servers');
            if (excludedServersInput) {
                state.excludedServerNames = excludedServersInput.value;
                Storage.set('excludedServerNames', state.excludedServerNames);
            }

            Render.render(state.lastData);
            Render.renderDisabledServers();

            const colorGradInput = document.getElementById('sabside-settings-speed-bar-color');
            if (colorGradInput) {
                state.speedBarColor = Helpers.cleanSpeedBarColor(colorGradInput.value);
                Storage.set('speedBarColor', state.speedBarColor);
            }
            UI.applySpeedBarColor();
            if (!state.isUserPaused && !state.panelHidden) {
                PollingManager.restartMain();
            }
            Actions.manageStatsTimer(state.lastData);
            UI.hideSettings();
            UI.showToast('Settings saved', 'success');
        },

        setupFloatingMode(panel) {
            const header = panel.querySelector('.sabside-header');
            if (!header) return;

            header.addEventListener('mousedown', (e) => {
                if (e.target.closest('.sabside-btn')) return;
                state.panelIsDragging = true;
                const rect = panel.getBoundingClientRect();
                const currentLeft = parseFloat(panel.style.left) || rect.left;
                const currentTop = parseFloat(panel.style.top) || rect.top;
                panel.style.left = currentLeft + 'px';
                panel.style.top = currentTop + 'px';
                panel.style.right = 'auto';
                state.panelDragOffsetX = e.clientX - currentLeft;
                state.panelDragOffsetY = e.clientY - currentTop;
                panel.style.transition = 'none';
                e.preventDefault();
            });

            document.addEventListener('mousemove', (e) => {
                if (state.panelIsDragging) {
                    let newLeft = e.clientX - state.panelDragOffsetX;
                    let newTop = e.clientY - state.panelDragOffsetY;
                    const sbw = Helpers.getScrollbarWidth();
                    const maxLeft = window.innerWidth - sbw - panel.offsetWidth;
                    const maxTop = window.innerHeight - panel.offsetHeight;
                    newLeft = Math.max(0, Math.min(newLeft, maxLeft));
                    newTop = Math.max(0, Math.min(newTop, maxTop));
                    panel.style.left = newLeft + 'px';
                    panel.style.top = newTop + 'px';
                    panel.style.right = 'auto';
                }
                if (state.panelIsResizing) {
                    const dir = state.panelResizeDirection;
                    const rect = panel.getBoundingClientRect();
                    let newW = parseFloat(panel.style.width) || rect.width;
                    let newH = parseFloat(panel.style.height) || rect.height;
                    const startLeft = parseFloat(panel.style.left) || rect.left;
                    const startTop = parseFloat(panel.style.top) || rect.top;
                    let newLeft = startLeft;
                    let newTop = startTop;

                    const dx = e.clientX - state.panelResizeStartX;
                    const dy = e.clientY - state.panelResizeStartY;

                    if (dir.includes('e')) newW = Math.max(CONFIG.MIN_FLOAT_WIDTH, state.panelResizeStartW + dx);
                    if (dir.includes('w')) {
                        const proposedW = Math.max(CONFIG.MIN_FLOAT_WIDTH, state.panelResizeStartW - dx);
                        const deltaW = state.panelResizeStartW - proposedW;
                        newW = proposedW;
                        newLeft = state.panelResizeStartLeft + deltaW;
                    }
                    if (dir.includes('s')) newH = Math.max(CONFIG.MIN_FLOAT_HEIGHT, state.panelResizeStartH + dy);
                    if (dir.includes('n')) {
                        const proposedH = Math.max(CONFIG.MIN_FLOAT_HEIGHT, state.panelResizeStartH - dy);
                        const deltaH = state.panelResizeStartH - proposedH;
                        newH = proposedH;
                        newTop = state.panelResizeStartTop + deltaH;
                    }

                    const sbw = Helpers.getScrollbarWidth();
                    const maxRight = window.innerWidth - sbw;
                    const maxBottom = window.innerHeight;

                    if (newLeft < 0) {
                        newW = Math.max(CONFIG.MIN_FLOAT_WIDTH, newW + newLeft);
                        newLeft = 0;
                    }
                    if (newTop < 0) {
                        newH = Math.max(CONFIG.MIN_FLOAT_HEIGHT, newH + newTop);
                        newTop = 0;
                    }
                    if (newLeft + newW > maxRight) {
                        newW = Math.max(CONFIG.MIN_FLOAT_WIDTH, maxRight - newLeft);
                    }
                    if (newTop + newH > maxBottom) {
                        newH = Math.max(CONFIG.MIN_FLOAT_HEIGHT, maxBottom - newTop);
                    }

                    panel.style.width = newW + 'px';
                    panel.style.height = newH + 'px';
                    panel.style.left = newLeft + 'px';
                    panel.style.top = newTop + 'px';
                    panel.style.right = 'auto';
                    panel.style.maxHeight = 'none';
                }
            });

            document.addEventListener('mouseup', () => {
                if (state.panelIsDragging) {
                    state.panelIsDragging = false;
                    const rect = panel.getBoundingClientRect();
                    state.panelFloating.x = rect.left;
                    state.panelFloating.y = rect.top;
                    Storage.set('panelFloatingState', state.panelFloating);
                }
                if (state.panelIsResizing) {
                    state.panelIsResizing = false;
                    const rect = panel.getBoundingClientRect();
                    state.panelFloating.w = parseInt(panel.style.width, 10) || rect.width || CONFIG.MIN_FLOAT_WIDTH;
                    state.panelFloating.h = parseInt(panel.style.height, 10) || rect.height || CONFIG.MIN_FLOAT_HEIGHT;
                    state.panelFloating.x = rect.left;
                    state.panelFloating.y = rect.top;
                    Storage.set('panelFloatingState', state.panelFloating);
                }
            });

            panel.querySelectorAll('.sabside-resize-handle').forEach(handle => {
                handle.addEventListener('mousedown', (e) => {
                    state.panelIsResizing = true;
                    state.panelResizeDirection = handle.getAttribute('data-dir') || 'se';
                    state.panelResizeStartX = e.clientX;
                    state.panelResizeStartY = e.clientY;
                    const rect = panel.getBoundingClientRect();
                    state.panelResizeStartW = parseFloat(panel.style.width) || rect.width;
                    state.panelResizeStartH = parseFloat(panel.style.height) || rect.height;
                    state.panelResizeStartLeft = parseFloat(panel.style.left) || rect.left;
                    state.panelResizeStartTop = parseFloat(panel.style.top) || rect.top;
                    panel.style.width = state.panelResizeStartW + 'px';
                    panel.style.height = state.panelResizeStartH + 'px';
                    panel.style.transition = 'none';
                    e.preventDefault();
                    e.stopPropagation();
                });
            });

            window.addEventListener('resize', () => {
                const sbw = Helpers.getScrollbarWidth();
                const rect = panel.getBoundingClientRect();
                const maxRight = window.innerWidth - sbw;
                if (rect.right > maxRight) {
                    panel.style.left = Math.max(0, maxRight - rect.width) + 'px';
                    panel.style.right = 'auto';
                }
            });
        }
    };

    //#endregion UI

    // ═════════════════════════════════════════════════════════════════
    // #region MODAL
    // ═════════════════════════════════════════════════════════════════
    const Modal = {
        overlay: null,
        titleEl: null,
        bodyEl: null,
        closeBtn: null,
        okBtn: null,
        _closeTimer: null,

        init() {
            this.overlay = document.getElementById('sabside-modal-overlay');
            this.titleEl = document.getElementById('sabside-modal-title');
            this.bodyEl = document.getElementById('sabside-modal-body');
            this.closeBtn = document.getElementById('sabside-modal-close');
            this.okBtn = document.getElementById('sabside-modal-ok');

            if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.hide());
            if (this.okBtn) this.okBtn.addEventListener('click', () => this.hide());
            if (this.overlay) {
                this.overlay.addEventListener('click', (e) => {
                    if (e.target === this.overlay) this.hide();
                });
            }
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.overlay && this.overlay.style.display !== 'none') {
                    this.hide();
                }
            });
        },

        show(title, content) {
            if (this._closeTimer) {
                clearTimeout(this._closeTimer);
                this._closeTimer = null;
            }
            if (!this.overlay) this.init();

            const modal = this.overlay ? this.overlay.querySelector('.sabside-modal') : null;
            if (modal) modal.classList.remove('is-closing');

            if (this.titleEl) this.titleEl.textContent = title || '';
            if (this.bodyEl) {
                let html = Helpers.escapeHtml(content || '');
                html = html.replace(/&amp;#10;/g, '&#10;');
                this.bodyEl.innerHTML = html;
            }
            if (this.overlay) this.overlay.style.display = 'flex';
        },

        hide() {
            if (!this.overlay || this.overlay.style.display === 'none') return;
            if (this._closeTimer) clearTimeout(this._closeTimer);

            const modal = this.overlay.querySelector('.sabside-modal');
            if (modal) {
                modal.classList.add('is-closing');
                this._closeTimer = setTimeout(() => {
                    this._closeTimer = null;
                    if (this.overlay) this.overlay.style.display = 'none';
                    modal.classList.remove('is-closing');
                }, 200); // doit correspondre à la durée CSS
            } else {
                this.overlay.style.display = 'none';
            }
        }
    };

    //#endregion MODAL

    // ═════════════════════════════════════════════════════════════════
    // #region ACTIONS
    // ═════════════════════════════════════════════════════════════════
    const Actions = {
        async _performConfigChange(actionFn, successMsg) {
            if (state.isConfiguring) return;
            state.isConfiguring = true;
            const wasAlreadyPaused = state.appPaused;
            const key = await Network.getApiKey();
            if (!key) throw new Error('API key not available');
            try {
                if (!wasAlreadyPaused) {
                    await Network.apiFetchWithAuth('/api?mode=pause');
                    state.appPaused = true;
                    UI.updateFooter(state.lastData);
                    Scheduler.clear('main');
                }

                await actionFn();

                UI.showToast(successMsg, 'success');
                await Network.fetchServerConfig();

                Render.render(state.lastData || { status: { servers: [] } });
                Render.renderDisabledServers();

                if (!wasAlreadyPaused) {
                    await Network.apiFetchWithAuth('/api?mode=resume');
                    state.appPaused = false;
                    if (!state.isUserPaused && !state.panelHidden) {
                        PollingManager.startMain();
                    }
                    UI.updateFooter(state.lastData);
                }
                await Actions.fetchStatus(true);
            } catch (err) {
                console.error('[SAB Monitor] Error during config change:', err);
                UI.showToast('Error: ' + err.message, 'error');
                if (!wasAlreadyPaused && state.appPaused) {
                    try {
                        await Network.apiFetchWithAuth('/api?mode=resume');
                        state.appPaused = false;
                        if (!state.isUserPaused && !state.panelHidden) {
                            PollingManager.startMain();
                        }
                        UI.updateFooter(state.lastData);
                    } catch (resumeErr) {
                        console.error('[SAB Monitor] Error resuming SABnzbd after failed config change:', resumeErr);
                    }
                }
                throw err;
            } finally {
                state.isConfiguring = false;
            }
        },

        async toggleServer(displayName, currentEnable) {
            try {
                const newEnable = currentEnable === 1 ? 0 : 1;
                Helpers.flashServerState(displayName);
                await Actions._performConfigChange(async () => {
                    let realName = '';
                    if (state.serverConfigMap[displayName] && state.serverConfigMap[displayName].name) {
                        realName = state.serverConfigMap[displayName].name;
                    }
                    if (!realName) throw new Error('Internal server name not found for: ' + displayName);
                    await Network.apiFetchWithAuth(`/api?mode=set_config&section=servers&keyword=${encodeURIComponent(realName)}&enable=${newEnable}`);
                    if (state.serverConfigMap[displayName]) state.serverConfigMap[displayName].enable = newEnable;
                }, `Server "${displayName}" ${newEnable === 1 ? 'enabled' : 'disabled'}`);
            } catch (err) {
            }
        },

        async setServerPriority(displayName, newPriority) {
            Helpers.flashServerState(displayName);
            await Actions._performConfigChange(async () => {
                let realName = '';
                if (state.serverConfigMap[displayName] && state.serverConfigMap[displayName].name) {
                    realName = state.serverConfigMap[displayName].name;
                }
                if (!realName) throw new Error('Internal server name not found for: ' + displayName);
                await Network.apiFetchWithAuth(`/api?mode=set_config&section=servers&keyword=${encodeURIComponent(realName)}&priority=${newPriority}`);
                if (state.serverConfigMap[displayName]) {
                    state.serverConfigMap[displayName].priority = newPriority;
                }
            }, `Priority for "${displayName}" set to ${newPriority}`);
        },

        async fetchStatus(ignorePause = false) {
            if (state.isFetching || state.panelHidden) return;
            if ((state.appPaused || state.isUserPaused) && !ignorePause) return;

            state.isFetching = true;
            const wasPausedAtStart = state.appPaused;
            UI.pulseRefreshIcon();
            try {
                const result = await Network.apiFetchWithAuth(CONFIG.API.STATUS);
                const data = result.data;
                await Network.fetchQueueData();
                if (!wasPausedAtStart && state.appPaused) {
                    Actions.forceZeroRender();
                    return;
                }
                if (data && data.status && Array.isArray(data.status.servers)) {
                    if (!state.serverStatsData) {
                        await Network.fetchServerStats();
                        Render.renderDisabledServers();
                    }
                    state.pauseForced = String(data.status.pause_int || "0");
                    Render.render(data);
                    UI.updateFooter(data);
                    Actions.manageStatsTimer(data);
                } else {
                    throw new Error('Unexpected response format');
                }
            } catch (err) {
                console.error('[SAB Monitor]', err);
                throw err;
            } finally {
                state.isFetching = false;
            }
        },

        forceZeroRender() {
            if (!state.lastData && !state.hasRenderedOnce) return;
            let data = state.lastData;
            if (data) {
                data = JSON.parse(JSON.stringify(data));
                const servers = data.status && data.status.servers;
                if (servers) { servers.forEach(s => { s.serverbps = '0'; s.serveractiveconn = 0; s.serveractive = false; s.serverconnections = []; }); }
            }
            state.lastData = data;
            Render.render(data);
            Object.keys(state.serverPeaks).forEach(k => {
                state.serverPeaks[k].value = 0;
                state.serverPeaks[k].timestamp = Date.now();
            });
            Object.keys(state.highSpeedStates).forEach(k => {
                state.highSpeedStates[k].active = false;
                state.highSpeedStates[k].triggeredAt = 0;
                state.highSpeedStates[k].firstSeenAbove = null;
                state.highSpeedStates[k].lastSeenAbove = 0;
            });
            Object.keys(state.slowSpeedStates).forEach(k => {
                state.slowSpeedStates[k].active = false;
                state.slowSpeedStates[k].triggeredAt = 0;
                state.slowSpeedStates[k].firstSeenBelow = null;
                state.slowSpeedStates[k].lastSeenBelow = 0;
            });
            UI.updateFooter(state.lastData);
        },

        async fetchStatsOnly() {
            if (state.panelHidden) return;
            console.log('[SAB Monitor] Auto-refreshing server stats...');
            try {
                await Network.fetchServerStats();
                await Network.fetchServerConfig();
                if (state.serverStatsData && state.lastData) {
                    Render.render(state.lastData);
                }
            } catch (err) {
                console.error('[SAB Monitor] Stats refresh error:', err);
            }
        },

        startStatsTimer() {
            PollingManager.startStats();
        },

        stopStatsTimer() {
            PollingManager.stopStats();
        },

        manageStatsTimer(data) {
            if(!state.showServerStats && !state.showServerQuotaInCards) {
                if (Scheduler.isScheduled('stats')) PollingManager.stopStats();
                return;
            }

            let hasActiveDownload = false;
            if (data && data.status && Array.isArray(data.status.servers)) {
                hasActiveDownload = data.status.servers.some(s => {
                    const speedM = Helpers.parseSpeedMbps(s.serverbps);
                    return s.serveractive && speedM >= state.ignoreThreshold;
                });
            }

            if (hasActiveDownload) {
                if (!Scheduler.isScheduled('stats')) {
                    console.log('[SAB Monitor] Active download detected, starting stats auto-refresh');
                    PollingManager.startStats();
                }
            } else {
                if (Scheduler.isScheduled('stats')) {
                    console.log('[SAB Monitor] No active download, performing final stats refresh before stand-by');
                    this.fetchStatsOnly();
                    PollingManager.stopStats();
                }
            }
        },

        detectSabPauseButton() {
            const btn = document.querySelector('button[data-bind*="pauseToggle"]');
            if (!btn) return null;
            const span = btn.querySelector('span.glyphicon');
            if (!span) return null;
            return { button: btn, isPaused: span.classList.contains('glyphicon-play') };
        },

        updateSabPausedState() {
            const detected = Actions.detectSabPauseButton();
            if (detected) {
                const wasPaused = state.appPaused;
                state.appPaused = detected.isPaused;
                if (wasPaused !== state.appPaused) Actions.handleSabPauseChange();
            }
        },

        handleSabPauseChange() {
            if (state.appPaused) {
                if (!state.isUserPaused) {
                    PollingManager.stopMain();
                    Actions.forceZeroRender();
                }
            } else {
                if (!state.isUserPaused && !state.panelHidden) {
                    PollingManager.startMain();
                }
            }
            UI.updateFooter(state.lastData);
        },

        observeSabPauseButton() {
            const btn = document.querySelector('button[data-bind*="pauseToggle"]');
            if (!btn) return;
            const span = btn.querySelector('span.glyphicon');
            if (!span) return;
            if (state.pauseBtnObserver) { state.pauseBtnObserver.disconnect(); state.pauseBtnObserver = null; }
            const observer = new MutationObserver((mutations) => {
                for (const mutation of mutations) {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                        Actions.updateSabPausedState();
                        break;
                    }
                }
            });
            observer.observe(span, { attributes: true, attributeFilter: ['class'] });
            state.pauseBtnObserver = observer;
            btn.addEventListener('click', () => { setTimeout(Actions.updateSabPausedState, 50); });
            Actions.updateSabPausedState();
        }
    };

    //#endregion ACTIONS

    // ═════════════════════════════════════════════════════════════════
    // #region CLEANUP
    // ═════════════════════════════════════════════════════════════════
    function cleanup() {
        Scheduler.clear('main');
        Scheduler.clear('stats');
        if (state.narrowObserver) { state.narrowObserver.disconnect(); state.narrowObserver = null; }
        if (state.pauseBtnObserver) { state.pauseBtnObserver.disconnect(); state.pauseBtnObserver = null; }
        Object.values(state.flashedServers).forEach(f => {
            if (f && f.timer) clearTimeout(f.timer);
        });
        state.flashedServers = {};
        const panel = document.getElementById('sabside-panel');
        if (panel) panel.remove();
        const fsBtn = document.getElementById('sabside-fullscreen-btn');
        if (fsBtn) fsBtn.remove();
        const toastContainer = document.getElementById('sabside-toast-container');
        if (toastContainer) toastContainer.remove();
    }

    //#endregion CLEANUP

    // ═════════════════════════════════════════════════════════════════
    // #region INIT
    // ═════════════════════════════════════════════════════════════════
    async function init() {

        if (document.getElementById('sabside-panel')) return;
        const panel = document.createElement('div');
        panel.id = 'sabside-panel';

        panel.innerHTML = TEMPLATE.injectValues(TEMPLATE.html);

        GM_addStyle(CSS_STRING);
        document.body.appendChild(panel);

        const directions = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];
        directions.forEach(dir => {
            const handle = document.createElement('div');
            handle.className = `sabside-resize-handle ${dir}`;
            handle.id = `sabside-float-resize-${dir}`;
            handle.dataset.dir = dir;
            panel.appendChild(handle);
        });

        document.getElementById('sabside-header-storage').addEventListener('click', (e) => {
            if (e.target.closest('.sabside-btn')) return;
            UI.toggleSection('sabside-body-storage', 'sectionStorageCollapsed', '#sabside-header-storage .sabside-section-toggle');
        });
        document.getElementById('sabside-header-servers').addEventListener('click', (e) => {
            if (e.target.closest('.sabside-btn')) return;
            UI.toggleSection('sabside-body-servers', 'sectionEnabledCollapsed', '#sabside-header-servers .sabside-section-toggle');
        });
        document.getElementById('sabside-header-disabled').addEventListener('click', (e) => {
            if (e.target.closest('.sabside-btn')) return;
            UI.toggleSection('sabside-body-disabled', 'sectionDisabledCollapsed', '#sabside-header-disabled .sabside-section-toggle');
        });

        document.getElementById('sabside-btn-refresh').addEventListener('click', async (e) => {
            e.stopPropagation();
            await Actions.fetchStatus(true);
            if (state.showServerStats) {
                await Actions.fetchStatsOnly();
            }
            UI.pulseRefreshIcon();
            if (!state.isUserPaused && !state.panelHidden && !state.appPaused) {
                PollingManager.restartMain();
            }
        });
        document.getElementById('sabside-btn-pause').addEventListener('click', UI.togglePause);
        document.getElementById('sabside-btn-hide').addEventListener('click', (e) => { e.stopPropagation(); UI.hidePanel(); });
        document.getElementById('sabside-btn-gear').addEventListener('click', UI.showSettings);
        document.getElementById('sabside-btn-cancel').addEventListener('click', UI.hideSettings);
        document.getElementById('sabside-btn-close').addEventListener('click', UI.hideSettings);
        document.getElementById('sabside-btn-save').addEventListener('click', UI.saveSettings);

        panel.querySelectorAll('#sabside-view-settings input, #sabside-view-settings textarea').forEach(input => {
            input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); UI.saveSettings(); } });
        });

        const gradInput = document.getElementById('sabside-settings-speed-bar-color');
        if (gradInput) gradInput.addEventListener('input', UI.updateSpeedBarColorPreview);

        UI.setupFloatingMode(panel);

        state.narrowObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const width = entry.target.getBoundingClientRect().width;
                if (width < 250) {
                    entry.target.classList.add('sabside-panel-narrow');
                } else {
                    entry.target.classList.remove('sabside-panel-narrow');
                }
            }
        });
        state.narrowObserver.observe(panel);

        const storageBody = document.getElementById('sabside-body-storage');
        const storageToggle = document.querySelector('#sabside-header-storage .sabside-section-toggle');
        if (storageBody && storageToggle) {
            storageBody.style.display = state.sectionStorageCollapsed ? 'none' : 'block';
            storageToggle.innerHTML = state.sectionStorageCollapsed ? '<span class="sabside-toggle-collapsed"></span>' : '<span class="sabside-toggle-expanded"></span>';
        }
        const serversBody = document.getElementById('sabside-body-servers');
        const serversToggle = document.querySelector('#sabside-header-servers .sabside-section-toggle');
        if (serversBody && serversToggle) {
            serversBody.style.display = state.sectionEnabledCollapsed ? 'none' : 'block';
            serversToggle.innerHTML = state.sectionEnabledCollapsed ? '<span class="sabside-toggle-collapsed"></span>' : '<span class="sabside-toggle-expanded"></span>';
        }
        const disabledBody = document.getElementById('sabside-body-disabled');
        const disabledToggle = document.querySelector('#sabside-header-disabled .sabside-section-toggle');
        if (disabledBody && disabledToggle) {
            disabledBody.style.display = state.sectionDisabledCollapsed ? 'none' : 'block';
            disabledToggle.innerHTML = state.sectionDisabledCollapsed ? '<span class="sabside-toggle-collapsed"></span>' : '<span class="sabside-toggle-expanded"></span>';
        }

        if (panel) {
            panel.classList.add('floating');
            const sbw = Helpers.getScrollbarWidth();
            panel.style.left = (state.panelFloating.x !== null ? state.panelFloating.x : (window.innerWidth - sbw - state.panelFloating.w - 20)) + 'px';
            panel.style.top = (state.panelFloating.y !== null ? state.panelFloating.y : 60) + 'px';
            panel.style.width = state.panelFloating.w + 'px';
            panel.style.height = state.panelFloating.h + 'px';
            panel.style.right = 'auto';
            panel.style.maxHeight = 'none';
        }

        UI.createFullscreenButton();
        UI.applyPanelHiddenState();
        UI.applySpeedBarColor();
        Modal.init();
        document.querySelectorAll('.sabside-label-help').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const helpText = el.dataset.help || '';
                const title = el.textContent.trim();
                Modal.show(title, helpText);
            });
        });

        const apiKey = await Network.getApiKey();
        if (apiKey) await Network.fetchBandwidthMax();
        await Network.fetchServerConfig();
        Render.renderDisabledServers();
        try {
            await Network.fetchServerStats();
        } catch (err) {
            console.warn('[SAB Monitor] Initial server stats fetch failed, continuing without stats:', err);
        }

        Actions.observeSabPauseButton();
        if (!document.querySelector('button[data-bind*="pauseToggle"]')) {
            const checkBtn = setInterval(() => {
                if (document.querySelector('button[data-bind*="pauseToggle"]')) {
                    clearInterval(checkBtn);
                    Actions.observeSabPauseButton();
                }
            }, 500);
            setTimeout(() => clearInterval(checkBtn), 10000);
        }

        await Actions.fetchStatus(true);

        if (!state.isUserPaused && !state.panelHidden && !state.appPaused) {
            PollingManager.startMain();
        }

        window.addEventListener('beforeunload', cleanup);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    //#endregion INIT

    // ═════════════════════════════════════════════════════════════════
    // #region API KEY GATE
    // ═════════════════════════════════════════════════════════════════
    const ApiKeyGate = {
        initialized: false,
        _observers: [],
        _listeners: [],
        _stylesAdded: false,

        ensureStyles() {
            if (this._stylesAdded) return;
            this._stylesAdded = true;
            const style = document.createElement('style');
            style.id = 'sabside-api-key-gate-style';
            style.textContent = `
                #sabside-requirements {
                    display: none;
                    padding: 16px;
                    margin: 8px;
                    color: #c0c0c0;
                    font: 12px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    border-left: 3px solid #f0ad4e;
                    background: rgba(240, 173, 78, 0.08);
                }
                #sabside-requirements p { margin: 0 0 10px 0; }
                #sabside-requirements ol { margin: 0; padding-left: 20px; }
                #sabside-requirements li { margin-bottom: 4px; }
                #sabside-requirements a { color: #4fc3f7; text-decoration: underline; }
                #sabside-requirements strong { color: #e0e0e0; }
            `;
            document.head.appendChild(style);
        },

        ensureMessage() {
            const content = document.getElementById('sabside-content');
            if (!content) return false;
            if (document.getElementById('sabside-requirements')) return true;

            const div = document.createElement('div');
            div.id = 'sabside-requirements';
            div.innerHTML =
                '<p>SABside needs the SABnzbd API key to work:</p>' +
                '<ol>' +
                '<li>Copy it from <strong><a href="/config/general">SABnzbd &gt; Settings</a> &gt; Security &gt; API key</strong>.</li>' +
                '<li>Then paste it into SABside settings, and Save.</li>' +
                '</ol>' +
                '&nbsp;' +
                '<p>Also, be sure to check out the <a href="https://github.com/BigHeartLikeThat/SABside#-getting-started" target="_blank">README</a> to complete the rest of the configuration according to your setup and needs.' +
                '<p>Contribute by joining the <a href="https://github.com/BigHeartLikeThat/SABside/discussions" target="_blank">discussions</a>, by reporting <a href="https://github.com/BigHeartLikeThat/SABside/issues" target="_blank">issues</a> or by leaving your <a href="https://greasyfork.org/scripts/587746/feedback" target="_blank">feedback</a>!</p>' +
                '<p>Thank you for supporting SABside! <span class="heart-pulse-animation">💛</span></p>';
            content.insertBefore(div, content.firstChild);
            return true;
        },

        hasApiKey() {
            const input = document.getElementById('sabside-settings-api-key');
            if (input) {
                const fieldVal = (input.value || '').trim();
                if (fieldVal) return true;
            }
            return !!(state.apiKey && String(state.apiKey).trim());
        },

        update() {
            if (!this.ensureMessage()) return;
            const msg = document.getElementById('sabside-requirements');
            const main = document.getElementById('sabside-view-main');
            const settings = document.getElementById('sabside-view-settings');
            if (!msg || !main || !settings) return;

            const hasKey = this.hasApiKey();
            const settingsOpen = settings.style.display !== 'none';

            if (hasKey) {
                msg.style.display = 'none';
                if (!settingsOpen && main.style.display === 'none') {
                    main.style.display = '';
                }
                return;
            }

            if (settingsOpen) {
                msg.style.display = 'none';
            } else {
                msg.style.display = 'block';
                if (main.style.display !== 'none') {
                    main.style.display = 'none';
                }
            }
        },

        init() {
            if (this.initialized) return;
            this.initialized = true;

            this.ensureStyles();

            const settings = document.getElementById('sabside-view-settings');
            const main = document.getElementById('sabside-view-main');

            if (settings) {
                const obs = new MutationObserver(() => this.update());
                obs.observe(settings, { attributes: true, attributeFilter: ['style'] });
                this._observers.push(obs);
            }
            if (main) {
                const obs = new MutationObserver(() => this.update());
                obs.observe(main, { attributes: true, attributeFilter: ['style'] });
                this._observers.push(obs);
            }

            const input = document.getElementById('sabside-settings-api-key');
            if (input) {
                const listener = () => this.update();
                input.addEventListener('input', listener);
                this._listeners.push([input, 'input', listener]);
            }

            const saveBtn = document.getElementById('sabside-btn-save');
            if (saveBtn) {
                const listener = () => {
                    Promise.resolve().then(() => this.update());
                    setTimeout(() => this.update(), 50);
                    setTimeout(() => this.update(), 300);
                };
                saveBtn.addEventListener('click', listener, true);
                this._listeners.push([saveBtn, 'click', listener]);
            }

            this.update();
        }
    };

    (function bootstrapApiKeyGate() {
        if (document.getElementById('sabside-panel')) {
            ApiKeyGate.init();
        } else {
            const obs = new MutationObserver(() => {
                if (document.getElementById('sabside-panel')) {
                    obs.disconnect();
                    ApiKeyGate.init();
                }
            });
            obs.observe(document.body, { childList: true, subtree: true });
        }
    })();
    // #endregion API KEY GATE
})();