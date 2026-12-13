import { DatabaseSync } from "node:sqlite";
const file = process.argv[2];
if (!file) throw Error("Usage: node learning-export.mjs /private/path/learning.sqlite");
const db = new DatabaseSync(file,{readOnly:true});
for (const row of db.prepare("SELECT id,revision,purpose,source,created_at,submitted_at,expires_at,payload FROM learning_sessions WHERE state='submitted' AND expires_at > ? ORDER BY submitted_at").iterate(Date.now())) {
  console.log(JSON.stringify({...row,payload:JSON.parse(row.payload)}));
}
db.close();
