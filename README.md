💪 BetterMe!

BetterMe! is a personalized fitness and nutrition app designed to help users achieve their dream body and live a healthier lifestyle. From meal tracking to workout planning, BetterMe! provides an all-in-one solution that keeps you motivated and consistent on your fitness journey. BetterMe! integrates an AI-powered assistant called BetterBot, a smart chatbot designed to answer your questions, guide your fitness journey, and provide personalized support anytime you need it.

🚀 Features

   - Chat with Better Bot using OpenAI's GPT-3.5 Turbo
   - Secure backend server (Node.js + Express) with API key stored in `.env`
   - Modern, responsive UI

Frontend
- All frontend files are in the `betterme` folder.
- The chatbot UI is in `index.html`, styled by `styles.css`, and powered by `script.js`.

Backend
- The backend server is in `server/index.js`.
- It proxies chat requests to OpenAI and keeps your API key secure.
- Default port: 4000 (changeable in `index.js`)