"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadsService = void 0;
const common_1 = require("@nestjs/common");
const cloudinary_1 = require("../cloudinary/cloudinary");
let UploadsService = class UploadsService {
    async uploadArticleImage(file) {
        if (!file)
            throw new common_1.BadRequestException('file is required');
        if (!file.mimetype?.startsWith('image/')) {
            throw new common_1.BadRequestException('Only image files are allowed');
        }
        if (file.size > 10 * 1024 * 1024) {
            throw new common_1.BadRequestException('Image must be less than 10MB');
        }
        const base64 = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
        const result = await cloudinary_1.cloudinary.uploader.upload(base64, {
            folder: 'pharma/articles',
            transformation: [
                { width: 1600, height: 900, crop: 'fill', gravity: 'center' },
                { quality: 'auto:good', fetch_format: 'auto' },
            ],
        });
        return { url: result.secure_url };
    }
    async uploadVideo(file) {
        if (!file)
            throw new common_1.BadRequestException('file is required');
        if (!file.mimetype?.startsWith('video/')) {
            throw new common_1.BadRequestException('Only video files are allowed');
        }
        if (file.size > 200 * 1024 * 1024) {
            throw new common_1.BadRequestException('Video must be less than 200MB');
        }
        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary_1.cloudinary.uploader.upload_stream({
                folder: 'pharma/videos',
                resource_type: 'video',
            }, (error, uploadResult) => {
                if (error || !uploadResult) {
                    reject(error || new Error('upload failed'));
                    return;
                }
                resolve(uploadResult);
            });
            stream.end(file.buffer);
        });
        return { url: result.secure_url };
    }
};
exports.UploadsService = UploadsService;
exports.UploadsService = UploadsService = __decorate([
    (0, common_1.Injectable)()
], UploadsService);
//# sourceMappingURL=uploads.service.js.map