import { ARTICLE_IMAGE_PLACEHOLDER } from '~/shared/helpers/constants'

/* подмена битого URL на заглушку */
export function useImageFallback(getImage: () => string) {
  const src = ref(getImage())

  watch(getImage, (value) => {
    src.value = value
  })

  function onError() {
    if (src.value !== ARTICLE_IMAGE_PLACEHOLDER) {
      src.value = ARTICLE_IMAGE_PLACEHOLDER
    }
  }
  
  return { src, onError }
}