import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { GameSidebar } from '@/components/common/GameSidebar';
import { NotificationBubble } from '@/components/common/NotificationBubble';
import applicants from '@/data/renata/applicants.json';
import { useGameEngine } from '@/hooks/useGameEngine';
import { GAME_DURATION_SECONDS } from '@/lib/constants';
import { pickRandomIndex } from '@/lib/random';
import { ApplicantDepartment, ApplicantItem } from '@/types/game.types';
import { ApplicantCard } from './ApplicantCard';
import { DepartmentButton } from './DepartmentButton';

const APPLICANTS = applicants as ApplicantItem[];

interface RenataGameProps {
  onFinish: () => void;
}

export function RenataGame({ onFinish }: RenataGameProps) {
  const [phase, setPhase] = useState<'intro' | 'playing'>('intro');
  const [applicantIndex, setApplicantIndex] = useState(() => pickRandomIndex(APPLICANTS.length));
  const engine = useGameEngine({ characterId: 'renata', onFinish });

  const currentApplicant = APPLICANTS[applicantIndex];

  function handleStart() {
    setPhase('playing');
    engine.start();
  }

  function handleSelect(department: ApplicantDepartment) {
    engine.registerAnswer(department === currentApplicant.department);
    setApplicantIndex((prev) => pickRandomIndex(APPLICANTS.length, prev));
  }

  if (phase === 'intro') {
    return (
      <div className="flex flex-col items-center justify-center gap-6 lg:gap-8 flex-1 px-6 text-center">
        <p className="text-lg lg:text-2xl font-semibold">
          Presiona el departamento al que pertenece cada postulante lo más rápido que puedas
        </p>
        <Button onClick={handleStart}>Comenzar</Button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-1 min-h-0 px-4 lg:px-8 py-4 lg:py-8 gap-4 lg:gap-6">
      <NotificationBubble kind={engine.activeNotification} />

      <GameSidebar
        playerScore={engine.playerScore}
        aiScore={engine.aiScore}
        secondsLeft={engine.secondsLeft}
        durationSeconds={GAME_DURATION_SECONDS}
        colorPhase={engine.colorPhase}
        isPulsing={engine.isPulsing}
      />

      <div className="flex-1 flex items-center justify-between gap-3 lg:gap-8">
        <div className="flex flex-col gap-3 lg:gap-6 h-full max-h-64 lg:max-h-96 w-24 lg:w-40 shrink-0">
          <DepartmentButton department="Sistemas" className="flex-1" onSelect={handleSelect} />
          <DepartmentButton department="Marketing" className="flex-1" onSelect={handleSelect} />
        </div>

        <ApplicantCard key={currentApplicant.id} applicant={currentApplicant} />

        <div className="flex flex-col gap-3 lg:gap-6 h-full max-h-64 lg:max-h-96 w-24 lg:w-40 shrink-0">
          <DepartmentButton department="Contabilidad" className="flex-1" onSelect={handleSelect} />
          <DepartmentButton department="Tienda" className="flex-1" onSelect={handleSelect} />
        </div>
      </div>
    </div>
  );
}
