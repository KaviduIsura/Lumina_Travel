# LuminaTravel: Intelligent Conversational RAG & Premium Booking Platform
**Comprehensive Full-Stack Developer Portfolio Documentation**

---

## 1. Project Overview
**LuminaTravel** is a modern, production-grade full-stack web application designed for a premium travel agency. The platform seamlessly merges a highly animated, consumer-facing landing page with an intelligent **Retrieval-Augmented Generation (RAG) AI Chatbot** (named LuminaTravel Assistant) and an administrative panel. 

The application is built to demonstrate real-world integration of generative AI pipelines, hybrid search retrieval models, persistent local vector databases, and responsive data visualizations. By combining a React and Vite frontend themed with Material-UI (MUI) and a FastAPI backend orchestrating LangChain and OpenAI, LuminaTravel represents a state-of-the-art solution for modern travel planning and information delivery.

---

## 2. Problem Statement
In the digital travel sector, customer service friction is a primary driver of lost bookings. Consumers frequently need answers to highly specific questions regarding cancellation policies, flight connections, pricing adjustments, VIP itineraries, and package terms before committing to a purchase. 

Traditional websites address this by either:
1. Providing long, dry, multi-page PDFs or CSV listings that users struggle to search manually.
2. Employing round-the-clock customer support agents, which is cost-prohibitive and difficult to scale.

Standard keyword search engines fail because they lack semantic awareness. If a user asks *"Can I get a refund if I cancel my tour two days before departure?"*, a simple word-match search will return multiple matches containing "refund" or "tour" without synthesizing a direct answer from the agency's specific cancellation document.

---

## 3. Proposed Solution
LuminaTravel solves this problem by building an interactive, self-service information retrieval loop:
* **Generative AI Chat Assistant**: An intelligent chatbot widget (LuminaTravel Assistant) sits on the public landing page to handle customer inquiries in natural language.
* **Retrieval-Augmented Generation (RAG)**: The assistant queries an internal **Knowledge Base** loaded with unstructured document resources (PDFs, CSVs, DOCX, JSON, HTML). Instead of generating answers from general knowledge, it fetches relevant paragraphs from company documents and uses an LLM to synthesize a concise, legally accurate answer.
* **Hybrid Search Engine**: Retrieval uses an `EnsembleRetriever` combining exact-keyword matching (BM25) with dense vector representations (OpenAI embeddings) to ensure high-accuracy responses for both exact terminology and conceptual queries.
* **Real-time SSE Streaming**: Answers are streamed to the user token-by-token via Server-Sent Events (SSE) to minimize perceived latency, accompanied by interactive source citations.
* **Admin Knowledge Hub**: Administrators can update the AI's internal database in real time by uploading new policy documents or removing old ones through a dedicated management dashboard, instantly rebuilding the search indices.

---

## 4. Key Features

### 4.1 Dynamic Public Landing Page
* **Parallax and Scroll Animations**: Custom scroll-linked transformations powered by **Framer Motion** create a highly responsive visual experience.
* **Interactive Travel Search Widget**: A glassmorphic form allowing users to select destinations and check dates.
* **Rich Layout Sections**: 12 structured components highlighting destination options, customer reviews, photo galleries, blog journals, newsletters, and contact forms.

### 4.2 Conversational RAG Chatbot (LuminaTravel Assistant)
* **Typing Indicator & Animation**: Smooth message-rendering animations using Framer Motion's `AnimatePresence`.
* **Server-Sent Events (SSE) Streaming**: Implements chunked response stream handling on the client side, allowing the AI's answer to display progressively.
* **Interactive Source Citations**: Display of files (such as `cancellation_policy.pdf`) and paragraphs used to answer the query. Clicking a citation opens a modal overlay showing the exact text excerpted from the document.
* **Markdown Rendering**: Rendered responses support headers, bullet points, and tables via `react-markdown` and `remark-gfm`.

