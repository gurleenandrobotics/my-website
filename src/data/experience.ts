export const experience = [
    {
        id: "experience-wavelogix",
        role: "Embedded Systems Intern",
        company: "Wavelogix, Inc.",
        dates: "May-Jul 2026",
        projectId: "project-2",
        teaser: "I built a test bench that torture-tests GNSS firmware and measures every bit of power it uses.",
        bullets: [
            "→ Deployed production C GNSS firmware on Quectel 4G modules using an FSM; maintained sub-2.0 HDOP",
            "→ Built automated HIL test bench (Python, RPi, Nordic PPK2) for firmware validation & power profiling",
            "→ Resolved STM32 telemetry bug + wrote unit tests; built full-stack Python GUI for manufacturing workflows"
        ]
    },
    {
        id: "experience-arc",
        role: "Electronics Lead",
        company: "Autonomous Robotics Club",
        dates: "Aug 2024-Present",
        projectId: "project-1",
        teaser: "A robotic hand that plays piano, running on electronics I designed myself.",
        bullets: [
            "→ Built piano-playing robotic hand; PID finger control with <10% position error",
            "→ Designed multi-layer PCB (KiCAD), buck converter, PMOS switch, and BLE wireless control",
            "→ Migrating architecture from ESP32/MicroPython to STM32 for v2"
        ]
    },
    {
        id: "experience-socet",
        role: "Undergraduate Researcher",
        company: "SoCET",
        dates: "Aug 2026-Present",
        projectId: "project-3",
        teaser: "Making sure a chip's clock signal arrives everywhere at the same time.",
        bullets: [
            "→ H-tree-based global clock distribution for the AFTx08 SoC in Synopsys Fusion Compiler (Tcl)",
            "→ Configured clock buffers and routing to minimize skew in multi-source Clock Tree Synthesis (CTS)"
        ]
    },
    {
        id: "experience-humanoid",
        role: "Electrical Engineer",
        company: "Humanoid Robotics Club",
        dates: "Jan 2025-Present",
        teaser: "Designing the power and control boards for a humanoid robot's legs.",
        bullets: [
            "→ Led PCB design for the full-leg actuation system (Altium Designer)",
            "→ Hardware testing & validation using proprietary Unitree software; sensor integration"
        ]
    },
    {
        id: "experience-rise",
        role: "Director of RISE",
        company: "Robotics & Intelligent Systems Expo",
        projectId: "project-8",
        teaser: "Running a student-led robotics expo, from sponsors to showtime."
    },
    {
        id: "experience-mlh",
        role: "Fire Evacuation and Live Location App",
        company: "MLH x Innovate Her hackathon",
        projectId: "project-5",
        teaser: "A real-time evacuation app that won 1st place at an MLH hackathon."
    }
];
