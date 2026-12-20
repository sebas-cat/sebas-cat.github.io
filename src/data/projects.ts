export interface Project {
    id: string
    title: string
    summary?: string
    stack?: string[]
    repoUrl?: string
    status: 'in-progress' | 'completed'
}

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
    summary: 'A desktop app that encrypts and decrypts files with Fernet, signs and verifies messages with RSA-2048 (PSS, SHA-256), and logs each action with a UTC timestamp. Users and admins get separate windows: the audit page exports the log to CSV, and the admin panel can edit or clear it.',
    stack: ['Python', 'PyQt6', 'cryptography', 'Docker', 'FastApi'],
    repoUrl: 'https://github.com/sebas-cat/Cryptography-tool---CYBERNOVA',
    status: "in-progress",
},
{
    id: "electoral-sql",
    title: "Electoral SQL Database",
    summary: 'A normalized SQL Server database built from Costa Rica\'s public voter roll: 3,764,647 records from the TSE, the national election authority. T-SQL cleans the raw files and splits them into five linked tables, so "which voters in Cartago have a phone on file?" is one SELECT on a view instead of a six-table join. An older college project, restored in 2026.',
    stack: ['SQL Server', 'T-SQL'],
    repoUrl: 'https://github.com/sebas-cat/SQL-Costa-Rica-Electoral-dataset',
    status: "completed",
},
]