### 4.3 Admin Analytics Dashboard
* **Key Performance Indicators (KPIs)**: Metric cards showing total bookings, active users, monthly revenue, and active knowledge base documents.
* **Dynamic Customer Tables**: Material-UI tables displaying recent booking statuses, dates, and spending patterns.

### 4.4 Dynamic AI Knowledge Base Portal
* **Document Ingestion**: Drag-and-drop file uploader supporting `.pdf`, `.txt`, `.docx`, and `.csv`.
* **Real-time Indexing**: Files are sent to the FastAPI backend, where they are parsed, chunked, embedded, and added to the Chroma database, dynamically rebuilding both the vector index and BM25 index.
* **Context Deletion**: Administrative tools to remove files from the AI context, immediately dropping their vectors and metadata from the active database.

---

## 5. System Architecture
The platform is designed around a modular full-stack architecture separating the animated frontend presentation layer from the cognitive backend intelligence services.

### Architecture Map
```mermaid
graph TD
    A[React Frontend: Public Page / Admin UI] -->|HTTP / SSE Streaming| B[FastAPI Web Server]
    B -->|Upload / Delete File| C[Document Processor Service]
    B -->|Chat Request / Session ID| D[RAG Service]
    C -->|Parse, Split, Chunk| E[(Chroma DB Vector Store)]
    D -->|Hybrid Retrieval: Vector + BM25| E
    D -->|Read & Write History| F[In-Memory Session Store]
    D -->|Synthesized Prompts| G[OpenAI GPT-3.5-turbo]
    G -->|Tokens Response| D
    D -->|SSE Chunks Stream| B
    B -->|Data Stream| A
```

### Architectural Breakdown
* **Frontend**: Renders the UI with React and handles client-side state. API calls are consolidated inside `services/api.js`. The layout splits public pages using the `PublicLayout` and `publicTheme` from admin dashboards using `AdminLayout` and `adminTheme`.
* **API Routing**: FastAPI intercepts requests. The chat router (`api/chat.py`) handles query orchestration, and the upload router (`api/upload.py`) manages file ingestion.
* **Business Logic (RAG Engine)**: The RAG engine (`services/rag_service.py`) utilizes LangChain chains to contextualize questions and execute documents lookup.
* **Database Layer**: ChromaDB acts as a persistent vector store. Files uploaded are saved physically to `data/uploads` and their vector embeddings are stored in `data/chroma`.

---

## 6. Technology Stack

### Frontend (User Interface)
* **Language**: JavaScript (ES6+), HTML5, CSS3
* **Framework**: React 19.2.0, Vite 7.3.1 (React-Vite SPA)
* **UI & Styling Libraries**: Material-UI (MUI v7.3.9), Emotion Styled Component Engines (^11.14.1)
* **Animations**: Framer Motion (^12.35.2)
* **Data Visualization**: Recharts (^3.8.0)
* **Routing**: React Router DOM (v7.13.1)
* **Text Formatting**: React Markdown (^10.1.0), Remark GFM (Github Flavored Markdown ^4.0.1)

### Backend (API & Orchestration)
* **Language**: Python 3.10+
* **Framework**: FastAPI (0.115.0)
* **Server**: Uvicorn (0.30.1)
* **AI Orchestration**: LangChain (0.3.7), LangChain Core (0.3.18), LangChain Community (0.3.7), LangChain OpenAI (0.2.2)
* **Generative Models**: OpenAI GPT-3.5-Turbo (`gpt-3.5-turbo`) via `ChatOpenAI`
* **Embeddings**: OpenAI Embeddings (`text-embedding-3-small`)
* **Vector Database Wrapper**: LangChain Chroma (0.1.4)
* **Document Parsing & Loaders**: PyPDF (4.3.1), Pandas (2.2.3), python-docx (1.1.2), Unstructured (0.15.12), BeautifulSoup4 (4.12.3), Tiktoken (0.7.0)

### Database Layer
* **Database**: ChromaDB (Vector database)
* **ORM/ODM**: LangChain Chroma integration layer

---

