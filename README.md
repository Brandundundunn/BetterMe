# BetterMe!

A web-based chatbot powered by OpenAI, designed to help you become a better version of yourself.

## Features
- Chat with Better Bot using OpenAI's GPT-3.5 Turbo
- Secure backend server (Node.js + Express) with API key stored in `.env`
- Modern, responsive UI

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm
- OpenAI API key

### Setup
1. Clone the repository:
   ```
   git clone <your-repo-url>
   ```
2. Install backend dependencies:
   ```
   cd betterme/server
   npm install
   ```
3. Add your OpenAI API key to `.env` in the `betterme` folder:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
4. Start the backend server (from the `betterme` folder):
   ```
   node server/index.js
   ```
5. Open `index.html` in your browser to use the chatbot frontend.

### Frontend
- All frontend files are in the `betterme` folder.
- The chatbot UI is in `index.html`, styled by `styles.css`, and powered by `script.js`.

### Backend
- The backend server is in `server/index.js`.
- It proxies chat requests to OpenAI and keeps your API key secure.
- Default port: 4000 (changeable in `index.js`)

## Security
- Never commit your `.env` file or API keys. `.gitignore` is set up to exclude sensitive files.

## License
MIT

## Credits
- OpenAI API
- Project by Brandundundunn
