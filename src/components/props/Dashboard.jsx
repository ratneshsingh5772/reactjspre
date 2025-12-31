import { useState } from "react";
import Search from "./Search";

const Dashboard = () => {
  const [searchText, setSearchText] = useState("");
  const handleSearch = (text) => {
    setSearchText(text);
    console.log("Searching for:", text);
  };
  return (
    <div>
      <h1>Dashboard</h1>
      <Search onSearch={handleSearch} />
      <p>Searching for: {searchText}</p>
    </div>
  );
}
export default Dashboard;