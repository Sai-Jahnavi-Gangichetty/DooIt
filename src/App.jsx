import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import ProgressTracker from "./Components/ProgressTracker";

function App() {
  return (
    <div>
      <h1>DooIt</h1>
      < TaskForm />
      < TaskList />
      < ProgressTracker/>
      <button>
        Clear Tasks
      </button>
    </div>
  )
}

export default App;