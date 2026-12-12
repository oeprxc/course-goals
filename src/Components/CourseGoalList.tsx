import "./CourseGoalList.css";
import CourseGoal from "./CourseGoal.tsx";
import { type CourseGoal as MyCourseGoal } from "../App.tsx";
import { FaTrash } from "react-icons/fa";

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
            <FaTrash onClick={() => onDeleteGoal(goal.id)} className="trashBtn" size={20}/>
          </div>
        ))}
        </div>
    </>
  );
};

export default CourseGoalList;
