#!/usr/bin/env node
import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password || password.length < 8) {
  console.error("Usage: npm run hash-password -- \"<strong-password>\"");
  console.error("Password must be at least 8 characters long.");
  process.exit(1);
}

const saltRounds = 12;
const hash = bcrypt.hashSync(password, saltRounds);
console.log("\nGenerated bcrypt passwordHash (copy into data/students.json):\n");
console.log(hash);
console.log("");
