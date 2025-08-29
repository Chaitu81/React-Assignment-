import { useState } from "react";

type User = {
  id: number;
  name: string;
  role: string;
};

type DataTableProps = {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  loading?: boolean;
};

export const DataTable = ({ users, setUsers, loading = false }: DataTableProps) => {
  const [sortKey, setSortKey] = useState<keyof User>("id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");

  // Editing
  const [editUserId, setEditUserId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState("");

  // Adding
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");

  // Sorting
  const sortedUsers = [...users].sort((a, b) => {
    if (a[sortKey] < b[sortKey]) return sortOrder === "asc" ? -1 : 1;
    if (a[sortKey] > b[sortKey]) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Filtering
  const filteredUsers = sortedUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  // Toggle selection
  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Sort toggle
  const handleSort = (key: keyof User) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  // Delete
  const deleteUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // Edit
  const startEdit = (u: User) => {
    setEditUserId(u.id);
    setEditName(u.name);
    setEditRole(u.role);
  };

  const saveEdit = () => {
    setUsers(users.map((u) =>
      u.id === editUserId ? { ...u, name: editName, role: editRole } : u
    ));
    setEditUserId(null);
  };

  // Add User
  const addUser = () => {
    if (!newName.trim() || !newRole.trim()) return;
    const newUser: User = {
      id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
      name: newName.trim(),
      role: newRole.trim(),
    };
    setUsers([...users, newUser]);
    setNewName("");
    setNewRole("");
    setSearch(""); // ✅ Clear search so new user is visible
  };

  if (loading) return <div className="p-4 text-center">Loading...</div>;

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-3">User Data Table</h2>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search by name or role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-2 mb-3 bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
      />

      {/* ➕ Add User Form */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="New user name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="flex-1 border rounded-lg p-2 bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <input
          type="text"
          placeholder="Role"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          className="flex-1 border rounded-lg p-2 bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <button
          onClick={addUser}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          ➕ Add
        </button>
      </div>

      {/* Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700 text-black dark:text-white">
            <th className="p-2 border dark:border-gray-600">
              <input
                type="checkbox"
                onChange={(e) =>
                  e.target.checked
                    ? setSelected(users.map((u) => u.id))
                    : setSelected([])
                }
                checked={selected.length === users.length}
              />
            </th>
            <th onClick={() => handleSort("id")} className="p-2 border cursor-pointer dark:border-gray-600">
              ID {sortKey === "id" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("name")} className="p-2 border cursor-pointer dark:border-gray-600">
              Name {sortKey === "name" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("role")} className="p-2 border cursor-pointer dark:border-gray-600">
              Role {sortKey === "role" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th className="p-2 border dark:border-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-600">
              <td className="p-2 border text-center dark:border-gray-600">
                <input
                  type="checkbox"
                  checked={selected.includes(u.id)}
                  onChange={() => toggleSelect(u.id)}
                />
              </td>
              <td className="p-2 border text-center dark:border-gray-600">{u.id}</td>
              <td className="p-2 border dark:border-gray-600">
                {editUserId === u.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="border rounded p-1 w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                ) : (
                  u.name
                )}
              </td>
              <td className="p-2 border dark:border-gray-600">
                {editUserId === u.id ? (
                  <input
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="border rounded p-1 w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                ) : (
                  u.role
                )}
              </td>
              <td className="p-2 border text-center dark:border-gray-600 space-x-2">
                {editUserId === u.id ? (
                  <>
                    <button
                      onClick={saveEdit}
                      className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditUserId(null)}
                      className="px-2 py-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(u)}
                      className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteUser(u.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