## 7. Database Design
LuminaTravel relies on a decoupled, non-relational database architecture focused on high-performance vector search.

### Chroma Vector Collection
Rather than traditional tables and rows, data is stored as a flat set of embedded document chunks inside a Chroma collection:

| Attribute | Data Type | Description |
| :--- | :--- | :--- |
| **ID** | UUID / String | Unique identifier representing an individual text chunk |
| **Vector** | Float[1536] | 1536-dimensional embedding representing the semantic meaning of the chunk |
| **Document Content** | String | The raw text parsed from the document |
| **Metadata: Source** | String | The original filename (e.g. `cancellation_policy.pdf`) used to group chunks |
| **Metadata: Page** | Integer / String | Page index within the document if parsed from a multi-page PDF |

### Relationships and Data Flow
There are no foreign keys or relational joints. Instead, document grouping is achieved through metadata filtering:
* **Deletion Cascade**: When an administrator requests deletion of `vip_packages.docx`, the backend queries the vector store for all records where the metadata field `source` matches `vip_packages.docx` and deletes them by ID.
* **Hybrid Retrievability**: During retrieval, the `BM25Retriever` compiles the text content of all documents in the Chroma collection and builds a keyword index, which is queried alongside Chroma's semantic vector indexes.

---

## 8. API Documentation

### 8.1 Chat Endpoints

#### `POST /api/chat`
Standard request-response endpoint that queries the RAG system and returns the completed answer in one payload.
* **Authentication**: None
* **Request Body**:
```json
{
  "message": "What is the cancellation policy?",
  "session_id": "session_12345"
}
```
* **Response Body**:
```json
{
  "answer": "You can cancel your booking up to 48 hours before the tour for a full refund.",
  "session_id": "session_12345",
  "sources": [
    {
      "source": "cancellation_policy.pdf",
      "page": 1,
      "content": "Bookings cancelled 48 hours or more prior to departure are eligible for a 100% refund."
    }
  ]
}
```

#### `POST /api/chat/stream`
Asynchronous streaming endpoint using Server-Sent Events (SSE) to yield response tokens as they are generated by OpenAI.
* **Authentication**: None
* **Request Body**: Same as standard chat.
* **Stream Events**:
  1. **Sources Event**: Sent first to identify the documents retrieved.
     ```text
     data: {"type": "sources", "data": [{"source": "cancellation_policy.pdf", "page": 1, "content": "..."}]}
     ```
  2. **Token Events**: Sent sequentially as the model generates text.
     ```text
     data: {"type": "token", "data": "Cancellation "}
     ```
  3. **Done Event**: Signifies stream completion.
     ```text
     data: {"type": "done"}
     ```

#### `POST /api/chat/clear/{session_id}`
Clears the active conversation history saved in-memory for a specific session ID.
* **Authentication**: None
* **Response Body**:
```json
{
  "message": "Chat history cleared",
  "session_id": "session_12345"
}
```

---

### 8.2 Document Management Endpoints

#### `POST /api/upload`
Uploads a new document file to be parsed, chunked, embedded, and added to the vector store.
* **Authentication**: None
* **Request**: `multipart/form-data` with parameter `file` (File binary) and optional parameter `session_id`.
* **Response Body**:
```json
{
  "message": "Document uploaded and indexed successfully",
  "filename": "flight_schedules.csv",
  "chunks": 12,
  "session_id": "default"
}
```

#### `GET /api/documents`
Lists the filenames of all active files currently residing in the AI's search index.
* **Authentication**: None
* **Response Body**:
```json
{
  "documents": [
    "cancellation_policy.pdf",
    "flight_schedules.csv"
  ]
}
```

#### `DELETE /api/documents/{filename}`
Deletes a document and all of its associated vector chunks from Chroma DB and removes the file from local storage.
* **Authentication**: None
* **Response Body**:
```json
{
  "message": "Document cancellation_policy.pdf deleted successfully"
}
```

---

## 9. Frontend Pages and UI Components

### 9.1 Public Pages & Widgets

