const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <span>🇻🇳</span> Quốc Khánh 2/9
                        </h3>
                        <p className="text-gray-300">
                            Trang thông tin tổng hợp về Ngày Quốc khánh Việt Nam - Kỷ niệm ngày Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Liên Kết Nhanh</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="/" className="hover:text-vietnam-yellow transition-colors">Trang Chủ</a></li>
                            <li><a href="/history" className="hover:text-vietnam-yellow transition-colors">Lịch Sử</a></li>
                            <li><a href="/significance" className="hover:text-vietnam-yellow transition-colors">Ý Nghĩa</a></li>
                            <li><a href="/traditions" className="hover:text-vietnam-yellow transition-colors">Truyền Thống</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Thông Tin</h4>
                        <p className="text-gray-300 mb-2">
                            Email: info@quockhanh29.vn
                        </p>
                        <p className="text-gray-300 mb-4">
                            Hotline: 1900 xxxx
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-2xl hover:text-vietnam-yellow transition-colors">📘</a>
                            <a href="#" className="text-2xl hover:text-vietnam-yellow transition-colors">📷</a>
                            <a href="#" className="text-2xl hover:text-vietnam-yellow transition-colors">🐦</a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
                    <p>&copy; 2025 Quốc Khánh 2/9 Việt Nam. Tất cả quyền được bảo lưu.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer

