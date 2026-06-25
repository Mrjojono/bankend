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
exports.RequestsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const users_service_1 = require("../users/users.service");
let RequestsService = class RequestsService {
    prisma;
    users;
    constructor(prisma, users) {
        this.prisma = prisma;
        this.users = users;
    }
    list(params) {
        const q = params?.q?.trim();
        const status = params?.status;
        return this.prisma.request.findMany({
            where: {
                AND: [
                    status && status !== 'Tous'
                        ? { status: status }
                        : {},
                    q
                        ? {
                            OR: [
                                { name: { contains: q, mode: 'insensitive' } },
                                { phone: { contains: q, mode: 'insensitive' } },
                            ],
                        }
                        : {},
                ],
            },
            include: { items: true },
            orderBy: { createdAt: 'desc' },
        });
    }
    get(id) {
        return this.prisma.request.findUnique({
            where: { id },
            include: { items: true },
        });
    }
    async listMine(userId) {
        const user = await this.users.get(userId);
        if (!user?.phone)
            return [];
        return this.prisma.request.findMany({
            where: {
                OR: [
                    { userId },
                    {
                        phone: {
                            equals: user.phone.trim(),
                            mode: 'insensitive',
                        },
                    },
                ],
            },
            include: { items: true },
            orderBy: { createdAt: 'desc' },
        });
    }
    create(data, userId) {
        const name = data.name?.trim();
        const phone = data.phone?.trim();
        if (!name)
            throw new common_1.BadRequestException('name is required');
        if (!phone)
            throw new common_1.BadRequestException('phone is required');
        if (!Array.isArray(data.items) || data.items.length === 0) {
            throw new common_1.BadRequestException('items are required');
        }
        const items = data.items.map((it) => {
            const productId = String(it.productId).trim();
            const productName = String(it.productName).trim();
            const qty = Number(it.qty);
            const unitPrice = it.unitPrice;
            if (!productId || !productName || qty <= 0 || unitPrice < 0) {
                throw new common_1.BadRequestException('invalid item payload');
            }
            return { productId, productName, qty, unitPrice };
        });
        return this.prisma.request.create({
            data: {
                name,
                phone,
                note: data.note?.trim() || undefined,
                ...(userId ? { user: { connect: { id: userId } } } : {}),
                items: {
                    create: items,
                },
            },
            include: { items: true },
        });
    }
    updateStatus(id, status) {
        return this.prisma.request.update({
            where: { id },
            data: { status: status },
            include: { items: true },
        });
    }
};
exports.RequestsService = RequestsService;
exports.RequestsService = RequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        users_service_1.UsersService])
], RequestsService);
//# sourceMappingURL=requests.service.js.map