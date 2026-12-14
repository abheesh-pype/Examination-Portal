import nextEnv from "@next/env";
import { Pool } from "pg";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const subjects = [
  {
    category: "Mathematics",
    assessments: [
      {
        subCategory: "Arithmetic",
        topic: "Arithmetic",
        questions: [
          ["What is 18 + 27?", ["35", "45", "46", "55"], "B"],
          ["What is 7 × 8?", ["48", "54", "56", "64"], "C"],
          ["What is 144 ÷ 12?", ["10", "11", "12", "14"], "C"],
          ["What is 3/4 + 1/4?", ["1/2", "3/4", "1", "1 1/4"], "C"],
          ["What is 15% of 200?", ["15", "20", "30", "35"], "C"],
          ["A rectangle is 8 cm long and 5 cm wide. What is its perimeter?", ["13 cm", "26 cm", "40 cm", "80 cm"], "B"],
          ["A triangle has a base of 10 cm and a height of 6 cm. What is its area?", ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], "B"],
          ["What is the mean of 6, 8, and 10?", ["7", "8", "9", "24"], "B"],
          ["The ratio of red to blue balls is 2:3. If there are 25 balls, how many are red?", ["5", "10", "15", "20"], "B"],
          ["What is 2⁵?", ["10", "16", "25", "32"], "D"],
          ["Which fraction is equal to 0.6?", ["3/5", "2/5", "6/100", "5/3"], "A"],
          ["How many metres are in 1.5 kilometres?", ["150", "1,050", "1,500", "15,000"], "C"],
          ["What is 9 squared?", ["18", "72", "81", "99"], "C"],
          ["What is 25% of 80?", ["15", "20", "25", "40"], "B"],
          ["Which number is prime?", ["21", "27", "29", "33"], "C"],
        ],
      },
      {
        subCategory: "Algebra",
        topic: "Algebra",
        questions: [
          ["Solve x + 7 = 12.", ["3", "5", "7", "19"], "B"],
          ["Solve 3x = 21.", ["6", "7", "8", "18"], "B"],
          ["Solve 2x + 3 = 11.", ["3", "4", "5", "7"], "B"],
          ["Simplify 4a + 3a.", ["7", "7a", "12a", "a⁷"], "B"],
          ["Simplify x² × x³.", ["x⁵", "x⁶", "2x⁵", "x"], "A"],
          ["If y = 2x + 1, what is y when x = 4?", ["7", "8", "9", "10"], "C"],
          ["Factorise x² + 5x.", ["x(x + 5)", "(x + 1)(x + 5)", "x²(5)", "(x + 5)²"], "A"],
          ["Expand 3(x + 2).", ["3x + 2", "3x + 5", "3x + 6", "x + 6"], "C"],
          ["Solve 5x − 10 = 0.", ["−2", "0", "2", "5"], "C"],
          ["Which expression is equivalent to 2(a + 4)?", ["2a + 4", "2a + 8", "a + 8", "6a"], "B"],
          ["If x = 3, what is the value of x² − 2?", ["5", "7", "9", "11"], "B"],
          ["Solve x/4 = 6.", ["10", "12", "24", "30"], "C"],
          ["What is the coefficient of m in 9m − 2?", ["−2", "2", "9", "m"], "C"],
          ["Simplify 6p − 2p + p.", ["3p", "4p", "5p", "9p"], "C"],
          ["Solve 2(x − 1) = 10.", ["4", "5", "6", "8"], "C"],
        ],
      },
    ],
  },
  {
    category: "Computer Science",
    assessments: [
      {
        subCategory: "Programming Fundamentals",
        topic: "Programming Fundamentals",
        questions: [
          ["What is an algorithm?", ["A step-by-step method for solving a problem", "A computer component", "A type of monitor", "A storage device"], "A"],
          ["Which data type represents true or false?", ["String", "Boolean", "Integer", "Array"], "B"],
          ["What is a variable commonly used for?", ["Storing a value", "Printing a document", "Connecting a monitor", "Deleting a program"], "A"],
          ["Which structure is commonly used to repeat instructions?", ["Loop", "Comment", "Constant", "Package"], "A"],
          ["What does a function help you do?", ["Group reusable instructions", "Increase screen brightness", "Format a disk", "Connect to Wi-Fi"], "A"],
          ["Which value is an integer?", ["3.14", "\"three\"", "−8", "true"], "C"],
          ["In many programming languages, which index starts the first array item?", ["−1", "0", "1", "2"], "B"],
          ["What is a syntax error?", ["A rule violation in code structure", "A slow internet connection", "A full hard drive", "A correct program result"], "A"],
          ["What does a conditional statement do?", ["Chooses actions based on a condition", "Repeats every instruction forever", "Stores a file", "Renames a computer"], "A"],
          ["What is debugging?", ["Finding and fixing program errors", "Writing a user manual", "Installing a keyboard", "Compressing an image"], "A"],
          ["Which symbol commonly begins a single-line comment in JavaScript?", ["//", "<!--", "**", "##"], "A"],
          ["What does a loop condition control?", ["Whether another iteration runs", "The screen resolution", "The file name", "The keyboard layout"], "A"],
          ["What is the output of 5 % 2 in common programming languages?", ["0", "1", "2", "2.5"], "B"],
          ["Which structure stores an ordered collection of values?", ["List", "Boolean", "Function", "Condition"], "A"],
          ["What is a parameter in a function?", ["A named input the function can receive", "The function's screen colour", "A type of cable", "An error message"], "A"],
        ],
      },
      {
        subCategory: "Database Concepts",
        topic: "Database Concepts",
        questions: [
          ["What is a database?", ["An organised collection of data", "A programming language only", "A computer screen", "A network cable"], "A"],
          ["What is a primary key used for?", ["Uniquely identifying a row", "Sorting a monitor", "Encrypting every file", "Naming a database server"], "A"],
          ["Which SQL command retrieves data?", ["SELECT", "REMOVE", "SHOWFILE", "PULL"], "A"],
          ["Which SQL clause filters rows?", ["WHERE", "ORDER", "GROUPNAME", "LIMITER"], "A"],
          ["What does a foreign key usually reference?", ["A key in another table", "A folder on a desktop", "A password hint", "A spreadsheet colour"], "A"],
          ["Which SQL function counts rows?", ["COUNT()", "TOTALROWS()", "NUMBER()", "SIZEOF()"], "A"],
          ["What is a database table made up of?", ["Rows and columns", "Slides and notes", "Files and screens", "Links and images only"], "A"],
          ["Which command adds a new row to a table?", ["INSERT", "APPENDROW", "CREATEVALUE", "PUSH"], "A"],
          ["What does SQL stand for?", ["Structured Query Language", "Simple Question List", "System Quick Link", "Stored Queue Logic"], "A"],
          ["What is a database record?", ["A row of related field values", "A database password", "A query language", "A table relationship only"], "A"],
          ["Which clause sorts query results?", ["ORDER BY", "SORT WITH", "ARRANGE", "RANK ROWS"], "A"],
          ["What does NULL generally represent in a database?", ["A missing or unknown value", "The number zero", "An empty table", "A false query"], "A"],
          ["Which command changes existing row values?", ["UPDATE", "REPLACE ALL", "ALTER ROW", "MODIFY TABLE DATA"], "A"],
          ["What is a database index primarily used for?", ["Speeding up data lookup", "Increasing text size", "Creating a backup automatically", "Changing a column's name"], "A"],
          ["What is database normalization intended to reduce?", ["Unnecessary data duplication", "The number of users", "The need for queries", "The number of table columns to one"], "A"],
        ],
      },
    ],
  },
  {
    category: "English Language",
    assessments: [
      {
        subCategory: "Grammar",
        topic: "Grammar",
        questions: [
          ["Choose the correct plural of “child.”", ["Childs", "Children", "Childes", "Childrens"], "B"],
          ["Which word is a verb in “Birds fly south”?", ["Birds", "Fly", "South", "The"], "B"],
          ["Choose the correct sentence.", ["She go to school.", "She goes to school.", "She going to school.", "She gone to school."], "B"],
          ["What is the past tense of “write”?", ["Writed", "Written", "Wrote", "Writing"], "C"],
          ["Which word is an adjective in “The bright moon rose”?", ["The", "Bright", "Moon", "Rose"], "B"],
          ["Choose the correct article: “___ apple a day.”", ["A", "An", "Thee", "No article can be used"], "B"],
          ["Which punctuation mark ends a direct question?", ["Full stop", "Comma", "Question mark", "Colon"], "C"],
          ["Choose the correct possessive: “That book belongs to Maya.”", ["That is Mayas book.", "That is Maya's book.", "That is Mayas' book.", "That is Maya book's."], "B"],
          ["Which pronoun can replace “Ravi and I”?", ["They", "We", "He", "Us"], "B"],
          ["Choose the correct verb: “The list of items ___ on the desk.”", ["Are", "Were", "Is", "Be"], "C"],
          ["Which word is an adverb in “He spoke softly”?", ["He", "Spoke", "Softly", "None"], "C"],
          ["Choose the correct conjunction: “I was tired, ___ I finished my work.”", ["But", "Or", "Because", "Unless"], "A"],
          ["Which sentence uses a comma correctly?", ["After lunch, we went outside.", "After, lunch we went outside.", "After lunch we, went outside.", "After lunch we went, outside."], "A"],
          ["What is the comparative form of “good”?", ["Gooder", "More good", "Best", "Better"], "D"],
          ["Choose the correct contraction for “they are.”", ["Their", "There", "They're", "Theyre"], "C"],
        ],
      },
      {
        subCategory: "Vocabulary",
        topic: "Vocabulary",
        questions: [
          ["Which word is closest in meaning to “rapid”?", ["Swift", "Quiet", "Distant", "Careful"], "A"],
          ["Which word is an antonym of “ancient”?", ["Historic", "Modern", "Old", "Classic"], "B"],
          ["What does “generous” mean?", ["Willing to give or share", "Easily angered", "Very tired", "Unable to decide"], "A"],
          ["Which word means “to observe carefully”?", ["Inspect", "Ignore", "Invent", "Interrupt"], "A"],
          ["Which word is closest in meaning to “begin”?", ["Finish", "Start", "Pause", "Avoid"], "B"],
          ["What does “fragile” mean?", ["Easily broken", "Very large", "Extremely loud", "Recently made"], "A"],
          ["Which word is an antonym of “expand”?", ["Increase", "Stretch", "Contract", "Extend"], "C"],
          ["What does “accurate” mean?", ["Correct and precise", "Fast and loud", "Unusual and rare", "Simple and short"], "A"],
          ["Which word means “a person who writes books”?", ["Author", "Editor", "Reader", "Publisher"], "A"],
          ["Which word is closest in meaning to “silent”?", ["Noisy", "Quiet", "Busy", "Bright"], "B"],
          ["What does “predict” mean?", ["To say what may happen", "To describe the past", "To copy a text", "To ask for directions"], "A"],
          ["Which word is an antonym of “include”?", ["Contain", "Add", "Exclude", "Involve"], "C"],
          ["What does “purchase” mean?", ["Buy", "Borrow", "Repair", "Deliver"], "A"],
          ["Which word means “a strong desire to learn”?", ["Curiosity", "Confusion", "Caution", "Comfort"], "A"],
          ["Which word is closest in meaning to “assist”?", ["Help", "Hinder", "Watch", "Wait"], "A"],
        ],
      },
    ],
  },
];

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

