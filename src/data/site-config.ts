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
            href: '/women-in-stem'
        },
        {
            text: 'Gurleen Recommends',
            href: '/recommends'
        },
        { text: 'Lab', href: '/lab/' },
        { text: 'Meet', href: '/meet/' },
        { text: 'Search', href: '/search/' }
    ],
    footerNavLinks: [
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
            alt: 'Gurleen Batra in a black saree'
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
    postsPerPage: 8,
    projectsPerPage: 9
};

export default siteConfig;
