import React, { useState, useEffect } from 'react'
import api from '../services/api'

const Products = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        imageUrl: ''
    })

    const fetchProducts = async () => {
        setLoading(true)
        setError(null)

        try {
            const res = await api.get('/products')
            setProducts(res.data.data || [])
        } catch (err) {
            console.error(err)
            setError('ไม่สามารถดึงข้อมูลสินค้าได้')
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await api.post('/products', {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock)
            })

            setFormData({
                name: '',
                description: '',
                price: '',
                stock: '',
                category: '',
                imageUrl: ''
            })

            fetchProducts()
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">จัดการสินค้า</h1>

                <form onSubmit={handleSubmit}>
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="ชื่อสินค้า"required />

                    <input name="description" value={formData.description} onChange={handleChange} placeholder="รายละเอียดสินค้า" />

                    <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="ราคา"required />

                    <input type="number" name="stock" value={formData.stock} onChange={handleChange} placeholder="จำนวนคงเหลือ"required />

                    <input name="category" value={formData.category} onChange={handleChange} placeholder="หมวดหมู่"required />

                    <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="Image URL"required />

                    <button type="submit">เพิ่มสินค้า</button>
                </form>

                {loading && <p>Loading...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {!loading && !error && (
                    <table className="min-w-full border">
                        <thead>
                            <tr>
                                <th className="border px-2 py-2">ID</th>
                                <th className="border px-2 py-2">ชื่อ</th>
                                <th className="border px-2 py-2">ราคา</th>
                                <th className="border px-2 py-2">คงเหลือ</th>
                                <th className="border px-2 py-2">หมวด</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length > 0 ? (
                                products.map(p => (
                                    <tr key={p.id}>
                                        <td className="border px-2 py-2">{p.id}</td>
                                        <td className="border px-2 py-2">{p.name}</td>
                                        <td className="border px-2 py-2">{p.price}</td>
                                        <td className="border px-2 py-2">{p.stock}</td>
                                        <td className="border px-2 py-2">{p.category}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="text-center py-4">
                                        ไม่พบข้อมูลสินค้า
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default Products