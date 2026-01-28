// TECH_MODULES: Tech infrastructure and readiness
export const TECH_MODULES = [
  {
    id: 'enablement',
    title: 'Experience Enablement',
    preview: 'Lighting, sound, spatial cues, and tech support.',
    sections: [
      {
        heading: 'Lighting & Sound',
        list: [
          'Dynamic stage lighting for each act',
          'Surround sound and spatial audio zones'
        ]
      },
      {
        heading: 'Transitions & Cues',
        list: [
          'Automated cues for scene changes',
          'Crew radios and coordination'
        ]
      }
    ]
  },
  {
    id: 'readiness',
    title: 'Readiness Status',
    preview: 'Locked, pending, and at-risk components.',
    sections: [
      {
        heading: 'Status',
        list: [
          'Locked: Main stage & sound system',
          'Pending: Secondary lighting',
          'At Risk: Backup generators'
        ]
      }
    ]
  },
  {
    id: 'dependencies',
    title: 'Dependencies',
    preview: 'What Tech needs from Ops and Creative.',
    sections: [
      {
        heading: 'Dependencies',
        list: [
          'Power and internet from venue',
          'Stage design from Creative',
          'Artist schedule from Ops'
        ]
      }
    ]
  },
  {
    id: 'risk',
    title: 'Risk Log',
    preview: 'Single points of failure and minimum viable experience.',
    sections: [
      {
        heading: 'Critical Risks',
        list: [
          'Single network switch for audio',
          'Main stage projector',
          'Lighting controller'
        ]
      },
      {
        heading: 'Backups',
        list: [
          'Spare projector',
          'Extra switch & cabling',
          'Manual lighting overrides'
        ]
      }
    ]
  }
];
