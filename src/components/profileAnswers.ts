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

// Sintesi del CV 2026. Le domande specifiche precedono quelle generali.
const topics: [RegExp, string][] = [
  [/\b(lingue?|inglese|italiano|b2)\b/, 'Francesco è madrelingua italiano e parla inglese a livello B2.'],
  [/\b(certific\w*|isipm|pmi|pat)\b/, 'Ha le certificazioni ISIPM-Base, PAT per HelpdeskAdvanced e KNIME Basic Proficiency. È socio PMI.'],
  [/\b(formazione|stud\w*|laure\w*|universita|corsi|pl 300)\b/, 'Si è laureato in Economia Aziendale alla Federico II di Napoli nel 2010. Nel CV indica anche corsi di Data Analytics e Agile Project Management e la preparazione all’esame PL-300.'],
  [/\b(vive|vivi|abita|abiti|citta|residenza|sede|zona|localita|brusciano|di dove|dove si trova|dove sei|proviene)\b/, 'Francesco vive a Brusciano, in provincia di Napoli, in Campania.'],
  [/\b(ai act|ia|intelligenza artificiale|nis2|compliance|hitl)\b/, 'Ha introdotto verifiche umane e tracciabilità dei risultati nei progetti di intelligenza artificiale. Ha anche coordinato le attività di adeguamento alla NIS2.'],
  [/\b(sap|erp|magazzino|cedi)\b/, 'Ha analizzato i flussi di magazzino e dei centri di distribuzione, configurato SAP e seguito collaudo e avvio del sistema.'],
  [/\b(sql|power bi|knime|kpi|reporting|dati)\b/, 'Ha usato SQL per monitorare i livelli di servizio e i carichi di lavoro, Power BI e KNIME per analizzare costi logistici e anomalie di fatturazione.'],
  [/\b(programm\w*|linguaggi|python|javascript|react|sviluppo)\b/, 'Il CV indica Python, SQL, JavaScript, HTML e CSS, oltre a nozioni di React.'],
  [/\b(multiesse|controllo di gestione|e commerce|controller)\b/, 'In Multiesse ha automatizzato il reporting, riducendo i tempi da mesi a giorni, e avviato un e-commerce arrivato a 300 consegne al giorno.'],
  [/\b(progett\w*|portfolio|team|persone|ticketing|hda|helpdeskadvanced)\b/, 'Coordina 11 progetti ICT e 21 persone. Tra i progetti ha guidato la migrazione di HelpdeskAdvanced alla versione 11 e seguito l’introduzione di SAP in magazzino.'],
  [/\b(competen\w*|skill\w*|strumenti|tecnologi\w*|software|agile|scrum|metod\w*|business analysis)\b/, 'Si occupa di gestione progetti, analisi dei requisiti e controllo di gestione. Usa metodi predittivi, Agile e ibridi e strumenti come SAP, SQL, Power BI, Excel e KNIME.'],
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

export function answer(question: string, today = new Date()): Answer {
  const q = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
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
