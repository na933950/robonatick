import type { SiteContent } from './types'

export const seedContent: SiteContent = {
  site: {
    programEmail: 'robonatickredhawks@gmail.com',
    newsletterSignupUrl: 'https://forms.gle/cRVqiHK3hPo1Tb1LA',
    ftcUrl: 'https://www.firstinspires.org/programs/ftc/',
  },
  teams: [
    {
      number: '3737',
      name: 'RedHawks',
      level: 'Varsity',
      description: 'RoboNatick’s varsity FIRST Tech Challenge team.',
    },
    {
      number: '5436',
      name: 'Cyber Hawks',
      level: 'JV',
      description: 'RoboNatick’s junior varsity FIRST Tech Challenge team.',
    },
    {
      number: '6032',
      name: 'Lightning Hawks',
      level: 'Freshman',
      description: 'RoboNatick’s freshman FIRST Tech Challenge team.',
    },
  ],
  events: [
    { title: 'RoboStorm 11.2', date: '2027-01-10', location: 'Andover' },
    { title: 'Shamrock Showdown', date: '2027-02-21', location: 'Bishop Feehan' },
  ],
  support: [
    { name: 'Cognex', kind: 'sponsor', status: 'current', url: 'https://www.cognex.com/' },
    {
      name: 'MathWorks',
      kind: 'sponsor',
      status: 'current',
      url: 'https://www.mathworks.com/',
    },
    {
      name: 'Natick Educational Foundation',
      kind: 'sponsor',
      status: 'current',
      url: 'https://www.natickeducationfoundation.org/',
    },
    {
      name: 'Gene Haas Foundation',
      kind: 'sponsor',
      status: 'current',
      url: 'https://www.ghaasfoundation.org/',
    },
    {
      name: 'SendCutSend',
      kind: 'sponsor',
      status: 'current',
      url: 'https://sendcutsend.com/',
    },
    { name: 'OSH Cut', kind: 'sponsor', status: 'current', url: 'https://oshcut.com/' },
    { name: 'Natick Cultural Council', kind: 'other', status: 'past' },
    { name: 'Home Depot', kind: 'other', status: 'past' },
  ],
  outreach: [
    {
      name: 'Natick Days 2026',
      description:
        'Students shared the program and raised funds at this town-wide event, reaching around 675 people, including 200 kids.',
      status: 'reported',
    },
    {
      name: 'Temple volunteering',
      description:
        'Students recently introduced robotics to about 25 children at a local Jewish temple, with hopes to return.',
      status: 'reported',
    },
    {
      name: 'Natick Senior Center',
      description:
        'Each month, a few team members spend an evening helping around 30 seniors with technology.',
      status: 'reported',
    },
    {
      name: 'Step Up Night',
      description:
        'RoboNatick introduces incoming freshmen to the robotics program at the high school’s annual club fair.',
      status: 'reported',
    },
    {
      name: 'Natick High Club Fair',
      description:
        'At the start of each school year, the teams meet current freshmen and typically reach around 400 students.',
      status: 'reported',
    },
    {
      name: 'MathWorks design reviews',
      description:
        'Each year, students visit a local MathWorks campus for a tour and formal design reviews of each team’s robot, using the product review process MathWorks engineers use.',
      status: 'reported',
    },
    {
      name: 'Kennedy Middle School robotics club',
      description:
        'Students introduced high-school robotics competitions and demonstrated a RoboNatick robot to about 20 club members.',
      status: 'past',
    },
    {
      name: 'FLL MA East STEAM Expo and Robot Zoo',
      description:
        'At the MA East State Championship, RoboNatick joined FRC 2877 Ligerbots to introduce families to FIRST and robotics and connect with area teams and organizations.',
      status: 'past',
    },
  ],
  mentors: [
    {
      name: 'Ray Salemi',
      role: 'Coach & Club Advisor',
      bio: 'A Natick High School teacher and retired Siemens Digital Industries engineer, Ray has taught and mentored RoboNatick for five years.',
    },
    {
      name: 'Paul Baim',
      role: 'Teamwide Mentor',
      team: 'All teams',
      bio: 'A product executive and engineering manager with more than four decades of experience in machine vision, robotics, and medical devices. Paul holds degrees in electrical engineering and computer science and a Product Management Professional certification. He led cross-functional teams from startups to established technology companies, delivered projects in autonomous systems, medical devices, professional sports, and aerospace technology, earned five U.S. patents, and enjoys mentoring young engineers.',
    },
    {
      name: 'Gopa Mukherjee',
      role: 'Team Mentor',
      team: 'Team 3737',
      bio: 'A registered nurse with 25 years of emergency-room experience, Gopa currently works at Brigham and Women’s Hospital and previously coached FTC Lightspeed #14875. She helps varsity students coordinate activities, plan schedules, and advocate for themselves.',
    },
    {
      name: 'Clark Clements',
      role: 'Team Mentor',
      team: 'Team 6032',
      bio: 'A retired Natick High School teacher, Clark taught robotics and engineering electives and coached RoboNatick for seven years. Earlier in his career, he provided copier and printer field service throughout New England. He enjoys gardening, traveling, time with his dog, and building Halloween robots.',
    },
  ],
}
