import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from frontend build (only in production or if dist exists)
const distPath = path.join(__dirname, '../../frontend/dist');
if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    console.log('📦 Serving static files from:', distPath);
} else if (isProduction) {
    console.warn('⚠️  Warning: frontend/dist not found. Run "npm run build" first.');
}

// API Routes
app.get('/api/events', (req: Request, res: Response) => {
    res.json({
        events: [
            {
                id: 1,
                title: 'Lễ Tuyên Ngôn Độc Lập',
                date: '02/09/1945',
                location: 'Quảng trường Ba Đình, Hà Nội',
                description: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh ra nước Việt Nam Dân chủ Cộng hòa.',
                image: '/images/tuyen-ngon-doc-lap.jpg',
                significance: 'Đánh dấu sự ra đời của một nước Việt Nam độc lập, tự do'
            },
            {
                id: 2,
                title: 'Lễ Diễu Binh Quốc Khánh',
                date: '02/09',
                location: 'Các thành phố lớn trên cả nước',
                description: 'Lễ diễu binh, diễu hành kỷ niệm Quốc khánh được tổ chức hàng năm.',
                image: '/images/dieu-binh.jpg',
                significance: 'Thể hiện sức mạnh quốc phòng và lòng yêu nước'
            },
            {
                id: 3,
                title: 'Các Hoạt Động Văn Hóa - Nghệ Thuật',
                date: '02/09',
                location: 'Toàn quốc',
                description: 'Các chương trình văn nghệ, triển lãm, hoạt động cộng đồng kỷ niệm Quốc khánh.',
                image: '/images/van-hoa.jpg',
                significance: 'Giữ gìn và phát huy bản sắc văn hóa dân tộc'
            }
        ]
    });
});

app.get('/api/history', (req: Request, res: Response) => {
    res.json({
        timeline: [
            {
                year: 1945,
                title: 'Cách Mạng Tháng Tám Thành Công',
                description: 'Ngày 19/8/1945, Cách mạng Tháng Tám thành công, chính quyền về tay nhân dân.'
            },
            {
                year: 1945,
                title: 'Tuyên Ngôn Độc Lập',
                description: 'Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội.'
            },
            {
                year: 1946,
                title: 'Kháng Chiến Chống Pháp',
                description: 'Bắt đầu cuộc kháng chiến chống thực dân Pháp xâm lược, bảo vệ độc lập dân tộc.'
            },
            {
                year: 1954,
                title: 'Chiến Thắng Điện Biên Phủ',
                description: 'Chiến thắng lịch sử Điện Biên Phủ, kết thúc ách thống trị của thực dân Pháp.'
            },
            {
                year: 1975,
                title: 'Thống Nhất Đất Nước',
                description: 'Hoàn thành thống nhất đất nước, kết thúc chia cắt Nam - Bắc.'
            },
            {
                year: 1986,
                title: 'Đổi Mới Đất Nước',
                description: 'Bắt đầu công cuộc đổi mới, phát triển kinh tế đất nước.'
            },
            {
                year: 2025,
                title: 'Kỷ Niệm 80 Năm Quốc Khánh',
                description: 'Kỷ niệm 80 năm Ngày Quốc khánh 2/9, Việt Nam đang trên đà phát triển mạnh mẽ.'
            }
        ]
    });
});

app.get('/api/significance', (req: Request, res: Response) => {
    res.json({
        content: {
            title: 'Ý Nghĩa Ngày Quốc Khánh 2/9',
            sections: [
                {
                    heading: 'Ý nghĩa lịch sử',
                    content: 'Ngày 2/9/1945 là ngày đánh dấu mốc son chói lọi trong lịch sử dân tộc Việt Nam. Đây là ngày Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, tuyên bố với thế giới về sự ra đời của nước Việt Nam Dân chủ Cộng hòa – một quốc gia độc lập, tự do, tự chủ.',
                    icon: '📜'
                },
                {
                    heading: 'Giá trị độc lập, tự do',
                    content: 'Ngày Quốc khánh thể hiện khát vọng và quyết tâm của dân tộc Việt Nam trong việc giành lấy độc lập, tự do. Đây là kết quả của hàng nghìn năm đấu tranh chống ngoại xâm và hàng chục năm đấu tranh giải phóng dân tộc.',
                    icon: '🗽'
                },
                {
                    heading: 'Tinh thần đoàn kết dân tộc',
                    content: 'Ngày 2/9 là biểu tượng của sự đoàn kết toàn dân tộc, không phân biệt giai cấp, tôn giáo, vùng miền, cùng nhau xây dựng và bảo vệ Tổ quốc.',
                    icon: '🤝'
                },
                {
                    heading: 'Ý nghĩa hiện đại',
                    content: 'Ngày nay, Ngày Quốc khánh không chỉ là dịp nhìn lại lịch sử vẻ vang mà còn là dịp để toàn dân tộc hướng tới tương lai, tiếp tục xây dựng đất nước Việt Nam ngày càng giàu mạnh, văn minh.',
                    icon: '🚀'
                }
            ]
        }
    });
});

app.get('/api/traditions', (req: Request, res: Response) => {
    res.json({
        traditions: [
            {
                id: 1,
                title: 'Treo Cờ Tổ Quốc',
                description: 'Mỗi nhà, mỗi cơ quan, tổ chức đều treo cờ đỏ sao vàng - biểu tượng thiêng liêng của dân tộc.',
                icon: '🇻🇳'
            },
            {
                id: 2,
                title: 'Lễ Chào Cờ Trang Trọng',
                description: 'Tổ chức lễ chào cờ với sự tham gia của các lực lượng và nhân dân.',
                icon: '🎌'
            },
            {
                id: 3,
                title: 'Diễu Binh, Diễu Hành',
                description: 'Các lực lượng vũ trang và nhân dân diễu hành qua các tuyến phố chính.',
                icon: '🎖️'
            },
            {
                id: 4,
                title: 'Chương Trình Văn Nghệ',
                description: 'Tổ chức các chương trình ca nhạc, văn nghệ với chủ đề yêu nước.',
                icon: '🎭'
            },
            {
                id: 5,
                title: 'Pháo Hoa',
                description: 'Bắn pháo hoa rực rỡ tại các thành phố lớn vào tối ngày 2/9.',
                icon: '🎆'
            },
            {
                id: 6,
                title: 'Hoạt Động Từ Thiện',
                description: 'Các hoạt động ý nghĩa như thăm hỏi gia đình chính sách, người có công.',
                icon: '❤️'
            }
        ]
    });
});

// Serve frontend for all other routes (only if dist exists)
app.get('*', (req: Request, res: Response) => {
    const indexPath = path.join(__dirname, '../../frontend/dist/index.html');
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.status(404).json({
            error: 'Frontend not built',
            message: 'Please run "npm run build" first, or access frontend at http://localhost:5173 in development mode.',
            api_endpoints: {
                events: 'GET /api/events',
                history: 'GET /api/history',
                significance: 'GET /api/significance',
                traditions: 'GET /api/traditions'
            }
        });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    if (!fs.existsSync(distPath)) {
        console.log('💡 Development mode: Access frontend at http://localhost:5173');
        console.log('💡 API available at http://localhost:' + PORT + '/api');
    }
});

