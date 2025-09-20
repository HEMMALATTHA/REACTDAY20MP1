import Tooltip from "./components/Tooltip";

export default function App() {
  return (
    <div style={{ padding: "3rem", textAlign: "center" }}>
      <h1>Tooltip Component ✨</h1>
      
      <p>
        Hover over this <Tooltip text="I am a tooltip!">word</Tooltip> to see the tooltip.
      </p>
      
      <p>
        You can also use it with <Tooltip text="A button tooltip"> 
          <button style={{ padding: "8px 12px", margin: "10px" }}>Hover Me</button>
        </Tooltip>
      </p>
    </div>
  );
}
