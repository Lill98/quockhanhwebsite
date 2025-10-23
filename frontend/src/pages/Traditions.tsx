import { useEffect, useState } from 'react'
import axios from 'axios'

interface Tradition {
    id: number
    title: string
    description: string
    icon: string
}

const Traditions = () => {
    const [traditions, setTraditions] = useState<Tradition[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get('/api/traditions')
            .then(response => {
                setTraditions(response.data.traditions)
                setLoading(false)
            })
            .catch(error => {
                console.error('Error fetching traditions:', error)
                setLoading(false)
            })
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-4xl animate-spin">⏳</div>
            </div>
        )
    }

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">🎊 Truyền Thống</h1>
                    <p className="text-xl md:text-2xl opacity-90">
                        Các hoạt động và phong tục kỷ niệm Quốc khánh
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">
                        Các Hoạt Động Truyền Thống
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Mỗi năm, vào dịp Quốc khánh 2/9, cả nước tổ chức nhiều hoạt động ý nghĩa để kỷ niệm
                        ngày lịch sử trọng đại này.
                    </p>
                    <div className="w-24 h-1 bg-vietnam-red mx-auto rounded-full mt-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {traditions.map((tradition) => (
                        <div
                            key={tradition.id}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
                        >
                            <div className="bg-gradient-to-br from-vietnam-red to-red-700 text-white p-8 text-center">
                                <div className="text-7xl mb-2">{tradition.icon}</div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-3 text-gray-800">
                                    {tradition.title}
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    {tradition.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl p-8">
                        <h3 className="text-3xl font-bold mb-4">🎨 Trang Trí Đường Phố</h3>
                        <p className="text-lg leading-relaxed mb-4">
                            Các tuyến đường chính được trang hoàng bằng cờ đỏ sao vàng, băng rôn, áp phích, đèn led
                            với các khẩu hiệu yêu nước.
                        </p>
                        <p className="text-lg leading-relaxed">
                            Khung cảnh rực rỡ sắc màu tạo không khí lễ hội vui tươi, phấn khởi trên khắp cả nước.
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-2xl p-8">
                        <h3 className="text-3xl font-bold mb-4">🏫 Giáo Dục Truyền Thống</h3>
                        <p className="text-lg leading-relaxed mb-4">
                            Các trường học tổ chức các buổi sinh hoạt dưới cờ, kể chuyện lịch sử, thi tìm hiểu về
                            Ngày Quốc khánh.
                        </p>
                        <p className="text-lg leading-relaxed">
                            Giáo dục lòng yêu nước, ý thức trách nhiệm với Tổ quốc cho thế hệ trẻ.
                        </p>
                    </div>
                </div>

                {/* Festival Activities */}
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
                        🎪 Các Hoạt Động Lễ Hội
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-start space-x-4">
                            <div className="text-4xl">🎵</div>
                            <div>
                                <h4 className="text-xl font-bold mb-2 text-gray-800">Ca Nhạc Yêu Nước</h4>
                                <p className="text-gray-700">
                                    Các chương trình biểu diễn ca nhạc với những bài hát cách mạng, ca ngợi Tổ quốc,
                                    Đảng, Bác Hồ.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="text-4xl">📸</div>
                            <div>
                                <h4 className="text-xl font-bold mb-2 text-gray-800">Triển Lãm Ảnh</h4>
                                <p className="text-gray-700">
                                    Triển lãm ảnh, tư liệu lịch sử về cuộc đấu tranh giải phóng dân tộc và xây dựng
                                    đất nước.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="text-4xl">🏃</div>
                            <div>
                                <h4 className="text-xl font-bold mb-2 text-gray-800">Thể Thao Quần Chúng</h4>
                                <p className="text-gray-700">
                                    Tổ chức các giải thi đấu thể thao, tạo không khí vui tươi, lành mạnh trong dịp lễ.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="text-4xl">🍲</div>
                            <div>
                                <h4 className="text-xl font-bold mb-2 text-gray-800">Ẩm Thực Truyền Thống</h4>
                                <p className="text-gray-700">
                                    Các hội chợ, gian hàng giới thiệu ẩm thực đặc sản các vùng miền trên cả nước.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Traditions

