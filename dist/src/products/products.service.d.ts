import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, UpdateProductDto } from '../common/dto';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    list(params?: {
        q?: string;
        category?: string;
    }): import("@prisma/client").Prisma.PrismaPromise<{
        name: string;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    get(id: string): import("@prisma/client").Prisma.Prisma__ProductClient<{
        name: string;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    create(data: CreateProductDto): import("@prisma/client").Prisma.Prisma__ProductClient<{
        name: string;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, data: UpdateProductDto): import("@prisma/client").Prisma.Prisma__ProductClient<{
        name: string;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__ProductClient<{
        name: string;
        description: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        image: string;
        category: string;
        inStock: boolean;
        stock: number;
        prescription: boolean;
        badge: import("@prisma/client").$Enums.ProductBadge | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    categories(): Promise<string[]>;
}
