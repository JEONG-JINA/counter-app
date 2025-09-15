import "./App.css";
import Viewer from "./Viewer";
import Controller from "./Controller";
import { useState } from "react";

function App() {
	const [count, setCount] = useState(0);

	const handleCount = (value) => {
		setCount(count + value);
	};

	return (
		<>
			<div className="app">
				<h1 className="title">Counter</h1>
				<Viewer count={count} />
				<Controller handleCount={handleCount} />
			</div>
		</>
	);
}

export default App;