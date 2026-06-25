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
            productId: string;
            productName: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            id: string;
            requestId: string;
        }[];
    } & {
        name: string;
        phone: string;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        id: string;
        createdAt: Date;
        userId: string | null;
    })[]>;
    get(id: string): import("@prisma/client").Prisma.Prisma__RequestClient<({
        items: {
            productId: string;
            productName: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            id: string;
            requestId: string;
        }[];
    } & {
        name: string;
        phone: string;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        id: string;
        createdAt: Date;
        userId: string | null;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    listMine(userId: string): Promise<({
        items: {
            productId: string;
            productName: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            id: string;
            requestId: string;
        }[];
    } & {
        name: string;
        phone: string;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        id: string;
        createdAt: Date;
        userId: string | null;
    })[]>;
    create(data: CreateRequestDto, userId?: string): import("@prisma/client").Prisma.Prisma__RequestClient<{
        items: {
            productId: string;
            productName: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            id: string;
            requestId: string;
        }[];
    } & {
        name: string;
        phone: string;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        id: string;
        createdAt: Date;
        userId: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    updateStatus(id: string, status: string): import("@prisma/client").Prisma.Prisma__RequestClient<{
        items: {
            productId: string;
            productName: string;
            qty: number;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
            id: string;
            requestId: string;
        }[];
    } & {
        name: string;
        phone: string;
        note: string | null;
        status: import("@prisma/client").$Enums.RequestStatus;
        id: string;
        createdAt: Date;
        userId: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
