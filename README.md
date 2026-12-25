# WK Store

<p align="center">
  <img src="docs/img/banner-store.png" alt="WK Store" width="720">
</p>

Offline PS5 WebKit jailbreak host for either the **Store tile** (`WK Store`) or a standalone **Media tab tile** (`WK Autoloader`). Supports firmware `6.00` to `14.42` and launches **Elf Launcher** or **Payload Manager** automatically after jailbreak.

**Web host:** [https://x-f1reball-x.github.io/wk-store/](https://x-f1reball-x.github.io/wk-store/)

## Step 1: First-time jailbreak from the web host

Use this the first time so you do not need a PC to send payloads:

1. Open [https://x-f1reball-x.github.io/wk-store/](https://x-f1reball-x.github.io/wk-store/) in the PS5 browser.
2. Press **Start Jailbreak** (the chain is picked automatically for your firmware).
3. When it finishes, **Elf Launcher** opens automatically on the console.

## Step 2: Install an offline tile from Elf Launcher

Inside **Elf Launcher**, open the catalog and pick the tile you want:

### Option A: Store tile (`wk-store.elf`)

Replaces the PlayStation Store tile with **WK Store** so you can run the jailbreak offline from the home screen.

- **Fresh console:** run `wk-store.elf`. Wait for the install to finish; the console reboots on its own.
- **Upgrading an existing WK Store install:** run `wk-store-restore.elf` first, then run `wk-store.elf`.

### Option B: Standalone Media tile (`wk-autoloader.elf`)

Installs **WK Autoloader** as a standalone tile in the PS5 **Media** tab without touching the PlayStation Store tile.

- Run `wk-autoloader.elf` from the Elf Launcher catalog.
- Both **WK Autoloader** and **Elf Launcher** appear in the PS5 **Media** tab.

## Release files (manual install via port `9021`)

If you prefer sending payloads from a PC or phone to `elfldr` on port `9021`:

| File | What it does |
|---|---|
| [`WK_Store_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_V1.2.7.elf) | Installs WK Store on the PlayStation Store tile (auto-reboots when done) |
| [`WK_Autoloader_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Autoloader_V1.2.7.elf) | Installs the standalone WK Autoloader tile in the Media tab |
| [`WK_Store_Restore_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_Restore_V1.2.7.elf) | Restores the original PlayStation Store tile (no auto-reboot) |

Always send payloads one at a time, and run Restore first when upgrading an existing Store tile install.

## Supported firmware and chains

| Chain | Firmware |
|---|---|
| **ElNino** | `14.00`, `14.02`, `14.20`, `14.40`, `14.42` |
| **Wobkot** | `6.00`, `6.02`, `7.00`-`7.60`, `8.00`-`8.60`, `9.00`-`9.60`, `10.00`-`10.60`, `11.00`-`11.60`, `12.00`-`12.60`, `13.00`-`13.60` |
| **Relapse** | `7.00` to `13.60` |

## Features

- Works online from the [public host](https://x-f1reball-x.github.io/wk-store/) or offline from the Store tile or Media tab tile.
- Choose between **Elf Launcher** or **Payload Manager** to launch automatically after jailbreak.
- Built-in **Power Off**, **Reboot**, and **Rest Mode** buttons updated for `14.42`.
- Full Store tile restore via `WK_Store_Restore_V1.2.7.elf`.

## Screenshot

<p align="center">
  <img src="docs/screenshots/home.png" alt="WK Store home" width="720">
</p>

## Building from source

Needs [ps5-payload-dev/sdk](https://github.com/ps5-payload-dev/sdk) (with `14.42` support) and `libmicrohttpd`:

```bash
make store SDK=/path/to/ps5-payload-sdk
UI_BRAND=Autoloader make homescreen SDK=/path/to/ps5-payload-sdk
make restore SDK=/path/to/ps5-payload-sdk
```

Outputs `WK_Store_V1.2.7.elf`, `installer.elf` (standalone Media tile), and `WK_Store_Restore_V1.2.7.elf`.

## License

[GNU GPL v3](LICENSE). Third-party code keeps its own license where noted in the repository (for example MIT for [wobkot](https://github.com/ufm42/wobkot)).

## Credits

- [ElNino](https://github.com/BreadJS/elnino) by [BreadJS](https://github.com/BreadJS)
- [Wobkot](https://github.com/ufm42/wobkot) by [ufm42](https://github.com/ufm42)
- Relapse
- [Elf Launcher](https://github.com/X-F1REBALL-X/elf-launcher)
- [Payload Manager](https://github.com/itsPLK/ps5-payload-manager) by [itsPLK](https://github.com/itsPLK)
- [PS5 Payload SDK](https://github.com/ps5-payload-dev/sdk)

Developed by X-F1REBALL-X.
