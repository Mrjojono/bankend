import { ProductBadge } from '@prisma/client';
export declare class CreateProductDto {
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    inStock?: boolean;
    stock?: number;
    prescription?: boolean;
    badge?: ProductBadge;
}
declare const UpdateProductDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateProductDto>>;
export declare class UpdateProductDto extends UpdateProductDto_base {
}
export {};
