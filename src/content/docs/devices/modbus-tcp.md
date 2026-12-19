---
title: Modbus TCP General Guide
description: Practical networking and setup checklist for connecting Modbus TCP inverters, batteries, and meters to FTW.
---

Most inverters, hybrid batteries, and smart meters in FTW communicate locally over **Modbus TCP**. Unlike cloud APIs, Modbus TCP stays on your home LAN and keeps working even if the internet drops.

## Before you start

1. **Same local network (LAN):** Place your FTW computer and your inverter/battery on the same subnet, or ensure routing/firewall rules allow TCP traffic between them.
2. **Wired Ethernet beats Wi-Fi:** If your inverter or battery has an Ethernet port or wired dongle, prefer it over Wi-Fi for reliable control.
3. **Reserve static IPs (DHCP reservations):** In your router, assign a fixed local IP address to both your FTW box and every Modbus TCP device so connections do not break after a router reboot.

## What you need from each device

- **Local IP address** (for example `192.168.1.x` — check your router's DHCP client list).
- **TCP port:** The Modbus standard default is **`502`**, though some manufacturers use a different port (for example SolarEdge commonly uses **`1502`**). Always check your brand's guide.
- **Unit ID (Slave ID):** Usually `1` (or `0` / `255` depending on the manufacturer or daisy-chained devices).
- **Modbus TCP enabled on the device:** Many inverters ship with Modbus TCP disabled by default and require enabling it in the manufacturer's installer app, local web UI, or front display.

## Common Modbus TCP pitfalls

| Symptom | Likely cause & what to check |
| --- | --- |
| Connection refused | Modbus TCP is not enabled on the inverter/dongle, or you are using the wrong TCP port. |
| Connection timeout | Wrong IP address, device is on an isolated guest/IoT VLAN, or firewall blocks the port. |
| Drops out or intermittent reads | **Single-client limit:** Many inverters and Wi-Fi dongles only allow **one** active Modbus TCP connection at a time. Make sure Home Assistant, another EMS, or a second FTW box is not polling the same device simultaneously. |
| Reads work, control does not | Check whether your FTW driver supports control in the [Supported Devices Catalog](/docs/devices/catalog/), and verify remote/external control is enabled in the inverter's settings. |

## Next

Pick your brand in the sidebar or check the full [Supported Devices Catalog](/docs/devices/catalog/).
