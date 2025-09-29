/* onst heading = React.createElement(
  "h1",
  { id: "heading" },
  "hello world from the react"
);
console.log(heading); //object
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading); //covert this object convert to h1 tag
 */
const parent = React.createElement("div", { id: "parent" }, [
  [
    React.createElement("div", { id: "child" }, [
      React.createElement("h1", {}, "I'm a h1 tag"),
      React.createElement("h2", {}, "I'm a h2 tag"),
    ]),
    React.createElement("div", { id: "child2" }, [
      React.createElement("h1", {}, "I'm a h1 tag"),
      React.createElement("h2", {}, "I'm a h2 tag"),
    ]),
  ],
]);

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
