export async function fetchUsersFromData() {
  return {
    data: [
      { id: "1", name: "John" },
      { id: "2" }, // ⚠️ missing name (second bug)
      { id: "3", name: "Mike" },
    ],
  };
}