#### `Home.jsx`
* **Purpose**: Serves as the landing page, coordinating the scrolling sections and layout elements.
* **Main Components**: Implements `HeroSection`, `DestinationsSection`, `ExperiencesSection`, `ToursSection`, `WhyChooseUsSection`, `GallerySection`, `TestimonialsSection`, `BlogSection`, `NewsletterSection`, `ContactSection`, and `FooterSection`.
* **User Actions**: Scrolls to sections via header links, performs mock destination searches, and subscribes to newsletter emails.

#### `ChatWidget.jsx`
* **Purpose**: Floating chatbot trigger bubble located at the bottom-right corner of the website.
* **Main Components**: Animating `Fab` buttons, containing card wrappers.
* **User Actions**: Clicking to open the chat interface, resizing, sending message submissions.

#### `ChatInterface.jsx`
* **Purpose**: The chat console that displays conversation history and manages streaming feeds.
* **Main Components**: User and Assistant bubble cards, markdown text formatter, file citation chips, citation text dialog modals, and animated thinking indicators.
* **User Actions**: Views generated answers, copies text responses to clipboard, rates answers (thumbs up/down), and clicks citations to read source extracts.

---

### 9.2 Admin Pages & Components

#### `AdminLayout.jsx`
* **Purpose**: Container providing layout skeletons for the administrator portal.
* **Main Components**: Material-UI drawer representing a side navigation panel, customized `AppBar` with active route headers, and page display window.
* **User Actions**: Navigates between Dashboard, Knowledge Base, Bookings, Destinations, and general settings pages.

#### `Dashboard.jsx`
* **Purpose**: Executive analytics portal displaying booking metrics and financial indicators.
* **Main Components**: Recharts visualization components (Area, Line, and Bar charts for revenue, bookings, and top destination metrics), KPI overview cards, recent bookings data table, and customer leaderboard.
* **User Actions**: Views real-time metrics summaries and audits pending travel reservations.

#### `KnowledgeBase.jsx`
* **Purpose**: Document console where admins can manage the AI's files.
* **Main Components**: File upload buttons, lists of files in Chroma, loading rings, delete confirmation dialogs, and upload queue modals.
* **User Actions**: Uploads multiple policy files, checks database upload statuses, and deletes retired documents.

---

## 10. Backend Structure
The Python server follows standard Clean Architecture patterns:

* **Controllers / Routers (`app/api/`)**: Intercept HTTP requests.
  * `chat.py`: Handles conversational prompts, formats responses, and handles SSE data feeds.
  * `upload.py`: Implements file receiving streams and deletes vector database keys.
* **Services (`app/services/`)**: Contains the core business logic.
  * `document_processor.py`: Parses file extensions to run specific loader functions (e.g. `PyPDFLoader` for PDF, `CSVLoader` for CSV, `JSONLoader` for JSON, `UnstructuredHTMLLoader` for HTML, `UnstructuredWordDocumentLoader` for DOCX). Chunks documents using a `RecursiveCharacterTextSplitter` configured with a chunk size of 400 characters and a 50-character overlap.
  * `rag_service.py`: Initializes embeddings and vector stores. Manages the LangChain history-aware retrievers, runs the hybrid search retrieval chains, processes queries, and queries file lists.
* **Models / Schemas (`app/models/`)**:
  * `schemas.py`: Formulates Pydantic templates checking request schemas for chat, standard responses, and file confirmations.
* **Core (`app/core/`)**: Sets up the app foundations.
  * `config.py`: Configuration module loading `.env` properties, creating directories, and validating API keys.
  * `session.py`: Maintains an in-memory dictionary (`session_store`) map linking session IDs to their respective `ChatMessageHistory` lists.

---

## 11. Authentication and Security

### Current Security State
* **API Access**: The API endpoints are unprotected and open. Anyone can execute write, read, or delete operations on `/api/upload` and `/api/documents/{filename}` without providing credentials.
* **Client-side Routes**: Admin page routes are client-rendered under `/admin` and do not require administrative login cards or tokens to render.
* **Data Transmission**: Request parameters are sent as cleartext JSON over HTTP.

