<div align="center">
  <h1>
    <img src="./public/coop.svg" alt="Coop logo" width="32" align="center" />
    coop.
  </h1>

  <p><strong>A home for the projects you care about and the people you make them with.</strong></p>

  <p>
    <a href="https://cooop.vercel.app">Live application</a>
    ·
    <a href="https://github.com/aymansoliman-dev/coop">Frontend repository</a>
    .
    <a href="https://github.com/aymansoliman-dev/coop-server">Backend repository</a>
  </p>
</div>

---

## About

**Coop** is a project management and collaboration platform built for developers. It brings projects, tasks, teammates, and the tools used to organize work into one shared space.

Whether you're working independently or collaborating with a team, Coop helps you keep project work organized and gives the people involved a shared place to make progress.

## Features

- **Project workspaces** — create and manage projects in one place.
- **Task management** — organize work, track task status, and keep project activity moving.
- **Collaboration** — work with other people on shared projects.
- **Developer profiles** — present your profile, social links, projects, and activity.
- **Notifications** — stay up to date with relevant project and collaboration activity.
- **Personalized experience** — switch themes and work in an interface designed to stay focused.
- **Responsive interface** — use the application across desktop and mobile screen sizes.

> Coop is actively evolving. The available features and workflows may change as development continues.

## Tech stack

### Frontend

| Technology                                          | Purpose                                 |
| --------------------------------------------------- | --------------------------------------- |
| [Next.js](https://nextjs.org/)                      | React framework and application routing |
| [React](https://react.dev/)                         | User interface                          |
| [TypeScript](https://www.typescriptlang.org/)       | Static typing                           |
| [Tailwind CSS](https://tailwindcss.com/)            | Styling                                 |
| [TanStack Query](https://tanstack.com/query/latest) | Server-state management                 |
| [dnd-kit](https://dndkit.com/)                      | Drag-and-drop interactions              |
| [Socket.IO Client](https://socket.io/)              | Real-time communication                 |
| [Recharts](https://recharts.org/)                   | Data visualization                      |
| [shadcn/ui](https://ui.shadcn.com/)                 | UI component foundation                 |

### Backend

The frontend communicates with a separate API service built with **Express.js**, **TypeScript**, and **PostgreSQL**. The API handles authentication, application data, and server-side operations.

## Project structure

This repository contains the **Next.js frontend**. The backend API is maintained and deployed separately.

```text
coop/
├── public/                 # Static assets, including the Coop logo
├── src/
│   ├── app/                # Next.js routes and layouts
│   ├── features/           # Feature-specific application code
│   ├── lib/                # Shared libraries and providers
│   └── shared/             # Reusable components and utilities
├── package.json
└── README.md
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (20 or newer recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/aymansoliman-dev/coop.git
cd coop
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:1608
```

Set `NEXT_PUBLIC_API_URL` to the URL of your running Coop API. The value above is an example for a local backend; use your deployed API URL when connecting to a hosted environment.

Make sure the backend is running and configured before trying to use authenticated or API-dependent features.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The development server supports hot reloading as you edit the source files.

## Available scripts

| Command            | Description                             |
| ------------------ | --------------------------------------- |
| `npm run dev`      | Start the local development server      |
| `npm run build`    | Create a production build               |
| `npm run start`    | Run the production server               |
| `npm run lint`     | Check the codebase with Oxlint          |
| `npm run lint:fix` | Automatically fix supported lint issues |

## Deployment

The frontend is designed to be deployed as a Next.js application. The live instance is hosted on [Vercel](https://vercel.com/).

When deploying:

1. Import this repository into your hosting provider.
2. Set `NEXT_PUBLIC_API_URL` to the publicly reachable Coop API URL.
3. Build the application with `npm run build`.
4. Ensure the backend allows requests from the deployed frontend origin and supports credentialed requests where required.

For production, configure the API URL and backend CORS settings to match your deployment domains. Never commit secrets or private environment files.

## Contributing

Contributions, ideas, and bug reports are welcome.

1. Fork the repository.
2. Create a branch for your change:

   ```bash
   git checkout -b feat/your-feature
   ```

3. Make your changes and run the relevant checks.
4. Commit your work:

   ```bash
   git commit -m "feat: describe your change"
   ```

5. Push your branch and open a pull request.

Please keep changes focused and follow the conventions already used in the codebase.

## License

No license has been specified for this repository yet. Unless a license is added, the project remains under the default copyright terms; please check with the maintainers before redistributing or reusing the code.
