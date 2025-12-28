import { useEffect, useState, memo } from "react";
import { useNotifications } from "./notifications";
import styles from "./styles/ListOfInfoPanels.module.css";

const EXIT_MS = 300;

function formatRuTime(ts: number) {
  const d = new Date(ts);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  const DD = String(d.getDate()).padStart(2, "0");
  const MM = String(d.getMonth() + 1).padStart(2, "0");
  const YY = String(d.getFullYear()).slice(-2);
  return `${hh}:${mm}:${ss} ${DD}:${MM}:${YY}`;
}

export type InfoPanelMsg = { text: string; type: string; date: number };

function InfoPanelBase({
  msg,
  forceExit,
}: {
  msg: InfoPanelMsg;
  forceExit?: boolean;
}) {
  const { removeByDate } = useNotifications();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (forceExit && !exiting) setExiting(true);
  }, [forceExit, exiting]);

  function close() {
    setExiting(true);
    window.setTimeout(() => removeByDate(msg.date), EXIT_MS);
  }

  return (
    <div
      className={[
        styles.panel,
        exiting ? styles.panelExiting : "",
        msg.type === "error" ? styles.type_error : "",
        msg.type === "warning" ? styles.type_warning : "",
        msg.type === "success" ? styles.type_success : "",
      ].join(" ")}
      onClick={(e) => e.stopPropagation()}
    >
      <span className={styles.icon}>
        {msg.type === "error" ? "⛔" : msg.type === "warning" ? "⚠️" : "✅"}
      </span>

      {/* текст + дата на двух строках, дата в правом нижнем углу */}
      <div className={styles.content}>
        <span className={styles.text}>{msg.text}</span>
        <span className={styles.time}>{formatRuTime(msg.date)}</span>
      </div>

      <button className={styles.closeBtn} onClick={close}>
        ×
      </button>
    </div>
  );
}

const InfoPanel = memo(InfoPanelBase);
export default InfoPanel;
