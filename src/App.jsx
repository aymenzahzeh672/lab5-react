/*
 Warm-up answers

Q: Difference between regular function and arrow function?
A: Arrow functions are shorter and don’t use "function" keyword.

Q: Why common in React?
A: Cleaner syntax and easier to use in components.

Q: What happens when user types?
A: An event is triggered (onChange).
*/

// Global data
const stories = [
  {
    objectID: "1",
    title: "React Docs",
    url: "https://react.dev",
    author: "Dan",
    points: 150,
    num_comments: 40,
  },
  {
    objectID: "2",
    title: "Vite Tool",
    url: "https://vitejs.dev",
    author: "Evan",
    points: 120,
    num_comments: 25,
  },
];

// Step 1 – Arrow functions

const Header = () => <h1>🚀 Hacker News App</h1>;

// Step 4 – Block body (important for logic)
const Search = () => {
  // Step 5 – Event handler
  const handleChange = (event) => {
    console.log(event); // Step 6
    console.log(event.target.value); // Step 7
  };

  return (
    <div>
      <label htmlFor="search">Search: </label>
      <input type="text" id="search" onChange={handleChange} />
    </div>
  );
};

const List = () => (
  <div>
    {/* Step 2 + Step 3 (concise arrow function) */}
    {stories.map((story) => (
      <div key={story.objectID}>
        <h3>
          <a href={story.url} target="_blank" rel="noreferrer">
            {story.title}
          </a>
        </h3>
        <p>Author: {story.author}</p>
        <span>Points: {story.points} | </span>
        <span>Comments: {story.num_comments}</span>
      </div>
    ))}
  </div>
);

// App component
const App = () => (
  <div>
    <Header />
    <Search />
    <List />
  </div>
);

export default App;

/*
 ANSWERS

Step 1:
Q: Syntax difference?
A: function App() {} → const App = () => {}

Q: Return change?
A: Can use implicit return in concise body.

----------------------------------

Step 2:
Q: Is function returning JSX?
A: Yes.

Q: Can simplify?
A: Yes → arrow function.

----------------------------------

Step 3:
Q: When remove return?
A: When function has only one return.

Q: JSX parentheses?
A: Needed to avoid errors.

----------------------------------

Step 4:
Q: Why block body?
A: To add logic (like event handlers).

----------------------------------

Step 5:
Q: What argument?
A: event object.

Q: Access value?
A: event.target.value

----------------------------------

Step 6:
Q: When logging occurs?
A: Every time user types.

Q: What is logged?
A: Event object.

Q: Property with value?
A: event.target.value

----------------------------------

Step 8:

Q: Concise arrow?
A: When returning one expression.

Q: Block arrow?
A: When multiple lines or logic needed.

Q: Event object?
A: Contains info about user interaction.
*/