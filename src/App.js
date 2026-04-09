import './App.css';
import { ParentComponent } from './components/parentComponent';
import TodoList from './components/TodoList';

function App() {
  return (
  <>
  <h1>Hello World</h1>
  <ParentComponent />
  <TodoList />
  </>
  );
}

export default App;
