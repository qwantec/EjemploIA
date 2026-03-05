/**
 * Composable para generar URLs de imágenes de gatitos
 * Usa el servicio cataas.com para obtener imágenes aleatorias
 */
export const useCatImages = () => {
  const baseUrl = 'https://cataas.com/cat'
  let imageCounter = 0
  
  /**
   * Genera una URL de imagen de gatito con dimensiones específicas
   */
  const getCatImage = (width = 300, height = 200, tag?: string): string => {
    let url = baseUrl
    if (tag) {
      url += `/${tag}`
    }
    imageCounter++
    return `${url}?width=${width}&height=${height}&id=${imageCounter}`
  }
  
  /**
   * Genera una URL de gatito con texto superpuesto
   */
  const getCatWithText = (text: string, width = 400, height = 300): string => {
    return `${baseUrl}/says/${encodeURIComponent(text)}?width=${width}&height=${height}&fontColor=white&fontSize=30`
  }
  
  /**
   * URLs predefinidas para cada sección del dashboard
   */
  const sectionImages = {
    llm: `${baseUrl}?width=400&height=250&id=llm`,
    agentes: `${baseUrl}?width=400&height=250&id=agentes`,
    contexto: `${baseUrl}?width=400&height=250&id=contexto`,
    prompting: `${baseUrl}?width=400&height=250&id=prompting`,
    rag: `${baseUrl}?width=400&height=250&id=rag`,
  }
  
  /**
   * Genera múltiples imágenes para una galería
   */
  const getCatGallery = (count: number, width = 300, height = 200): string[] => {
    return Array.from({ length: count }, (_, i) => 
      `${baseUrl}?width=${width}&height=${height}&id=gallery-${i}`
    )
  }
  
  return {
    baseUrl,
    getCatImage,
    getCatWithText,
    sectionImages,
    getCatGallery,
  }
}
