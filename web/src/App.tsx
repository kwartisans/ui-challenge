import { useState } from "react";
import Header from "./components/Header";
import Main from "./components/MainScreen";

const App = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-col w-full h-screen overflow-hidden">
      <Header search={search} onSearch={setSearch} />
      <Main search={search} onSearch={setSearch} />
    </div>
  );
};

export default App;
