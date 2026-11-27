export type Project = {
  id: string; name: string; category: string; date: string; title: string; description: string;
  tags: string[]; image?: string; context: string; problem: string; approach: string;
  contribution: string; takeaway: string; note: string; live?: string; github?: string;
  walkthrough: { title: string; text: string; items: string[] }[];
};
export const projects: Project[] = [
  {
    id: 'research', name: 'Research Hub', category: 'Personal initiative · Academic project', date: 'Nov – Dec 2025',
    title: 'Less searching. More researching.',
    description: 'A research companion that helps uncover relevant papers, understand their findings, and explore what could come next.',
    tags: ['React / Next.js', 'Genkit', 'Firebase'], image: '/research-hub.png', context: 'Academic project · Team of 3',
    problem: 'During my third semester, finding a relevant paper was only half the challenge. Understanding where its research ended—and where my own work could begin—took considerable effort.',
    approach: 'Research Hub brings paper discovery, summaries, and PDF analysis into one workflow. Future-work findings can become structured research directions, with projects and progress tracking to keep the next steps organized.',
    contribution: 'I initiated the project around a difficulty I experienced myself and contributed to the research analysis and project workflow in a three-person academic team.',
    takeaway: 'Start with a problem you understand closely. A useful research tool should help someone decide what to do next, as well as summarize what already exists.',
    note: 'The first user interview was unusually easy to schedule. It was with me.',
    live: 'https://research-hub-sable.vercel.app',
    github: 'https://github.com/AlvinAnto-M/Research-Hub',
    walkthrough: [
      { title: 'Start with a question', text: 'Illustrative topic: detecting crop disease from leaf images.', items: ['Search for related research', 'Compare paper abstracts', 'Choose a paper to examine'] },
      { title: 'Find the open question', text: 'Illustrative excerpt: “Future work could evaluate the approach under varied lighting and field conditions.”', items: ['What was studied: leaf-image classification', 'What remains: evaluation outside controlled conditions', 'Possible direction: a diverse field-image dataset'] },
      { title: 'Turn reading into a next step', text: 'Organize a research direction as a project rather than leaving it in a browser tab.', items: ['Define the research question', 'Save the relevant papers', 'Track progress from idea to investigation'] },
    ],
  },
  {
    id: 'agri', name: 'AgriAssist', category: 'Hackathon project', date: 'Sep – Oct 2025',
    title: 'Useful advice speaks your language.',
    description: 'An agricultural advisory application designed around Punjab’s farmers, with regional context, Punjabi support, and spoken recommendations.',
    tags: ['Next.js', 'Genkit', 'Multilingual audio'], image: '/agri-assist.png', context: 'Team of 6 · Selected in SIH 2025 internal round',
    problem: 'Agricultural information is more useful when it reflects local conditions and is available in a language and format the farmer can comfortably use.',
    approach: 'The application combines crop suggestions based on soil, rainfall, and region with plant-image analysis and soil guidance. English and Punjabi support, including text-to-speech, makes the recommendations easier to access.',
    contribution: 'I contributed to the agricultural advisory application as part of a six-person hackathon team, working on AI-assisted recommendations and accessible farmer-facing workflows.',
    takeaway: 'Accessibility is a product decision, not a finishing touch. Language, audio, and regional context belong in the core experience.',
    note: 'A recommendation is only useful if the person it is for can actually use it.',
    live: 'https://agri-assist-qbg5.vercel.app',
    github: 'https://github.com/AlvinAnto-M/Agri-Assist',
    walkthrough: [
      { title: 'Begin with the farmer’s context', text: 'A prepared example showing the information the application considers—not a live farming recommendation.', items: ['Region: Punjab', 'Inputs: soil type, pH, rainfall, and weather', 'Preferred language: Punjabi'] },
      { title: 'Explain the recommendation', text: 'The workflow presents crop options with reasons and practical considerations.', items: ['Primary crop suggestion', 'Why it fits the supplied conditions', 'Alternatives and water or seasonal considerations'] },
      { title: 'Make it accessible', text: 'The recommendation can be delivered as spoken audio in the selected language.', items: ['English and Punjabi language options', 'Audio alongside the written result', 'Related tools for plant-image analysis and soil guidance'] },
    ],
  },
  {
    id: 'copilot', name: 'AI PM Copilot', category: 'Infosys Springboard internship', date: 'Jun – Aug 2026',
    title: 'From customer feedback to a clear next step.',
    description: 'A product management assistant that turns recurring customer pain points into priorities, roadmaps, and structured product documents.',
    tags: ['React / Next.js', 'Python / FastAPI', 'Sentence Transformers'], context: 'Infosys Springboard 7.0 · Remote · Team of 6',
    problem: 'Customer feedback often arrives as scattered comments. Product managers need to find recurring problems, decide what matters, and turn those decisions into actionable documents.',
    approach: 'The platform connects feedback analysis and clustering with feature prioritization, roadmap planning, PRD generation, user stories, acceptance criteria, and strategy reports.',
    contribution: 'I was a major contributor in a distributed six-person internship team, building feedback-to-product workflows across analysis and product-artifact generation.',
    takeaway: 'AI becomes more useful when its output connects to a real workflow. The aim is to help a product manager move from evidence to a decision, then to a clear specification.',
    note: 'The feedback said “make it simpler.” The next step was to work out what “it” meant.',
    github: 'https://github.com/AlvinAnto-M/AI_PM_COPILOT',
    walkthrough: [
      { title: 'Collect the feedback', text: 'Prepared example feedback, created to illustrate the workflow.', items: ['“I cannot find my older reports.”', '“Searching for a report takes too long.”', '“Please add filters to the reports page.”'] },
      { title: 'Identify a recurring problem', text: 'Related comments can be grouped into a product theme for review and prioritization.', items: ['Theme: report discoverability', 'Need: quicker access to existing reports', 'Candidate feature: report search and filters'] },
      { title: 'Make the work actionable', text: 'Example user story: “As a returning user, I want to filter my reports so that I can quickly find a previous result.”', items: ['PRD: define scope and expected behavior', 'Acceptance criteria: filters return matching reports', 'Roadmap: place the feature within a planned milestone'] },
    ],
  },
];
