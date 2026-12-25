import { selections } from './experience';
import { timeline } from './timeline';
export type Print = { src: string; alt: string; caption?: string; date?: string; location?: string };
export const archive: Print[] = [
    { src: 'hero.jpeg', alt: 'Gurleen Batra in a black saree' },
    ...timeline.filter((item) => ['purdue.png', 'dimensional.png', 'stars-hollow.png'].includes(item.src)).map(({ src, alt }) => ({ src, alt }))
];
export const robots: Print[] = [
    {
        src: 'robot-01.png',
        alt: selections[0].alt
    },
    {
        src: 'robot-02.png',
        alt: selections[1].alt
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
        alt: selections[2].alt
    },
    {
        src: 'robot-06.png',
        alt: 'Placeholder for team build'
    }
];
