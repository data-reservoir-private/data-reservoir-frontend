export type IChasmResponse = {
  'ingredient': {
    id: string,
    name: string,
    image: string,
    rarity: number,
    description: string,
    descriptionAlt: string,
  },
  'ingredient-complete': IChasmResponse['ingredient'] & {
    usage: {
      id: string,
      name: string,
      image: string,
      quantity: number,
      rarity: number
    }[]
  },
  'cooking': {
    id: string,
    name: string,
    image: string,
    rarity: number,
    category: string,
    version: string | null,
    specialty: {
      name: string,
      image: string,
      description: string,
      effect: string,
      version: string,
    }
  },
  'cooking-complete': IChasmResponse['cooking'] & {
    quality: {
      quality: number,
      effect: string,
      description: string
    }[],
    recipe: {
      id: string,
      name: string,
      image: string,
      quantity: number
    }[]
  }
}