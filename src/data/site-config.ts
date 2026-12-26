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
        src: hero,
        alt: "Gurleen Batra's portfolio"
    },
    headerNavLinks: [
        { text: 'Thoughts', href: '/blog/' },
        { text: 'Recommendations', href: '/recommends/' },
        { text: 'Contact', href: '/contact/' }
    ],
    footerNavLinks: [
        { text: 'Lab', href: '/lab/' },
        { text: 'Currently', href: '/now/' },
        { text: 'Museum', href: '/museum/' },
        { text: 'Timeline', href: '/timeline/' },
        { text: 'Photographs', href: '/photos/' },
        { text: 'Colophon', href: '/colophon/' },
        { text: 'Resume', href: '/resume' },
        {
            text: 'About',
            href: '/about'
        },
        {
            text: 'Engineering',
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
            alt: 'Gurleen Batra in a black saree'
        },
        actions: [
            {
                text: 'Engineering',
                href: '/projects'
            }
        ]
    },
    postsPerPage: 8,
    projectsPerPage: 9
};

export default siteConfig;
