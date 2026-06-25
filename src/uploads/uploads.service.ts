import { BadRequestException, Injectable } from '@nestjs/common';
import { cloudinary } from '../cloudinary/cloudinary';

@Injectable()
export class UploadsService {
  async uploadArticleImage(file: Express.Multer.File) {
    if (!file) throw new BadRequestException('file is required');
    if (!file.mimetype?.startsWith('image/')) {
      throw new BadRequestException('Only image files are allowed');
    }
    if (file.size > 10 * 1024 * 1024) {
      throw new BadRequestException('Image must be less than 10MB');
    }

    const base64 = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;

    const result = await cloudinary.uploader.upload(base64, {
      folder: 'pharma/articles',
      transformation: [
        { width: 1600, height: 900, crop: 'fill', gravity: 'center' },
        { quality: 'auto:good', fetch_format: 'auto' },
      ],
    });

    return { url: result.secure_url };
  }

  async uploadVideo(file: Express.Multer.File) {
    if (!file) throw new BadRequestException('file is required');
    if (!file.mimetype?.startsWith('video/')) {
      throw new BadRequestException('Only video files are allowed');
    }
    if (file.size > 200 * 1024 * 1024) {
      throw new BadRequestException('Video must be less than 200MB');
    }

    const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: 'pharma/videos',
          resource_type: 'video',
        },
        (error, uploadResult) => {
          if (error || !uploadResult) {
            reject(error || new Error('upload failed'));
            return;
          }
          resolve(uploadResult as { secure_url: string });
        },
      );

      stream.end(file.buffer);
    });

    return { url: result.secure_url };
  }
}
