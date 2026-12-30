import { useState, useEffect, useRef } from "react";
import { useChatStore } from "../store/ChatStore";
export default function useChat() {
  const { logs, save, id, select, current } = useChatStore();
  const [open, toggle] = useState(innerWidth > 760),
    [scope, filter] = useState(0);
  const [q, type] = useState(""),
    [search, find] = useState(null),
    [pins, pin] = useState(false);
  const input = useRef(),
    feed = useRef();
  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [id, current?.items.length]);
  function go(next) {
    select(next);
    type("");
    filter(0);
    find(null);
    pin(false);
    if (innerWidth <= 760) toggle(false);
    input.current.focus();
  }
  function send(value) {
    if (!value.trim()) return;
    const next = current || { id: Date.now(), items: [] };
    save([
      { ...next, items: [...next.items, { q: value.trim(), s: scope }] },
      ...logs.filter((l) => l !== current),
    ]);
    select(next.id);
    type("");
    find(null);
    pin(false);
    input.current.focus();
  }
  const visible = logs.filter(
    (l) => (!pins || l.star) && l.items.some((i) => i.q.includes(search || "")),
  );

  return {
    open,
    toggle,
    scope,
    filter,
    q,
    type,
    search,
    find,
    pins,
    pin,
    input,
    feed,
    current,
    go,
    send,
    visible,
  };
}
