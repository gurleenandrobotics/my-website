import { searchEntries } from '../utils/search';
export async function GET() {
    return Response.json(await searchEntries());
}
