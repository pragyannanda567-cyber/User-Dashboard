import { useState } from "react";
import Form from "./Components/Form";
import Dashboard from "./Components/Dashboard";

function App() {
  const [user, setUser] = useState(null);

  return (
    <>
      {user ? (
        <Dashboard user={user} />
      ) : (
        <Form setUser={setUser} />
      )}
    </>
  );
}

export default App;