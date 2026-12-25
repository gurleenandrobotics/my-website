// Put photos in public/ and enter paths starting with /, plus alt text and captions.
export const robots = [
    { src: '', alt: '', caption: '[Robot 1 caption]' },
    { src: '', alt: '', caption: '[Robot 2 caption]' },
    { src: '', alt: '', caption: '[Robot 3 caption]' },
    { src: '', alt: '', caption: '[Robot 4 caption]' },
    { src: '', alt: '', caption: '[Robot 5 caption]' },
    { src: '', alt: '', caption: '[Robot 6 caption]' },
];

type Entry = { name: string; why: string; url?: string };

export const recommendations: { title: string; entries: Entry[] }[] = [
    {
        title: "Movies",
        entries: [
            { name: '[Movie 1]', why: '[Why I love it]' },
            { name: '[Movie 2]', why: '[Why I love it]' },
            { name: '[Movie 3]', why: '[Why I love it]' },
        ]
    },
    {
        title: "Shows",
        entries: [
            { name: '[Show 1]', why: '[Why I love it]' },
            { name: '[Show 2]', why: '[Why I love it]' },
            { name: '[Show 3]', why: '[Why I love it]' },
        ]
    },
    {
        title: "Games",
        entries: [
            { name: 'Krillion', why: '[Why I love it]', url: '' }, // TODO: Add Krillion URL
            { name: '[Game 2]', why: '[Why I love it]' },
            { name: '[Game 3]', why: '[Why I love it]' },
        ]
    },
    {
        title: "Foods",
        entries: [
            { name: '[Food 1]', why: '[Why I love it]' },
            { name: '[Food 2]', why: '[Why I love it]' },
            { name: '[Food 3]', why: '[Why I love it]' },
        ]
    },
    {
        title: "Places",
        entries: [
            { name: '[Place 1]', why: '[Why I love it]' },
            { name: '[Place 2]', why: '[Why I love it]' },
            { name: '[Place 3]', why: '[Why I love it]' },
        ]
    },
    {
        title: "Gurleen's Favorite Things",
        entries: [
            { name: '[Favorite thing 1]', why: '[Why I love it]' },
            { name: '[Favorite thing 2]', why: '[Why I love it]' },
            { name: '[Favorite thing 3]', why: '[Why I love it]' },
        ]
    },
];
