export type CloudinaryUploadSignature = {
  timestamp: number;
  uploadPreset: string;
  cloudName: string;
};

export function getUnsignedUploadConfig(): CloudinaryUploadSignature {
  return {
    timestamp: Date.now(),
    uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? "",
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? ""
  };
}

export function buildCloudinaryUrl(publicId: string, width = 1200, height = 800) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    return "";
  }

  return `https://res.cloudinary.com/${cloudName}/image/upload/c_fill,w_${width},h_${height}/${publicId}`;
}
