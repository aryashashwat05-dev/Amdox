/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

/**
 * Collection ID: cryptocurrencies
 * Interface for Cryptocurrencies
 */
export interface Cryptocurrencies {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  name?: string;
  /** @wixFieldType text */
  symbol?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  logo?: string;
  /** @wixFieldType number */
  currentPrice?: number;
  /** @wixFieldType number */
  marketCap?: number;
  /** @wixFieldType number */
  volume24h?: number;
  /** @wixFieldType text */
  description?: string;
  /** @wixFieldType url */
  historicalDataUrl?: string;
  /** @wixFieldType number */
  marketRank?: number;
  /** @wixFieldType url */
  websiteUrl?: string;
}


/**
 * Collection ID: marketinsights
 * Interface for MarketInsights
 */
export interface MarketInsights {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  reportTitle?: string;
  /** @wixFieldType date */
  reportDate?: Date | string;
  /** @wixFieldType text */
  summary?: string;
  /** @wixFieldType text */
  keyIndicators?: string;
  /** @wixFieldType text */
  analyst?: string;
  /** @wixFieldType number */
  confidenceScore?: number;
  /** @wixFieldType url */
  visualizationUrl?: string;
}
