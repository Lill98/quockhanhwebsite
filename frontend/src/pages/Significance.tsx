import { useEffect, useState } from 'react'
import axios from 'axios'

interface Section {
    heading: string
    content: string
    icon: string
}

interface SignificanceData {
    title: string
    sections: Section[]
}

const Significance = () => {
    const [data, setData] = useState<SignificanceData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get('/api/significance')
            .then(response => {
                setData(response.data.content)
                setLoading(false)
            })
            .catch(error => {
                console.error('Error fetching significance:', error)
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
            <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">💡 Ý Nghĩa</h1>
                    <p className="text-xl md:text-2xl opacity-90">
                        Giá trị và ý nghĩa sâu sắc của Ngày Quốc khánh 2/9
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">
                        {data?.title}
                    </h2>
                    <div className="w-24 h-1 bg-vietnam-red mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {data?.sections.map((section, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2"
                        >
                            <div className="text-6xl mb-4">{section.icon}</div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-800">
                                {section.heading}
                            </h3>
                            <p className="text-gray-700 leading-relaxed text-lg">
                                {section.content}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Values Section */}
                <div className="bg-gradient-to-br from-vietnam-red to-red-700 text-white rounded-2xl p-8 md:p-12 mb-12">
                    <h2 className="text-3xl font-bold mb-6 text-center">🌟 Giá Trị Cốt Lõi</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="text-5xl mb-3">🏆</div>
                            <h4 className="text-xl font-bold mb-2">Độc Lập</h4>
                            <p className="opacity-90">Quyền tự chủ và tự quyết của dân tộc</p>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl mb-3">🕊️</div>
                            <h4 className="text-xl font-bold mb-2">Tự Do</h4>
                            <p className="opacity-90">Khát vọng sống trong hòa bình, tự do</p>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl mb-3">😊</div>
                            <h4 className="text-xl font-bold mb-2">Hạnh Phúc</h4>
                            <p className="opacity-90">Quyền mưu cầu hạnh phúc của mọi người</p>
                        </div>
                    </div>
                </div>

                {/* Impact Today */}
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    <h2 className="text-3xl font-bold mb-6 text-gray-800">
                        🚀 Ý Nghĩa Trong Thời Đại Ngày Nay
                    </h2>
                    <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                        <p>
                            Trong bối cảnh toàn cầu hóa và hội nhập quốc tế sâu rộng, Ngày Quốc khánh 2/9 càng thể hiện
                            rõ nét hơn ý nghĩa và giá trị của nó:
                        </p>
                        <ul className="list-disc list-inside space-y-3 ml-4">
                            <li>
                                <strong>Nền tảng phát triển:</strong> Độc lập là điều kiện tiên quyết để đất nước phát triển
                                bền vững và hội nhập quốc tế bình đẳng.
                            </li>
                            <li>
                                <strong>Bản sắc dân tộc:</strong> Giữ gìn và phát huy bản sắc văn hóa, truyền thống tốt đẹp
                                của dân tộc trong quá trình hội nhập.
                            </li>
                            <li>
                                <strong>Giáo dục thế hệ trẻ:</strong> Truyền đạt tinh thần yêu nước, ý thức trách nhiệm với
                                Tổ quốc cho thế hệ trẻ.
                            </li>
                            <li>
                                <strong>Đoàn kết dân tộc:</strong> Tăng cường khối đại đoàn kết toàn dân tộc, xây dựng đất
                                nước ngày càng giàu mạnh.
                            </li>
                            <li>
                                <strong>Vị thế quốc tế:</strong> Khẳng định vị thế của Việt Nam trên trường quốc tế, là bạn,
                                là đối tác tin cậy của các quốc gia.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Significance

