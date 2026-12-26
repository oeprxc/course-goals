A course goals tracker built with **React** and **TypeScript**. Add your learning goals with a title and a short summary, see them as cards, and delete the ones you no longer need.

> This is my **first TypeScript project with React**.

![Course Goals screenshot](screenshot/screenshot.png)

---

## Features

- Add a course goal with a title and a summary
- Form validation with a clear error message under each empty field
- Input is trimmed, so spaces-only entries are rejected
- Delete a goal with a trash icon (with a confirmation prompt)
- Friendly empty state: "No course goals yet!"
- Responsive layout: two columns on larger screens, one column on phones
- Long words wrap inside the card instead of breaking the layout
- Goal limit alerts: displays a warning box at 4+ goals and an error message at the 9-goal cap
- Persist user course goals with localStorage so data stays saved on refresh
- Edit a goal with a pen icon and save the changes

---

## Tech Stack

| Tool                                                      | Purpose                           |
| --------------------------------------------------------- | --------------------------------- |
| [React](https://react.dev/)                               | UI components and state           |
| [TypeScript](https://www.typescriptlang.org/)             | Type-safe props, state and events |
| [Vite](https://vitejs.dev/)                               | Dev server and build tool         |
| [React Icons](https://react-icons.github.io/react-icons/) | Trash icon                        |
| CSS                                                       | Component-level styling           |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer)
- [Git](https://git-scm.com/)

### Clone and run

```bash
# 1. Clone the repository
git clone https://github.com/oeprxc/course-goals.git

# 2. Go into the project folder
cd course-goals

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open the local address shown in your terminal (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build # Type-check and create a production build
npm run preview # Preview the production build locally
npm run lint # Run ESLint
```

---

## Project Structure

```
src/
├── assets/image/ # Images used in the app
├── Components/
│ ├── CourseGoal.tsx # A single goal (title + description)
│ ├── CourseGoalList.tsx # List of goals with delete buttons
│ ├── Header.tsx # Image and heading
│ └── NewGoal.tsx # Form to add a goal
├── App.tsx # Holds the goals state
└── main.tsx # App entry point
```

---

## My Learning Journey

I built this project while following **Maximilian Schwarzmüller's React and TypeScript course** on Udemy.

After finishing the introduction and beginner sections, I first built the form the way the course teaches it, using **`useRef`** to read the input values on submit. That helped me understand how TypeScript handles refs, `null` and the non-null assertion.

Before moving on to the next section, I decided to **rebuild the project from scratch using `useState`** instead. I wanted to practise on my own, and controlled inputs made it much easier to:

- validate the form and show **error messages** per field
- reset the form by simply clearing the state
- avoid `null` checks and `!` assertions

### What I learned

- Typing component props with `type` and passing functions as props (`onAddGoal`, `onDeleteGoal`)
- Typing events such as `SubmitEvent<HTMLFormElement>`
- Typing state with generics, e.g. `useState<CourseGoal[]>([])`
- Using `children` with `ReactNode`
- Updating state safely with the `prev` callback form
- Rendering lists with `map` and stable `key` props
- Conditional rendering for error messages and the empty state
- Using real `<button>` elements for accessibility
- Making a layout responsive with a CSS grid and a media query

---

## Author

**Precious Emmanuel**

- GitHub: [@oeprxc](https://github.com/oeprxc)
