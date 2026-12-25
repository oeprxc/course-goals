import "./CourseGoalList.css";
import CourseGoal from "./CourseGoal.tsx";
import { type CourseGoal as MyCourseGoal } from "../App.tsx";
import { FaTrash, FaPen } from "react-icons/fa";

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
            <div className="cardIcons">
              <FaPen size={20} className="editBtn"/>
            <FaTrash onClick={() => onDeleteGoal(goal.id)} className="trashBtn" size={20}/>
              </div>
          </div>
        ))}
        </div>
    </>
  );
};

export default CourseGoalList;