for (const subject of subjects) {
  const questions = subject.assessments.flatMap((assessment) => assessment.questions);
  if (questions.length !== 30) {
    throw new Error(`${subject.category} must have exactly 30 sample questions.`);
  }
  for (const [question, options, answer] of questions) {
    if (!question.trim() || options.length !== 4
      || options.some((option) => !option.trim())
      || !["A", "B", "C", "D"].includes(answer)) {
      throw new Error(`Invalid sample question or answer in ${subject.category}: ${question}`);
    }
  }
}

async function ensureSchema(client) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS question_category (
      id SERIAL PRIMARY KEY,
      q_category TEXT NOT NULL,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS question_sub_category (
      id SERIAL PRIMARY KEY,
      q_s_category TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT '',
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS question_topics (
      id SERIAL PRIMARY KEY,
      topic TEXT NOT NULL,
      q_s_category TEXT NOT NULL,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS "Assessment_Type" (
      id SERIAL PRIMARY KEY,
      assessment_name TEXT NOT NULL,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS "Difficulty_level" (
      id SERIAL PRIMARY KEY,
      "Difficulty_level" TEXT NOT NULL,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS "Language" (
      id SERIAL PRIMARY KEY,
      q_language TEXT NOT NULL,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS questions (
      id SERIAL PRIMARY KEY,
      question_type TEXT NOT NULL,
      question TEXT NOT NULL,
      category TEXT,
      sub_category TEXT,
      topic TEXT,
      difficulty_level TEXT,
      language TEXT,
      details JSONB NOT NULL DEFAULT '{}'::jsonb,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS assessment (
      id SERIAL PRIMARY KEY,
      examination TEXT NOT NULL,
      name TEXT NOT NULL,
      start_date TIMESTAMPTZ,
      end_date TIMESTAMPTZ,
      total_time INTEGER,
      last_login INTEGER,
      question_category TEXT,
      sub_category TEXT,
      topic TEXT,
      question_language TEXT,
      sections JSONB NOT NULL DEFAULT '[]'::jsonb,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      pass_mark NUMERIC
    )
  `);
  await client.query("ALTER TABLE assessment ADD COLUMN IF NOT EXISTS pass_mark NUMERIC");
}

async function ensureNamedRow(client, table, column, value, extraColumn, extraValue) {
  const found = await client.query(
    `SELECT id FROM ${table} WHERE LOWER(BTRIM(${column})) = LOWER(BTRIM($1))${extraColumn ? ` AND LOWER(BTRIM(${extraColumn})) = LOWER(BTRIM($2))` : ""} ORDER BY id LIMIT 1`,
    extraColumn ? [value, extraValue] : [value],
  );
  if (found.rows[0]) {
    await client.query(
      `UPDATE ${table} SET status = TRUE WHERE id = $1`,
      [found.rows[0].id],
    );
    return found.rows[0].id;
  }
  const columns = extraColumn ? `${column}, ${extraColumn}` : column;
  const placeholders = extraColumn ? "$1, $2" : "$1";
  const inserted = await client.query(
    `INSERT INTO ${table} (${columns}) VALUES (${placeholders}) RETURNING id`,
    extraColumn ? [value, extraValue] : [value],
  );
  return inserted.rows[0].id;
}

async function seed() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to seed assessment data.");
  }
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await ensureSchema(client);

    await ensureNamedRow(client, '"Assessment_Type"', "assessment_name", "Practice Examination");
    await ensureNamedRow(client, '"Difficulty_level"', '"Difficulty_level"', "Easy");
    await ensureNamedRow(client, '"Difficulty_level"', '"Difficulty_level"', "Medium");
    await ensureNamedRow(client, '"Difficulty_level"', '"Difficulty_level"', "Hard");
    await ensureNamedRow(client, '"Language"', "q_language", "English");

    let assessmentCount = 0;
    let questionCount = 0;
    for (const subject of subjects) {
      await ensureNamedRow(client, "question_category", "q_category", subject.category);
      for (const assessment of subject.assessments) {
        await ensureNamedRow(
          client,
          "question_sub_category",
          "q_s_category",
          assessment.subCategory,
          "category",
          subject.category,
        );
        await ensureNamedRow(
          client,
          "question_topics",
          "topic",
          assessment.topic,
          "q_s_category",
          assessment.subCategory,
        );

        for (const [index, [question, options, answer]] of assessment.questions.entries()) {
          const existing = await client.query(
            "SELECT id FROM questions WHERE category = $1 AND question = $2 ORDER BY id LIMIT 1",
            [subject.category, question],
          );
          const difficulty = ["Easy", "Medium", "Hard"][index % 3];
          const details = JSON.stringify({ options, answer, randomize_options: "Yes" });
          if (existing.rows[0]) {
            await client.query(`
              UPDATE questions
              SET question_type = 'Single Choice', sub_category = $1, topic = $2,
                  difficulty_level = $3, language = 'English', details = $4::jsonb,
                  status = TRUE
              WHERE id = $5
            `, [assessment.subCategory, assessment.topic, difficulty, details, existing.rows[0].id]);
          } else {
            await client.query(`
              INSERT INTO questions (
                question_type, question, category, sub_category, topic,
                difficulty_level, language, details, status
              )
              VALUES ('Single Choice', $1, $2, $3, $4, $5, 'English', $6::jsonb, TRUE)
            `, [question, subject.category, assessment.subCategory, assessment.topic, difficulty, details]);
          }
          questionCount += 1;
        }
      }

      const name = `${subject.category} - 30 Question Practice`;
      const sections = JSON.stringify([{
        name: "Section A",
        question_type: "Objective",
        question_count: "30",
        correct_mark: "1",
        wrong_mark: "0",
      }]);
      const existingAssessment = await client.query(
        "SELECT id FROM assessment WHERE examination = $1 AND name = $2 ORDER BY id LIMIT 1",
        ["Practice Examination", name],
      );
      if (existingAssessment.rows[0]) {
        await client.query(`
          UPDATE assessment
          SET total_time = 45, last_login = 45, pass_mark = 18,
              question_category = $1, sub_category = NULL, topic = NULL,
              question_language = 'English', sections = $2::jsonb, status = TRUE
          WHERE id = $3
        `, [subject.category, sections, existingAssessment.rows[0].id]);
      } else {
        await client.query(`
          INSERT INTO assessment (
            examination, name, total_time, last_login, pass_mark,
            question_category, sub_category, topic, question_language, sections, status
          )
          VALUES ('Practice Examination', $1, 45, 45, 18, $2, NULL, NULL, 'English', $3::jsonb, TRUE)
        `, [name, subject.category, sections]);
      }
      assessmentCount += 1;
    }

    await client.query("COMMIT");
    console.log(`Seeded ${assessmentCount} assessments and ${questionCount} categorized questions.`);
    console.log("Each assessment is configured to display 30 active objective questions.");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

seed()
  .catch((error) => {
    console.error("Failed to seed assessment data:", error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
