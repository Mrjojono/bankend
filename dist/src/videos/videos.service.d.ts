import { PrismaService } from '../prisma/prisma.service';
import { CreateVideoDto, UpdateVideoDto } from '../common/dto';
export declare class VideosService {
    private prisma;
    constructor(prisma: PrismaService);
    list(params?: {
        q?: string;
        category?: string;
    }): import("@prisma/client").Prisma.PrismaPromise<{
        description: string;
        category: string;
        title: string;
        thumbnail: string;
        videoUrl: string | null;
        duration: number | null;
        author: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        views: number;
    }[]>;
    get(id: string): import("@prisma/client").Prisma.Prisma__VideoClient<{
        description: string;
        category: string;
        title: string;
        thumbnail: string;
        videoUrl: string | null;
        duration: number | null;
        author: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        views: number;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    create(data: CreateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
        description: string;
        category: string;
        title: string;
        thumbnail: string;
        videoUrl: string | null;
        duration: number | null;
        author: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        views: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, data: UpdateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
        description: string;
        category: string;
        title: string;
        thumbnail: string;
        videoUrl: string | null;
        duration: number | null;
        author: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        views: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__VideoClient<{
        description: string;
        category: string;
        title: string;
        thumbnail: string;
        videoUrl: string | null;
        duration: number | null;
        author: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        views: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    categories(): Promise<string[]>;
}
