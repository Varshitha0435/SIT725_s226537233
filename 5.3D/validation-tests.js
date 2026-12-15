/**
 * SIT725 – 5.3D Validation Tests (MANDATORY TEMPLATE)
 *
 * HOW TO RUN: (Node.js 18+ is required)
 *   1. Start MongoDB
 *   2. Start your server (npm start)
 *   3. node validation-tests.js
 *
 * DO NOT MODIFY:
 *   - Output format (TEST|, SUMMARY|, COVERAGE|)
 *   - test() function signature
 *   - Exit behaviour
 *   - coverageTracker object
 *   - Logging structure
 *
 * YOU MUST:
 *   - Modify makeValidBook() to satisfy your schema rules
 *   - Add sufficient tests to meet coverage requirements
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const API_BASE = "/api/books";

// =============================
// INTERNAL STATE (DO NOT MODIFY)
// =============================

const results = [];

const coverageTracker = {
  CREATE_FAIL: 0,
  UPDATE_FAIL: 0,
  TYPE: 0,
  REQUIRED: 0,
  BOUNDARY: 0,
  LENGTH: 0,
  TEMPORAL: 0,
  UNKNOWN_CREATE: 0,
  UNKNOWN_UPDATE: 0,
  IMMUTABLE: 0,
};

// =============================
// OUTPUTS FORMAT (DO NOT MODIFY)
// =============================

function logHeader(uniqueId) {
  console.log("SIT725_VALIDATION_TESTS");
  console.log(`BASE_URL=${BASE_URL}`);
  console.log(`API_BASE=${API_BASE}`);
  console.log(`INFO|Generated uniqueId=${uniqueId}`);
}

function logResult(r) {
  console.log(
    `TEST|${r.id}|${r.name}|${r.method}|${r.path}|expected=${r.expected}|actual=${r.actual}|pass=${r.pass ? "Y" : "N"}`
  );
}

function logSummary() {
  const failed = results.filter(r => !r.pass).length;
  console.log(
    `SUMMARY|pass=${failed === 0 ? "Y" : "N"}|failed=${failed}|total=${results.length}`
  );
  return failed === 0;
}

function logCoverage() {
  console.log(
    `COVERAGE|CREATE_FAIL=${coverageTracker.CREATE_FAIL}` +
    `|UPDATE_FAIL=${coverageTracker.UPDATE_FAIL}` +
    `|TYPE=${coverageTracker.TYPE}` +
    `|REQUIRED=${coverageTracker.REQUIRED}` +
    `|BOUNDARY=${coverageTracker.BOUNDARY}` +
    `|LENGTH=${coverageTracker.LENGTH}` +
    `|TEMPORAL=${coverageTracker.TEMPORAL}` +
    `|UNKNOWN_CREATE=${coverageTracker.UNKNOWN_CREATE}` +
    `|UNKNOWN_UPDATE=${coverageTracker.UNKNOWN_UPDATE}` +
    `|IMMUTABLE=${coverageTracker.IMMUTABLE}`
  );
}

// =============================
// HTTP HELPER
// =============================

async function http(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  return { status: res.status, text };
}

// =============================
// TEST REGISTRATION FUNCTION
// =============================

async function test({ id, name, method, path, expected, body, tags }) {

  const { status } = await http(method, path, body);
  const pass = status === expected;

  const result = { id, name, method, path, expected, actual: status, pass };
  results.push(result);
  logResult(result);

  // treat missing or invalid tags as []
  const safeTags = Array.isArray(tags) ? tags : [];

  safeTags.forEach(tag => {
    if (Object.prototype.hasOwnProperty.call(coverageTracker, tag)) {
      coverageTracker[tag]++;
    }
  });
}

// =============================
// STUDENT MUST MODIFY THESE
// =============================

function makeValidBook(id) {
  // Complete CREATE payload: every required field follows the book schema.
  return {
    id,
    title: "A New Test Book",
    author: "Taylor Morgan",
    year: 2020,
    genre: "Fiction",
    summary: "A sample description used to check the server validation rules safely.",
    price: "19.95"
  };
}

function makeValidUpdate() {
  // PUT is a complete replacement of editable fields; id is intentionally absent.
  return {
    title: "An Updated Test Book",
    author: "Taylor Morgan",
    year: 2021,
    genre: "Fiction",
    summary: "An updated description used to verify that server validation also runs on PUT.",
    price: "21.50"
  };
}

// =============================
// REQUIRED BASE TESTS (DO NOT REMOVE)
// =============================

async function run() {

  const uniqueId = `b${Date.now()}`;
  logHeader(uniqueId);

  const createPath = API_BASE;
  const updatePath = (id) => `${API_BASE}/${id}`;

  // ---- T01 Valid CREATE ----
  await test({
    id: "T01",
    name: "Valid create",
    method: "POST",
    path: createPath,
    expected: 201,
    body: makeValidBook(uniqueId),
    tags: []
  });

  // ---- T02 Duplicate ID ----
  await test({
    id: "T02",
    name: "Duplicate ID",
    method: "POST",
    path: createPath,
    expected: 409,
    body: makeValidBook(uniqueId),
    tags: ["CREATE_FAIL"]
  });

  // ---- T03 Immutable ID ----
  await test({
    id: "T03",
    name: "Immutable ID on update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), id: "b999" },
    tags: ["UPDATE_FAIL", "IMMUTABLE"]
  });

  // ---- T04 Unknown field CREATE ----
  await test({
    id: "T04",
    name: "Unknown field CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+1}`), hack: true },
    tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
  });

  // ---- T05 Unknown field UPDATE ----
  await test({
    id: "T05",
    name: "Unknown field UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), hack: true },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  // =====================================
  // EXTRA STUDENT TESTS: SERVER VALIDATION
  // =====================================
  // Every failing case below expects HTTP 400 because the input must be rejected.
  // All test books have run-specific ids, so the seeded b1-b5 records are untouched.
  let nextIdNumber = 10;
  const freshId = () => `${uniqueId}${nextIdNumber++}`;
  const validCreate = () => makeValidBook(freshId());
  const currentYear = new Date().getFullYear();

  await test({
    id: "T06",
    name: "Missing required id on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ id, ...rest }) => rest)(validCreate()),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T07",
    name: "Missing required title on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ title, ...rest }) => rest)(validCreate()),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T08",
    name: "Missing required author on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ author, ...rest }) => rest)(validCreate()),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T09",
    name: "Missing required year on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ year, ...rest }) => rest)(validCreate()),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T10",
    name: "Missing required genre on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ genre, ...rest }) => rest)(validCreate()),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T11",
    name: "Missing required summary on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ summary, ...rest }) => rest)(validCreate()),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T12",
    name: "Missing required price on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: (({ price, ...rest }) => rest)(validCreate()),
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T13",
    name: "Missing required title on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: (({ title, ...rest }) => rest)(makeValidUpdate()),
    tags: ["UPDATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T14",
    name: "Missing required author on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: (({ author, ...rest }) => rest)(makeValidUpdate()),
    tags: ["UPDATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T15",
    name: "Missing required year on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: (({ year, ...rest }) => rest)(makeValidUpdate()),
    tags: ["UPDATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T16",
    name: "Missing required genre on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: (({ genre, ...rest }) => rest)(makeValidUpdate()),
    tags: ["UPDATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T17",
    name: "Missing required summary on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: (({ summary, ...rest }) => rest)(makeValidUpdate()),
    tags: ["UPDATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T18",
    name: "Missing required price on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: (({ price, ...rest }) => rest)(makeValidUpdate()),
    tags: ["UPDATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T19",
    name: "Blank title on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), title: "   " },
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T20",
    name: "Blank author on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), author: "   " },
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T21",
    name: "Blank genre on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), genre: "   " },
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T22",
    name: "Blank summary on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), summary: "   " },
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  await test({
    id: "T23",
    name: "ID must use b followed by numbers",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), id: "BOOK-123" },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T24",
    name: "ID must contain digits after b",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), id: "b" },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T25",
    name: "Wrong type for id on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), id: 123 },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T26",
    name: "Wrong type for title on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), title: 123 },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T27",
    name: "Wrong type for author on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), author: true },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T28",
    name: "Wrong type for year on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), year: "2020" },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T29",
    name: "Wrong type for genre on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), genre: [] },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T30",
    name: "Wrong type for summary on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), summary: {} },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T31",
    name: "Wrong type for price on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), price: 19.95 },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T32",
    name: "Wrong type for title on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), title: 42 },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T33",
    name: "Wrong type for author on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), author: false },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T34",
    name: "Wrong type for year on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), year: "2021" },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T35",
    name: "Wrong type for genre on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), genre: {} },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T36",
    name: "Wrong type for summary on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), summary: [] },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T37",
    name: "Wrong type for price on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: 21.50 },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T38",
    name: "title length 1 rejected on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), title: "A" },
    tags: ["CREATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T39",
    name: "title length 151 rejected on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), title: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
    tags: ["UPDATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T40",
    name: "author length 1 rejected on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), author: "A" },
    tags: ["UPDATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T41",
    name: "author length 101 rejected on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), author: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" },
    tags: ["CREATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T42",
    name: "genre length 2 rejected on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), genre: "SF" },
    tags: ["CREATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T43",
    name: "genre length 61 rejected on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), genre: "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG" },
    tags: ["UPDATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T44",
    name: "summary length 19 rejected on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), summary: "SSSSSSSSSSSSSSSSSSS" },
    tags: ["UPDATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T45",
    name: "summary length 1001 rejected on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), summary: "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS" },
    tags: ["CREATE_FAIL", "LENGTH", "BOUNDARY"]
  });

  await test({
    id: "T46",
    name: "Year below 1450 on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), year: 1449 },
    tags: ["CREATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T47",
    name: "Year in future on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), year: currentYear + 1 },
    tags: ["CREATE_FAIL", "TEMPORAL", "BOUNDARY"]
  });

  await test({
    id: "T48",
    name: "Fractional year on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), year: 2020.5 },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T49",
    name: "Year below 1450 on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), year: 1449 },
    tags: ["UPDATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T50",
    name: "Future year on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), year: currentYear + 1 },
    tags: ["UPDATE_FAIL", "TEMPORAL", "BOUNDARY"]
  });

  await test({
    id: "T51",
    name: "Fractional year on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), year: 2021.5 },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T52",
    name: "Zero price on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), price: "0.00" },
    tags: ["CREATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T53",
    name: "Negative price on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), price: "-1.00" },
    tags: ["CREATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T54",
    name: "Price has three decimal places on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), price: "12.345" },
    tags: ["CREATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T55",
    name: "Non-numeric price on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), price: "free" },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T56",
    name: "Zero price on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: "0.00" },
    tags: ["UPDATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T57",
    name: "Negative price on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: "-4.00" },
    tags: ["UPDATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T58",
    name: "Three price decimals on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: "8.999" },
    tags: ["UPDATE_FAIL", "BOUNDARY"]
  });

  await test({
    id: "T59",
    name: "Non-numeric price on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: "not-money" },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T60",
    name: "Nested object in price rejected",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...validCreate(), price: { $numberDecimal: "1.00" } },
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T61",
    name: "Dollar operator cannot be supplied",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), $set: { title: "Injected" } },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  await test({
    id: "T62",
    name: "Array JSON body rejected on CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: [],
    tags: ["CREATE_FAIL", "TYPE"]
  });

  await test({
    id: "T63",
    name: "Array JSON body rejected on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: [],
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  await test({
    id: "T64",
    name: "Update an id that does not exist",
    method: "PUT",
    path: updatePath(freshId()),
    expected: 404,
    body: makeValidUpdate(),
    tags: []
  });

  await test({
    id: "T65",
    name: "Valid complete UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 200,
    body: makeValidUpdate(),
    tags: []
  });

  await test({
    id: "T66",
    name: "Valid lower year boundary on CREATE",
    method: "POST",
    path: createPath,
    expected: 201,
    body: { ...validCreate(), year: 1450 },
    tags: []
  });

  await test({
    id: "T67",
    name: "Valid current year on CREATE",
    method: "POST",
    path: createPath,
    expected: 201,
    body: { ...validCreate(), year: currentYear },
    tags: []
  });

  await test({
    id: "T68",
    name: "Valid string length and small price",
    method: "POST",
    path: createPath,
    expected: 201,
    body: { ...validCreate(), title: "AB", author: "Li", genre: "Sci", summary: "S".repeat(20), price: "0.01" },
    tags: []
  });

  await test({
    id: "T69",
    name: "Existing GET all books",
    method: "GET",
    path: createPath,
    expected: 200,
    body: undefined,
    tags: []
  });

  await test({
    id: "T70",
    name: "Existing GET individual book",
    method: "GET",
    path: updatePath("b1"),
    expected: 200,
    body: undefined,
    tags: []
  });

  await test({
    id: "T71",
    name: "Required 204 integrity endpoint",
    method: "GET",
    path: "/api/integrity-check42",
    expected: 204,
    body: undefined,
    tags: []
  });

  const pass = logSummary();
  logCoverage();

  process.exit(pass ? 0 : 1);
}

run().catch(err => {
  console.error("ERROR", err);
  process.exit(2);
});
