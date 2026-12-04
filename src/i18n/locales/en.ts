/**
 * Copy shared across modules (the language switch, shared labels), in English.
 * Copy used by one page or feature lives next to it in `<module>.i18n.ts`
 * (docs/CODE_STANDARS.md, section 6). Other locales are typed against `Texts`,
 * so a missing or extra key is a type error.
 */
export const en = {
  languageSwitch: {
    /** Describes the switch's "on" state (Spanish selected). */
    ariaLabel: 'Spanish',
  },
}

export type Texts = typeof en
