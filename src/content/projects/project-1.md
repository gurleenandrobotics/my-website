---
title: 'Piano-Playing Robotic Hand'
year: "2024 – present"
cover: project-1.jpg
alt: Robotic piano hand
description: I led electronics for our piano hand. Encoder feedback kept finger position error below 10%.
publishDate: 'Aug 01 2024'
order: 2
isFeatured: true
seo:
  image:
    src: '../../assets/images/project-1.jpg'
    alt: Robotic piano hand project preview
---

## Project Overview

Our team built a hand that could play a keyboard wirelessly. I led electronics for Purdue’s Autonomous Robotics Club. To control how far each finger moved, I compared rotary encoder readings with the target position and used the difference to adjust the motor drive.

## What I Built

- **Version 1:** Programmed an ESP32 microcontroller in MicroPython (Thonny IDE) to drive servo and stepper motors controlling each finger.
- **PID Control System:** Implemented a PID feedback loop with rotary encoder input for precise finger positioning, achieving **<10% position error**.
- **Firmware Optimization:** Tuned motor firmware to extract maximum available torque from each actuator.
- **Multi-layer PCB (KiCAD):** Designed a custom board to handle servo and stepper motor control signals cleanly.
- **Power System:** Designed a buck converter + PMOS switch circuit for long-duration plug-and-play operation.
- **BLE Wireless Control:** Integrated Bluetooth Low Energy for wireless piano sheet playback.
- **Version 2 (in progress):** Migrating the architecture to STM32 for greater processing power and peripheral flexibility.

## Tech Stack

- **Microcontrollers:** ESP32 (v1), STM32 (v2)
- **Languages:** MicroPython, C
- **Tools:** KiCAD PCB Design, Thonny IDE
- **Actuators:** Servo motors, stepper motors
- **Sensors:** Rotary encoders

## Role

Electronic Engineering Lead — Autonomous Robotics Club, Purdue University
Club membership since **August 2024**
