export interface CandidateMeta {
  id: number; // = ballotOrder
  externalId: string;
  fullName: string;
  partyAcronym: string;
  color: string;
  ballotOrder: number;
}

export const CANDIDATES: CandidateMeta[] = [
  { id: 1,  externalId: '17903382', fullName: 'César Acuña Peralta',              partyAcronym: 'APP',    color: '#059669', ballotOrder: 1  },
  { id: 2,  externalId: '25331980', fullName: 'Pablo López Chau Nava',            partyAcronym: 'AN',     color: '#DC2626', ballotOrder: 2  },
  { id: 3,  externalId: '41373494', fullName: 'Ronald Atencio Sotomayor',         partyAcronym: 'AEV',    color: '#D97706', ballotOrder: 3  },
  { id: 4,  externalId: '06529088', fullName: 'Carlos Jaico Carranza',            partyAcronym: 'PERM',   color: '#0F766E', ballotOrder: 4  },
  { id: 5,  externalId: '41904418', fullName: 'Álvaro Paz de la Barra Freigeiro', partyAcronym: 'FEP',    color: '#B45309', ballotOrder: 5  },
  { id: 7,  externalId: '43287528', fullName: 'José Daniel Williams Zapata',      partyAcronym: 'APA',    color: '#1D4ED8', ballotOrder: 7  },
  { id: 8,  externalId: '10001088', fullName: 'Keiko Fujimori',                   partyAcronym: 'FP',     color: '#F97316', ballotOrder: 8  },
  { id: 9,  externalId: '25681995', fullName: 'Fiorella Molinelli Aristondo',     partyAcronym: 'FYL',    color: '#E11D48', ballotOrder: 9  },
  { id: 10, externalId: '16002918', fullName: 'Roberto Sánchez Palomino',         partyAcronym: 'JP',     color: '#16A34A', ballotOrder: 10 },
  { id: 11, externalId: '10219647', fullName: 'Rafael Belaunde Llosa',            partyAcronym: 'LIBP',   color: '#B45309', ballotOrder: 11 },
  { id: 12, externalId: '43632186', fullName: 'Pitter Valderrama Peña',           partyAcronym: 'PAP',    color: '#B91C1C', ballotOrder: 12 },
  { id: 14, externalId: '09177250', fullName: 'Ricardo Belmont Cassinelli',       partyAcronym: 'PCO',    color: '#CA8A04', ballotOrder: 14 },
  { id: 15, externalId: '08058852', fullName: 'Napoleón Becerra García',          partyAcronym: 'PTE',    color: '#1F2937', ballotOrder: 15 },
  { id: 16, externalId: '06506278', fullName: 'Jorge Nieto Montesinos',           partyAcronym: 'PBG',    color: '#7C3AED', ballotOrder: 16 },
  { id: 17, externalId: '40799023', fullName: 'Charlie Carrasco Salazar',         partyAcronym: 'PDUP',   color: '#0E7490', ballotOrder: 17 },
  { id: 18, externalId: '09307547', fullName: 'Alex Gonzales Castillo',           partyAcronym: 'PDV',    color: '#166534', ballotOrder: 18 },
  { id: 19, externalId: '08255194', fullName: 'Armando Masse Fernández',          partyAcronym: 'PDF',    color: '#374151', ballotOrder: 19 },
  { id: 20, externalId: '41265978', fullName: 'George Forsyth Sommer',            partyAcronym: 'SP',     color: '#0284C7', ballotOrder: 20 },
  { id: 21, externalId: '06280714', fullName: 'Luis Fernando Olivera Vega',       partyAcronym: 'FE2021', color: '#DB2777', ballotOrder: 21 },
  { id: 22, externalId: '09871134', fullName: 'Mesías Guevara Amasifuén',         partyAcronym: 'PM',     color: '#A855F7', ballotOrder: 22 },
  { id: 23, externalId: '06002034', fullName: 'Carlos Álvarez Loayza',            partyAcronym: 'PPT',    color: '#0891B2', ballotOrder: 23 },
  { id: 24, externalId: '43409673', fullName: 'Herbert Caller Gutiérrez',         partyAcronym: 'PPP',    color: '#92400E', ballotOrder: 24 },
  { id: 25, externalId: '01211014', fullName: 'Yonhy Lescano Ancieta',            partyAcronym: 'CP',     color: '#EA580C', ballotOrder: 25 },
  { id: 26, externalId: '07260881', fullName: 'Wolfgang Grozo Costa',             partyAcronym: 'ID',     color: '#6B7280', ballotOrder: 26 },
  { id: 27, externalId: '06466585', fullName: 'Vladimir Cerrón Rojas',            partyAcronym: 'PL',     color: '#7F1D1D', ballotOrder: 27 },
  { id: 28, externalId: '08263758', fullName: 'Francisco Diez-Canseco Távara',    partyAcronym: 'PPPA',   color: '#7E22CE', ballotOrder: 28 },
  { id: 29, externalId: '04411300', fullName: 'Mario Vizcarra Cornejo',           partyAcronym: 'PPPE',   color: '#4F46E5', ballotOrder: 29 },
  { id: 30, externalId: '18870364', fullName: 'Walter Chirinos Purizaga',         partyAcronym: 'PRIN',   color: '#065F46', ballotOrder: 30 },
  { id: 31, externalId: '10266270', fullName: 'Alfonso Espay Garcés-Alvear',      partyAcronym: 'SICREO', color: '#6D28D9', ballotOrder: 31 },
  { id: 32, externalId: '07246887', fullName: 'José Luna Gálvez',                 partyAcronym: 'PP',     color: '#0D9488', ballotOrder: 32 },
  { id: 33, externalId: '07867789', fullName: 'María Soledad Pérez Tello',        partyAcronym: 'PLG',    color: '#65A30D', ballotOrder: 33 },
  { id: 34, externalId: '40139245', fullName: 'Paul Jaimes Blanco',               partyAcronym: 'PROG',   color: '#15803D', ballotOrder: 34 },
  { id: 35, externalId: '07845838', fullName: 'Rafael López Aliaga',              partyAcronym: 'RP',     color: '#2563EB', ballotOrder: 35 },
  { id: 36, externalId: '08587486', fullName: 'Antonio Ortiz Villano',            partyAcronym: 'SAP',    color: '#BE185D', ballotOrder: 36 },
  { id: 37, externalId: '18141156', fullName: 'Rosario Fernández Bazán',          partyAcronym: 'UCD',    color: '#9333EA', ballotOrder: 37 },
  { id: 38, externalId: '40728264', fullName: 'Roberto Chiabra León',             partyAcronym: 'UN',     color: '#1E40AF', ballotOrder: 38 },
];

export const CANDIDATE_BY_EXTERNAL = new Map(CANDIDATES.map((c) => [c.externalId, c]));
