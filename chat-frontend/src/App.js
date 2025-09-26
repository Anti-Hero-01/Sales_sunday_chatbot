import ChatWindow from "./components/ChatWindow";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Chat Example</h1>

      {/* Employee side */}
      <ChatWindow userType="employee" wsUrl="ws://localhost:8080" />

      <div style={{ margin: "20px" }} />

      {/* Customer side */}
      <ChatWindow userType="customer" wsUrl="ws://localhost:8080" />
    </div>
  );
}

export default App;
