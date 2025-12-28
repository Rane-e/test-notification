// src/components/notifications.tsx
import React, { createContext, useContext, useMemo, useState } from "react";

export type TypeOfMessage = "error" | "warning" | "success";
export type InfoMessage = { text: string; type: TypeOfMessage; date: number };

type Ctx = {
  messages: InfoMessage[];
  showInfoMessage: (text: string, type?: TypeOfMessage) => void;
  removeByDate: (date: number) => void;
  clear: () => void;
};

const NotificationsContext = createContext<Ctx | null>(null);

export function NotificationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [messages, setMessages] = useState<InfoMessage[]>([]);

  function showInfoMessage(text: string, type: TypeOfMessage = "error") {
    setMessages((prev) => [...prev, { text, type, date: Date.now() }]);
  }

  function removeByDate(date: number) {
    setMessages((prev) => prev.filter((m) => m.date !== date));
  }

  function clear() {
    setMessages([]);
  }

  const value = useMemo(
    () => ({ messages, showInfoMessage, removeByDate, clear }),
    [messages]
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx)
    throw new Error(
      "useNotifications must be used within NotificationsProvider"
    );
  return ctx;
}
