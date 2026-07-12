import "./App.css";
import Form from "./Component/Form";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Form />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
