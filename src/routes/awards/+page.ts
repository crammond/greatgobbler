import { links } from '#lib/race.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  return {
    href: links.awards,
    meta: {
      title: 'Awards'
    }
  };
};
