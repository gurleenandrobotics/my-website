import avatar from '../assets/images/avatar.jpeg';
import hero from '../assets/images/hero.jpeg';
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://gurleenbatra.netlify.app',
    avatar: {
        src: avatar,
        alt: 'Gurleen Batra'
    },
    title: 'Gurleen Batra',
    description: 'Computer engineering student at Purdue building robotics, embedded systems, and custom PCBs.',
    image: {
        src: '/dante-preview.jpg',
        alt: "Gurleen Batra's portfolio"
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'Projects',
            href: '/projects'
        },
        {
            text: 'Thoughts',
            href: '/blog'
        },
        {
            text: 'Women in STEM',
            href: '/tags'
        },
        {
            text: 'Gurleen Recommends',
            href: '/recommends'
        }
    ],
    footerNavLinks: [
        {
            text: 'About',
            href: '/about'
        },
        {
            text: 'Contact',
            href: '/contact'
        },
        {
            text: 'Projects',
            href: '/projects'
        }
    ],
    socialLinks: [
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/gurleenbatra/'
        },
        {
            text: 'Instagram',
            href: 'https://www.instagram.com/gurleenkbatra/'
        },
        {
            text: 'GitHub',
            href: 'https://github.com/gurleenandrobotics'
        }
    ],
    hero: {
        title: 'Gurleen Batra',
        image: {
            src: hero,
            alt: 'beautiful photo of gurleen batra in a black saree'
        },
        actions: [
            {
                text: 'Get in touch',
                href: '/contact'
            },
            {
                text: 'View projects',
                href: '/projects'
            }
        ]
    },
    subscribe: {
        enabled: true,
        title: 'for gurleens thoughts.',
        text: 'one update per week. All the latest posts directly in your inbox.',
        form: {
            action: '#'
        }
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
