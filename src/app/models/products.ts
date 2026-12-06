export interface ProductsInfo {
    id: number;
    name: string;
    tagline: string;
    price?: number;
    description: string;
    imageURL: string;
    highlights: string[];
}