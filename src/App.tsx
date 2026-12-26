import { useEffect, useState, type ReactNode } from "react";
import GoalImage from "./assets/image/goals.png";
import Header from "./Components/Header.tsx";
import NewGoal from "./Components/NewGoal.tsx";
import CourseGoalList from "./Components/CourseGoalList.tsx";
import InfoBox from "./Components/InfoBox.tsx";
import CourseGoal from "./Components/CourseGoal.tsx";
import "./App.css";

export type CourseGoal = {
  title: string;
  description: string;
  id: number;
};

const App = () => {
  const [goals, setGoals] = useState<CourseGoal[]>(() => {
    const savedGoals = localStorage.getItem("goals");
    return savedGoals ? (JSON.parse(savedGoals) as CourseGoal[]) : [];
  });

  const handleAddGoal = (userGoal: string, userSummary: string) => {
    setGoals((prev) => {
      if (prev.length >= 9) return prev;
      const newGoal: CourseGoal = {
        id: Math.random(),
        title: userGoal,
        description: userSummary,
      };
      return [...prev, newGoal];
    });
  };

  const [editingGoal, setEditingGoal] = useState<CourseGoal | null>(null);

  const handleEditGoal = (goal: CourseGoal) => {
    setEditingGoal(goal);
  };

  const updateEditingGoal = (title: string, description: string) => {
    if (!editingGoal) return;
    setGoals(
      goals.map((goal) =>
        goal.id === editingGoal?.id ? { ...goal, title, description } : goal,
      ),
    );
    setEditingGoal(null);
  };

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  // Delete goal function

  const handleDeleteGoal = (id: number) => {
    const goalToDelete = goals.find((goal) => goal.id === id);
    const confirmDelete = window.confirm(
      `Delete "${goalToDelete?.title ?? "this goal"}"?`,
    );

    if (!confirmDelete) return;
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };

  let warningMessage: ReactNode;

  if (goals.length >= 9) {
    warningMessage = (
      <InfoBox mode="error">Goal limit reached. Finish some first.</InfoBox>
    );
  } else if (goals.length >= 4) {
    warningMessage = (
      <InfoBox mode="warning">
        Big list! Try finishing a few before adding more.
      </InfoBox>
    );
  }

  return (
    <>
      <div className="container">
        <main>
          <Header image={{ src: GoalImage, alt: "Picture of goals" }}>
            <h1> A list of your course goals</h1>
          </Header>

          <NewGoal onAddGoal={handleAddGoal} onUpdateGoal={updateEditingGoal} editingGoal={editingGoal} />

          {warningMessage}

          <CourseGoalList goals={goals} onDeleteGoal={handleDeleteGoal} onEditGoal={handleEditGoal} />
        </main>
      </div>
    </>
  );
};

export default App;
