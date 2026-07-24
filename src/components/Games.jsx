import { useCallback, useEffect, useRef, useState } from "react";

const ICON_SET = ["SSL", "JWT", "KEY", "BUG", "API", "NET", "SQL", "HASH"];
const GAME_POSITION_KEY = "floating-game-position";
const GAME_BUTTON_SIZE = 58;
const GAME_EDGE_GAP = 12;

function shuffledDeck() {
  const pairs = [...ICON_SET, ...ICON_SET].map((icon, i) => ({
    id: `${icon}-${i}`,
    icon,
    flipped: false,
    matched: false,
  }));
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs;
}

function GameIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="9" width="18" height="10" rx="4" />
      <path d="M8 13v2" />
      <path d="M7 14h2" />
      <path d="M15.5 14h.01" />
      <path d="M18 14h.01" />
      <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

function clampGamePosition(pos) {
  const maxX = window.innerWidth - GAME_BUTTON_SIZE - GAME_EDGE_GAP;
  const maxY = window.innerHeight - GAME_BUTTON_SIZE - GAME_EDGE_GAP;
  return {
    x: Math.min(Math.max(GAME_EDGE_GAP, pos.x), Math.max(GAME_EDGE_GAP, maxX)),
    y: Math.min(Math.max(GAME_EDGE_GAP, pos.y), Math.max(GAME_EDGE_GAP, maxY)),
  };
}

function getDefaultGamePosition() {
  const sidebarWidth = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sidebar-w")) || 280;
  const x = window.innerWidth > 980 ? sidebarWidth + 28 : 18;
  const y = window.innerHeight - GAME_BUTTON_SIZE - 28;
  return clampGamePosition({ x, y });
}

