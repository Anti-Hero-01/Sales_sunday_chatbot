import ChatWindow from "./components/ChatWindow";
import EmbeddableChatWidget from "./components/EmbeddableChatWidget";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Sales Sunday Chat System</h1>

      {/* Emp */}
      <div style={{ marginBottom: "40px" }}>
        <h2>Employee Panel</h2>
        <ChatWindow userType="employee" wsUrl="ws://localhost:8080" />
      </div>

      {/* Customer */}
      <div style={{ marginBottom: "40px" }}>
        <h2>Customer Panel (Regular)</h2>
        <ChatWindow userType="customer" wsUrl="ws://localhost:8080" />
      </div>

      {/* Main_pg */}
      <div style={{ height: "100vh", padding: "20px" }}>
        
        <EmbeddableChatWidget
          orgId="org123"
          ticketId="ticket567"
          leadId="lead890"
          userId="user123"
          wsUrl="ws://localhost:8080"
          position="bottom-right"
          primaryColor="#2563eb"
          title="Sales Support"
        />
      </div>
    </div>
  );
}

export default App;

// import ChatWindow from "./components/ChatWindow";

// function App() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Chat Example</h1>

//       {/* Employee side */}
//       <ChatWindow userType="employee" wsUrl="ws://localhost:8080" />

//       <div style={{ margin: "20px" }} />

//       {/* Customer side */}
//       <ChatWindow userType="customer" wsUrl="ws://localhost:8080" />
//     </div>
//   );
// }

// export default App;
