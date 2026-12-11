import { type SubmitEvent, useState } from "react";
import "./NewGoal.css";

type NewGoalProps = {
  onAddGoal: (userGoal: string, userSummary: string) => void;
};

const NewGoal = ({ onAddGoal }: NewGoalProps) => {
  const [userGoal, setUserGoal] = useState("");
  const [userSummary, setUserSummary] = useState("");

  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const enteredGoalInput = userGoal.trim();
    const enteredSummaryInput = userSummary.trim();

    if (enteredGoalInput === "" || enteredSummaryInput === "") {
     setErrorMessage("This field is required")
      return;
    } else {
      setErrorMessage("")
     setUserGoal("")
     setUserSummary("")
      onAddGoal(enteredGoalInput, enteredSummaryInput);
    }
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
              onChange={(event) => setUserGoal(event.target.value)}
            />
            <p style={{color: "red"}}>{errorMessage}</p>
          </label>

          <label htmlFor="summary">
            Summary
            <textarea
              name="summary"
              id="summary"
              placeholder="Enter summary..."
              value={userSummary}
              onChange={(event) => setUserSummary(event.target.value)}
            />
              <p style={{color: "red"}}>{errorMessage}</p>
          </label>

          <button>Add Goal</button>
        </form>
      </div>
    </>
  );
};

export default NewGoal;
