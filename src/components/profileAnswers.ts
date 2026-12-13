export type Answer = { text: string; links?: [string, string][] }

const email = 'francesco.lucignano@gmail.com'
const contacts: Answer = {
  text: 'Puoi scrivere a Francesco, chiamarlo o visitare i suoi profili.',
  links: [
    [email, 'mailto:' + email],
    ['+39 350 010 9024', 'tel:+393500109024'],
    ['LinkedIn', 'https://www.linkedin.com/in/francescolucignano84/'],
    ['GitHub', 'https://github.com/FrankLucs84'],
  ],
}

// Correggi solo parole lunghe con una sola possibile correzione.
const vocabulary = new Set((
  'scuola scuole universita facolta laureato diploma istruzione formazione frequentato ' +
  'competenze esperienza esperienze progetti contatti telefono cellulare indirizzo ' +
  'linkedin inglese certificazioni carriera residenza compleanno professione'
).split(' '))

function oneEdit(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (a.length !== b.length) {
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1)
  }
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
}

function normalize(question: string) {
  const clean = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
  return clean.replace(/\b[a-z]{5,}\b/g, word => {
    if (vocabulary.has(word)) return word
    const candidates = [...vocabulary].filter(term => oneEdit(word, term))
    return candidates.length === 1 ? candidates[0] : word
  })
}

const education = /\b(scuol[ae]|scolastic\w*|istruzione|studi\w*|laure\w*|universit\w*|ateneo|facolta|accademic\w*|economia aziendale|federico (ii|2)|formativo|frequentato|frequentat[ai]|diplom\w*|liceo|superiori|istituto tecnico)\b/
const degree = 'Francesco ha studiato Economia Aziendale all’Università degli Studi di Napoli Federico II dal 2005 al 2010, anno della laurea.'

// Sintesi del CV 2026. Le domande specifiche precedono quelle generali.
const topics: [RegExp, string][] = [
  [/\b(lingue?|inglese|italiano|b2)\b/, 'Francesco è madrelingua italiano e parla inglese a livello B2.'],
  [/\b(certific\w*|isipm|pmi|pat)\b/, 'Ha le certificazioni ISIPM-Base, PAT per HelpdeskAdvanced e KNIME Basic Proficiency. È socio PMI.'],
  [/\b(formazione|corsi?|pl 300|coursera)\b/, degree + ' Nel CV indica anche corsi di Data Analytics e Agile Project Management e la preparazione all’esame PL-300.'],
  [education, degree],
  [/\b(vive|vivi|abita|abiti|citta|residenza|sede|zona|localita|quarto|cap|codice postale|indirizzo|di dove|dove si trova|dove sei|proviene)\b/, 'Francesco vive a Quarto (NA), CAP 80010, in Campania.'],
  [/\b(ai act|ia|intelligenza artificiale|nis2|compliance|hitl)\b/, 'Ha introdotto verifiche umane e tracciabilità dei risultati nei progetti di intelligenza artificiale. Ha anche coordinato le attività di adeguamento alla NIS2.'],
  [/\b(sap|erp|magazzino|cedi)\b/, 'Ha analizzato i flussi di magazzino e dei centri di distribuzione, configurato SAP e seguito collaudo e avvio del sistema.'],
  [/\b(sql|power bi|knime|kpi|reporting|dati)\b/, 'Ha usato SQL per monitorare i livelli di servizio e i carichi di lavoro, Power BI e KNIME per analizzare costi logistici e anomalie di fatturazione.'],
  [/\b(programm\w*|linguaggi|python|javascript|react|sviluppo)\b/, 'Il CV indica Python, SQL, JavaScript, HTML e CSS, oltre a nozioni di React.'],
  [/\b(multiesse|controllo di gestione|e commerce|controller)\b/, 'In Multiesse ha automatizzato il reporting, riducendo i tempi da mesi a giorni, e avviato un e-commerce arrivato a 300 consegne al giorno.'],
  [/\b(progett\w*|portfolio|team|persone|ticketing|hda|helpdeskadvanced)\b/, 'Coordina 11 progetti ICT e 21 persone. Tra i progetti ha guidato la migrazione di HelpdeskAdvanced alla versione 11 e seguito l’introduzione di SAP in magazzino.'],
  [/\b(competen\w*|skill\w*|abilita|capacita|sa fare|specializz\w*|strumenti|tecnologi\w*|software|agile|scrum|metod\w*|business analysis)\b/, 'Si occupa di gestione progetti, analisi dei requisiti e controllo di gestione. Usa metodi predittivi, Agile e ibridi e strumenti come SAP, SQL, Power BI, Excel e KNIME.'],
  [/\b(esperienz\w*|carriera|percorso|lavorato|pasi|precedenti)\b/, 'Ha oltre 15 anni di esperienza. Dopo la direzione di filiale in PASI e il controllo di gestione in Multiesse, è entrato in Maurelli Group nel 2022 come Project Manager. Dal 2026 è Head of PMO.'],
  [/\b(chi e|chi sei|profilo|info|informazioni|presentati|parlami|raccontami|cv|curriculum|ruolo|pmo|maurelli|lavor[oai]|azienda|occup\w*|cosa fa|cosa fai)\b/, 'Francesco Lucignano è Head of PMO in Maurelli Group a Napoli da gennaio 2026. Ha oltre 15 anni di esperienza e coordina 11 progetti ICT e 21 persone.'],
]

