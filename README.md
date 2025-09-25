# Social Support Application (Front-End Case Study)

This project is a **multi-step form wizard** for a government social support portal. Citizens can apply for financial assistance easily, quickly, and with optional AI-assisted text suggestions in Step 3.

---

## Features Implemented

### Multi-Step Form

- **Step 1: Personal Information**
  - Fields: Name, National ID, Date of Birth, Gender, Address, City, State, Country, Phone, Email
- **Step 2: Family & Financial Information**
  - Fields: Marital Status, Dependents, Employment Status, Monthly Income, Housing Status
- **Step 3: Situation Descriptions**
  - Fields: Current Financial Situation, Employment Circumstances, Reason for Applying
  - "Help Me Write" button for AI-assisted suggestions (mocked)

### Main Features

- Form flow with validations using **React Hook Form**
- Responsive design (mobile, tablet, desktop)
- Basic **accessibility support** (ARIA roles, keyboard navigation)
- Save progress locally (using LocalStorage)
- Submit data via a mock API call
- **AI-assisted text generation** in Step 3 using a mocked backend
- Clean, readable, modular code structure

### Technologies Used

- **Frontend:** React.js, Vite, Material-UI, React Router, React Hook Form, Axios
- **Backend (Mock AI):** Node.js, Express, Axios, CORS, dotenv
- **State Management:** Local component state, React Hook Form
- **Internationalization:** Not implemented (optional for this case study)
- **Styling:** Material-UI components and responsive layout

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd social-support-portal
2. Install Frontend Dependencies
bash
Copy code
npm install
3. Run Frontend
bash
Copy code
npm run dev
The frontend will run on http://localhost:5173 (default Vite port).

4. Backend (Mock AI)
bash
Copy code
cd server
npm install
node index.js
The mock backend runs on http://localhost:5000. It simulates AI suggestions for Step 3.

Note: You can replace the mock backend with the real OpenAI GPT API by setting your API key in .env and updating the endpoint.

AI Assistance (Step 3)
Clicking "Help Me Write" opens a dialog with suggested text.

The suggestion can be Accepted, Edited, or Discarded.

Currently mocked due to OpenAI API quota restrictions.

Backend endpoint: POST /api/generate returns a mock suggestion.

Form Flow & Validations
Required fields are validated using React Hook Form.

Navigation between steps preserves entered data.

Users cannot skip steps unintentionally.

UI / UX
Centered, responsive form container

Clean, readable design

Step headers and buttons aligned properly

Mobile-friendly layout

Code Structure
pgsql
Copy code
social-support-portal/
│
├─ src/
│  ├─ pages/
│  │  ├─ Step1.jsx
│  │  ├─ Step2.jsx
│  │  └─ Step3.jsx
│  ├─ App.jsx
│  └─ main.jsx
│
├─ server/
│  ├─ index.js   # Mock AI backend
│  └─ package.json
│
├─ package.json
└─ vite.config.js
Notes
OpenAI GPT integration is mocked to avoid quota errors.

Internationalization (English + Arabic RTL) is optional and not implemented.

Backend is lightweight and can be replaced with real AI API calls.

Code is structured for readability, maintainability, and easy extension.



