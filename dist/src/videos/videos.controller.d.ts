import { VideosService } from './videos.service';
import { CreateVideoDto, UpdateVideoDto } from '../common/dto';
export declare class VideosController {
    private service;
    constructor(service: VideosService);
    list(q?: string, category?: string): import("@prisma/client").Prisma.PrismaPromise<{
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
    categories(): Promise<string[]>;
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
    create(body: CreateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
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
    update(id: string, body: UpdateVideoDto): import("@prisma/client").Prisma.Prisma__VideoClient<{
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
}
