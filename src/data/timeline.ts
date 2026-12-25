export type Milestone = {
    year: number;
    month?: string;
    update?: { date: string; label: string };
    title: string;
    src: string;
    alt: string;
    href?: string;
};

// Keep entries in chronological order. A missing link opens the photograph.
export const timeline: Milestone[] = [
    {
        year: 2022,
        month: 'July',
        title: 'I founded The Dimensional Program',
        src: 'dimensional.png',
        alt: 'Placeholder for The Dimensional Program',
        href: '/women-in-stem/'
    },
    { year: 2024, month: 'August', title: 'From India to Purdue', src: 'purdue.png', alt: 'Placeholder for Purdue', href: '/about/' },
    { year: 2024, title: 'I joined ARC · piano hand', src: 'project-1.jpg', alt: 'Robotic fingers over the keyboard', href: '/projects/project-1/' },
    {
        year: 2025,
        month: 'January',
        title: 'Humanoid Robotics Club',
        src: 'project-4.png',
        alt: 'Conceptual leg linkage with three motor axes',
        href: '/projects/project-4/'
    },
    { year: 2025, month: 'February', title: 'I started Stars Hollow Club', src: 'stars-hollow.png', alt: 'Placeholder for Stars Hollow Club' },
    {
        year: 2026,
        month: 'May – July',
        title: 'A summer at Wavelogix',
        src: 'project-2.jpg',
        alt: 'Electronics on the test bench',
        href: '/projects/project-2/'
    },
    {
        year: 2026,
        month: 'August',
        title: 'Clock trees at SoCET',
        src: 'project-3.png',
        alt: 'Two illustrative clock trees with sixteen and sixty-four endpoints',
        href: '/projects/project-3/'
    },
    {
        year: 2026,
        month: 'October – December',
        title: 'ProtoPaw',
        src: 'protopaw.png',
        alt: 'Illustrative sensor glove with finger traces and wrist connection',
        href: '/projects/protopaw/'
    },
    {
        year: 2026,
        month: 'December 4',
        update: { date: '2026-12-04', label: 'RISE at Purdue' },
        title: 'I directed RISE',
        src: 'project-8.jpg',
        alt: 'Demonstrations and a panel at RISE',
        href: '/projects/project-8/'
    },
    { year: 2027, month: 'December', title: 'Expected graduation', src: 'graduation.png', alt: 'Placeholder for a Purdue campus view', href: '/resume/' }
];
