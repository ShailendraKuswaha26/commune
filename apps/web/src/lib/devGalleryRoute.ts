export function getDevGalleryRoute(isDevelopment: boolean) {
  return isDevelopment ? { path: "/dev/gallery" } : null;
}
