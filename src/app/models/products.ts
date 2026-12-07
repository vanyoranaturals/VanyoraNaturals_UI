export interface ProductsInfo {
    id: number;
    name: string;
    tagline: string;
    price?: number;
    discount?: number;
    stock?: boolean;
    description: string;
    imageURL: string;
    imges?: string[];
    highlights: string[];
}