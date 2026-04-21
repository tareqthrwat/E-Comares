import axios from 'axios'

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 12000,
})

export const productApi = {
  async getProducts() {
    const { data } = await api.get('/products')
    return data
  },
  async getProductById(productId) {
    const { data } = await api.get(`/products/${productId}`)
    return data
  },
  async getCategories() {
    const { data } = await api.get('/products/categories')
    return data
  },
}

export default api
