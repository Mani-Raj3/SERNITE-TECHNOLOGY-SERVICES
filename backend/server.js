
import "dotenv/config";

import app from "./app.js";

const PORT = process.env.PORT || 8000;

// Start backend server
app.listen(PORT, () => {
  console.log("----------------------------------");
  console.log("SERNITE BACKEND SERVER");
  console.log("----------------------------------");
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log(`URL: http://localhost:${PORT}`);
  console.log("----------------------------------");
});
