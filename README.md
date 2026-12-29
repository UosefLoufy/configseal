# ConfigSeal

**Offline config-to-evidence network audit — in your client's language.**

ConfigSeal reads exported firewall and network device configurations and turns them
into a client-ready evidence pack: findings with the exact config lines behind them,
shadowed / any-any / unused rule detection, VLAN & IP inventory, remediation
snippets, and a mapping to NIS2 Art. 21, ISO 27001, SOC 2 and CIS Controls.

Everything runs **fully offline on your own machine**. Configurations never leave
the audit computer — no cloud upload, no account, no telemetry. Built for MSPs,
consultants and internal network teams who cannot hand client configs to a SaaS.

## Why offline matters

A firewall config is a map of everything worth attacking. Cloud audit tools ask
you to upload that map. ConfigSeal doesn't: parsing, rules and report generation
all happen locally, and secrets are redacted at ingestion before anything is stored.

Evidence, not certification: ConfigSeal documents what the exported configurations
show and maps findings to the control families they speak to. It does not certify
compliance with any framework — that judgement stays with the auditor.

## Languages

Reports and interface in six languages from day one:

English · Español · Português (BR) · Deutsch · Français · العربية (RTL)

## Supported devices (first release)

- Cisco IOS / IOS-XE and ASA
- Fortinet FortiGate
- MikroTik RouterOS

Palo Alto and Sophos follow in the next release. Windows and Linux first.

## See the output

Example evidence packs for an illustrative example company (fictional data),
8 pages each:

- [English](sample-pack-en.pdf)
- [Español](sample-pack-es.pdf)
- [Português (BR)](sample-pack-pt-br.pdf)
- [Deutsch](sample-pack-de.pdf)
- [Français](sample-pack-fr.pdf)
- [العربية](sample-pack-ar.pdf)
- [Findings & asset registers (Excel)](sample-registers.xlsx)

## Trial

ConfigSeal will launch with a **one-month free full trial** — every vendor, every
language, full evidence packs. Founding pricing will be announced to the waitlist
first.

## Join the waitlist

Open the [project page](index.html) and leave your email, or watch this repository
for the first release.
