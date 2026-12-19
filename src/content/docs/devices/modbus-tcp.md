---
title: Modbus TCP General Guide
description: Practical networking, common ports, verification, and troubleshooting checklist for connecting Modbus TCP devices to FTW.
---

Most inverters, hybrid batteries, and smart meters in FTW communicate locally over **Modbus TCP**. Unlike cloud APIs, Modbus TCP stays on your home LAN and keeps working even if your internet drops.

## Prerequisites

1. **Same local network (LAN):** Place your FTW computer and your inverter/battery on the same subnet, or ensure firewall rules allow TCP traffic between them.
2. **Wired Ethernet beats Wi-Fi:** If your inverter or battery has an Ethernet port, prefer it over a Wi-Fi dongle for reliable control and fewer dropped sockets.
3. **Static IP (DHCP reservation):** Reserve a fixed local IP address in your router for both your FTW box and every Modbus TCP device so connections survive router reboots.

## Common TCP ports & Unit IDs

Port **`502`** is the Modbus TCP standard, but several brands use other ports by default:

| Brand / Equipment | Common TCP port | Typical Unit ID |
| --- | --- | --- |
| Standard Modbus TCP (Sungrow, SMA, Fronius, Ferroamp, Victron, Pixii) | `502` | `1` (or `0` / `255`) |
| SolarEdge | `1502` (or `502`) | `1` |
| Huawei (SDongle) | `502` or `6607` | `1` |
| Deye / Solarman Wi-Fi logger | `8899` (or `502` via TCP gateway) | `1` |

Always confirm the configured port and Unit ID in your inverter's app or local web UI.

## How to verify Modbus TCP is open

From any computer on the same LAN:

- **Quick TCP port test (Linux/macOS):** `nc -zv <inverter-ip> 502` (replace `502` with `1502` or `6607` as needed).
- **GUI tool:** Use **QModMaster** (**Options → Modbus TCP**, enter Slave IP, TCP port, Unit ID `1`, and click **Connect**). A green status indicator confirms Modbus TCP is reachable.

## Troubleshooting

See the full [Troubleshooting & FAQ](/docs/troubleshooting/) guide for step-by-step fixes:

- [Modbus connection refused](/docs/troubleshooting/#modbus-connection-refused)
- [Stale or ghost Modbus TCP socket](/docs/troubleshooting/#stale-modbus-socket)
- [Multiple Modbus masters / single-client limit](/docs/troubleshooting/#multiple-modbus-masters)
- [Device IP address changed](/docs/troubleshooting/#ip-address-changed)
