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
exports.ArticlesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ArticlesService = class ArticlesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(params) {
        const q = params?.q?.trim();
        const category = params?.category;
        return this.prisma.article.findMany({
            where: {
                AND: [
                    category && category !== 'Tous' ? { category } : {},
                    q
                        ? {
                            OR: [
                                { title: { contains: q, mode: 'insensitive' } },
                                { excerpt: { contains: q, mode: 'insensitive' } },
                            ],
                        }
                        : {},
                ],
            },
            orderBy: { publishedAt: 'desc' },
        });
    }
    get(id) {
        return this.prisma.article.findUnique({ where: { id } });
    }
    create(data) {
        if (!data.publishedAt)
            throw new common_1.BadRequestException('publishedAt is required');
        if (!data.image)
            throw new common_1.BadRequestException('image is required');
        return this.prisma.article.create({
            data: {
                ...data,
                publishedAt: new Date(data.publishedAt),
                content: data.content || '',
            },
        });
    }
    update(id, data) {
        const { publishedAt, ...rest } = data;
        return this.prisma.article.update({
            where: { id },
            data: {
                ...rest,
                ...(publishedAt ? { publishedAt: new Date(publishedAt) } : {}),
            },
        });
    }
    remove(id) {
        return this.prisma.article.delete({ where: { id } });
    }
    async categories() {
        const rows = await this.prisma.article.findMany({
            select: { category: true },
            distinct: ['category'],
            orderBy: { category: 'asc' },
        });
        return rows.map((r) => r.category);
    }
};
exports.ArticlesService = ArticlesService;
exports.ArticlesService = ArticlesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ArticlesService);
//# sourceMappingURL=articles.service.js.map