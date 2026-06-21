import { useState, useEffect, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Gamepad2, Copy, Check, X, Zap, Users, Sword, Heart } from "lucide-react";

const FALLBACK_GAMES = [
  { id: 1, name: "Fun Combat", description: "Jump into intense battles with friends. Fast-paced action with unique mechanics and epic arenas that keep you on the edge of your seat.", tag: "ACTION", banner: "/manus-storage/banner1_83c92a1b.png", icon: <Zap className="w-4 h-4" /> },
  { id: 2, name: "Social World", description: "Explore a creative interactive world filled with challenges, surprises, and social gameplay. Connect with players from around the globe.", tag: "SOCIAL", banner: "/manus-storage/banner2_7cedb880.png", icon: <Heart className="w-4 h-4" /> },
  { id: 3, name: "Sword Game", description: "Master the art of blade combat. Duel opponents, unlock legendary weapons, and rise through the ranks to become the ultimate swordsman.", tag: "COMBAT", banner: "/manus-storage/banner1_83c92a1b.png", icon: <Sword className="w-4 h-4" /> },
  { id: 4, name: "Condo Party", description: "Join the ultimate social experience. Meet new players, explore exclusive spaces, and enjoy a variety of mini-games together.", tag: "PARTY", banner: "/manus-storage/banner2_7cedb880.png", icon: <Users className="w-4 h-4" /> },
];

type GameItem = { id: number; name: string; description: string | null; tag: string | null; banner: string | null; icon?: React.ReactNode; };

