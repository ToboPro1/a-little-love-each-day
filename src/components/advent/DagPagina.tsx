import type { DagInhoud } from "@/content/types";
import { DayShell, Card } from "./Shell";
import { HerinneringTemplate } from "./HerinneringTemplate";
import { CadeauTemplate } from "./CadeauTemplate";
import { SpelTemplate } from "./SpelTemplate";
import { MuziekTemplate } from "./MuziekTemplate";
import { BriefTemplate } from "./BriefTemplate";
import { KraskaartTemplate } from "./KraskaartTemplate";

const LABELS: Record<DagInhoud["template"], string> = {
  herinnering: "Herinnering", cadeau: "Cadeau", spel: "Spelletje", muziek: "Muziek", brief: "Brief", kraskaart: "Kraskaart",
};

export function DagPagina({ dag, inhoud }: { dag: number; inhoud: DagInhoud | undefined }) {
  if (!inhoud) {
    return (
      <DayShell dag={dag} label="Verrassing">
        <Card className="animate-fade-rise text-center">
          <div className="mb-3 text-5xl">🎁</div>
          <h1 className="mb-2 text-2xl font-semibold">Nog even geduld…</h1>
          <p className="text-muted-foreground">Deze verrassing wordt nog liefdevol ingepakt.</p>
        </Card>
      </DayShell>
    );
  }
  return (
    <DayShell dag={dag} label={LABELS[inhoud.template]}>
      {inhoud.template === "herinnering" && <HerinneringTemplate inhoud={inhoud} />}
      {inhoud.template === "cadeau" && <CadeauTemplate inhoud={inhoud} />}
      {inhoud.template === "spel" && <SpelTemplate inhoud={inhoud} />}
      {inhoud.template === "muziek" && <MuziekTemplate inhoud={inhoud} />}
      {inhoud.template === "brief" && <BriefTemplate inhoud={inhoud} />}
      {inhoud.template === "kraskaart" && <KraskaartTemplate inhoud={inhoud} />}
    </DayShell>
  );
}
