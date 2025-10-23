import { useEffect, useState } from 'react'
import axios from 'axios'

interface TimelineEvent {
    year: number
    title: string
    description: string
}

const History = () => {
    const [timeline, setTimeline] = useState<TimelineEvent[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get('/api/history')
            .then(response => {
                setTimeline(response.data.timeline)
                setLoading(false)
            })
            .catch(error => {
                console.error('Error fetching history:', error)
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
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">📜 Lịch Sử</h1>
                    <p className="text-xl md:text-2xl opacity-90">
                        Hành trình đấu tranh giành độc lập của dân tộc Việt Nam
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
                    <h2 className="text-3xl font-bold mb-6 text-gray-800">
                        Ngày 2/9/1945 - Mốc Son Chói Lọi
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Ngày 2 tháng 9 năm 1945 là một ngày lịch sử trọng đại của dân tộc Việt Nam. Tại Quảng trường Ba Đình,
                        Hà Nội, trước hàng vạn đồng bào đồng bào hân hoan, Chủ tịch Hồ Chí Minh đã long trọng đọc Tuyên ngôn
                        Độc lập, khai sinh ra nước Việt Nam Dân chủ Cộng hòa.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Bản Tuyên ngôn Độc lập bắt đầu bằng những dòng bất hủ: <em>"Tất cả mọi người đều sinh ra có quyền bình đẳng.
                            Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống,
                            quyền tự do và quyền mưu cầu hạnh phúc"</em>.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Đây không chỉ là tuyên bố độc lập của một quốc gia mà còn là lời khẳng định mạnh mẽ về quyền tự quyết
                        của các dân tộc, về khát vọng hòa bình, độc lập, tự do của nhân dân Việt Nam.
                    </p>
                </div>

                {/* Timeline */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
                        Dòng Thời Gian Lịch Sử
                    </h2>
                    <div className="space-y-6">
                        {timeline.map((event, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
                            >
                                <div className="md:flex">
                                    <div className="bg-gradient-to-br from-vietnam-red to-red-700 text-white p-6 md:w-40 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-4xl font-bold">{event.year}</div>
                                        </div>
                                    </div>
                                    <div className="p-6 flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-gray-800">
                                            {event.title}
                                        </h3>
                                        <p className="text-gray-700 leading-relaxed">
                                            {event.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Additional Info */}
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl p-8 md:p-12">
                    <h2 className="text-3xl font-bold mb-6">🏛️ Quảng Trường Ba Đình</h2>
                    <p className="text-lg leading-relaxed mb-4">
                        Quảng trường Ba Đình là nơi diễn ra sự kiện lịch sử trọng đại ngày 2/9/1945. Ngày nay,
                        đây là địa điểm linh thiêng của cả dân tộc, nơi diễn ra các lễ kỷ niệm quan trọng của đất nước.
                    </p>
                    <p className="text-lg leading-relaxed">
                        Lăng Chủ tịch Hồ Chí Minh, Quảng trường Ba Đình là điểm đến không thể thiếu đối với mọi người dân
                        Việt Nam và du khách quốc tế muốn tìm hiểu về lịch sử vẻ vang của dân tộc.
                    </p>
                </div>
            </section>
        </div>
    )
}

export default History

