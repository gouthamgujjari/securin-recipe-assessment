const express = require('express');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'database', 'recipes.db');
let db = null;

const initializeDbAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    app.listen(3001, () => {
      console.log('🚀 Server is running at http://localhost:3001/');
    });
  } catch (e) {
    console.error(`DB Error: ${e.message}`);
    process.exit(1);
  }
};

initializeDbAndServer();

//API 1
app.get('/api/recipes', async (request, response) => {
  try {
    const page = parseInt(request.query.page) || 1;
    const limit = parseInt(request.query.limit) || 10;
    const offset = (page - 1) * limit;

    const getRecipesQuery = `SELECT * FROM recipes ORDER BY rating DESC LIMIT ? OFFSET ?;`;
    const recipes = await db.all(getRecipesQuery, [limit, offset]);

    const getTotalQuery = `SELECT COUNT(*) as count FROM recipes;`;
    const totalResult = await db.get(getTotalQuery);
    const total = totalResult.count;

    response.json({ page, limit, total, data: recipes });
  } catch (error) {
    console.error('Error fetching recipes:', error.message);
    response.status(500).send('Server Error');
  }
});

//API 2
app.get('/api/recipes/search', async (request, response) => {
  try {
    const { title, cuisine, total_time, calories, rating } = request.query;
    let baseQuery = 'SELECT * FROM recipes WHERE 1=1';
    const params = [];

    if (title) {
      baseQuery += ' AND title LIKE ?';
      params.push(`%${title}%`);
    }
    if (cuisine) {
      baseQuery += ' AND cuisine = ?';
      params.push(cuisine);
    }
    if (total_time) {
      const operator = total_time.startsWith('<=') ? '<=' : '>=';
      const value = parseInt(total_time.replace(/<=|>=/, ''));
      if (!isNaN(value)) {
        baseQuery += ` AND total_time ${operator} ?`;
        params.push(value);
      }
    }
    if (rating) {
      const operator = rating.startsWith('>=') ? '>=' : '<=';
      const value = parseFloat(rating.replace(/<=|>=/, ''));
      if (!isNaN(value)) {
        baseQuery += ` AND rating ${operator} ?`;
        params.push(value);
      }
    }
    if (calories) {
      const operator = calories.startsWith('<=') ? '<=' : '>=';
      const value = parseInt(calories.replace(/<=|>=/, ''));
      if (!isNaN(value)) {
        baseQuery += ` AND CAST(json_extract(nutrients, '$.calories') AS INTEGER) ${operator} ?`;
        params.push(value);
      }
    }

    const recipes = await db.all(baseQuery, params);
    response.json({ data: recipes });
  } catch (error) {
    console.error('Error searching recipes:', error.message);
    response.status(500).send('Server Error');
  }
});