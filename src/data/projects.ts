export interface Project {
    id: string
    title: string
    summary?: string
    stack?: string[]
    repoUrl?: string
    status: 'in-progress' | 'completed'
}

// The first project is the featured one: the grid in index.css targets it with :first-child.
export const projects: Project[] = [
{
    id: "university-assistant",
    title: "University Assistant Chatbot",
    summary: 'A Spanish-language assistant that turns plain-Spanish messages like "tengo que entregar el lab de redes el martes a las 3pm" (hand in the networks lab on Tuesday at 3pm) into Google Calendar events. A fine-tuned multilingual DistilBERT sorts each message into one of six intents, spaCy and regex extract the date, time and task, and SQLite stores events for day lookups and same-day conflict checks. Replies are generated through the Groq API in a Streamlit chat interface.',
    stack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'spaCy', 'SQLite',
          'Google Calendar API', 'Groq API', 'Streamlit', 'GitHub Actions'],
    repoUrl: 'https://github.com/sebas-cat/Chatbot-',
    status: "in-progress",
},
{
    id: "cybernova",
    title: "CyberNova",
    repoUrl: 'https://github.com/sebas-cat/Cryptography-tool---CYBERNOVA',
    status: "in-progress",
},
{
    id: "electoral-sql",
    title: "Electoral SQL Database",
    status: "completed",
},
]
