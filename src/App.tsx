import { useState } from "react";
import "./App.css";
import GoalImage from "./assets/image/goals.png";
import Header from "./Components/Header.tsx";
import NewGoal from "./Components/NewGoal.tsx";
import CourseGoalList from "./Components/CourseGoalList.tsx";

export type CourseGoal = {
  title: string;
  description: string;
  id: number;
};

const App = () => {
  const [goals, setGoals] = useState<CourseGoal[]>([]);

  const handleAddGoals = (userGoal: string, userSummary: string) => {
    setGoals((prev) => {
      const newGoals: CourseGoal = {
        id: Math.random(),
        title: userGoal,
        description: userSummary,
      };
      return [...prev, newGoals];
    });
  };

  // Delete goal function

  const handleDeleteGoal = (id: number) => {
    const goalToDelete = goals.find((goal) => goal.id === id);
    const confirmDelete = window.confirm(
      `Delete "${goalToDelete?.title ?? "this goal"}"?`,
    );

    if (!confirmDelete) return;
    setGoals((prev) => prev.filter((goals) => goals.id !== id));
  };

  return (
    <>

    <div className="container">
      <main>
        <Header image={{ src: GoalImage, alt: "Picture of goals" }}>
          <h1> A list of your course goals</h1>
        </Header>

        <NewGoal onAddGoal={handleAddGoals} />

        <CourseGoalList goals={goals} onDeleteGoal={handleDeleteGoal} />
      </main>
      </div>
    </>
  );
};

export default App;
