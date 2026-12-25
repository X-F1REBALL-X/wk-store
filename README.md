# WK Store

<p align="center">
  <img src="docs/img/banner-store.png" alt="WK Store" width="720">
</p>

Turns the PS5 Store tile into WK Store, or installs a standalone WK Autoloader tile in the Media tab. Open the tile, start the jailbreak, and launch either Elf Launcher or Payload Manager when it finishes.

Public web host: [https://x-f1reball-x.github.io/wk-store/](https://x-f1reball-x.github.io/wk-store/)

## Quick start

**If WK Store is already installed on the Store tile, send Restore first.** That is required for a clean, stable install.

1. Send [`WK_Store_Restore_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_Restore_V1.2.7.elf) to elfldr on port `9021`, then open elfldr again.
2. Send [`WK_Store_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_V1.2.7.elf) to elfldr on port `9021`.
3. Wait for the install to finish. The console reboots on its own after Store finishes.
4. Open the **Store** tile and press **Start Jailbreak**.

Fresh console with no WK Store yet: skip step 1 and start from step 2.

### Standalone Media tile (without touching PlayStation Store)

Send [`WK_Autoloader_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Autoloader_V1.2.7.elf) to elfldr on port `9021`. It installs **WK Autoloader** and **Elf Launcher** in the PS5 **Media** tab without changing the PlayStation Store tile.

## Features

- Replaces the Store tile with WK Store, or installs as a standalone tile in the Media tab.
- Three jailbreak chains: **ElNino** (14.00 to 14.42), **Wobkot** (6.00 to 13.60), and **Relapse** (7.00 to 13.60).
- Choose between **Elf Launcher** (installed in the Media tab) or **Payload Manager** to launch automatically after a successful jailbreak.
- Works offline after install, or online from the [public host](https://x-f1reball-x.github.io/wk-store/).
- Built-in Rest Mode, Reboot, and Power Off buttons updated for 14.42.
- A separate Restore ELF puts the original PlayStation Store tile back.

## Chains

- **ElNino** (new in 1.2.7) - 14.00, 14.02, 14.20, 14.40, 14.42
- **Wobkot** - offsets for:
  - 6.00, 6.02
  - 7.00, 7.01, 7.20, 7.40, 7.60
  - 8.00, 8.20, 8.40, 8.60
  - 9.00, 9.20, 9.40, 9.60
  - 10.00, 10.20, 10.60
  - 11.00, 11.40, 11.60
  - 12.00, 12.20, 12.40, 12.60
  - 13.00, 13.20, 13.40, 13.60
- **Relapse** - 7.00 to 13.60

## Gallery

<p align="center">
  <img src="docs/screenshots/home.png" alt="WK Store home" width="720">
</p>

## Requirements

- PS5 firmware in the ranges above for the chain you pick.
- elfldr listening on port `9021`.

## Installation

Always send payloads one at a time. Wait between Restore and Store.

### Already have WK Store installed

Restore is required before installing again. Skipping it can leave a bad or unstable install.

1. Send [`WK_Store_Restore_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_Restore_V1.2.7.elf) to elfldr on port `9021`.
2. Open elfldr again on port `9021`.
3. Send [`WK_Store_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_V1.2.7.elf).
4. Wait until install finishes. Store reboots the console by itself.
5. Open the **Store** tile and press **Start Jailbreak**.

### Fresh install (no WK Store yet)

1. Send [`WK_Store_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_V1.2.7.elf) to elfldr on port `9021`.
2. Wait until install finishes. Store reboots the console by itself.
3. Open the **Store** tile and press **Start Jailbreak**.

## Restore the PlayStation Store tile

Send [`WK_Store_Restore_V1.2.7.elf`](https://github.com/X-F1REBALL-X/wk-store/releases/latest/download/WK_Store_Restore_V1.2.7.elf) to elfldr on port `9021`. No reboot after Restore.

Use the same Restore before every Store upgrade when WK Store is already installed.

## Building from source

Needs the [PS5 payload SDK](https://github.com/ps5-payload-dev/sdk) (with 14.42 support) and libmicrohttpd.

```bash
make homescreen SDK=/path/to/ps5-payload-sdk
make store SDK=/path/to/ps5-payload-sdk
make restore SDK=/path/to/ps5-payload-sdk
```

Outputs `installer.elf`, `WK_Store_V1.2.7.elf`, and `WK_Store_Restore_V1.2.7.elf`.

## License

[GNU GPL v3](LICENSE).

Third-party code keeps its own license where noted in the tree (for example MIT for [wobkot](https://github.com/ufm42/wobkot)).

## Credits

- [ElNino](https://github.com/BreadJS/elnino) by [BreadJS](https://github.com/BreadJS)
- [Wobkot](https://github.com/ufm42/wobkot) by [ufm42](https://github.com/ufm42)
- Relapse (PS5 WebKit / kernel chain)
- [Elf Launcher](https://github.com/X-F1REBALL-X/elf-launcher)
- [Payload Manager](https://github.com/itsPLK/ps5-payload-manager) by [itsPLK](https://github.com/itsPLK)
- [PS5 payload SDK](https://github.com/ps5-payload-dev/sdk)

Developed by X-F1REBALL-X.