const birth = { year: 1984, month: 10, day: 26 }
const italianDate = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome', year: 'numeric', month: 'numeric', day: 'numeric',
})

function ageOn(date: Date) {
  const [day, month, year] = italianDate.format(date).split('/').map(Number)
  const beforeBirthday = month < birth.month || (month === birth.month && day < birth.day)
  return year - birth.year - Number(beforeBirthday)
}

export function answer(question: string, today = new Date(), previous = ''): Answer {
  const q = normalize(question)
  if (/\b(scuol[ae]|scolastic\w*|superiori|liceo|diplom\w*|istituto tecnico)\b/.test(q)) {
    return { text: 'Il CV non indica la scuola superiore. ' + degree }
  }
  if (/^(e )?(dove|quando|in che anno|in quale anno|in cosa|in che cosa|per quanti anni)$/.test(q) &&
      education.test(normalize(previous))) return { text: degree }
  if (/\b(professione|mestiere|impiego|posizione lavorativa)\b/.test(q)) {
    return { text: 'Da gennaio 2026 Francesco è Head of PMO in Maurelli Group a Napoli.' }
  }
  if (/\b(contatt\w*|recapit\w*|e ?mail|posta|scriv\w*|telefon\w*|numero|cellulare|chiam\w*|linkedin|github|social|collabor\w*)\b/.test(q)) return contacts
  if (/\b(quanti anni|eta|anni ha|anni hai)\b/.test(q) &&
      !/\b(da quanti|esperienz\w*|carriera|lavor\w*|pmo|maurelli|settore|azienda)\b/.test(q)) {
    return { text: 'Francesco ha ' + ageOn(today) + ' anni.' }
  }
  if (/\b(quando (e |sei )?nato|data di nascita|compleanno)\b/.test(q)) {
    return { text: 'Francesco è nato il ' + birth.day + ' ottobre ' + birth.year + '.' }
  }
  const match = topics.find(([pattern]) => pattern.test(q))
  if (match) return { text: match[1] }
  if (/^(ciao|salve|buongiorno|buonasera|hey)$/.test(q)) return { text: 'Ciao! Cosa vuoi sapere su Francesco?' }
  return { text: 'Non ho una risposta precisa. Prova con “Che lingue parla?” oppure chiedi direttamente a Francesco.', links: [['Scrivi a Francesco', 'mailto:' + email]] }
}
