export type ServiceLink = { name: string; to: string }
export type CaseStudy = {
  slug: string
  placeholder: boolean
  title: string
  description: string
  client: string
  industry: string
  service: ServiceLink
  challenge: string
  solution: string
  results: string[]
  quote?: { text: string; author: string; role: string }
}
export type InsightArticle = {
  slug: string
  placeholder: boolean
  title: string
  description: string
  category: string
  readingTime: string
  relatedService?: ServiceLink
  sections: { heading: string; paragraphs: string[] }[]
}
export declare const caseStudies: CaseStudy[]
export declare const insightArticles: InsightArticle[]
export declare const publishedCaseStudies: CaseStudy[]
export declare const publishedInsightArticles: InsightArticle[]
export declare function publishedContentRoutes(): string[]
export declare const contentPrerenderRoutes: string[]
