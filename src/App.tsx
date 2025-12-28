import "./App.css";
import { useNotifications } from "./components/notifications";

function App() {
  const { showInfoMessage } = useNotifications();
  return (
    <>
      <button onClick={() => showInfoMessage("Ошибка!", "error")}>
        Notify
      </button>
      <button onClick={() => showInfoMessage("Предупреждение", "warning")}>
        Warn
      </button>
      <button onClick={() => showInfoMessage("Успешно!", "success")}>
        Success
      </button>
    </>
  );
}

export default App;
