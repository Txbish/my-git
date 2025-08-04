# Simple Git Implementation (JavaScript)

This project is a minimal in-memory simulation of basic Git functionality, implemented in JavaScript. It demonstrates how commits, branches, and checkouts work at a conceptual level.

## Features

- Create commits with messages
- Create and switch between branches
- View commit history (log) for the current branch

## Usage

1. Clone or download this repository.
2. Open `git.js` in your preferred JavaScript environment (Node.js or browser console).
3. The script includes self-contained tests and usage examples at the bottom of the file.

## Example

```js
const repo = new Git("my-repo");
repo.commit("Initial commit");
repo.commit("Second commit");
repo.checkout("feature-branch");
repo.commit("Feature work");
console.log(repo.log()); // Shows commit history for current branch
```

## Notes

- This is for educational purposes only and does not interact with the file system.
- All data is stored in memory and lost when the script ends.

## License

MIT
