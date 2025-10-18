# HNG Backend Stage 0 Task. Dynamic Profile Endpoint

This project is my Stage 0 backend task for the HNG Internship 2025.  
It is a simple REST API built with Node.js and Express, designed to return my profile information along with a random cat fact fetched from the external Cat Facts API.

---

# Features

- Returns JSON data with user info and a cat fact  
- Fetches dynamic data from `https://catfact.ninja/fact`  
- Includes current UTC timestamp in ISO 8601 format  
- Handles errors gracefully  
- Structured and tested for HNG Stage 0 submission requirements

---

# Endpoint

GET `/me`

# Example Response:
```json
{
  "status": "success",
  "user": {
    "email": "godisfaithful909@gmail.com",
    "name": "Faithful Guobadia",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-18T17:36:51.612Z",
  "fact": "Cats spend nearly 1/3 of their waking hours cleaning themselves."
}
