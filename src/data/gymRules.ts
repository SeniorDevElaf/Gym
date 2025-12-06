export interface GymRule {
  id: number
  icon: string
  title: string
  description: string
}

export const gymRules: GymRule[] = [
  { id: 1, icon: '🎂', title: 'Åldersgräns', description: 'Åldersgräns för att vistas på gymmet är 16 år' },
  { id: 2, icon: '💳', title: 'Personligt kort', description: 'Gymkorten är personliga och får endast användas av registrerad medlem' },
  { id: 3, icon: '📱', title: 'Blippa medlemskort', description: 'Var och en blippar sitt personliga medlemskort innan varje träningspass' },
  { id: 4, icon: '🤝', title: 'Gäster', description: 'Det är förbjudet att släppa in någon annan. Vill någon besöka eller provträna på gymmet så måste man kontakta ägare och komma överens om lämpunkt' },
  { id: 5, icon: '🔊', title: 'Respektera andra', description: 'Håll en god ton och rimlig ljudnivå och undvik att störa andra medlemmar' },
  { id: 6, icon: '👕', title: 'Träningskläder', description: 'Använd gärna svettförstärkande medel men städa upp efter dig' },
  { id: 7, icon: '👟', title: 'Inomhusskor', description: 'Ytterskor är inte tillåtet inne i gymlokalen. Ta av skorna vid markerad skogräns' },
  { id: 8, icon: '👚', title: 'Klädsel', description: 'Använd innerskor och träningskläder när du tränar, det är inte tillåtet att träna i bar överkropp eller barfota' },
  { id: 9, icon: '🏋️', title: 'Utrustning', description: 'Använd maskiner och redskap varsamt. Kasta, droppa och släpp inte vikterna när du är klar' },
  { id: 10, icon: '🧹', title: 'Städa efter dig', description: 'Plocka av och häng tillbaka vikter och redskap efter dig' },
  { id: 11, icon: '🧴', title: 'Torka av', description: 'Sprita och rengör alla redskap efter användning' },
  { id: 12, icon: '🗑️', title: 'Sopor', description: 'Papper och andra sopor kastas i soptunnor som är utplacerade i lokalen. Pant läggs i tunna avsedd för detta' },
  { id: 13, icon: '🚫', title: 'Ytterdörrar', description: 'Ytterdörrar får ej ställas upp' },
  { id: 14, icon: '⚠️', title: 'Träning på egen risk', description: 'All träning sker på egen risk' },
]

export const ruleConsequences = 'Bryter man mot ordningsreglerna så riskerar man att få sitt gymkort spärrat. Man får en varning, följs inte reglerna därefter så spärras kortet'
