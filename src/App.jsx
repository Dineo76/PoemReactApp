import PoetryCard from "./components/PoetryCard";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import SearchBar from "./components/SearchBar";


const App = () => {
return (
<div className="app-container">
<div>
<SearchBar />
<PoetryCard />
</div>
</div>
);
};


export default App;