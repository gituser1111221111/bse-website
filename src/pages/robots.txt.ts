import s from '../../data/site.json'
export function GET(){return new Response('User-agent: *\n'+(s.draft?'Disallow: /':'Allow: /')+'\n')}
