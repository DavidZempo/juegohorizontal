import { motion } from 'framer-motion';
import { ApplicantDepartment } from '@/types/game.types';

interface DepartmentButtonProps {
  department: ApplicantDepartment;
  className?: string;
  onSelect: (department: ApplicantDepartment) => void;
}

export function DepartmentButton({ department, className = '', onSelect }: DepartmentButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={() => onSelect(department)}
      className={`flex items-center justify-center text-center font-bold text-sm lg:text-xl rounded-2xl border-2 border-dashed border-white/30 bg-navy-800/70 hover:bg-navy-700 hover:border-white transition-colors touch-manipulation ${className}`}
    >
      {department}
    </motion.button>
  );
}
