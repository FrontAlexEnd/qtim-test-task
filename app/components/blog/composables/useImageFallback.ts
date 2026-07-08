import { ARTICLE_IMAGE_PLACEHOLDER } from '~/shared/helpers/constants'

/* подмена битого URL на заглушку */
export function useImageFallback(source: MaybeRefOrGetter<string>) {
  const src = ref(toValue(source))

  watch(() => toValue(source), (value) => {
    src.value = value
  })

  function onError() {
    if (src.value !== ARTICLE_IMAGE_PLACEHOLDER) {
      src.value = ARTICLE_IMAGE_PLACEHOLDER
    }
  }

  return { src, onError }
}
