import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(0);

  useEffect(() => {
    console.log("it will run only when the value of data changes.");
  }, [data]);

  return (
    <div className="App">
      <h1>Use of useEffect hook in react</h1>
      <h5>Counter value is {count}</h5>
      <h5>Data value is {data}</h5>
      <hr />
      <button onClick={() => setCount(count + 1)} style={{ margin: "2px" }}>
        Update counter value
      </button>
      <button onClick={() => setData(data + 2)} style={{ margin: "2px" }}>
        Update Data value
      </button>
    </div>
  );
}
export default App;
