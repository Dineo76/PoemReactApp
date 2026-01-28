import { useContext, useState } from "react";
import { PoetryContext } from "../context/PoetryContext";
import { setSearchTerm } from "../context/poetryActions";


const SearchBar = () => {
const { dispatch } = useContext(PoetryContext);
const [input, setInput] = useState("");


const handleSubmit = (e) => {
e.preventDefault();
if (!input) return;
dispatch(setSearchTerm(input));
setInput("");
};


return (
<form onSubmit={handleSubmit} className="mb-3">
<input
type="text"
className="form-control"
placeholder="Search poems by word (e.g. love, hope, life)"
value={input}
onChange={(e) => setInput(e.target.value)}
/>
</form>
);
};


export default SearchBar;