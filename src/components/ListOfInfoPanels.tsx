import { useEffect, useMemo, useRef, useState } from "react";
import { useNotifications } from "./notifications";
import styles from "./styles/ListOfInfoPanels.module.css";
import InfoPanel from "./InfoPanel";

const PEEK_PX = 20;
const HIDE_DELAY_MS = 100000;
const NEW_MSG_HIDE_MS = 1500;
const EXIT_MS = 300;

export default function ListOfInfoPanels() {
  const { messages, clear } = useNotifications();
  const ref = useRef<HTMLDivElement | null>(null);

  const [hover, setHover] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [bottom, setBottom] = useState(0);
  const [clearingAll, setClearingAll] = useState(false);

  const lastLenRef = useRef(0);
  const hideTimerRef = useRef<number | null>(null);

  const sorted = useMemo(
    () => [...messages].sort((a, b) => (a.date > b.date ? 1 : -1)),
    [messages]
  );

  function calcBottom(nextCollapsed: boolean) {
    const el = ref.current;
    if (!el) return 0;
    if (!nextCollapsed) return 16;
    const h = el.clientHeight;
    return -(h - PEEK_PX);
  }

  function showAll() {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    setCollapsed(false);
    setBottom(16);
  }

  function scheduleHide(delayMs: number) {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      if (hover) return;
      setCollapsed(true);
      setBottom(calcBottom(true));
    }, delayMs);
  }

  useEffect(() => {
    if (collapsed) setBottom(calcBottom(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length]);

  useEffect(() => {
    const currentLen = messages.length;
    const added = currentLen - lastLenRef.current;

    if (added > 0) {
      showAll();
      scheduleHide(NEW_MSG_HIDE_MS);
    }
    lastLenRef.current = currentLen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length]);

  useEffect(() => {
    if (!hover && messages.length > 0) scheduleHide(HIDE_DELAY_MS);
    if (hover) showAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover]);

  if (messages.length === 0) return null;

  return (
    <div
      ref={ref}
      className={styles.container}
      style={{ bottom }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => showAll()}
    >
      <div className={styles.stack}>
        {sorted.map((m) => (
          <InfoPanel key={m.date} msg={m} forceExit={clearingAll} />
        ))}
      </div>

      <div className={styles.footer}>
        <button
          className={styles.trashBtn}
          onClick={(e) => {
            e.stopPropagation();
            setClearingAll(true);
            window.setTimeout(() => {
              clear();
              setClearingAll(false);
            }, EXIT_MS);
          }}
          aria-label="Clear"
          title="Clear"
        >
          🗑
        </button>
      </div>
    </div>
  );
}
