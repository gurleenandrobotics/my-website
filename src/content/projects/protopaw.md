---
title: ProtoPaw
year: "2026"
cover: protopaw.png
alt: Illustrative sensor glove with finger traces and wrist connection
description: I used an RP2350 to translate finger movement into servo commands.
order: 4
---

October – December 2026

## From a bend to a motor command

For ProtoPaw, I worked on controlling a robotic hand with a wearable glove. I read the flex sensors through the RP2350’s analog-to-digital converter and used I2C to communicate with the inertial measurement unit. On the actuator side, I used pulse-width modulation to command a finger servo.

## Display, storage and board design

I used SPI for the TFT display and microSD storage, with FAT32 for the files. I also designed a four-layer PCB.
