const fs = require('fs');
const path = require('path');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');

async function setupDatabase() {
  console.log('Starting the database setup script...');
  
  const dbPath = path.join(__dirname, 'recipes.db');
  let db;

  try {
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
      console.log('-> Removed existing database file.');
    }

    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    console.log('-> Connected to the new SQLite database.');

    const createTableStmt = `
      CREATE TABLE recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cuisine TEXT,
        title TEXT,
        rating REAL,
        prep_time INTEGER,
        cook_time INTEGER,
        total_time INTEGER,
        description TEXT,
        nutrients TEXT,
        serves TEXT
      );
    `;
    await db.exec(createTableStmt);
    console.log("-> Table 'recipes' created successfully.");

    const dataPath = path.resolve(__dirname, '..', 'US_recipes.json');
    const fileContent = fs.readFileSync(dataPath, 'utf8');
    const sanitizedContent = fileContent.replace(/:\s*NaN/g, ': null');
    const data = JSON.parse(sanitizedContent);
    console.log('-> Successfully read, sanitized, and parsed US_recipes.json.');

    const recipes = Object.values(data).map(recipe => ({
      ...recipe,
      rating: recipe.rating,
      prep_time: recipe.prep_time,
      cook_time: recipe.cook_time,
      total_time: recipe.total_time,
      nutrients: JSON.stringify(recipe.nutrients)
    }));

    const insertStmt = await db.prepare(
      'INSERT INTO recipes (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );

    console.log('-> Starting to insert recipes...');
    await db.exec('BEGIN TRANSACTION');
    for (const recipe of recipes) {
      await insertStmt.run(
        recipe.cuisine,
        recipe.title,
        recipe.rating,
        recipe.prep_time,
        recipe.cook_time,
        recipe.total_time,
        recipe.description,
        recipe.nutrients,
        recipe.serves
      );
    }
    await db.exec('COMMIT');
    
    console.log(`✅ Successfully inserted ${recipes.length} recipes.`);

    await insertStmt.finalize();

  } catch (err) {
    console.error('❌ An error occurred during database setup:');
    console.error(err);
    process.exit(1);

  } finally {
    if (db) {
      await db.close();
      console.log('-> Database connection closed.');
    }
  }
}

setupDatabase();