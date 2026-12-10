import "./CourseGoalList.css";
import CourseGoal from "./CourseGoal.tsx";
import { type CourseGoal as MyCourseGoal } from "../App.tsx";

type CourseGoalListProps = {
  goals: MyCourseGoal[];
};

const CourseGoalList = ({ goals }: CourseGoalListProps) => {
  return (
    <>
      <div className="goalsContainer">
        {goals.map((goal) => (
          <div className="goalsCard" key={goal.id}>
            <CourseGoal title={goal.title}>
              <p>{goal.description}</p>
            </CourseGoal>
            <button>Delete Goal</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default CourseGoalList;
