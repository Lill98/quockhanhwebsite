import { useEffect, useState } from 'react'
import axios from 'axios'

interface Event {
    id: number
    title: string
    date: string
    location: string
    description: string
    image: string
    significance: string
}

const Events = () => {
    const [events, setEvents] = useState<Event[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get('/api/events')
            .then(response => {
                setEvents(response.data.events)
                setLoading(false)
            })
            .catch(error => {
                console.error('Error fetching events:', error)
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
            <section className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">📅 Sự Kiện</h1>
                    <p className="text-xl md:text-2xl opacity-90">
                        Các sự kiện nổi bật trong dịp kỷ niệm Quốc khánh
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">
                        Sự Kiện Quốc Khánh 2/9
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Khám phá các sự kiện lịch sử và hoạt động kỷ niệm ý nghĩa
                    </p>
                    <div className="w-24 h-1 bg-vietnam-red mx-auto rounded-full mt-6"></div>
                </div>

                <div className="space-y-12">
                    {events.map((event, index) => (
                        <div
                            key={event.id}
                            className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                } md:flex`}
                        >
                            <div className="md:w-1/2 bg-gradient-to-br from-gray-200 to-gray-300 p-12 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-8xl mb-4">🇻🇳</div>
                                    <p className="text-gray-600 italic">Hình ảnh minh họa</p>
                                </div>
                            </div>
                            <div className="md:w-1/2 p-8 md:p-12">
                                <div className="flex items-center space-x-3 mb-4">
                                    <span className="bg-vietnam-red text-white px-4 py-1 rounded-full text-sm font-semibold">
                                        {event.date}
                                    </span>
                                    <span className="text-gray-500">📍 {event.location}</span>
                                </div>
                                <h3 className="text-3xl font-bold mb-4 text-gray-800">
                                    {event.title}
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                                    {event.description}
                                </p>
                                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                                    <p className="text-gray-700">
                                        <strong className="text-blue-700">Ý nghĩa:</strong> {event.significance}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Information */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-red-500 to-red-700 text-white rounded-xl p-6 text-center">
                        <div className="text-5xl mb-3">🎤</div>
                        <h4 className="text-xl font-bold mb-2">Phát Biểu</h4>
                        <p className="opacity-90">Lãnh đạo Đảng, Nhà nước phát biểu chỉ đạo</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl p-6 text-center">
                        <div className="text-5xl mb-3">🎖️</div>
                        <h4 className="text-xl font-bold mb-2">Tôn Vinh</h4>
                        <p className="opacity-90">Trao tặng huân chương, kỷ niệm chương</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-xl p-6 text-center">
                        <div className="text-5xl mb-3">🤝</div>
                        <h4 className="text-xl font-bold mb-2">Gặp Gỡ</h4>
                        <p className="opacity-90">Gặp mặt đại biểu, cựu chiến binh</p>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-12 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl p-12 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        🎉 Tham Gia Các Hoạt Động Kỷ Niệm
                    </h2>
                    <p className="text-xl mb-6 opacity-90">
                        Hãy cùng nhau tham gia các hoạt động ý nghĩa để kỷ niệm Ngày Quốc khánh 2/9
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            href="/traditions"
                            className="bg-white text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Xem Truyền Thống
                        </a>
                        <a
                            href="/history"
                            className="bg-vietnam-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                        >
                            Tìm Hiểu Lịch Sử
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Events

