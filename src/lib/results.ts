export type ResultYear = {
  year: number;
  /** Original results page (kept for archival reference; not shown on the site when `wayback` is set). */
  url: string;
  /** Archived copy or mirror, preferred when the original is gone. */
  wayback?: string;
  /** Finisher count from the backups in results/ (spreadsheet, or results/<year>/results.csv); null when not on file. */
  finishers: number | null;
  /** 2003–2005 were run as the Nashua High Alumni X‑Country Race. */
  alumni?: boolean;
  note?: string;
};

export const results: ResultYear[] = [
  {
    year: 2026,
    url: 'https://results.project88hub.com/e/great-gobbler-5k-2026?race_uuid=ee161afb-53d2-4cd2-9184-7620f691222a',
    finishers: 1238
  },
  {
    year: 2025,
    url: 'https://www.athlinks.com/event/15908/results/Event/1128690/Results',
    finishers: 1349
  },
  {
    year: 2024,
    url: 'https://www.athlinks.com/event/15908/results/Event/1095401/Results',
    finishers: 992
  },
  {
    year: 2023,
    url: 'https://raceday.enmotive.com/#/events/2023-great-gobbler-5k/results',
    wayback: 'https://gallery.us.runnertag.site/events/2023-great-gobbler-5k#results',
    finishers: 1047
  },
  {
    year: 2022,
    url: 'https://www.secondwindtiming.com/result-page/?id=227072',
    finishers: 1027
  },
  {
    year: 2021,
    url: 'https://www.secondwindtiming.com/result-page/?id=187241',
    finishers: 814
  },
  {
    year: 2020,
    url: 'https://runsignup.com/Race/Results/99251#resultSetId-215368;perpage:100',
    finishers: 13,
    note: 'Virtual race'
  },
  {
    year: 2019,
    url: 'https://www.3craceproductions.com/raceresults.php?raceId=2146&type=LINKS0',
    wayback:
      'https://www.secondwindtiming.com/wp-content/uploads/2021/02/GreatGobbler5K2019Results.htm',
    finishers: 916
  },
  {
    year: 2018,
    url: 'http://3craceproductions.com/raceresults.php?raceId=2025&type=LINKS0',
    wayback:
      'https://www.secondwindtiming.com/wp-content/uploads/2021/02/GreatGobbler5K2018Results.htm',
    finishers: 722
  },
  {
    year: 2017,
    url: 'http://www.coolrunning.com/results/17/nh/Nov23_GreatG_set1.shtml',
    wayback:
      'https://web.archive.org/web/20190403145618/http://www.coolrunning.com/results/17/nh/Nov23_GreatG_set1.shtml',
    finishers: 1110
  },
  {
    year: 2016,
    url: 'https://www.secondwindtiming.com/wp-content/uploads/2021/02/GreatGobbler5K2016Results.htm',
    finishers: 1060
  },
  {
    year: 2015,
    url: 'http://www.coolrunning.com/results/15/nh/Nov26_GreatG_set1.shtml',
    wayback: 'https://www.athlinks.com/event/15908/results/Event/496112',
    finishers: 921
  },
  {
    year: 2014,
    url: 'http://www.coolrunning.com/results/14/nh/Nov27_GreatG_set1.shtml',
    wayback:
      'https://web.archive.org/web/20191026172641/http://www.coolrunning.com/results/14/nh/Nov27_GreatG_set1.shtml',
    finishers: 591
  },
  {
    year: 2013,
    url: 'http://www.coolrunning.com/results/13/nh/Nov28_GreatG_1_set1.shtml',
    wayback:
      'https://web.archive.org/web/20150428045407/http://www.coolrunning.com/results/13/nh/Nov28_GreatG_1_set1.shtml',
    finishers: 859
  },
  {
    year: 2012,
    url: 'http://www.millenniumrunning.com/results-great-gobbler-thanksgiving-5k-2012/4636',
    finishers: 827
  },
  {
    year: 2011,
    url: 'https://my.racewire.com/results/21896',
    wayback: 'https://www.athlinks.com/event/15908/results/Event/191486/Results',
    finishers: 771
  },
  {
    year: 2010,
    url: 'http://www.coolrunning.com/results/10/nh/Nov25_GreatG_set1.shtml',
    wayback:
      'https://web.archive.org/web/20120125041455/http://www.coolrunning.com/results/10/nh/Nov25_GreatG_set1.shtml',
    finishers: 812
  },
  {
    year: 2009,
    url: 'http://www.coolrunning.com/results/09/nh/Nov26_GreatG_set1.shtml',
    wayback:
      'https://web.archive.org/web/20101024203943/http://www.coolrunning.com/results/09/nh/Nov26_GreatG_set1.shtml',
    finishers: 588
  },
  {
    year: 2008,
    url: 'http://www.coolrunning.com/results/08/nh/Nov27_StJose_set1.shtml',
    wayback:
      'https://web.archive.org/web/20100210202347/http://coolrunning.com/results/08/nh/Nov27_StJose_set1.shtml',
    finishers: 453
  },
  {
    year: 2007,
    url: 'http://www.coolrunning.com/results/07/nh/Nov22_StJose_set1.shtml',
    wayback:
      'https://web.archive.org/web/20101024205557/http://www.coolrunning.com/results/07/nh/Nov22_StJose_set1.shtml',
    finishers: 394
  },
  {
    year: 2006,
    url: 'http://www.coolrunning.com/results/06/nh/Nov23_StJose_set1.shtml',
    wayback:
      'https://web.archive.org/web/20100210000850/http://coolrunning.com/results/06/nh/Nov23_StJose_set1.shtml',
    finishers: 242
  },
  {
    year: 2005,
    url: 'http://www.coolrunning.com/results/05/nh/Nov24_Nashua_set1.shtml',
    wayback:
      'https://web.archive.org/web/20100210083556/http://coolrunning.com/results/05/nh/Nov24_Nashua_set1.shtml',
    finishers: 118,
    alumni: true
  },
  {
    year: 2004,
    url: 'http://www.coolrunning.com/results/04/nh/Nov25_Nashua_set1.shtml',
    wayback:
      'https://web.archive.org/web/20100209075214/http://coolrunning.com/results/04/nh/Nov25_Nashua_set1.shtml',
    finishers: 120,
    alumni: true
  },
  {
    year: 2003,
    url: 'http://www.coolrunning.com/results/03/nh/Nov27_Nashua_set1.shtml',
    wayback:
      'https://web.archive.org/web/20100204122724/http://www.coolrunning.com/results/03/nh/Nov27_Nashua_set1.shtml',
    finishers: 93,
    alumni: true
  }
];

export const resultLink = (r: ResultYear) => r.wayback || r.url;

/** The largest finisher count on record, used to scale the chart. */
export const maxFinishers = Math.max(...results.map((r) => r.finishers ?? 0));
