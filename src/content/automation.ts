import { DatabaseZap, GitBranch, ListChecks, MonitorCheck } from "lucide-react";

export const automationFeatures = [
  {
    icon: ListChecks,
    title: "Procesos claros",
    description:
      "Mapeo de etapas, responsables, reglas y puntos de control para reducir ambigüedad.",
  },
  {
    icon: DatabaseZap,
    title: "Datos conectados",
    description:
      "Modelos de información que reemplazan duplicidad, archivos sueltos y capturas repetidas.",
  },
  {
    icon: GitBranch,
    title: "Automatización gradual",
    description:
      "Identificamos oportunidades de automatización e integración durante el diagnóstico y evaluamos su viabilidad en fases posteriores.",
  },
  {
    icon: MonitorCheck,
    title: "Seguimiento visible",
    description:
      "Vistas e indicadores para saber qué está detenido, vencido o listo para avanzar.",
  },
];

export const automationProcessSteps = [
  [
    "1",
    "Diagnóstico",
    "Entendemos el flujo actual, los sistemas existentes y las pérdidas de tiempo.",
  ],
  [
    "2",
    "Diseño del flujo",
    "Definimos una arquitectura mínima que el equipo pueda adoptar y operar.",
  ],
  [
    "3",
    "Primera fase propuesta",
    "Definimos qué se puede abordar primero, según el alcance y las capacidades disponibles.",
  ],
  [
    "4",
    "Seguimiento previsto",
    "Acordamos cómo evaluar resultados si se aprueba la implementación.",
  ],
];
