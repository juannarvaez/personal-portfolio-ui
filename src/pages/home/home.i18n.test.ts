import { homeTexts } from './home.i18n'

describe('homeTexts', () => {
  it('pluralizes the decision count in both languages', () => {
    const { en, es } = homeTexts
    expect(en.sections.decisionLog.body(1)).toBe('1 decision')
    expect(en.sections.decisionLog.body(4)).toBe('4 decisions')
    expect(es.sections.decisionLog.body(1)).toBe('1 decisión')
    expect(es.sections.decisionLog.body(4)).toBe('4 decisiones')
  })

  it('names the email link with the address', () => {
    expect(homeTexts.en.contact.emailLabel('a@b.co')).toBe('Send an email to a@b.co')
    expect(homeTexts.es.contact.emailLabel('a@b.co')).toBe('Enviar un correo a a@b.co')
  })
})
