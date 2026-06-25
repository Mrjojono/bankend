"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let VideosService = class VideosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(params) {
        const q = params?.q?.trim();
        const category = params?.category;
        return this.prisma.video.findMany({
            where: {
                AND: [
                    category && category !== 'Tous' ? { category } : {},
                    q
                        ? {
                            OR: [
                                { title: { contains: q, mode: 'insensitive' } },
                                { author: { contains: q, mode: 'insensitive' } },
                                { description: { contains: q, mode: 'insensitive' } },
                            ],
                        }
                        : {},
                ],
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    get(id) {
        return this.prisma.video.findUnique({ where: { id } });
    }
    create(data) {
        return this.prisma.video.create({
            data: {
                ...data,
                duration: data.duration ? Number(data.duration) : undefined,
            },
        });
    }
    update(id, data) {
        return this.prisma.video.update({
            where: { id },
            data: {
                ...data,
                duration: data.duration ? Number(data.duration) : undefined,
            },
        });
    }
    remove(id) {
        return this.prisma.video.delete({ where: { id } });
    }
    async categories() {
        const rows = await this.prisma.video.findMany({
            select: { category: true },
            distinct: ['category'],
            orderBy: { category: 'asc' },
        });
        return rows.map((r) => r.category);
    }
};
exports.VideosService = VideosService;
exports.VideosService = VideosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], VideosService);
//# sourceMappingURL=videos.service.js.map