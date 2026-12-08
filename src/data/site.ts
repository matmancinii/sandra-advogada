/**
 * Todo o conteúdo editável do site está concentrado aqui.
 * Para alterar textos, contatos ou serviços, edite este arquivo.
 */

export const profile = {
  name: "Sandra Cardoso Allara",
  role: "Advocacia trabalhista empresarial",
  oab: "OAB/SP 184.852",
  email: "sandra_allara@hotmail.com",
  phoneDisplay: "(11) 98226-7150",
  phoneDigits: "5511982267150",
  yearsOfExperience: 25,
  region: "Estado de São Paulo",
} as const;

const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, Sandra! Gostaria de conversar sobre a atuação trabalhista da minha empresa.";
const DEFAULT_EMAIL_SUBJECT = "Contato pelo site — atuação trabalhista";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${profile.phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject: string = DEFAULT_EMAIL_SUBJECT): string {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
}

export const sectionIds = ["sobre", "atuacao", "diferenciais", "contato"] as const;

export const navItems = [
  { id: "sobre", label: "Sobre" },
  { id: "atuacao", label: "Atuação" },
  { id: "diferenciais", label: "Diferenciais" },
  { id: "contato", label: "Contato" },
] as const;

export interface Service {
  title: string;
  description: string;
  whatsappMessage: string;
}

export const services: Service[] = [
  {
    title: "Consultoria trabalhista",
    description:
      "Orientação jurídica contínua para decisões empresariais seguras, com análise de riscos e suporte às rotinas de relações de trabalho.",
    whatsappMessage:
      "Olá, Sandra! Gostaria de conversar sobre consultoria trabalhista para a minha empresa.",
  },
  {
    title: "Contencioso trabalhista",
    description:
      "Condução estratégica de processos em todas as fases, com acompanhamento próximo e atuação voltada à proteção dos interesses da empresa.",
    whatsappMessage:
      "Olá, Sandra! Gostaria de conversar sobre a condução de um processo trabalhista da minha empresa.",
  },
  {
    title: "Contratos e terceirização",
    description:
      "Gestão de contratos, supervisão de serviços terceirizados e estruturação de práticas alinhadas à legislação trabalhista.",
    whatsappMessage:
      "Olá, Sandra! Gostaria de conversar sobre gestão de contratos e terceirização na minha empresa.",
  },
  {
    title: "Negociações",
    description:
      "Atuação em negociações judiciais e extrajudiciais, buscando soluções eficientes, redução de custos e previsibilidade para o negócio.",
    whatsappMessage:
      "Olá, Sandra! Gostaria de conversar sobre negociações trabalhistas judiciais ou extrajudiciais.",
  },
];

export interface Differential {
  title: string;
  description: string;
}

export const differentials: Differential[] = [
  {
    title: "Planejamento preventivo",
    description:
      "Mapeamento de riscos e planejamento de médio e longo prazo para reduzir litígios e passivos trabalhistas.",
  },
  {
    title: "Gestão e supervisão",
    description:
      "Gestão de contratos e supervisão de terceirização com foco em conformidade, controle e segurança jurídica.",
  },
  {
    title: "Eficiência empresarial",
    description:
      "Negociações judiciais e extrajudiciais, redução de custos e atuação alinhada aos objetivos da empresa.",
  },
];