function CipherMatch() {
  const [deck, setDeck] = useState(shuffledDeck);
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  const matchedCount = deck.filter((c) => c.matched).length;
  const won = matchedCount === deck.length;

  useEffect(() => {
    if (!running || won) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running, won]);

  function flipCard(idx) {
    if (locked || deck[idx].flipped || deck[idx].matched) return;
    if (!running) setRunning(true);
    const next = deck.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
    setDeck(next);
    const nextSelected = [...selected, idx];
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [a, b] = nextSelected;
      const isMatch = next[a].icon === next[b].icon;
      setTimeout(() => {
        setDeck((d) =>
          d.map((c, i) => {
            if (i === a || i === b) {
              return isMatch ? { ...c, matched: true } : { ...c, flipped: false };
            }
            return c;
          })
        );
        setSelected([]);
        setLocked(false);
      }, isMatch ? 320 : 620);
    }
  }

  function reset() {
    setDeck(shuffledDeck());
    setSelected([]);
    setMoves(0);
    setSeconds(0);
    setRunning(false);
    setLocked(false);
  }

  return (
    <div className="game-panel">
      <div className="game-stats">
        <span><strong>{moves}</strong> moves</span>
        <span><strong>{matchedCount}/{deck.length}</strong></span>
        <span className="mono"><strong>{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</strong></span>
        <button className="game-reset" onClick={reset}>Reset</button>
      </div>

      <div className="cipher-grid" aria-label="Cipher Match memory game">
        {deck.map((card, i) => (
          <button
            key={card.id}
            className={`cipher-card${card.flipped || card.matched ? " is-flipped" : ""}${card.matched ? " is-matched" : ""}`}
            onClick={() => flipCard(i)}
            aria-label={card.flipped || card.matched ? `Card showing ${card.icon}` : "Hidden card"}
          >
            <span className="cipher-card-inner">
              <span className="cipher-face cipher-face-back">?</span>
              <span className="cipher-face cipher-face-front">{card.icon}</span>
            </span>
          </button>
        ))}
      </div>

      {won && (
        <div className="game-win">
          Solved in {moves} moves - {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}

const GRID_SIZE = 9;
const GAME_SECONDS = 20;

function ThreatHunter() {
  const [status, setStatus] = useState("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem("threat-hunter-best")) || 0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [activeCell, setActiveCell] = useState(null);
  const [activeType, setActiveType] = useState("bug");
  const spawnTimerRef = useRef(null);
  const countdownRef = useRef(null);

  const spawn = useCallback(() => {
    const cell = Math.floor(Math.random() * GRID_SIZE);
    const isDecoy = Math.random() < 0.28;
    setActiveCell(cell);
    setActiveType(isDecoy ? "decoy" : "bug");
    const life = 650 + Math.random() * 450;
    spawnTimerRef.current = setTimeout(() => {
      setActiveCell(null);
      spawn();
    }, life);
  }, []);

  function start() {
    clearTimeout(spawnTimerRef.current);
    clearInterval(countdownRef.current);
    setScore(0);
    setTimeLeft(GAME_SECONDS);
    setStatus("playing");
    spawn();
    countdownRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(countdownRef.current);
          clearTimeout(spawnTimerRef.current);
          setActiveCell(null);
          setStatus("over");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  useEffect(() => {
    return () => {
      clearTimeout(spawnTimerRef.current);
      clearInterval(countdownRef.current);
    };
  }, []);

  useEffect(() => {
    if (status !== "over") return;
    setBest((b) => {
      const next = Math.max(b, score);
      localStorage.setItem("threat-hunter-best", String(next));
      return next;
    });
  }, [status, score]);

  function hitCell(cell) {
    if (status !== "playing" || cell !== activeCell) return;
    clearTimeout(spawnTimerRef.current);
    setActiveCell(null);
    if (activeType === "bug") {
      setScore((s) => s + 1);
    } else {
      setScore((s) => Math.max(0, s - 1));
    }
    spawn();
  }

  return (
    <div className="game-panel">
      <div className="game-stats">
        <span><strong>{score}</strong> score</span>
        <span>best <strong>{best}</strong></span>
        <span className="mono"><strong>{timeLeft}s</strong></span>
        <button className="game-reset" onClick={start}>
          {status === "idle" ? "Start" : status === "over" ? "Again" : "Reset"}
        </button>
      </div>

      <p className="game-instructions">Hit BUG. Skip FILE.</p>

      <div className="threat-grid" aria-label="Threat Hunter reaction game">
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <button
            key={i}
            className={`threat-cell${activeCell === i ? " is-active" : ""}`}
            onClick={() => hitCell(i)}
            disabled={status !== "playing"}
            aria-label={activeCell === i ? (activeType === "bug" ? "Bug - click it" : "Decoy file - avoid") : "Empty cell"}
          >
            {activeCell === i ? (activeType === "bug" ? "BUG" : "FILE") : ""}
          </button>
        ))}
      </div>

      {status === "over" && (
        <div className="game-win">
          Time's up - {score} threat{score === 1 ? "" : "s"} caught
        </div>
      )}
    </div>
  );
}

export default function Games() {
  const [active, setActive] = useState("cipher");
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(null);
  const dragRef = useRef({
    dragging: false,
    moved: false,
    offsetX: 0,
    offsetY: 0,
    startPosition: null,
    lastPosition: null,
  });
  const suppressClickRef = useRef(false);

  useEffect(() => {
    let nextPosition = null;
    try {
      const saved = JSON.parse(localStorage.getItem(GAME_POSITION_KEY));
      if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) {
        nextPosition = clampGamePosition(saved);
      }
    } catch {
      nextPosition = null;
    }
    setPosition(nextPosition ?? getDefaultGamePosition());
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setPosition((current) => {
        const next = clampGamePosition(current ?? getDefaultGamePosition());
        localStorage.setItem(GAME_POSITION_KEY, JSON.stringify(next));
        return next;
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function handlePointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      dragging: true,
      moved: false,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      startPosition: position ?? getDefaultGamePosition(),
      lastPosition: position ?? getDefaultGamePosition(),
    };
    document.body.classList.add("game-dragging");

    const handlePointerMove = (event) => {
      if (!dragRef.current.dragging) return;
      const next = clampGamePosition({
        x: event.clientX - dragRef.current.offsetX,
        y: event.clientY - dragRef.current.offsetY,
      });
      const movedFarEnough =
        Math.abs(next.x - dragRef.current.startPosition.x) > 3 ||
        Math.abs(next.y - dragRef.current.startPosition.y) > 3;
      if (movedFarEnough) dragRef.current.moved = true;
      dragRef.current.lastPosition = next;
      setPosition(next);
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      document.body.classList.remove("game-dragging");
      if (dragRef.current.lastPosition) {
        localStorage.setItem(GAME_POSITION_KEY, JSON.stringify(dragRef.current.lastPosition));
      }
      suppressClickRef.current = dragRef.current.moved;
      dragRef.current.dragging = false;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  }

  function handleToggleClick(e) {
    if (suppressClickRef.current) {
      e.preventDefault();
      return;
    }
    setOpen((o) => !o);
  }

  const viewportWidth = typeof window === "undefined" ? 0 : window.innerWidth;
  const shouldOpenBelow = position ? position.y < 390 : false;
  const shouldAlignRight = position && viewportWidth ? position.x > viewportWidth - 390 : false;
  const floatingClass = [
    "floating-game",
    open ? "open" : "",
    shouldOpenBelow ? "open-below" : "",
    shouldAlignRight ? "align-right" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={floatingClass}
      style={position ? { left: `${position.x}px`, top: `${position.y}px`, bottom: "auto" } : undefined}
    >
      {open && (
        <div className="floating-game-window" role="dialog" aria-label="Mini security game">
          <div className="floating-game-header">
            <div>
              <h2>Mini Game</h2>
            </div>
            <button className="floating-game-close" onClick={() => setOpen(false)} aria-label="Close game">
              X
            </button>
          </div>

          <div className="game-tabs" role="tablist" aria-label="Choose a game">
            <button
              role="tab"
              aria-selected={active === "cipher"}
              className={`game-tab${active === "cipher" ? " active" : ""}`}
              onClick={() => setActive("cipher")}
            >
              Match
            </button>
            <button
              role="tab"
              aria-selected={active === "threat"}
              className={`game-tab${active === "threat" ? " active" : ""}`}
              onClick={() => setActive("threat")}
            >
              Hunt
            </button>
          </div>

          {active === "cipher" ? <CipherMatch /> : <ThreatHunter />}
        </div>
      )}

      <button
        className="floating-game-toggle"
        onPointerDown={handlePointerDown}
        onClick={handleToggleClick}
        aria-label={open ? "Close mini game" : "Open mini game"}
        title="Click to open, drag to move"
      >
        <GameIcon />
        <span className="floating-game-hint">Mini game</span>
      </button>
    </div>
  );
}