function GameModal({ game, onClose, existingToken, onTokenGenerated }: { game: GameItem; onClose: () => void; existingToken: string | null; onTokenGenerated: (t: string) => void; }) {
  const [token, setToken] = useState<string | null>(existingToken);
  const [copied, setCopied] = useState(false);
  const [flashKey, setFlashKey] = useState(0);
  const trackMutation = trpc.visits.track.useMutation();
  const generateMutation = trpc.tokens.generate.useMutation({
    onSuccess: (data) => {
      setToken(data.token);
      onTokenGenerated(data.token);
      setFlashKey((k) => k + 1);
      trackMutation.mutate({ gameId: game.id, gameName: game.name, token: data.token, userAgent: navigator.userAgent });
    },
  });
  const handleCopy = () => { if (!token) return; navigator.clipboard.writeText(token).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const backdropRef = useRef<HTMLDivElement>(null);
  const handleBackdrop = (e: React.MouseEvent) => { if (e.target === backdropRef.current) onClose(); };
  return (
    <div ref={backdropRef} onClick={handleBackdrop} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}>
      <div className="relative w-full max-w-md rounded-2xl overflow-hidden rc-fadein" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="relative w-full h-44 overflow-hidden bg-muted">
          <img src={game.banner ?? "/manus-storage/banner1_83c92a1b.png"} alt={game.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, var(--card) 0%, transparent 60%)" }} />
        </div>
        <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95" style={{ background: "rgba(0,0,0,0.5)", color: "var(--muted-foreground)" }}><X className="w-4 h-4" /></button>
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-4">{game.name}</h2>
          <div className="rounded-xl p-4 mb-5" style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "oklch(0.52 0.22 27 / 0.2)" }}><div className="w-2 h-2 rounded-full" style={{ background: "var(--primary)" }} /></div>
              <span className="text-xs font-semibold text-white">Entry Requirements</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>Our game uses advanced security bots to protect against reports and ensure a safe experience. <strong className="text-white">Accounts under 80 days old</strong> are not allowed to join in order to prevent abuse and keep our experiences online.</p>
            <p className="text-xs mt-2" style={{ color: "var(--muted-foreground)" }}>Generate your <strong className="text-white">personal access token</strong> below to verify your session and enter the game.</p>
          </div>
          {token && (
            <div key={flashKey} className="flex items-center gap-2 rounded-xl px-4 py-3 mb-4 rc-flash" style={{ background: "var(--secondary)", border: "1px solid oklch(0.52 0.22 27 / 0.3)" }}>
              <span className="flex-1 font-mono text-sm text-white truncate">{token}</span>
              <button onClick={handleCopy} className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150 active:scale-95" style={{ background: "var(--accent)", color: "var(--muted-foreground)" }} title="Copy token">{copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}</button>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <button onClick={() => generateMutation.mutate({ gameId: game.id, gameName: game.name })} disabled={generateMutation.isPending || !!token} className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed" style={{ background: token ? "var(--secondary)" : "var(--primary)", color: "white", border: token ? "1px solid var(--border)" : "none" }}>{generateMutation.isPending ? "Generating..." : token ? "Token Already Generated" : "Generate Access Token"}</button>
            <button disabled={!token} className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2" style={{ background: token ? "oklch(0.18 0.005 0)" : "var(--secondary)", color: "white", border: "1px solid var(--border)" }}><Gamepad2 className="w-4 h-4" />Access Game</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [visible, setVisible] = useState(false);
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);
  const [tokenMap, setTokenMap] = useState<Record<number, string>>({});
  const { data: dbGames } = trpc.games.list.useQuery();
  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);
  const games: GameItem[] = dbGames && dbGames.length > 0
    ? dbGames.map((g, i) => ({ ...g, description: g.description ?? "", icon: FALLBACK_GAMES[i % FALLBACK_GAMES.length]?.icon, banner: g.banner ?? FALLBACK_GAMES[i % FALLBACK_GAMES.length]?.banner ?? null }))
    : FALLBACK_GAMES;
  return (
    <div className="min-h-screen" style={{ background: "var(--background)", color: "var(--foreground)" }}>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full blur-3xl" style={{ background: "oklch(0.52 0.22 27 / 0.07)" }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl" style={{ background: "oklch(0.45 0.18 27 / 0.05)" }} />
      </div>
      <header className="relative z-10 sticky top-0" style={{ background: "oklch(0.10 0.005 0 / 0.9)", borderBottom: "1px solid var(--border)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--primary)" }}><Gamepad2 className="w-4 h-4 text-white" /></div>
            <span className="font-bold text-base tracking-tight text-white">Roblox Condo</span>
          </div>
        </div>
      </header>
      <main className="relative z-10 max-w-6xl mx-auto w-full px-6 py-16">
        <section className="mb-16" style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.5s ease, transform 0.5s ease" }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold" style={{ border: "1px solid oklch(0.52 0.22 27 / 0.3)", background: "oklch(0.52 0.22 27 / 0.1)", color: "oklch(0.75 0.15 27)" }}>
            <span className="w-1.5 h-1.5 rounded-full rc-pulse" style={{ background: "var(--primary)" }} />
            WELCOME TO THE CONDO
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-5 leading-tight tracking-tight text-white">Roblox <span style={{ color: "var(--primary)" }}>Condo</span></h1>
          <p className="text-base max-w-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>The ultimate destination for exclusive Roblox games. Pick your game, jump in, and dominate.</p>
        </section>
        <section>
          <div className="mb-8" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.1s" }}>
            <h2 className="text-xl font-bold text-white mb-1">Featured Games</h2>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>{games.length} games available</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {games.map((game, idx) => (
              <div key={game.id} onClick={() => setSelectedGame(game)} className="group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-200" style={{ border: "1px solid var(--border)", background: "var(--card)", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", transition: `opacity 0.4s ease ${idx * 80 + 150}ms, transform 0.4s ease ${idx * 80 + 150}ms, border-color 0.2s` }} onMouseEnter={(e) => (e.currentTarget.style.borderColor = "oklch(0.52 0.22 27 / 0.4)")} onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10" style={{ background: "radial-gradient(ellipse at top left, oklch(0.52 0.22 27 / 0.08) 0%, transparent 60%)" }} />
                <div className="relative w-full h-44 overflow-hidden bg-muted">
                  <img src={game.banner ?? "/manus-storage/banner1_83c92a1b.png"} alt={`${game.name} banner`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, var(--card) 0%, transparent 60%)" }} />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.52 0.22 27 / 0.15)", border: "1px solid oklch(0.52 0.22 27 / 0.2)", color: "var(--primary)" }}>{game.icon ?? <Gamepad2 className="w-4 h-4" />}</div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "var(--secondary)", color: "var(--muted-foreground)", border: "1px solid var(--border)" }}>{game.tag ?? "GAME"}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1.5 text-white">{game.name}</h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted-foreground)" }}>{game.description}</p>
                  <div className="flex justify-end">
                    <button className="text-xs font-semibold px-4 py-2 rounded-lg text-white transition-all duration-150 active:scale-95" style={{ background: "var(--primary)" }} onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.58 0.22 27)")} onMouseLeave={(e) => (e.currentTarget.style.background = "var(--primary)")} onClick={(e) => { e.stopPropagation(); setSelectedGame(game); }}>Play Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      {selectedGame && (<GameModal game={selectedGame} onClose={() => setSelectedGame(null)} existingToken={tokenMap[selectedGame.id] ?? null} onTokenGenerated={(t) => setTokenMap((m) => ({ ...m, [selectedGame.id]: t }))} />)}
    </div>
  );
}
