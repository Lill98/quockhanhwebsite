import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-vietnam-red to-red-700 text-white py-20 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-9xl animate-float">⭐</div>
                    <div className="absolute bottom-10 right-10 text-9xl animate-float" style={{ animationDelay: '1s' }}>⭐</div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
                            Quốc Khánh 2/9
                        </h1>
                        <p className="text-2xl md:text-3xl mb-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            Kỷ Niệm 80 Năm Ngày Độc Lập
                        </p>
                        <p className="text-xl md:text-2xl mb-8 opacity-90 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                            1945 - 2025
                        </p>
                        <div className="text-8xl mb-6 animate-float">🇻🇳</div>
                        <Link
                            to="/history"
                            className="inline-block bg-white text-vietnam-red px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                        >
                            Khám Phá Lịch Sử →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Quick Info Cards */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                        <div className="text-5xl mb-4">📜</div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">Lịch Sử</h3>
                        <p className="text-gray-600 mb-4">
                            Tìm hiểu về sự kiện lịch sử trọng đại ngày 2/9/1945 và hành trình đấu tranh giành độc lập của dân tộc.
                        </p>
                        <Link
                            to="/history"
                            className="text-vietnam-red font-semibold hover:underline"
                        >
                            Xem thêm →
                        </Link>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                        <div className="text-5xl mb-4">💡</div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">Ý Nghĩa</h3>
                        <p className="text-gray-600 mb-4">
                            Khám phá ý nghĩa sâu sắc của Ngày Quốc khánh đối với dân tộc Việt Nam qua các thế hệ.
                        </p>
                        <Link
                            to="/significance"
                            className="text-vietnam-red font-semibold hover:underline"
                        >
                            Xem thêm →
                        </Link>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                        <div className="text-5xl mb-4">🎊</div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">Truyền Thống</h3>
                        <p className="text-gray-600 mb-4">
                            Các hoạt động truyền thống và phong tục kỷ niệm Quốc khánh trên khắp cả nước.
                        </p>
                        <Link
                            to="/traditions"
                            className="text-vietnam-red font-semibold hover:underline"
                        >
                            Xem thêm →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="text-6xl mb-6">✨</div>
                    <blockquote className="text-2xl md:text-3xl font-serif italic mb-6">
                        "Không có gì quý hơn độc lập, tự do!"
                    </blockquote>
                    <p className="text-xl text-gray-300">- Chủ tịch Hồ Chí Minh -</p>
                </div>
            </section>

            {/* Key Facts */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                    Những Điều Cần Biết
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-gradient-to-br from-vietnam-red to-red-600 text-white p-6 rounded-xl text-center shadow-lg">
                        <div className="text-4xl font-bold mb-2">02/09</div>
                        <div className="text-lg">Ngày Quốc Khánh</div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl text-center shadow-lg">
                        <div className="text-4xl font-bold mb-2">1945</div>
                        <div className="text-lg">Tuyên Ngôn Độc Lập</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl text-center shadow-lg">
                        <div className="text-4xl font-bold mb-2">80</div>
                        <div className="text-lg">Năm Độc Lập</div>
                    </div>
                    <div className="bg-gradient-to-br from-vietnam-yellow to-yellow-500 text-white p-6 rounded-xl text-center shadow-lg">
                        <div className="text-4xl font-bold mb-2">Ba Đình</div>
                        <div className="text-lg">Quảng Trường Lịch Sử</div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-gradient-to-r from-vietnam-red to-red-700 rounded-2xl p-12 text-center text-white shadow-2xl">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Cùng Khám Phá Lịch Sử Vẻ Vang
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Tìm hiểu thêm về các sự kiện và hoạt động kỷ niệm Quốc khánh
                    </p>
                    <Link
                        to="/events"
                        className="inline-block bg-white text-vietnam-red px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                    >
                        Xem Sự Kiện
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Home

