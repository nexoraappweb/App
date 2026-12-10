import { useContent } from '../features/content'
export const useCatalog = () => useContent()[0].products
