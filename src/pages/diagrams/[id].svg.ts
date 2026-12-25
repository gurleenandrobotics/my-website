import { paths } from '../../data/exhibits';
export function getStaticPaths() {
    return Object.keys(paths).map((id) => ({ params: { id } }));
}
export function GET({ params }: { params: { id: string } }) {
    const nodes = paths[params.id];
    const layout = nodes
        .map((name, i) => {
            const x = i * 192 + 12;
            return (
                '<rect x="' +
                x +
                '" y="38" width="163" height="58"/><text x="' +
                (x + 81) +
                '" y="73">' +
                name +
                '</text>' +
                (i < 3 ? '<path d="M' + (x + 163) + ' 67 h28 m-7 -6 7 6 -7 6"/>' : '')
            );
        })
        .join('');
    const feedback = params.id === 'project-1' ? '<path d="M669 96v27H285V96m-6 7 6 -7 6 7"/>' : '';
    return new Response(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 765 148"><title>Illustrative architecture: ' +
            nodes.join(', ') +
            '</title><style>path,rect{fill:none;stroke:#171717;stroke-width:1.4}text{text-anchor:middle;font:16px serif;fill:#171717}</style><rect width="765" height="148" style="stroke:none;fill:#f2f1ec"/>' +
            layout +
            feedback +
            '</svg>',
        { headers: { 'Content-Type': 'image/svg+xml' } }
    );
}
