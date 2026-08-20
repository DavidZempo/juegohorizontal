import { motion } from 'framer-motion';

export type LockZoneKind = 'unlock' | 'lock';

interface LockButtonProps {
  kind: LockZoneKind;
  className?: string;
  onSelect: (kind: LockZoneKind) => void;
}

const LABELS: Record<LockZoneKind, string> = {
  unlock: 'Desbloquear',
  lock: 'No Aplica',
};

export function LockButton({ kind, className = '', onSelect }: LockButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={() => onSelect(kind)}
      className={`flex items-center justify-center text-center font-bold text-lg lg:text-3xl rounded-2xl border-2 border-dashed border-white/30 bg-navy-800/70 hover:bg-navy-700 hover:border-white transition-colors touch-manipulation ${className}`}
    >
      {LABELS[kind]}
    </motion.button>
  );
}
