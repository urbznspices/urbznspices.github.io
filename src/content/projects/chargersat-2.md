---
title: "ChargerSat-2"
tagline: "Communications engineering and work planning for a 12U CubeSat that will demonstrate onboard autonomous fault detection."
role: "Bus Subsystem Deputy Lead & Communications Lead"
org: "UAH IDEAS Lab · i³ Lab"
category: "Spacecraft systems · RF communications"
dates: "Feb 2026 – Present"
status: "In development"
teamSize: "8 subsystem teams"
order: 1
featured: true
tools: ["Link budgets", "Python", "NASA SE (SP-2016-6105)", "Requirements", "WBS & scheduling", "GitHub Projects"]
cover: "/images/chargersat-cover.svg"
coverAlt: "Illustration of a CubeSat in low Earth orbit with downlink beams to ground stations."
hero: "/images/chargersat-team.webp"
heroAlt: "Arel Urbanozo with members of the ChargerSat-2 team at the Space & Missile Defense (SMD) Symposium, Huntsville, August 2026."
summary:
  challenge: "Develop a university 12U CubeSat under NASA Class D practice: a reusable bus plus an onboard AI that monitors spacecraft telemetry for faults."
  contribution: "Communications Lead for the RF link, from link budget to licensing strategy, and deputy lead for the bus subsystem. Earlier, I coordinated interfaces and requirements across eight subsystem teams."
  result: "Showed a 50 Mbps X-band LEO downlink closed at +4.04 dB margin. Identified a frequency-band constraint that led to a re-plan of the cislunar communications architecture. Built the work breakdown structures and schedule model for communications and power."
metrics:
  - { value: "12U", label: "CubeSat bus, NASA Class D" }
  - { value: "+4.04 dB", label: "LEO X-band link margin at 50 Mbps" }
  - { value: "~200", label: "work elements planned across communications and power" }
  - { value: "8", label: "subsystem teams coordinated, Feb–Nov 2026" }
---

## Overview

ChargerSat-2 is a 12U CubeSat in development at UAH's IDEAS Lab and i³ Lab. It has two objectives:

1. Provide a **reusable spacecraft bus** that future university missions can build on.
2. Demonstrate an **onboard AI model** that monitors the spacecraft's own telemetry for faults.

The program follows NASA Class D practice for a technology demonstration.

## My role

I hold two positions and report to the Chief Engineer and Mission Manager.

- **Communications Lead.** I am responsible for the RF link: telemetry and command, the high-rate payload downlink, link budgets, ground-station planning and spectrum licensing strategy.
- **Bus Subsystem Deputy Lead.** I help plan and track the bus subsystem work, which has included the work breakdown structures and schedule model for communications and power.

From February to November 2026 I also coordinated subsystem interfaces, decomposed requirements and planned verification across eight subsystem teams. That work now belongs to the project's systems engineering team.

## Technical approach

### Communications architecture and link analysis

In 2026 the mission studied a primary LEO orbit along with deep-space variants. I wrote the communications plan and the link-margin analysis for those cases. It evaluated each candidate data rate against a 3 dB margin requirement at a 5° elevation mask.

| Case | Result | Outcome |
|---|---|---|
| LEO X-band, 50 Mbps | **+4.04 dB** | Met the requirement |
| LEO X-band, 100 Mbps | +2.03 dB | Failed the 3 dB requirement |
| Deep space X-band payload link | Did not close | Not viable for deep-space variants |
| Deep space S-band telemetry, low rate | Closed | Carried forward for deep-space variants |

The 100 Mbps option was attractive on paper, and the analysis showed that it did not meet the margin requirement before it became a commitment. The payload has changed since this analysis, so the link analysis is being redone.

### Frequency allocation finding

While reconciling the radio hardware against NASA's Deep Space Network, I found that the baselined X-band radio **could not tune into the 8400–8450 MHz deep-space allocation** the DSN uses. An accessory that had been treated as the fix only protects the DSN from interference. It does not move the radio into that band.

The consequences:

- The cislunar architecture was re-planned around **S-band** telemetry or commercial lunar ground networks, rather than assuming DSN X-band access.
- I set **FCC Part 5 Experimental licensing** as the primary regulatory path, with a documented fallback.

### Work planning and power

- **Work breakdown and schedule.** I built the work breakdown structures for the communications and power subsystems, about 200 work elements in total, along with a schedule model that stays in sync with the team's GitHub Projects. I used them to brief re-plan options to project leadership.
- **Power modes and energy balance.** With the power lead, I audited the power sources, built a power modes model in Python, and ran an independent energy-balance check.

## Results

- A LEO downlink analysis with quantified margin, and a clear reason for rejecting the higher-rate option.
- An early, documented resolution of a frequency-allocation issue that would otherwise have surfaced much later in the design.
- Work breakdown structures and a schedule model that the communications and power teams plan against.

## Lessons learned

A link budget or an interface check is valuable because it gives two teams one number to work from while changes are still cheap.

*This page is a public summary. Detailed analyses, vendor data and internal documents belong to the ChargerSat-2 program and aren't reproduced here.*
