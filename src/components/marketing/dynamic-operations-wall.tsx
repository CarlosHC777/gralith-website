import {
  CalendarDays,
  FileText,
  FolderKanban,
  Mail,
  MessageSquareText,
  Search,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import { SectionHeading } from "@/components/marketing/shared/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";
import { StaggerContainer } from "@/components/motion/stagger-container";

const scatteredInputs = [
  { label: "WhatsApp", detail: "instrucciones y avances", icon: MessageSquareText },
  { label: "Correo", detail: "solicitudes y aprobaciones", icon: Mail },
  { label: "Archivos", detail: "versiones y evidencias", icon: FileText },
  { label: "Agenda", detail: "fechas y vencimientos", icon: CalendarDays },
];

const traceableOutputs = [
  { label: "Expedientes", detail: "casos y documentos centralizados", icon: FolderKanban },
  { label: "Actividad", detail: "registro de movimientos del asunto", icon: Workflow },
  { label: "Auditoría", detail: "historial de cambios registrados", icon: ShieldCheck },
  { label: "Búsqueda", detail: "consulta de información registrada", icon: Search },
];

export function DynamicOperationsWall() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--gralith-dark-border-garnet)] bg-[var(--gralith-garnet-deep)] px-4 py-16 text-primary-foreground sm:px-6 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,var(--gralith-garnet-glow-soft),transparent_36%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(247,241,232,0.18),transparent)]" />
      <div className="relative z-10 mx-auto grid max-w-6xl min-w-0 gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
        <SectionReveal>
          <SectionHeading
            eyebrow="De dispersión a operación trazable"
            title="La información del despacho está dispersa. Organizarla empieza por el expediente."
            description="Gralith ayuda a organizar la información que el equipo registra en cada expediente, facilitando la consulta de documentos, actividad y contexto operativo."
            className="[&_h2]:text-primary-foreground [&_p:first-child]:text-primary-foreground/70 [&_p:last-child]:text-primary-foreground/74"
          />
        </SectionReveal>

        <div className="relative min-w-0 overflow-hidden rounded-lg border border-primary-foreground/16 bg-[rgba(7,7,8,0.32)] p-4 shadow-[0_28px_100px_-70px_#000] sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[22%] right-[22%] top-1/2 z-0 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(247,241,232,0.22),rgba(138,42,52,0.55),rgba(247,241,232,0.22),transparent)] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(50%-4rem)] left-[calc(50%-1px)] top-[calc(50%-4rem)] z-0 hidden w-px bg-primary-foreground/12 lg:block"
          />

          <div className="relative z-10 grid min-w-0 gap-4 lg:grid-cols-[0.88fr_1fr_0.88fr] lg:items-center">
            <div className="min-w-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/68">
                Información dispersa
              </p>
              <StaggerContainer className="grid gap-3" delay={80} step={65}>
                {scatteredInputs.map(({ label, detail, icon: Icon }) => (
                  <div
                    key={label}
                    className="relative z-10 rounded-lg border border-primary-foreground/14 bg-primary-foreground/[0.075] p-4 shadow-[0_16px_50px_-42px_#000]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-foreground/12 text-primary-foreground">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-medium">{label}</p>
                        <p className="mt-1 text-sm leading-5 text-primary-foreground/68">
                          {detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </StaggerContainer>
            </div>

            <div
              aria-hidden="true"
              className="mx-auto h-8 w-px bg-primary-foreground/18 lg:hidden"
            />

            <SectionReveal variant="scale" delay={160} className="relative z-20">
              <div className="rounded-lg border border-primary-foreground/20 bg-[var(--gralith-dark-elevated)] p-4 text-[var(--gralith-dark-text)] shadow-[0_24px_80px_-54px_#000] sm:p-5">
                <div className="border-b border-[var(--gralith-dark-border)] pb-4 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gralith-garnet-muted)]">
                    Sistema central
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-normal">
                    Gralith
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[var(--gralith-dark-text-secondary)]">
                    Expedientes, documentos y actividad en una vista común.
                  </p>
                </div>

                <div className="mt-5 grid gap-3">
                  {[
                    ["Registro por expediente", "el equipo incorpora la información relevante al expediente"],
                    ["Seguimiento del asunto", "consulta el estado y la actividad registrada"],
                    ["Historial visible", "consulta los cambios registrados"],
                    ["Contexto localizado", "consulta la información del asunto"],
                  ].map(([label, detail], index) => (
                    <div
                      key={label}
                      className="grid grid-cols-[auto_1fr] gap-3 rounded-md border border-[var(--gralith-dark-border)] bg-[var(--gralith-dark-panel)] p-3"
                    >
                      <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-[var(--gralith-garnet)] text-xs font-semibold text-[var(--gralith-dark-text)]">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{label}</p>
                        <p className="text-xs leading-5 text-[var(--gralith-dark-text-secondary)]">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            <div
              aria-hidden="true"
              className="mx-auto h-8 w-px bg-primary-foreground/18 lg:hidden"
            />

            <div className="min-w-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/68 lg:text-right">
                Operación trazable
              </p>
              <StaggerContainer className="grid gap-3" delay={260} step={65}>
                {traceableOutputs.map(({ label, detail, icon: Icon }) => (
                  <div
                    key={label}
                    className="relative z-10 rounded-lg border border-primary-foreground/14 bg-primary-foreground/[0.075] p-4 shadow-[0_16px_50px_-42px_#000]"
                  >
                    <div className="flex items-start gap-3 lg:flex-row-reverse lg:text-right">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-foreground/12 text-primary-foreground">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-medium">{label}</p>
                        <p className="mt-1 text-sm leading-5 text-primary-foreground/68">
                          {detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </StaggerContainer>
            </div>
          </div>
          <p className="mt-4 text-xs leading-5 text-primary-foreground/68">
            Esquema ilustrativo: el equipo registra la información; no muestra conexiones automáticas con estos canales.
          </p>
        </div>
      </div>
    </section>
  );
}
