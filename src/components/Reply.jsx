import React, { useState } from "react";
import { Copy, Check, BookOpen, ArrowUpRight } from "lucide-react";
import { base, getNotices, challenge } from "../api/notices";
import { answer, scopes } from "../utils/answer";
import emblem from "../assets/emblem.png";
/** @param {{item: import('../types/chat').Message}} props */
export default function Reply({ item }) {
  const [copied, set] = useState(false);
  const [a, links] = answer(item.q, item.s, getNotices(), challenge);
  return (
    <article>
      <div className="question">{item.q}</div>
      <strong>
        <img src={emblem} alt="" />
        KAU Chat
      </strong>
      <p>{a}</p>
      {links.map(([s, t, u]) => (
        <a
          className="source"
          key={u}
          href={base + u}
          target="_blank"
          rel="noreferrer"
        >
          <BookOpen />
          <small>{scopes[s]}</small>
          {t}
          <ArrowUpRight />
        </a>
      ))}
      <button
        title="답변 복사"
        onClick={async () => {
          await navigator.clipboard.writeText(
            [a, ...links.map((p) => p[1] + " " + base + p[2])].join("\n"),
          );
          set(true);
          setTimeout(() => set(false), 1800);
        }}
      >
        {copied ? <Check /> : <Copy />}
      </button>
    </article>
  );
}
