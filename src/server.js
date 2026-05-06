import 'dotenv/config';

import app from "./app.js";

const PORT = process.env.PORT || 4000;
console.log("ENV TEST", process.env.DATABASE_URL);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});