// Shared by the town models, their roof fittings and the development picker.
export const addresses = [
 ['research',-36,-40],['operations',-12,-40],['warehouse',12,-40],['merchant',36,-40],
 ['processing',-36,-20],['tasks',-12,-20],['orders',12,-20],['refining',36,-20],
 ['livestock',-36,20],['field',-12,20],['fish',12,20],['mine',36,20],
 ['commerce',-36,-76],['entertainment',-12,-76],['house',12,-76],['construction',36,-76]
] as const

export type TownSite=typeof addresses[number][0]
