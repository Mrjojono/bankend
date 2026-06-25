export declare class CreateVideoDto {
    title: string;
    description: string;
    thumbnail: string;
    videoUrl?: string;
    category: string;
    duration?: number;
    author: string;
}
export declare class UpdateVideoDto {
    title?: string;
    description?: string;
    thumbnail?: string;
    videoUrl?: string;
    category?: string;
    duration?: number;
    author?: string;
}
