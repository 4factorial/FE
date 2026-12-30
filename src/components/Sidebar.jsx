import university from "../assets/kau-horizontal.png";
import emblem from "../assets/emblem.png";
import React from "react";
import {
  PanelLeft,
  SquarePen,
  Search,
  Bookmark,
  MessageSquare,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { useChatStore } from "../store/ChatStore";
export default function Sidebar({
  toggle,
  go,
  search,
  find,
  pins,
  pin,
  visible,
}) {
  const { current, logs, save } = useChatStore();
  return (
    <aside>
      <div className="brand">
        <img className="brand-logo" src={emblem} alt="한국항공대학교" />
        KAU Chat
        <button title="사이드바 닫기" onClick={() => toggle(false)}>
          <PanelLeft />
        </button>
      </div>
      <button className="new" onClick={() => go(null)}>
        <SquarePen />새 대화
      </button>
      <button
        onClick={() => {
          find(search === null ? "" : null);
          pin(false);
        }}
      >
        <Search />
        대화 검색
      </button>
      {search !== null && (
        <input
          autoFocus
          placeholder="질문 검색"
          value={search}
          onChange={(e) => find(e.target.value)}
        />
      )}
      <button onClick={() => pin(!pins)}>
        <Bookmark fill={pins ? "currentColor" : "none"} />
        북마크
      </button>
      <h4>{pins ? "북마크한 대화" : "최근 대화"}</h4>
      <div className="history">
        {!visible.length && (
          <small>
            {search
              ? "검색 결과가 없어요"
              : pins
                ? "북마크한 대화가 없어요"
                : "아직 대화가 없어요"}
          </small>
        )}
        {visible.map((l) => (
          <div key={l.id} className={l === current ? "active" : ""}>
            <button onClick={() => go(l.id)}>
              <MessageSquare />
              <span>{l.items[0].q}</span>
            </button>
            <button
              className="delete-chat"
              title="대화 삭제"
              onClick={() => {
                if (confirm("대화를 삭제할까요?"))
                  save(logs.filter((x) => x !== l));
              }}
            >
              <Trash2 />
            </button>
          </div>
        ))}
      </div>
      <a
        className="school"
        href="https://kau.ac.kr/"
        target="_blank"
        rel="noreferrer"
      >
        <img src={university} alt="한국항공대학교 홈페이지" />
        <ExternalLink />
      </a>
    </aside>
  );
}
