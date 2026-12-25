import { timeline } from './timeline';
export type Print = { src: string; alt: string; caption?: string; date?: string; location?: string };
export const archive: Print[] = [
    { src: 'hero.jpeg', alt: 'Gurleen Batra in a black saree' },
    ...timeline.filter((item) => ['purdue.png', 'dimensional.png', 'stars-hollow.png'].includes(item.src)).map(({ src, alt }) => ({ src, alt }))
];
export const robots: Print[] = [
    {
        src: 'robot-01.png',
        alt: 'Circuit boards, cables and test equipment connected on the Wavelogix electronics bench'
    },
    {
        src: 'robot-02.png',
        alt: 'A five-finger robotic hand positioned over the keys of an electronic keyboard'
    },
    {
        src: 'robot-03.png',
        alt: 'Placeholder for sensor glove'
    },
    {
        src: 'robot-04.png',
        alt: 'Placeholder for debugging session'
    },
    {
        src: 'robot-05.png',
        alt: 'Photos from RISE showing student robot demonstrations and a panel discussion'
    },
    {
        src: 'robot-06.png',
        alt: 'Placeholder for team build'
    }
];
