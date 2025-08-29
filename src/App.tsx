import { useState } from "react";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [users, setUsers] = useState([
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "User" },
  ]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 text-black dark:bg-gray-900 dark:text-white p-6">
        {/* Header with toggle */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">React UI Assignment</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Input field */}
        <InputField
          label="Name"
          placeholder="Enter your name"
          helperText="This is a helper text"
        />

        {/* Data Table with Add/Edit/Delete */}
        <DataTable users={users} setUsers={setUsers} />
      </div>
    </div>
  );
}

export default App;
