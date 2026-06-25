import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { CreateRequestDto } from '../common/dto';
export declare class RequestsService {
    private prisma;
    private users;
    constructor(prisma: PrismaService, users: UsersService);
    list(params?: {
        status?: string;
        q?: string;
    }): import("@prisma/client").Prisma.PrismaPromise<({
        items: {
            id: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            productName: string;
            productId: string;
            requestId: string;
        }[];
    } & {
        id: string;
        name: string;
        phone: string;
        createdAt: Date;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        userId: string | null;
    })[]>;
    get(id: string): import("@prisma/client").Prisma.Prisma__RequestClient<({
        items: {
            id: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            productName: string;
            productId: string;
            requestId: string;
        }[];
    } & {
        id: string;
        name: string;
        phone: string;
        createdAt: Date;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        userId: string | null;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    listMine(userId: string): Promise<({
        items: {
            id: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            productName: string;
            productId: string;
            requestId: string;
        }[];
    } & {
        id: string;
        name: string;
        phone: string;
        createdAt: Date;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        userId: string | null;
    })[]>;
    create(data: CreateRequestDto, userId?: string): import("@prisma/client").Prisma.Prisma__RequestClient<{
        items: {
            id: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            productName: string;
            productId: string;
            requestId: string;
        }[];
    } & {
        id: string;
        name: string;
        phone: string;
        createdAt: Date;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        userId: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    updateStatus(id: string, status: string): import("@prisma/client").Prisma.Prisma__RequestClient<{
        items: {
            id: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            productName: string;
            productId: string;
            requestId: string;
        }[];
    } & {
        id: string;
        name: string;
        phone: string;
        createdAt: Date;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        userId: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
