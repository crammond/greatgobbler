import { links } from '#lib/race.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
  return {
    href: links.courseMap,
    meta: {
      title: 'Course Information'
    }
  };
};
