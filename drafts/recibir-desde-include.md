Con esto podríamos recibir en el contexto de que nos envien mensajes desde Jekyll a través de includes

```js
window.addEventListener("message", ({ data }) => {

  const { type, code } = data || {};

  if (type === "clear") {
    console.clear();
    return;
  }

  if (type !== "run") return;

  console.clear();

  code
    .split(";")
    .map(x => x.trim())
    .filter(Boolean)
    .forEach(execute);

});
```

