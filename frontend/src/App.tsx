import Tasks from "./Tasks";

function App() {
  return (
    <div className="">
      <div className="flex-layout mt-5">
        <div className="w-xl">
          <h1 className="text-3xl font-medium text-center">
            📝 React Task Evaluator
          </h1>
          <Tasks />
        </div>
      </div>
    </div>
  );
}

export default App;
