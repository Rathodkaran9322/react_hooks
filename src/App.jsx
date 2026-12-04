import BooleanExample from "./components/BooleanExample";
import NumberExample from "./components/NumberExample";
import StringExample from "./components/StringExample";

function App() {
  // What is useState in React?
  // Ans: useState is a React Hook used to manage state (data)
  // inside a functional component.

  // When the state value changes, React automatically
  // re-renders the component and updates the UI.

  // Syntax:
  // const [state, setState] = useState(initialValue);

  // state: Stores the current value.
  // setState: Updates the state value.
  // initialValue: Initial value of the state.

  return (
    <div className="container mt-4 mb-5">
      <h1 className="text-center mb-4">React JS useState Examples</h1>

      {/* String State Example */}
      <h2>String Example</h2>
      <StringExample />

      <hr />

      {/* Number State Example */}
      <h2>Number Example</h2>
      <NumberExample />

      <hr />

      {/* Boolean State Example */}
      <h2>Boolean State Example</h2>
      <BooleanExample />
    </div>
  );
}

export default App;