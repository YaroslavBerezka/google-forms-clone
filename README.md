Google Forms Lite Clone

A simplified clone of Google Forms built as a full-stack monorepo. This project demonstrates core form creation, viewing, and submission workflows using modern web technologies.

🛠 Technologies Used

Front-End (client)

React 18 (Bootstrapped with Vite)

TypeScript for strict type checking

Redux Toolkit (RTK) for state management

RTK Query for efficient GraphQL data fetching and caching

Tailwind CSS for responsive and clean UI styling

Lucide React for icons

Back-End (server)

Node.js with TypeScript

Apollo Server (Standalone) for the GraphQL API

In-Memory Data Store (JavaScript arrays) as per requirements

Monorepo Architecture

NPM Workspaces for managing the client, server, and shared-types packages in a single repository.

📂 Project Structure

google-forms-clone/
├── package.json # Root monorepo configuration & scripts
├── shared-types/ # Shared TS interfaces used by both Client & Server
│ └── index.ts
├── server/ # GraphQL API
│ └── index.ts # Apollo Server setup, schema, and resolvers
└── client/ # React Frontend
└── src/
├── components/ # Reusable UI components (Layout)
├── hooks/ # Business logic & Custom Routing
├── pages/ # Page components (Home, FormBuilder, etc.)
├── store/ # Redux Store & RTK Query setup
├── App.tsx # Main App entry with Routing
└── main.tsx # React Root

🏗 Architectural Decisions & Reasoning

As requested by the guidelines, here is the reasoning behind specific architectural choices:

Monorepo via NPM Workspaces: Instead of complex tools like Lerna or Nx, NPM Workspaces were chosen for their simplicity and zero-dependency setup, which perfectly fits the scope of this project. It allows easy sharing of the shared-types package between the client and server, guaranteeing that the GraphQL schema and React components always use the same data contracts.

Apollo Server (Standalone): Since the requirement explicitly asked for a simple in-memory store without complex routing or authentication, a standalone Apollo Server is the most lightweight and fastest way to set up a functional GraphQL API without the overhead of Express or NestJS.

Separation of Concerns (Hooks Pattern): To fulfill the requirement of keeping "Minimal amount of TS in components", all complex business logic (form state management, answer collection, validation) has been extracted into custom hooks (useFormBuilderService, useFormFillerService). The React components in the pages directory act strictly as Presentational Components.

Custom Hash Router: To keep the client bundle size small and avoid issues with static file serving during development/testing, a custom lightweight hash-based router (useRouter) was implemented. It perfectly mimics the behavior of larger libraries like react-router-dom for the specific needs of this app.

RTK Query vs. Apollo Client: RTK Query was chosen over Apollo Client for the frontend. Since Redux Toolkit was a hard requirement, using RTK Query provides seamless integration with the Redux store, avoids introducing another heavy caching library (Apollo Client), and simplifies state management.

✨ Features Implemented

Form Builder: Create forms with dynamic questions (Text, Multiple Choice, Checkboxes, Date). Supports marking questions as "Required" and adding/removing options.

Form Filler: Renders the form dynamically based on the question types.

Client-Side Validation (Bonus): Prevents form submission if required fields are left empty, displaying appropriate UI error messages.

Responses Dashboard: Aggregates and displays submitted answers in a clean, readable format.

Responsive UI: Fully responsive design built with Tailwind CSS, inspired by the clean aesthetics of Google Forms.

🚀 How to Run the Project Locally

1. Install Dependencies

Navigate to the root directory of the project and install all dependencies (this will link the workspaces automatically):

npm install

2. Start the Application

You can start both the server and the client concurrently from the root directory using the following commands in separate terminal windows.

Terminal 1 (Start the GraphQL Server):

npm run dev:server

The server will start at http://localhost:4002/

Terminal 2 (Start the React Client):

npm run dev:client

Vite will start the client, typically accessible at http://localhost:5173/

📝 GraphQL API Reference

The server exposes the following queries and mutations:

Queries:

forms: Returns a list of all created forms.

form(id: ID!): Returns a specific form by ID.

responses(formId: ID!): Returns all responses for a specific form.

Mutations:

createForm(title: String!, description: String, questions: [QuestionInput!]!): Creates a new form.

submitResponse(formId: ID!, answers: [AnswerInput!]!): Submits answers for a form.
