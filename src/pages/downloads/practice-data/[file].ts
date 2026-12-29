import type { APIRoute, GetStaticPaths } from 'astro';
import { DOWNLOADS } from '../../../data/practice-bundle';

export const getStaticPaths: GetStaticPaths = () => DOWNLOADS.map((d) => ({ params: { file: d.file } }));

export const GET: APIRoute = ({ params }) => {
  const d = DOWNLOADS.find((x) => x.file === params.file)!;
  return new Response(d.body, { headers: { 'Content-Type': d.type } });
};
