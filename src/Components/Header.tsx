import { type ReactNode } from "react";
import "./Header.css";

type HeaderProps = {
  image: {
    src: string;
    alt: string;
  };
  children: ReactNode;
};

const Header = ({ image, children }: HeaderProps) => {
  return (
    <>
      <div className="image" style={{marginBottom: "1rem"}}>
        <img src={image.src} alt={image.alt} />
         {children}
      </div>
    </>
  );
};

export default Header;
