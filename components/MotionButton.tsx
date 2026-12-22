import { IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";

export default function MotionButton({ playing, onClick, what }: { playing: boolean; onClick: () => void; what: string }) {
  const Icon = playing ? IconPlayerPauseFilled : IconPlayerPlayFilled;
  return (
    <button type="button" className="motion-btn" onClick={onClick} aria-label={`${playing ? "Pause" : "Play"} ${what}`}>
      <Icon size={16} aria-hidden="true" />
      {!playing && <span aria-hidden="true">Play</span>}
    </button>
  );
}
