import "./App.css";
import GoalImage from "./assets/image/goals.png";
import Header from "./Components/Header.tsx";

const App = () => {
  return (
    <>
      <Header image={{ src: GoalImage, alt: "Picture of goals" }}>
        <h1> A list of your course goals</h1>
      </Header>
    </>
  );
};

export default App;
