import { type ReactNode } from "react";
import "./CourseGoal.css";

type CourseGoalProps = {
  title: string;
  children: ReactNode;
};

const CourseGoal = ({ title, children }: CourseGoalProps) => {
  return (
    <>
      <h3>{title}</h3>
      <p>{children}</p>
    </>
  );
};

export default CourseGoal;
