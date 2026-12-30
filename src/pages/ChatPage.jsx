import React from "react";
import {
  PanelLeft,
  Bookmark,
  Trophy,
  CalendarDays,
  GraduationCap,
  Utensils,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Composer from "../components/Composer";
import Reply from "../components/Reply";
import useChat from "../hooks/useChat";
import { useChatStore } from "../store/ChatStore";
import signature from "../assets/kau-vertical.png";
const examples = [
  [Trophy, "공모전", "AI 공모전 예선 제출 기한은 언제야?"],
  [CalendarDays, "학사 일정", "이번 겨울 계절학기 공지 찾아줘"],
  [GraduationCap, "졸업 요건", "졸업인증 제출 공지 알려줘"],
  [Utensils, "학교생활", "방학 중 교내 식당 운영 안내 보여줘"],
];

export default function ChatPage() {
  const { logs, save } = useChatStore();
  const {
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
  } = useChat();
  return (
    <div className={"app " + (open ? "open" : "")}>
      {open && <div className="shade" onClick={() => toggle(false)} />}

      <Sidebar {...{ toggle, go, search, find, pins, pin, visible }} />
      <main>
        <header>
          {!open && (
            <button title="메뉴 열기" onClick={() => toggle(true)}>
              <PanelLeft />
            </button>
          )}
          <button className="home-link" onClick={() => go(null)} title="홈으로 이동">
            KAU Chat <em>BETA</em>
          </button>
          {current && (
            <button
              title="대화 북마크"
              onClick={() =>
                save(
                  logs.map((l) =>
                    l === current ? { ...l, star: !l.star } : l,
                  ),
                )
              }
            >
              <Bookmark fill={current.star ? "currentColor" : "none"} />
            </button>
          )}
        </header>
        {current && (
          <section ref={feed}>
            {current.items.map((item, i) => (
              <Reply item={item} key={i} />
            ))}
          </section>
        )}
        <div className={current ? "bottom" : "home"}>
          {!current && (
            <>
              <img className="signature" src={signature} alt="한국항공대학교" />
              <h1>무엇이 궁금하신가요?</h1>
              <div className="subtitle">
                한국항공대학교 공지사항을 쉽고 빠르게 찾아드릴게요.
              </div>
            </>
          )}

          <Composer {...{ input, q, type, send, scope, filter }} />
          {!current && (
            <div className="cards">
              {examples
                .filter((_, i) => !scope || scope === [1, 2, 2, 1][i])
                .map(([Icon, t, v]) => (
                  <button key={t} onClick={() => send(v)}>
                    <b>
                      <Icon />
                      {t}
                    </b>
                    {v}
                  </button>
                ))}
            </div>
          )}
        </div>
        <footer>
          일부 공지를 활용한 데모입니다. 중요한 정보는 반드시 원문을 확인해
          주세요.
        </footer>
      </main>
    </div>
  );
}
