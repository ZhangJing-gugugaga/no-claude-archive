type Choices = { base: string; selectedIds: string[]; noAiGlobal: boolean }
export function normalizeConfig(input: Choices): Choices
export function buildEquation(config: Choices): string
export function buildShareUrl(config: Choices): string
export function generateLicense(config: Choices): string
