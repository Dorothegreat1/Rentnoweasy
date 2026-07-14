export function getPropertyImage(images: unknown): string {
    if (Array.isArray(images)) {
      const firstImage = images.find(
        (image): image is string =>
          typeof image === "string" && image.trim().length > 0,
      );
  
      return firstImage || "/images/property-placeholder.jpg";
    }
  
    if (typeof images === "string") {
      const trimmedImages = images.trim();
  
      if (!trimmedImages) {
        return "/images/property-placeholder.jpg";
      }
  
      try {
        const parsedImages = JSON.parse(trimmedImages);
  
        if (Array.isArray(parsedImages)) {
          const firstImage = parsedImages.find(
            (image): image is string =>
              typeof image === "string" && image.trim().length > 0,
          );
  
          return firstImage || "/images/property-placeholder.jpg";
        }
      } catch {
        return trimmedImages;
      }
    }
  
    return "/images/property-placeholder.jpg";
  }