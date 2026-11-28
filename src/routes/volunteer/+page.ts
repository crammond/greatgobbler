import { links } from '#lib/race.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  return {
    href: links.volunteer,
    meta: {
      title: 'Volunteer'
    }
  };
};
