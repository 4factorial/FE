import React from "react";
import { Globe, ChevronDown, ArrowUp } from "lucide-react";
import { scopes } from "../utils/answer";
export default function Composer({ input, q, type, send, scope, filter }) {
  return (
    <div className="composer">
      <textarea
        ref={input}
        rows="2"
        placeholder="학교생활에 대해 무엇이든 물어보세요"
        value={q}
        onChange={(e) => type(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            send(q);
          }
        }}
      />
      <div className="controls">
        <label>
          <Globe />
          {scopes[scope]}
          <ChevronDown />
          <select
            aria-label="공지 검색 범위"
            value={scope}
            onChange={(e) => filter(+e.target.value)}
          >
            {scopes.map((t, i) => (
              <option value={i} key={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <button title="보내기" disabled={!q.trim()} onClick={() => send(q)}>
          <ArrowUp />
        </button>
      </div>
    </div>
  );
}
