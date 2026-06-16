export type SectionCategory = 'Partes preliminares' | 'Cuerpo del trabajo' | 'Partes complementarias';

export interface IFESection {
  id: string;
  sequenceNumber?: string;
  title: string;
  category: SectionCategory;
  requiredStatus: 'obligatorio' | 'opcional' | 'condicional';
  suggestedLength: string;
  verbalTense: string;
  titleFormat: string;
  shortDescription: string;
  longDescription: string;
  keyInstructions: string[];
  subdivisions?: string[];
}

export interface FormattingRule {
  id: string;
  category: 'Geral' | 'Estructura' | 'Títulos' | 'Objetos';
  concept: string;
  specification: string;
}

export interface InterlineadoRule {
  type: string;
  specification: string;
}
