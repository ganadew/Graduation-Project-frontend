import { useMemo, useState } from "react";
import "./RadialMenu.css";
import hugDog from "./assets/hugdog.webp";      // 클릭 전
import happyDog from "./assets/happydog.png";  // 클릭 후

type Item = { id: string; label: string; sub?: string };

const ITEMS: Item[] = [
  { id: "left",   label: "Left-click",   sub: "왼쪽" },
  { id: "right",  label: "Right-click",  sub: "오른쪽" },
  { id: "dbl",    label: "Double-click", sub: "더블" },
  { id: "drag",   label: "Click & Drag", sub: "드래그" },
  { id: "scroll", label: "Scroll",       sub: "스크롤" },
  { id: "kb",     label: "Keyboard",     sub: "키보드" },
];

export default function RadialMenu() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  // 펼쳐질 때의 원형 좌표
  const positions = useMemo(() => {
    const r = 180;
    const step = (2 * Math.PI) / ITEMS.length;
    return ITEMS.map((_, i) => {
      const angle = -Math.PI / 2 + i * step;
      return { x: Math.cos(angle) * r, y: Math.sin(angle) * r, delay: 40 * i };
    });
  }, []);

  return (
    <div className="radial-root">
      <div className="radial-layer" onClick={(e) => e.stopPropagation()}>
        {ITEMS.map((item, i) => {
          const pos = positions[i];
          const isHovered = hovered === item.id;
          const isSelected = selected === item.id;

          return (
            <button
              key={item.id}
              className={`radial-item ${open ? "open" : ""} ${isHovered ? "hovered" : ""} ${isSelected ? "selected" : ""}`}
              style={
                open
                  ? ({ transform: `translate(${pos.x}px, ${pos.y}px)`, transitionDelay: `${pos.delay}ms` } as React.CSSProperties)
                  : ({ transform: `translate(0,0) scale(.6)`, transitionDelay: `0ms` } as React.CSSProperties)
              }
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                setSelected(item.id);     // 선택 저장
                setHovered(null);
                setOpen(false);           // ✅ 옵션 클릭 시 자동으로 메뉴 닫기
              }}
            >
              <span className="item-main">{item.label}</span>
              <span className="item-sub">{item.sub}</span>
            </button>
          );
        })}

        {/* 가운데 토글 버튼 (이미지 상태에 따라 변경) */}
        <button
          className={`radial-center ${open ? "active" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close radial menu" : "Open radial menu"}
        >
          <img
            className="center-img"
            src={open ? happyDog : hugDog}
            alt={open ? "happy dog" : "hug dog"}
          />
        </button>
      </div>

      <div className="radial-readout">
        {selected ? `선택: ${selected}` : (open ? "메뉴에서 항목을 선택하세요" : "가운데 원을 눌러 메뉴 열기")}
      </div>
    </div>
  );
}
