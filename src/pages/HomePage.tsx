import { Suspense, lazy } from 'react';
import { HeroSection } from '@/features/landing/HeroSection';
import type { ScenarioId, VisualAsset } from '@/features/showcase/assets';
import type { PlatformEdition, ReservationRecord } from '@/lib/validation';

const IntelligenceSection = lazy(() =>
  import('@/features/landing/IntelligenceSection').then((m) => ({
    default: m.IntelligenceSection,
  })),
);
const AutoIndexShowcase = lazy(() =>
  import('@/features/landing/AutoIndexShowcase').then((m) => ({
    default: m.AutoIndexShowcase,
  })),
);
const NaturalSearchSplit = lazy(() =>
  import('@/features/landing/NaturalSearchSplit').then((m) => ({
    default: m.NaturalSearchSplit,
  })),
);
const FaqAndFooter = lazy(() =>
  import('@/features/landing/FaqAndFooter').then((m) => ({
    default: m.FaqAndFooter,
  })),
);

interface HomePageProps {
  assets: VisualAsset[];
  selectedAsset: VisualAsset;
  selectedFrameId: string;
  journeyNote: string;
  activeScenarioId: ScenarioId;
  reservation: ReservationRecord | null;
  darkroomMode: boolean;
  onScenarioChange: (scenarioId: ScenarioId) => void;
  onSelectFrame: (id: string, sourceNote: string) => void;
  onOpenLoupe: (id: string) => void;
  onReserve: (email: string, platform: PlatformEdition) => ReservationRecord;
  onNavigate: (target: string) => void;
}

export function HomePage({
  assets,
  selectedAsset,
  selectedFrameId,
  journeyNote,
  activeScenarioId,
  reservation,
  darkroomMode,
  onScenarioChange,
  onSelectFrame,
  onOpenLoupe,
  onReserve,
  onNavigate,
}: HomePageProps) {
  return (
    <>
      <HeroSection
        assets={assets}
        selectedFrameId={selectedFrameId}
        darkroomMode={darkroomMode}
        onSelectFrame={(id) => onSelectFrame(id, 'Selected on Mac')}
        onOpenLoupe={onOpenLoupe}
        onOpenReserve={() => onNavigate('/reserve')}
      />

      <Suspense fallback={null}>
        <IntelligenceSection
          assets={assets}
          activeScenarioId={activeScenarioId}
          onScenarioChange={onScenarioChange}
          onSelectCover={(id, isManualDrag) =>
            onSelectFrame(
              id,
              isManualDrag ? 'Dragged to Cover · 01' : 'Auto-sorted as Cover · 01',
            )
          }
          onOpenLoupe={onOpenLoupe}
        />

        <AutoIndexShowcase
          assets={assets}
          selectedAsset={selectedAsset}
          onSelectFrame={(id) => onSelectFrame(id, 'Scored in Smart Culling')}
          onOpenLoupe={onOpenLoupe}
        />

        <NaturalSearchSplit
          assets={assets}
          selectedAsset={selectedAsset}
          onSelectFrame={(id, note) => onSelectFrame(id, note)}
          onOpenLoupe={onOpenLoupe}
        />

        <FaqAndFooter
          selectedAsset={selectedAsset}
          journeyNote={journeyNote}
          activeScenarioId={activeScenarioId}
          reservation={reservation}
          darkroomMode={darkroomMode}
          onReserve={onReserve}
          onNavigate={onNavigate}
        />
      </Suspense>
    </>
  );
}
