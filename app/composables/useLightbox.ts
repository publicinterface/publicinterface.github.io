export interface LightboxImage {
  src: string
  alt: string
}

export function useLightbox() {
  const current = useState<LightboxImage | null>('lightbox', () => null)
  return {
    current,
    open: (img: LightboxImage) => { current.value = img },
    close: () => { current.value = null },
  }
}
