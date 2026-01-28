// CULTURE_MODULES: Raw experience and flow data
export const CULTURE_MODULES = [
  {
    id: 'experience',
    title: 'Experience Map',
    preview: 'Audience journey from arrival to release.',
    sections: [
      {
        heading: 'Arrival → Immersion → Climax → Release',
        list: [
          'Arrival: Check-in & orientation',
          'Immersion: First interactions, ambient soundscapes',
          'Climax: Main performances, peak energy',
          'Release: Reflection, debrief, exit flow'
        ]
      },
      {
        heading: 'Emotional Arc',
        list: [
          'Calm → Curiosity → Awe → Reflection'
        ]
      }
    ]
  },
  {
    id: 'process',
    title: 'Process Map',
    preview: 'What happens to audience & artists in Pre, Peri, Post phases.',
    sections: [
      {
        heading: 'Pre-Event',
        list: ['Marketing & outreach', 'Artist briefings', 'Logistics setup']
      },
      {
        heading: 'Peri-Event',
        list: ['Audience engagement', 'Performance runs', 'Live feedback']
      },
      {
        heading: 'Post-Event',
        list: ['Surveys', 'Debriefs', 'Documentation & reporting']
      }
    ]
  },
  {
    id: 'calendar',
    title: 'Calendar & Key Dates',
    preview: 'High-level schedule and rehearsal windows.',
    sections: [
      {
        heading: 'Dates',
        list: [
          'Install: Jan 10–12',
          'Rehearsals: Jan 13–18',
          'Festival: Jan 19–21',
          'Strike: Jan 22–23'
        ]
      }
    ]
  },
  {
    id: 'cultural',
    title: 'Cultural Integrity',
    preview: 'References, ethics, and lineages honored.',
    sections: [
      {
        heading: 'References & Lineages',
        list: ['Local music traditions', 'Community storytelling', 'Embodied movement practices']
      },
      {
        heading: 'Ethical Practices',
        list: ['Avoid cultural appropriation', 'Fair compensation', 'Inclusive representation']
      }
    ]
  }
];
