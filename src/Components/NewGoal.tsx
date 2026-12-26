import { type SubmitEvent, useEffect, useState } from "react";
import "./NewGoal.css";
import { type CourseGoal } from "../App.tsx";

type NewGoalProps = {
  onAddGoal: (userGoal: string, userSummary: string) => void;
  onUpdateGoal: (title: string, description: string) => void;
  editingGoal: CourseGoal | null;
};

const NewGoal = ({ onAddGoal, onUpdateGoal, editingGoal }: NewGoalProps) => {
  const [userGoal, setUserGoal] = useState("");
  const [userSummary, setUserSummary] = useState("");

  useEffect(() => {
    if (!editingGoal) return;
    setUserGoal(editingGoal.title);
    setUserSummary(editingGoal.description);
    setGoalError("");
    setSummaryError("");
  }, [editingGoal]);

  const [goalError, setGoalError] = useState("");
  const [summaryError, setSummaryError] = useState("");

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const enteredGoalInput = userGoal.trim();
    const enteredSummaryInput = userSummary.trim();

    if (enteredGoalInput === "" || enteredSummaryInput === "") {
      setGoalError(enteredGoalInput === "" ? "This field is required" : "");
      setSummaryError(
        enteredSummaryInput === "" ? "This field is required" : "",
      );
      return;
    } else if (editingGoal) {
      onUpdateGoal(enteredGoalInput, enteredSummaryInput);
    } else {
      onAddGoal(enteredGoalInput, enteredSummaryInput);
    }
    setUserGoal("");
    setUserSummary("");
  };

  return (
    <>
      <div className="formContainer">
        <form onSubmit={handleSubmit}>
          <label htmlFor="goal">
            Enter goals
            <input
              type="text"
              id="goal"
              name="goal"
              placeholder="Enter your course goal..."
              value={userGoal}
              className={goalError ? "inputError" : ""}
              style={goalError ? { border: "2px solid red" } : undefined}
              aria-invalid={goalError ? true : false}
              onChange={(event) => {
                setUserGoal(event.target.value);
                setGoalError("");
              }}
            />
            {goalError && <p className="errorText">{goalError}</p>}
          </label>
          <label htmlFor="summary">
            Summary
            <textarea
              name="summary"
              id="summary"
              placeholder="Enter summary..."
              value={userSummary}
              className={summaryError ? "inputError" : ""}
              style={summaryError ? { border: "2px solid red" } : undefined}
              aria-invalid={summaryError ? true : false}
              onChange={(event) => {
                setUserSummary(event.target.value);
                setSummaryError("");
              }}
            />
            {summaryError && <p className="errorText">{summaryError}</p>}
          </label>
          <button>{editingGoal ? "Save Changes" : "Add Goal"}</button>
        </form>
      </div>
    </>
  );
};

export default NewGoal;