### Recommended Security Enhancements
1. **JWT-based OAuth2 Authentication**: Implement JSON Web Tokens (JWT) for administrators. Secure write endpoints like `/api/upload` and `/api/documents/{filename}` behind an active authentication middleware.
2. **Path Traversal Guards**: Sanitize incoming file paths inside `upload.py` to prevent administrative users or external inputs from saving files outside the designated `data/uploads` folder.
3. **CORS Hardening**: Restrict `allow_origins` inside `main.py` from using a wildcard (`*`) to specifying explicit domain origins in production environments.
4. **Environment Variables Separation**: Store API keys securely in production using a secret manager (such as AWS Secrets Manager or HashiCorp Vault) rather than hardcoded `.env` files.

---

## 12. Project Workflows

### 12.1 Conversational RAG SSE Stream Workflow
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Frontend as Chat Interface (Client)
    participant FastAPI as FastAPI Web Server
    participant RAG as RAG Service
    participant Chroma as Chroma Vector Database
    participant OpenAI as OpenAI API

    User->>Frontend: Submit question in Chat Widget
    Frontend->>FastAPI: POST /api/chat/stream {message, session_id}
    FastAPI->>RAG: stream_query(question, session_id)
    RAG->>RAG: Retrieve chat history from Session Store
    RAG->>OpenAI: Formulate history-aware query (contextualization)
    OpenAI-->>RAG: Refined search query
    RAG->>Chroma: Query Hybrid Index (Vector + BM25)
    Chroma-->>RAG: Return top K document chunks
    RAG->>OpenAI: Invoke stuffing QA chain (context + question + history)
    RAG-->>FastAPI: Yield source document metadata
    FastAPI-->>Frontend: SSE Event: 'sources'
    loop Streaming tokens
        OpenAI-->>RAG: Next token chunk
        RAG-->>FastAPI: Yield token text
        FastAPI-->>Frontend: SSE Event: 'token'
        Frontend->>User: Display incremental answer text
    end
    RAG-->>FastAPI: Yield 'done'
    FastAPI-->>Frontend: SSE Event: 'done'
    Frontend->>Frontend: Format Markdown & render citation links
```

### 12.2 Document Processing & Ingestion Workflow
```mermaid
flowchart TD
    A[Admin uploads document file] --> B[POST request sent to /api/upload]
    B --> C[Write file to data/uploads directory]
    C --> D{Check file extension}
    D -->|*.pdf| E[PyPDFLoader]
    D -->|*.csv| F[CSVLoader]
    D -->|*.docx| G[UnstructuredWordLoader]
    D -->|*.json| H[JSONLoader]
    D -->|*.html| I[UnstructuredHTMLLoader]
    E & F & G & H & I --> J[Retrieve Document objects]
    J --> K[Split with RecursiveCharacterTextSplitter]
    K --> L[Generate chunks of size 400, overlap 50]
    L --> M[Generate embeddings using text-embedding-3-small]
    M --> N[Write vectors and metadata to Chroma DB]
    N --> O[Rebuild BM25 Keyword Search Index]
    O --> P[Return confirmation response to Admin UI]
