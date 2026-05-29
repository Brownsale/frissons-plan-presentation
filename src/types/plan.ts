export type Lang = 'en' | 'fr'

export type Localized = Record<Lang, string>

export interface SubStep {
  id: string
  title: Localized
  description?: Localized
  eta?: Localized
}

export interface Metric {
  label: Localized
  value: Localized
  highlight?: boolean
}

export interface TableRow {
  cells: Localized[]
}

export interface TableBlock {
  type: 'table'
  headers: Localized[]
  rows: TableRow[]
}

export interface ListBlock {
  type: 'list'
  items: Localized[]
}

export interface TextBlock {
  type: 'text'
  content: Localized
}

export interface CalloutBlock {
  type: 'callout'
  title?: Localized
  content: Localized
  variant?: 'info' | 'success' | 'warning'
}

export interface ArchitectureBlock {
  type: 'architecture'
}

export interface HlaArchitectureBlock {
  type: 'hla-architecture'
}

export interface InfraScaleBlock {
  type: 'infra-scale'
}

export interface OperatingScenariosBlock {
  type: 'operating-scenarios'
}

export interface InvestmentScheduleBlock {
  type: 'investment-schedule'
}

export type ContentBlock =
  | TextBlock
  | ListBlock
  | TableBlock
  | CalloutBlock
  | ArchitectureBlock
  | HlaArchitectureBlock
  | InfraScaleBlock
  | OperatingScenariosBlock
  | InvestmentScheduleBlock

export interface PlanStep {
  id: string
  icon: string
  title: Localized
  subtitle: Localized
  eta?: Localized
  metrics?: Metric[]
  subSteps?: SubStep[]
  blocks: ContentBlock[]
}

export interface PlanMeta {
  version: Localized
  date: Localized
  status: Localized
  authors: Localized
}
