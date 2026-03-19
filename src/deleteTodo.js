export const deleteTodoApi = async (id) => {
  await fetch(
    `https://dummyjson.com/todos/${id}`,
    {
      method: "DELETE",
    }
  );
};