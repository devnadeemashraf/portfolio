import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../keystatic.config';
import { keystaticEnabled } from '@/lib/keystatic-enabled';

const handler = makeRouteHandler({ config });
const gone = () => new Response('Not found', { status: 404 });

export const GET = keystaticEnabled ? handler.GET : gone;
export const POST = keystaticEnabled ? handler.POST : gone;
