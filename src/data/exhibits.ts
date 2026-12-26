export const paths: Record<string, string[]> = {
    'project-1': ['Target position', 'PID control', 'Finger motor', 'Encoder feedback'],
    'project-2': ['Quectel module', 'Serial data', 'Python test bench', 'Test results'],
    'project-3': ['Clock source', 'H-tree', 'Tap drivers', 'Local clock trees'],
    'project-4': ['Power input', 'Actuation PCB', 'Motor drivers', 'Leg actuators'],
    'project-5': ['Browser location', 'Web app', 'Live updates', 'Map view'],
    'project-6': ['Audio input', 'Filter bands', 'Summing stage', 'Crossover'],
    'project-7': ['Sensor samples', 'Preprocessing', 'Smoothing', 'Lag comparison'],
    protopaw: ['Flex sensor', 'ADC input', 'RP2350', 'Servo PWM']
};
export const timing = [
    { label: 'HCLK skew', before: 0.76, after: 0.045 },
    { label: 'Insertion delay', before: 2.27, after: 0.514 }
];
export const rooms = [
    { id: 'project-1', title: 'Piano hand', part: 'Position control', lab: 'pid' },
    { id: 'protopaw', title: 'ProtoPaw', part: 'Wearable sensing', lab: 'flex' },
    { id: 'project-4', title: 'Humanoid leg', part: 'Actuation electronics', lab: 'servo' }
];

export const catalogue: Record<string, { name: string; focus: string }> = {
    'project-2': { name: 'Embedded Systems Internship — Wavelogix', focus: 'GNSS firmware and hardware-in-the-loop testing' },
    'project-1': { name: 'Piano-playing Robotic Hand', focus: 'Motor control and encoder feedback' },
    protopaw: { name: 'ProtoPaw', focus: 'Glove sensing and servo control on RP2350' },
    'project-3': { name: 'SoCET Clock Optimization', focus: 'Multi-source H-trees on AFTx08' },
    'project-4': { name: 'Humanoid Robotics', focus: 'Leg actuation board and sensor integration' },
    'project-6': { name: 'Audio Equalizer', focus: 'Analog filters, summing and crossover circuits' },
    'project-7': { name: 'Adaptive Cruise Control', focus: 'Noise reduction and sensor lag in MATLAB' },
    'project-5': { name: 'Fire Evacuation & Live Location', focus: 'Location sharing and evacuation routes' }
};
