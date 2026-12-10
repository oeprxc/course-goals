import { type ReactNode } from "react";
import "./CourseGoal.css";

type CourseGoalProps = {
  title: string;
  children: ReactNode;
};

const CourseGoal = ({ title, children }: CourseGoalProps) => {
  return (
    <>
      <div className="courseGoalText">
        <h3>{title}</h3>
        {children}
      </div>
    </>
  );
};

export default CourseGoal;
