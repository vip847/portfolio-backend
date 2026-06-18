import { Injectable, BadRequestException } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';

// Define the Cloudinary response type locally
interface CloudinaryResponse {
  secure_url: string;
  public_id: string;
  [key: string]: unknown;
}

@Injectable()
export class CloudinaryService {
  async uploadFile(file: Express.Multer.File): Promise<CloudinaryResponse> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'portfolio', resource_type: 'auto' }, // 'auto' allows PDFs as well as Images
        (error, result) => {
          if (error)
            return reject(
              new Error(error.message || 'Cloudinary upload failed'),
            );
          if (result) return resolve(result);
          reject(new Error('Unknown Cloudinary Error'));
        },
      );

      // End the stream with the file buffer directly
      uploadStream.end(file.buffer);
    });
  }

  // Helper method to delete old images when replacing them
  async deleteFile(
    publicId: string,
    resourceType: 'image' | 'raw' | 'video' = 'image',
  ) {
    try {
      await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType,
      });
    } catch (error) {
      console.error(
        `Failed to delete Cloudinary asset: ${publicId} - ${error}`,
      );
    }
  }
}
