import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto } from '../common/dto';
export declare class ProductsController {
    private service;
    constructor(service: ProductsService);
    list(q?: string, category?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
    }[]>;
    categories(): Promise<string[]>;
    get(id: string): import("@prisma/client").Prisma.Prisma__ProductClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    create(body: CreateProductDto): import("@prisma/client").Prisma.Prisma__ProductClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, body: UpdateProductDto): import("@prisma/client").Prisma.Prisma__ProductClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__ProductClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
