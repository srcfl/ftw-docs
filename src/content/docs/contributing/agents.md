---
title: For AI Agents & LLMs
description: How AI agents and LLMs can read FTW documentation cleanly and submit verified pull requests.
---

FTW Docs is built to be **machine-readable end to end** — both for reading/answering user questions and for proposing updates via pull requests.

## Reading the documentation

| Endpoint | Contents |
| --- | --- |
| [`/docs/llms.txt`](/docs/llms.txt) | Structured index of all English and Swedish pages with direct `.md` links |
| [`/docs/llms-en.txt`](/docs/llms-en.txt) | English-only index |
| [`/docs/llms-sv.txt`](/docs/llms-sv.txt) | Swedish-only index |
| [`/docs/llms-full.txt`](/docs/llms-full.txt) | All English and Swedish documentation in one clean Markdown file |
| [`/docs/llms-full-en.txt`](/docs/llms-full-en.txt) | Full English documentation in one file |
| [`/docs/llms-full-sv.txt`](/docs/llms-full-sv.txt) | Full Swedish documentation in one file |
| `/docs/<path>.md` | Clean Markdown for any individual page (e.g. [`/docs/devices/pixii.md`](/docs/devices/pixii.md)) |

## Contributing via Pull Request

Read [`AGENTS.md`](https://github.com/srcfl/ftw-docs/blob/main/AGENTS.md) in the repository root before opening a PR. Key rules:

1. **Ground truth only:** Verify every protocol, driver ID, port, and setup note against [`srcfl/device-drivers`](https://github.com/srcfl/device-drivers) (`devices.yaml`), [`srcfl/ftw/docs`](https://github.com/srcfl/ftw/tree/master/docs), or confirmed hardware. Never invent register numbers or menu paths.
2. **Public repository:** Never include customer data, usernames, serial numbers, email addresses, private IPs, or secrets.
3. **Device guide frontmatter:** Include `manufacturer`, `protocols`, `driver_ids`, and `control_supported` in every brand guide.
4. **Run checks locally:**
   ```bash
   npm ci
   npm run check
   npm run build
   ```
