export interface FeatureItem {
  title: string
  description: string
  icon?: string
  image?: string
}

export interface ComparisonFeature {
  name: string
  foodchow: boolean
  partner: boolean
  together: boolean
}

export interface ComparisonCard {
  title: string
  color: "red" | "teal" | "green" | "blue"
  description: string
  points: string[]
  footer: string
}

export interface PageData {
  slug: string

  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string[]
  }

  hero: {
    pageTitle: string
    breadcrumbLabel: string
  }

second?: {
  title: string
  subtitle?: string
  description?: string
  partnerName?: string
  partnerUrl?: string
  image1?: string
  image1Alt?: string
  image2?: string
  image2Alt?: string
  extra?: string
  crossIcon?: true
}

third?: {
  title: string
  description: string
  points: string
  footer?: string
  bestForTitle?: string
  bestForPoints?: string
  image?: string
  imageAlt?: string
}


forth?: {
  title: string
  description: string
  points: string
  footer?: string
  bestForTitle?: string
  bestForPoints?: string
  image: string
  imageAlt?: string
}


fifth?: {
  bg?: string
  variant?: "table" | "cards"
  title: string
  subtitle?: string
  description?: string
  secondTitle?: string
  partnerLabel?: string
  features?: {
    name: string
    foodchow: boolean
    partner: boolean
    together?: boolean
  }[]
  leftCard?: {
    title: string
    description: string
    points: string[]
    footer: string
  }
  rightCard?: {
    title: string
    description: string
    points: string[]
    footer: string
  }
  bottomTitle?: string
  bottomText1?: string
  bottomText2?: string
}

sixth?: {
  bg?: string
  title: string
  subtitle?: string
  buttonText?: string
  variant?: string 
  features: {
    title: string
    description: string
    icon: string
  }[]
}

seventh?: {
  title: string
  bg?: string
  logo?: string
  variant?: string
  description?: string
  footer?: string
  features: {
    title: string
    description: string
    icon: string
  }[]
}


eighth?: {
    type: "cards" | "textImage" | "twoCards" | "comparison"
    partnerLabel?: string
    bg?: string

    logo?: string

    title: string
    subtitle?: string
    secondTitle?: string
    description?: string
    subDescription?: string

    points?: string
    extra?: string[]

    footer?: string

    image?: string

    features?: {
      title: string
      description: string
      image: string
      foodchow?: boolean
      partner?: boolean
    }[]
  }

  ninth?: {
  type: "petpooja" | "vyapar" | "ezo" | "posist" | "limetray";

  images?: {
    background?: string;
    overlay?: string;
    design?: string;
    growth?: string;
    liveDemo?: string;
  };

  features?: {
    name?: string;
    foodchow?: boolean;
    vyapar?: boolean;

    title?: string;
    description?: string;
    image?: string;
  }[];
};
}


export interface PageData {

  tenth?: {
    bg?: string
    title: string
    subtitle?: string
    columns: 3 | 4

    features: {
      title: string
      description: string
      image: string
    }[]
  }
}


export interface PageData {

  eleventh?: {
    variant?: string
    title: string
    subtitle?: string
    bg?: string

    prosTitle: string
    consTitle: string

    pros: string[]
    cons: string[]
    description?: string   
    points?: string        
    footer?: string       
    image?: string        
    imageAlt?: string      
  }

}


export interface PageData {

  twelve?: {
    title?: string
    bg?: string
    prosTitle: string
    pros: string[]
    consTitle: string
    cons: string[]
  }
}

export interface PageData {

thirteen?: {
  variant: string
  bg?: string
  title: string
  images?: string[]

  intro1?: string
  intro2?: string

  highlight: string

  leftTitle: string
  leftPoints: string[]
  leftFooter: string

  rightTitle: string
  rightPoints: string[]
  rightFooter: string
   prosTitle?: string      
  pros?: string[]         
  consTitle?: string      
  cons?: string[]
}
}

export interface PageData {

fourteen?: {
  faqs: {
    question: string
    answer: string
  }[]
}
}


export interface PageData {

fifteen?: {
  bg?: string
  title: string

  intro?: string
  text?: string

  points?: string[]

  highlight?: string
  footer?: string

  buttonText: string
  buttonLink: string
}
}

export interface PageData {
sixteen?: {
  title: string
  subtitle?: string
  description?: string

  leftTitle: string
  leftPoints: string[]
  leftFooter?: string

  rightTitle: string
  rightPoints: string[]
  rightFooter?: string

  footer?: string
}
}