import type { ReactNode } from "react";
import "./InfoBox.css";

type InfoBoxProps = {
  mode: "warning";
  children: ReactNode;
};

const InfoBox = ({ mode, children }: InfoBoxProps) => {
  return (
    <article>
      <div className="warningBox">
        <p>{mode}</p>
        {children}
      </div>
    </article>
  );
};
export default InfoBox;
