const button = document.querySelector("#load-users");
const userList = document.querySelector("#user-list");

button?.addEventListener("click", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok || !userList) return;
  const data: { name: string }[] = await res.json();

  userList.replaceChildren(
    ...data.map((u) => {
      const item = document.createElement("li");
      item.textContent = u.name;
      return item;
    }),
  );
});