import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answer } from '../src/components/profileAnswers.ts'

const today = new Date('2026-12-12')
for (const [question, expected] of [
  ['Che Scuola ha frequentato?', /non indica la scuola superiore.*Federico II/],
  ['Quale liceo ha fatto?', /non indica la scuola superiore/],
  ['Che titolo di studio ha?', /Economia Aziendale/],
  ['Che facoltà ha scelto?', /Federico II/],
  ['Quale università ha frequentato?', /2005 al 2010/],
  ['Dove ha studiato?', /Napoli/],
  ['Quale scuoola ha fatto?', /Federico II/],
  ['Quale univeristà?', /Federico II/],
  ['Che competnze ha?', /SAP/],
  ['Come posso contattarlo?', /scrivere/],
  ['Qual è la sua professione?', /Head of PMO/],
  ['Quanti anni di esperienza ha?', /15 anni/],
  ['Che età ha Francesco?', /42 anni/],
  ['Che lingue parla?', /B2/],
  ['Qual è il suo piatto preferito?', /Non ho una risposta/],
]) {
  test(question, () => assert.match(answer(question, today).text, expected))
}

test('Usa il contesto degli studi solo se pertinente', () => {
  assert.match(answer('E in che anno?', today, 'Che scuola ha frequentato?').text, /2010/)
  assert.match(answer('E in che anno?', today, 'Contatti').text, /Non ho una risposta/)
})
