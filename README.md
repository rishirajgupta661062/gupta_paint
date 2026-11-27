# Gupta Painting Contractors

Full-stack project for **Gupta Painting Contractors** (Munna Kumar Gupta, Delhi Shakurpur).

## Project Structure

```text
gupta_paint/
├── frontend/               # Static website (HTML, CSS, JS, assets)
│   ├── index.html          # Main landing page and NRI house registration form
│   ├── css/
│   │   └── style.css       # Stylesheet and responsive layout
│   ├── js/
│   │   └── script.js       # Service selector, photo counter, WhatsApp inquiry builder
│   └── assets/
│       └── images/         # Local image assets
├── backend/                # Planned Node.js / Express backend
│   ├── src/
│   │   ├── config/         # App, environment, and database configuration
│   │   ├── controllers/    # Route request handlers
│   │   ├── middleware/     # Auth, validation, error-handling, upload middleware
│   │   ├── models/         # Data schemas and models
│   │   └── routes/         # API endpoint definitions
│   ├── .env.example        # Sample environment variables
│   └── README.md
├── .gitignore
└── README.md
```

## Running the Frontend

Open `frontend/index.html` in a browser or serve the `frontend/` folder with a local static server.
