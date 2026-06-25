import { RequestsService } from './requests.service';
import type { RequestWithUser } from '../auth/auth.types';
import { CreateRequestDto, UpdateRequestStatusDto } from '../common/dto';
export declare class RequestsController {
    private service;
    constructor(service: RequestsService);
    list(status?: string, q?: string): import("@prisma/client").Prisma.PrismaPromise<({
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
    listMine(req: RequestWithUser): Promise<({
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
    create(req: RequestWithUser, body: CreateRequestDto): import("@prisma/client").Prisma.Prisma__RequestClient<{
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
    updateStatus(id: string, body: UpdateRequestStatusDto): import("@prisma/client").Prisma.Prisma__RequestClient<{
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
