# Securin Recipe Finder Assessment

This project is a full-stack web application that allows users to browse and search for recipes. It was built as part of the Securin assessment.

The application consists of a Node.js/Express backend that serves data from an SQLite database, and a React frontend for the user interface.

---

## Tech Stack

-   **Frontend:** React, Material-UI, Axios
-   **Backend:** Node.js, Express.js
-   **Database:** SQLite

---

## Features

-   **Recipe Display:** Fetches and displays a list of recipes in a clean, paginated table.
-   **Detailed View:** Clicking on a recipe opens a side drawer with detailed information, including description, cooking times, and nutritional facts.
-   **Live Search:** Filter recipes in real-time by title and cuisine.
-   **Data Persistence:** All recipe data is stored and served from a local SQLite database.

---

## Setup and Installation

Follow these steps to run the project locally.

### **Prerequisites**

-   [Node.js](https://nodejs.org/) (v16 or later) installed on your machine.

### **1. Clone the Repository**

```bash
git clone <your-repository-url>
cd securin-assessment
2. Setup the Backend
This will install dependencies and populate the database.

Bash

# Navigate to the backend folder
cd backend

# Install dependencies
npm install

# Run the one-time database setup script
# This will create and populate recipes.db
node database/setupDatabase.js
3. Setup the Frontend
Bash

# Navigate to the frontend folder from the root directory
cd ../frontendsecurin

# Install dependencies
npm install --legacy-peer-deps
npm install @material-ui/icons --legacy-peer-deps
Running the Application
You need to have two terminals open simultaneously.

1. Start the Backend Server
In your first terminal, inside the backend folder:

Bash

node index.js
# The server will be running at http://localhost:3001
2. Start the Frontend Application
In your second terminal, inside the frontendsecurin folder:

Bash

npm start
# The application will open in your browser at http://localhost:3000
API Testing
You can test the API endpoints using a tool like Postman or curl.

Get All Recipes (Paginated)
Request:

Bash

curl "http://localhost:3001/api/recipes?page=1&limit=5"
Response:

JSON

{
    "page": 1,
    "limit": 5,
    "total": 8451,
    "data": [
        {
            "id": 7864,
            "cuisine": "Mexican",
            "title": "Tres Leches (Milk Cake)",
            "rating": 5
        }
    ]
}
Search Recipes
Request (Search for 'pie' in 'Southern Recipes'):

Bash

curl "http://localhost:3001/api/recipes/search?title=pie&cuisine=Southern%20Recipes"
Response:

JSON

{
    "data": [
        {
            "id": 1,
            "cuisine": "Southern Recipes",
            "title": "Sweet Potato Pie"
        }
    ]
}