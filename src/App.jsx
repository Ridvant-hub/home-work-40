import "./index.css";

import ControlledForm from "./components/ControlledForm";
import UncontrolledForm from "./components/UncontrolledForm";
import PostsFetcher from "./components/PostsFetcher";

function App() {
  return (
    <div className="container">
      <div className="card">
        <h1>React під контролем: Controlled vs Uncontrolled</h1>
        <p className="subtitle">
          Демонстрація різниці між контрольованими та неконтрольованими формами у React
        </p>

        <ControlledForm />
        <UncontrolledForm />
        <PostsFetcher />
      </div>
    </div>
  );
}

export default App;
