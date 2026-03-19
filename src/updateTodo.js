export const updateTodoApi = async (editId, inputText) => {
  const res = await fetch(
    `https://dummyjson.com/todos/${editId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        todo: inputText,
      }),
    }
  );

  return await res.json();
};