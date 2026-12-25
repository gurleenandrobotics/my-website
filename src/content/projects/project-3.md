---
title: 'SoCET Clock Tree Synthesis — AFTx08 SoC'
year: "2026"
cover: project-3.png
alt: Two illustrative clock trees with sixteen and sixty-four endpoints
description: I compared two clock distribution networks and automated tap driver setup in Tcl.
publishDate: 'Aug 01 2026'
---

## Overview

**Undergraduate Researcher — SoCET Design Flow: Clock Optimization**
Purdue University | **August – December 2026**

## Distributing the clock

Signals traveling along different paths can reach their destinations at different times. I worked on two related questions for AFTx08. How long did the clock take to arrive, and how much did arrival time vary across the chip?

I used Synopsys Fusion Compiler to compare 4×4 and 8×8 multisource H-trees. Moving from one grid to the other meant going from 16 to 64 tap drivers. I automated driver setup in Tcl so I could repeat the process for both configurations.
