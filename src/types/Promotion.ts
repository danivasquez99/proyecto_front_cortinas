// src/types/Promotion.ts

export interface Promotion {
    idPromotion?: number;
    title: string;
    discount: number;
    startDate: string;
    endDate: string;
    imageUrl?: string;
    creationDate: string;
}

export interface PromotionFormData {
    title: string;
    discount: number;
    startDate: string;
    endDate: string;
}

export interface PromotionWithImageRequest {
    promotionData: PromotionFormData;
    imageFile: File;
}