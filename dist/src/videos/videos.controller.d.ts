import { VideosService } from './videos.service';
import { CreateVideoDto, UpdateVideoDto } from '../common/dto';
export declare class VideosController {
    private service;
    constructor(service: VideosService);
    list(q?: string, category?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    categories(): Promise<string[]>;
    get(id: string): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    create(body: CreateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, body: UpdateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__VideoClient<{
        id: string;
        title: string;
        description: string;
        thumbnail: string;
        videoUrl: string | null;
        category: string;
        duration: number | null;
        views: number;
        author: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
