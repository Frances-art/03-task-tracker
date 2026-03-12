import { useState } from "react";
import AddTask from "../src/components/AddTask"
import ToDo from "./components/ToDo";

function App() {
  const [taskList, setTaskList] = useState([]);
  console.log(taskList);

  return (
<>
  <h1 className="text-2xl font-bold py-4 pl-6">03- The Task Tracker</h1>
  <p className="text-xl pl-6">Hey there</p>
  <div className="flex fex-row items-center">
  <p className="text-xl pl-6">Click</p>
  <AddTask taskList={taskList} setTaskList={setTaskList}/>
  <p className="text-xl my-2">to add a new task</p>
  </div>
  <div>
    <h2 className="ml-6 text-xl w-3/4 font-semibold max-w-lg my-4 px-2 bg-gray-300">To Do:</h2>
    {taskList.map((task,i)=>
    <>
      <ToDo key={i} task={task} index = {i} taskList ={taskList} setTaskList = {setTaskList}/>             
   
  </>
  )}
   </div>
</>
  );
}

export default App;
