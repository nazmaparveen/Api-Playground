import React from "react";
import ApiPlayground from "./components/ApiPlayground";
// import ApiPlayground from "./pages/ApiPlayground";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-500 text-white p-4">
        <h1 className="text-xl font-bold">API Playground</h1>
      </header>
      <main className="p-6">
        <ApiPlayground />
      </main>
    </div>
  );
}

export default App;
