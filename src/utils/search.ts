import { catalogue } from '../data/exhibits';
import { program, initiatives } from '../data/outreach';
import { getCollection } from 'astro:content';
import { email, locationName } from '../data/archive';
import { recommendations } from '../data/recommendations';
import { timeline } from '../data/timeline';
import { writing } from '../utils/data-utils';

export async function searchEntries() {
    const [projects, pages, posts] = await Promise.all([getCollection('projects'), getCollection('pages'), writing()]);
    const entries = [
        { title: 'Engineering lab', href: '/lab/', terms: 'servo PWM simulation finger SPI UART PID I2C clock trees flex sensor' },
        { title: 'Robot museum', href: '/museum/', terms: 'Piano hand ProtoPaw leg' },
        { title: 'Currently', href: '/now/', terms: 'STM32 migration now' },
        ...projects.map(({ id, data, body }) => ({
            title: data.title,
            href: '/projects/' + id + '/',
            terms: [catalogue[id]?.name, catalogue[id]?.focus, data.year, data.description, body].join(' ')
        })),
        ...pages
            .filter((page) => page.id !== 'terms')
            .map(({ id, data, body }) => ({ title: data.title, href: '/' + id + '/', terms: id === 'resume' ? body?.replace(/GPA [0-9.]+/g, '') : body })),
        ...posts.map(({ id, data, body }) => ({ title: data.title, href: '/blog/' + id + '/', terms: [data.excerpt, ...data.tags, body].join(' ') })),
        {
            title: 'Recommendations',
            href: '/recommends/',
            terms: recommendations
                .flatMap((group) => [group.category, ...group.entries.filter((entry) => entry.status !== 'draft').map((entry) => entry.title)])
                .join(' ')
        },
        { title: 'Through the years', href: '/timeline/', terms: timeline.map((item) => item.year + ' ' + item.title).join(' ') },
        { title: 'Photographs', href: '/photos/', terms: 'Gurleen + Robots archive engineering university events' },
        { title: 'Engineering', href: '/projects/', terms: 'projects engineering robotics' },
        { title: 'Thoughts', href: '/blog/', terms: 'writing essays blog' },
        { title: 'Gurleen Batra', href: '/', terms: 'home' }
    ];
    return entries.map((item) => ({
        ...item,
        terms:
            item.href === '/women-in-stem/'
                ? JSON.stringify([program, ...initiatives])
                : item.href === '/contact/'
                  ? email + ' ' + locationName + ' LinkedIn GitHub'
                  : item.terms?.replace(/<!--[\s\S]*?-->/g, '')
    }));
}
