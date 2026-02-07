📂 Project Structure


coresignal_project/
├── config/             # Configuration files (API keys, environment setups)
├── constants/          # Fixed values (API endpoints, status codes, query types)
├── .gitignore          # Prevents pushing node_modules and sensitive .env files
├── index.js            # Main entry point for the application
├── package.json        # Project metadata and dependencies
└── package-lock.json   # Locked versions of dependencies

🛠️ Features

API Connectivity: Seamless integration with Coresignal's Search and Collect endpoints.

Modular Config: Centralized configuration management for API credentials.

Error Handling: Robust handling of HTTP status codes and API limit notifications.

Scalability: Designed to support bulk data requests (Jobs, Company, and Employee APIs).


API: Coresignal REST API

Data Format: JSON

⚙️ Installation & Setup
Clone the repository:

Bash

git clone https://github.com/sanjay1618/coresignal_project.git
cd coresignal_project

Install dependencies:

Bash

npm install

Configure Environment Variables: Create a .env file in the root directory and add your Coresignal API credentials:

CORESIGNAL_API_KEY=your_api_key_here
CORESIGNAL_BASE_URL=https://api.coresignal.com/cdapi/v2

Run the application:

node index.js
