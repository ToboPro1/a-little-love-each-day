import type { DagInhoud } from "@/content/types";
import { DayShell, Card } from "./Shell";
import { HerinneringTemplate } from "./HerinneringTemplate";
import { CadeauTemplate } from "./CadeauTemplate";
import { SpelTemplate } from "./SpelTemplate";
import { MuziekTemplate } from "./MuziekTemplate";
import { BriefTemplate } from "./BriefTemplate";
import { KraskaartTemplate } from "./KraskaartTemplate";
import { LiefdesradTemplate } from "./LiefdesradTemplate";
import { FotopuzzelTemplate } from "./FotopuzzelTemplate";
import { SpeurtochtTemplate } from "./SpeurtochtTemplate";
import { VluchtherinneringTemplate } from "./VluchtherinneringTemplate";
import { FotoboekTemplate } from "./FotoboekTemplate";
import { AdoptieTemplate } from "./AdoptieTemplate";
import { MemoryspelTemplate } from "./MemoryspelTemplate";

const LABELS: Record<DagInhoud["template"], string> = {
  herinnering: "Herinnering", cadeau: "Cadeau", spel: "Spelletje", muziek: "Muziek", brief: "Brief", kraskaart: "Kraskaart",
  liefdesrad: "Liefdesrad", fotopuzzel: "Fotopuzzel", speurtocht: "Speurtocht", vluchtherinnering: "Reisherinnering", fotoboek: "Fotoboek", adoptie: "Adoptie", memoryspel: "Memoryspel",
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
      {inhoud.template === "liefdesrad" && <LiefdesradTemplate inhoud={inhoud} />}
      {inhoud.template === "fotopuzzel" && <FotopuzzelTemplate inhoud={inhoud} />}
      {inhoud.template === "speurtocht" && <SpeurtochtTemplate inhoud={inhoud} />}
      {inhoud.template === "vluchtherinnering" && <VluchtherinneringTemplate inhoud={inhoud} />}
      {inhoud.template === "fotoboek" && <FotoboekTemplate inhoud={inhoud} />}
      {inhoud.template === "adoptie" && <AdoptieTemplate inhoud={inhoud} />}
      {inhoud.template === "memoryspel" && <MemoryspelTemplate inhoud={inhoud} />}
    </DayShell>
  );
}
