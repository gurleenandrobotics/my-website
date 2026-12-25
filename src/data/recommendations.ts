// TODO Add the Krillion URL when supplied.
type Entry = { title: string; src: string; alt: string; url?: string; status: 'confirmed' | 'reading-list' | 'draft' };
export const recommendations: { category: string; entries: Entry[] }[] = [
    {
        category: 'Movies',
        entries: [
            {
                title: 'The Shawshank Redemption',
                src: 'the-shawshank-redemption.png',
                alt: 'Image placeholder for The Shawshank Redemption',
                status: 'confirmed'
            },
            {
                title: '3 Idiots',
                src: '3-idiots.png',
                alt: 'Image placeholder for 3 Idiots',
                status: 'confirmed'
            },
            {
                title: 'Confessions of a Shopaholic',
                src: 'confessions-of-a-shopaholic.png',
                alt: 'Image placeholder for Confessions of a Shopaholic',
                status: 'confirmed'
            }
        ]
    },
    {
        category: 'Foods',
        entries: [
            {
                title: 'Cheddar jalapeño nuggets',
                src: 'cheddar-jalapeno-nuggets.png',
                alt: 'Image placeholder for Cheddar jalapeño nuggets',
                status: 'confirmed'
            },
            {
                title: 'Butter garlic naan',
                src: 'butter-garlic-naan.png',
                alt: 'Image placeholder for Butter garlic naan',
                status: 'confirmed'
            }
        ]
    },
    {
        category: 'Games',
        entries: [
            {
                title: 'Krillion',
                src: 'krillion.png',
                alt: 'Image placeholder for Krillion',
                status: 'confirmed'
            }
        ]
    },
    {
        category: 'On my reading list',
        entries: [
            {
                title: 'The Innovators — Walter Isaacson',
                src: 'the-innovators.png',
                alt: 'Image placeholder for The Innovators — Walter Isaacson',
                status: 'reading-list'
            },
            {
                title: 'The Second Machine Age — Erik Brynjolfsson and Andrew McAfee',
                src: 'the-second-machine-age.png',
                alt: 'Image placeholder for The Second Machine Age — Erik Brynjolfsson and Andrew McAfee',
                status: 'reading-list'
            },
            {
                title: 'The Design of Everyday Things — Don Norman',
                src: 'the-design-of-everyday-things.png',
                alt: 'Image placeholder for The Design of Everyday Things — Don Norman',
                status: 'reading-list'
            },
            {
                title: 'The Lessons of History — Will and Ariel Durant',
                src: 'the-lessons-of-history.png',
                alt: 'Image placeholder for The Lessons of History — Will and Ariel Durant',
                status: 'reading-list'
            },
            {
                title: "Surely You're Joking, Mr. Feynman! — Richard Feynman",
                src: 'surely-you-re-joking-mr-feynman.png',
                alt: "Image placeholder for Surely You're Joking, Mr. Feynman! — Richard Feynman",
                status: 'reading-list'
            },
            {
                title: 'The Righteous Mind — Jonathan Haidt',
                src: 'the-righteous-mind.png',
                alt: 'Image placeholder for The Righteous Mind — Jonathan Haidt',
                status: 'reading-list'
            }
        ]
    },
    {
        category: 'Shows',
        entries: []
    },
    {
        category: 'Places',
        entries: []
    },
    {
        category: 'Favorite Things',
        entries: []
    }
];
