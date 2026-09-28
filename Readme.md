# VaastraTrendz

**Live URL:** [https://vaastra-trendz.vercel.app/](https://vaastra-trendz.vercel.app/)

**VaastraTrendz** is a full-stack e-commerce platform for premium fashion retail, featuring an intelligent AI-powered customer support. The platform provides end-to-end shopping functionality, including product discovery, cart management, secure order processing, and personalized customer assistance through a Retrieval-Augmented Generation (RAG) powered support agent that delivers accurate, context-aware responses.


## ✨ Features

- **Premium Interface:** A visually stunning, high-fashion editorial aesthetic featuring dark themes, gold accents, and fluid micro-animations.
- **E-commerce Capabilities:** Complete shopping experience including product grids, detail pages, cart calculations, and a seamless checkout process tailored for Cash on Delivery (COD) orders.
- **AI Customer Support Agent:** A smart virtual assistant built directly into the unified backend, capable of understanding store policies, assisting with user queries, and providing top-tier customer service using Vector Search (Pinecone), Local Embeddings (Transformers.js), Groq API, and LangChain.
- **Robust Backend:** A single, cohesive Node.js/Express backend powering both e-commerce operations (PostgreSQL/Prisma) and the AI agent's context and logic.

## 🛠️ Technology Stack

### Frontend
- **Framework:** Next.js (React 19)
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI, Lucide React
- **Forms & Validation:** React Hook Form, Zod

### Backend
- **Framework:** Node.js, Express
- **Language:** TypeScript
- **Database & ORM:** PostgreSQL, Prisma
- **AI & Vector Search:** Pinecone, AWS DynamoDB, Transformers.js (Local Embeddings), Groq API, LangChain Text Splitters

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- PostgreSQL
- API keys for any required AI services/databases (configure in `.env`)

### Installation

#### Option A: Run Locally via Docker (Recommended)
This approach spins up the frontend, backend, and PostgreSQL database automatically in isolated containers.

1. **Ensure Docker Desktop is installed and running.**
2. **Setup Environment Variables:**
   Copy `Backend/.env` to the root folder:
   ```bash
   cp Backend/.env .env
   ```
3. **Build and Start Containers:**
   ```bash
   docker-compose up -d --build
   ```
   *Note: Your Next.js app will be available on `http://localhost:3000` and the Backend API on `http://localhost:3001`.*

4. **Stop the environment:**
   ```bash
   docker-compose down
   ```

#### Option B: Manual Setup (Without Docker)

1. **Backend Setup:**
   ```bash
   cd Backend
   npm install
   # Create a .env file and add your required environment variables (Database URL, API Keys, etc.)
   
   # Push schema to the database and generate Prisma client
   npm run db:push
   npm run db:generate
   
   # Start the development server
   npm run dev
   ```

2. **Frontend Setup:**
   ```bash
   cd ../Frontend
   npm install
   # Create a .env.local file if necessary
   
   # Start the frontend application
   npm run dev
   ```

## 📂 Project Structure

- **`/Frontend`**: Contains the Next.js application, React components, styling, and client-side UI logic.
- **`/Backend`**: Houses the Express server, Prisma schema (`prisma/schema.prisma`), database connections, e-commerce APIs, and the AI agent infrastructure.

## Project Architecture
<img width="2816" height="1536" alt="vaastratrendz architecture" src="https://github.com/user-attachments/assets/6be281eb-0830-462b-a37b-b79264068767" />


## 📝 Background
The project focuses on modern web design principles and seamless AI integration to provide a high-end customer experience, combining traditional e-commerce paradigms with advanced AI assistance.
