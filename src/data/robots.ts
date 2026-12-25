import {timeline} from './timeline';
export type Print={src:string;alt:string;caption?:string;date?:string;location?:string};
export const archive:Print[]=[
{src:'hero.jpeg',alt:'Gurleen Batra in a black saree'},
...timeline.filter(item=>item.src!=='graduation.png').map(({src,alt})=>({src,alt}))
];
export const robots:Print[] = [
    {
        src: 'robot-01.png',
        alt: 'Placeholder for electronics bench'
    },
    {
        src: 'robot-02.png',
        alt: 'Placeholder for piano hand'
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
        alt: 'Placeholder for RISE demonstration'
    },
    {
        src: 'robot-06.png',
        alt: 'Placeholder for team build'
    }
];
