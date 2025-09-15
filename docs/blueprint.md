# **App Name**: Project Sentinel

## Core Features:

- Secure Project Creation: Creates a new project directory with pre-defined templates (React, Node.js) and initializes Git.
- Safe File Operations: Allows users to create, read, write, and delete files within specified project directories with permission checks.
- Command Execution Whitelist: Executes system commands from a whitelist, ensuring only safe commands are run within a sandboxed environment.
- Automated Backup: Performs automatic backups of projects to Firebase Storage with versioning and compression.
- Anomaly Detection Tool: Leverages generative AI to analyze logs and detect anomalous patterns, alerting users to potential security breaches or performance issues. LLM acts as a tool deciding which entries need incorporation in alerts.
- Access Control: User sessions managed with tokens and rate limiting is enforced to mitigate abuse and unauthorized access.

## Style Guidelines:

- Primary color: Dark cyan (#3498db), suggesting trust, security, and professionalism.
- Background color: Dark gray (#34495e), for a clean, modern, and serious interface in dark mode.
- Accent color: Yellow (#f1c40f), used sparingly for important notifications or actions, as it provides high contrast and visibility.
- Body and headline font: 'Inter', a grotesque-style sans-serif, provides a modern, machined, objective, neutral look suitable for both headlines or body text.
- Use minimalist, monochrome icons to maintain a clean and professional appearance. Icons should clearly represent their actions.
- Employ a card-based layout for project summaries, using clear, defined sections to differentiate types of content. Use consistent spacing.
- Use subtle transitions for loading and interactive elements, enhancing user experience without being distracting.