import type { ReactNode } from "react";
import "./InfoBox.css";

type InfoBoxProps = {
  mode: "warning" | "error";
  children: ReactNode;
};

const InfoBox = ({ mode, children }: InfoBoxProps) => {
  return (
    <article>
      <div className={`warningBox ${mode}`}  role={mode === "error" ? "alert" : undefined}>     
        <p>{mode}</p>
        {children}
      </div>
    </article>
  );
};
export default InfoBox;
