import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(({ locals }, next) => {
  const route = locals.starlightRoute;
  if (route.entry.id === '404') {
    route.head = route.head.filter(({ attrs }) => attrs?.rel !== 'canonical' && attrs?.property !== 'og:url');
    route.head.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } });
  }
  return next();
});
