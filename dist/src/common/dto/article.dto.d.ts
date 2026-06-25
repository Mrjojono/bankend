export declare class CreateArticleDto {
    slug: string;
    category: string;
    title: string;
    excerpt: string;
    image: string;
    publishedAt: string;
    readingTime: number;
    tags?: string[];
    authorName: string;
    authorRole: string;
    authorAvatar?: string;
    content?: any;
}
declare const UpdateArticleDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateArticleDto>>;
export declare class UpdateArticleDto extends UpdateArticleDto_base {
}
export {};
