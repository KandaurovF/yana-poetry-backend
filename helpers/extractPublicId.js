// Функция для извлечения public_id из URL Cloudinary

const extractPublicId = (url) => {
  const parts = url.split("/");
  const publicIdWithExtension = parts[parts.length - 1];
  const publicId = publicIdWithExtension.split(".")[0];
  return parts.slice(-2, -1) + "/" + publicId; // Возвращаем "папка/название"
};

export default extractPublicId;
