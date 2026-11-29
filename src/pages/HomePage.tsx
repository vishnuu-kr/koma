import { HeroSection } from '@/features/landing/HeroSection';
import { IntelligenceSection } from '@/features/landing/IntelligenceSection';
import { AutoIndexShowcase } from '@/features/landing/AutoIndexShowcase';
import { NaturalSearchSplit } from '@/features/landing/NaturalSearchSplit';
import { FeaturesBento } from '@/features/landing/FeaturesBento';
import { CompareSection } from '@/features/landing/CompareSection';
import { FaqAndFooter } from '@/features/landing/FaqAndFooter';
import type { ScenarioId, VisualAsset } from '@/features/showcase/assets';
import type { PlatformEdition, ReservationRecord } from '@/lib/validation';

interface HomePageProps {
  assets: VisualAsset[];
  selectedAsset: VisualAsset;
  selectedFrameId: string;
  journeyNote: string;
  activeScenarioId: ScenarioId;
  reservation: ReservationRecord | null;
  darkroomMode: boolean;
  isDarkTheme: boolean;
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
  isDarkTheme,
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

      <FeaturesBento
        assets={assets}
        selectedAsset={selectedAsset}
        isDarkTheme={isDarkTheme}
        darkroomMode={darkroomMode}
        onSelectFrame={onSelectFrame}
        onOpenLoupe={onOpenLoupe}
      />

      <CompareSection />

      <FaqAndFooter
        selectedAsset={selectedAsset}
        journeyNote={journeyNote}
        activeScenarioId={activeScenarioId}
        reservation={reservation}
        darkroomMode={darkroomMode}
        onReserve={onReserve}
        onNavigate={onNavigate}
      />
    </>
  );
}