```

---

## 13. Developer Contribution
As the lead full-stack developer on this project, my responsibilities included:
* **System Architecture Design**: Designed and constructed the system, ensuring decoupling between React SPA layouts and FastAPI routers.
* **AI Engine & Retrieval Engineering**: Developed the hybrid search mechanism in Python, incorporating LangChain integrations, BM25 statistical search, and Chroma vector models.
* **Real-time Interface Integration**: Integrated client-side stream parsers in React to handle asynchronous multi-packet SSE response formats.
* **Component-Driven UI Development**: Styled modern public components and administrative dashboard mockups using Material-UI (MUI) components, Framer Motion, and Recharts.
* **Document Ingestion Pipeline**: Created the modular processing modules utilizing unstructured libraries to parse document extensions cleanly.

---

## 14. Development Challenges & Solutions

### 14.1 client-Side Parsing of Fragmented SSE Streams
* **The Challenge**: Server-Sent Events stream data progressively, but TCP packages do not guarantee neat JSON delivery. The frontend occasionally received packets containing multiple `data: ` tags merged together or partial JSON blocks, causing JSON parse errors and UI crashes.
* **The Solution**: Implemented a buffering structure inside `ChatWidget.jsx` using `TextDecoder` and string manipulation. Text payloads are appended to a buffer and split on double-newlines (`\n`). Each line is evaluated using a `startsWith('data: ')` checker. An inner `try-catch` block catches and ignores incomplete chunks, holding them in the buffer until the remaining text arrives in a subsequent packet.

### 14.2 BM25 Index Synchronization During Document CRUD Operations
* **The Challenge**: The `BM25Retriever` compiles document terms into a memory-resident index. In standard implementations, this index is static. When admins uploaded or deleted files, the BM25 index fell out of sync with ChromaDB, causing search operations to either miss new terms or reference deleted files.
* **The Solution**: Refactored the backend RAG service to rebuild the BM25 search index dynamically after any vector insertion or deletion. Whenever `add_documents` or `delete_document` runs, it queries Chroma DB for all active metadata and text, reinstantiates a fresh BM25 model, and wraps both indexes in a new `EnsembleRetriever`.

### 14.3 Conversational Query Drift in Multi-Turn Chats
* **The Challenge**: When users asked follow-up questions containing pronouns (e.g. *"Is it expensive?"*), standard retrieval models searched for the term "it", returning irrelevant documents.
* **The Solution**: Configured a history-aware query contextualization chain using LangChain. Before querying Chroma DB, the user's question and past message logs are sent to the LLM with a prompt instruction to rewrite the query into a standalone question. The refined prompt (e.g., *"What is the pricing for the Swiss Alps Tour?"*) is then used for database retrieval.

---

## 15. Future Improvements
* **Docker Containerization**: Build production Dockerfiles and a `docker-compose.yml` to bundle the React frontend, FastAPI backend, and Chroma database into portable containers.
* **Secure Database Migration**: Transition administrative state (mocked dashboards, booking lists) into a relational database (such as PostgreSQL) with table indexes, managed through SQLAlchemy migrations.
* **Endpoint Authentication Guard**: Integrate FastAPI OAuth2 protocols with JWT cookies, securing the administrative dashboards and CRUD endpoints.
* **Cloud Vector Storage**: Move local Chroma data folders to a cloud-managed service like Pinecone to enable serverless vertical scaling.
* **Automated CI/CD Integration**: Construct GitHub Actions workflows to automate code linting, run pytest suites, and deploy static pages to Vercel/AWS.

---

## 16. Portfolio Summary

### Short Version (74 words)
LuminaTravel is an intelligent, full-stack travel booking application featuring a Retrieval-Augmented Generation (RAG) virtual assistant. Built with React, Material-UI, and Framer Motion on the frontend, and FastAPI, LangChain, and ChromaDB on the backend, it enables users to query complex documents in natural language. The system features a hybrid ensemble search engine (dense vector + BM25 keyword search), real-time SSE streaming, and an administrative hub to manage internal knowledge databases.

### Medium Version (179 words)
LuminaTravel is a full-stack, AI-integrated travel platform that combines an animated landing page with a Retrieval-Augmented Generation (RAG) virtual assistant and an administrative management dashboard. 

The frontend uses React and Material-UI, utilizing Framer Motion for scroll animations and Recharts for metrics tracking. The backend is built with FastAPI, utilizing Uvicorn for asynchronous requests. 

The core feature is a conversational RAG chatbot. The chatbot uses a LangChain-managed ensemble retriever, merging ChromaDB vector embeddings (70% weight) with a BM25 keyword search index (30% weight). It reformulates user questions based on in-memory chat histories and streams responses via Server-Sent Events (SSE). 

An admin control center allows administrators to review analytics and manage the database. Admins can upload or delete documents (PDF, CSV, JSON, DOCX), automatically triggering vector re-indexing and keyword search index updates. LuminaTravel demonstrates how semantic AI can be integrated into web architectures to improve customer service and simplify data access.

### Detailed Version (390 words)
LuminaTravel is a full-stack web application that demonstrates the integration of generative AI pipelines into modern web applications. The platform consists of a consumer-facing travel landing page and an administration portal.

On the frontend, LuminaTravel utilizes React and Material-UI. The public page features parallax effects and animations powered by Framer Motion, along with an interactive search widget. The admin portal features a dashboard displaying metrics tables, customer rankings, and KPI cards, visualized using Recharts. A floating chatbot (LuminaTravel Assistant) supports markdown formatting (via `react-markdown` and `remark-gfm`) and includes interactive citation chips that link directly to source paragraphs in uploaded documents.

The backend is built with FastAPI and runs on Uvicorn. To support document processing, the backend features a modular ingestion system. It handles uploaded files (including PDFs, CSVs, DOCX, JSON, and HTML) by using Unstructured, Pandas, and PyPDF loaders, split into 400-character chunks with a 50-character overlap.

These chunks are embedded using OpenAI's `text-embedding-3-small` model and stored in a local, persistent Chroma vector database. The retrieval pipeline implements a hybrid search strategy by combining dense vector retrieval with a BM25 keyword search index, weighted 70/30 respectively. To maintain accuracy during multi-turn conversations, the RAG engine uses a history-aware query contextualization chain. This chain uses an LLM to rewrite questions containing pronouns before executing search queries.

The assistant streams responses token-by-token using Server-Sent Events (SSE). The frontend reads the stream via the Fetch API, using a buffering reader that parses JSON packets and handles fragmented or combined TCP payloads.

Additionally, the administrative portal provides tools to list and delete files in Chroma DB, dynamically updating the active retrieval index. LuminaTravel shows how modern web frameworks can be integrated with semantic search and generative AI to improve customer experiences and simplify knowledge management.

---

## 17. Resume Version
**Full-Stack Software Engineer | LuminaTravel**
* Developed a full-stack travel booking application using React and FastAPI, integrating a Retrieval-Augmented Generation (RAG) AI assistant to process complex document queries.
* Built a hybrid retrieval pipeline using LangChain's EnsembleRetriever, combining ChromaDB vector embeddings with a BM25 keyword search model to improve search accuracy.
* Implemented real-time response streaming using Server-Sent Events (SSE) in FastAPI, with a robust client-side buffering system to handle fragmented TCP packets in React.
* Created a document parsing pipeline using PyPDF, Pandas, and Unstructured loaders to parse, chunk, and index PDFs, CSVs, DOCX, JSON, and HTML files.
* Designed an administrative portal featuring Material-UI tables, interactive Recharts dashboard graphs, and knowledge base CRUD tools to manage vector data.

---

## 18. Technical Skills Extracted
* **Frontend**: React, Vite, Material-UI (MUI), Emotion, Framer Motion, Recharts, React Router DOM, React Markdown, Remark GFM, JavaScript (ES6+), HTML5, CSS3
* **Backend**: Python, FastAPI, Uvicorn, LangChain, LangChain Core, LangChain Community, Pydantic, python-dotenv
* **AI & Machine Learning**: RAG, Prompt Engineering, OpenAI API, GPT-3.5-Turbo, Vector Embeddings, BM25 Statistical Search, Ensemble Search, Document Chunking
* **Databases & Storage**: ChromaDB (Vector Database), File Ingestion System
* **Document Parsing**: PyPDF, Pandas, python-docx, Unstructured Document Loaders, BeautifulSoup4, Tiktoken
* **Architecture & Workflows**: REST APIs, Server-Sent Events (SSE), Real-time Streaming, Asynchronous Programming, MVC Pattern, Markdown Documentation, Mermaid Diagrams
