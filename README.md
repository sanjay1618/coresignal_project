# 🚀 CoreSignal API Integration Project

A Node.js project demonstrating seamless integration with the **CoreSignal REST API**, designed with scalability, modularity, and robust error handling in mind.

---

## 📂 Project Structure

```
coresignal_project/
├── config/ # Configuration files (API keys, environment setups)
├── constants/ # Fixed values (API endpoints, status codes, query types)
├── .gitignore # Prevents pushing node_modules and sensitive .env files
├── index.js # Main entry point for the application
├── package.json # Project metadata and dependencies
└── package-lock.json # Locked versions of dependencies
```



## ⚙️ Installation & Setup

### 1️ Clone the Repository

```bash
git clone https://github.com/sanjay1618/coresignal_project.git
cd coresignal_project

npm install
```

### 2 Configure Environment Variables

Create a .env file in the root directory and add your CoreSignal API credentials:

```bash

CORESIGNAL_API_KEY=your_api_key_here

CORESIGNAL_BASE_URL=https://api.coresignal.com/cdapi/v2
```
