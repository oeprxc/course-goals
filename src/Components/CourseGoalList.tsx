import "./CourseGoalList.css";
import CourseGoal from "./CourseGoal.tsx";
import { type CourseGoal as MyCourseGoal } from "../App.tsx";

type CourseGoalListProps = {
  goals: MyCourseGoal[];

  onDeleteGoal: (id: number) => void,
};

const CourseGoalList = ({ goals, onDeleteGoal }: CourseGoalListProps) => {
  return (
    <>
      <div className="goalsContainer">
       
      {goals.length === 0 && <p>No course goals yet!</p>}
       
        {goals.map((goal) => (
          <div className="goalsCard" key={goal.id}>
            <CourseGoal title={goal.title}>
              <p>{goal.description}</p>
            </CourseGoal>
            <button onClick={() => onDeleteGoal(goal.id)}>Delete Goal</button>
          </div>
        ))}
        </div>
    </>
  );
};

export default CourseGoalList;
