JVF AGRICULTURE MAP – PWA OFFLINE (iPHONE)

CẤU TRÚC
- index.html: ứng dụng và dữ liệu 14 nhóm cây trồng được nhúng sẵn
- manifest.webmanifest: cấu hình cài lên màn hình chính iPhone
- sw.js: lưu bộ nhớ đệm để dùng offline
- icons/: biểu tượng ứng dụng

CÀI ĐẶT TRÊN IPHONE
1. Giải nén thư mục này và đưa toàn bộ nội dung lên một máy chủ HTTPS tĩnh
   (ví dụ GitHub Pages hoặc dịch vụ hosting tĩnh tương đương).
2. Trên iPhone, mở URL HTTPS của index.html bằng Safari khi có Internet.
3. Chờ bản đồ ranh giới tỉnh tải xong. Service worker sẽ lưu thư viện Leaflet
   và GeoJSON ranh giới vào bộ nhớ đệm.
4. Mở lại URL thêm một lần khi vẫn có Internet để chắc chắn service worker
   đã kiểm soát trang và các tài nguyên đã được cache.
5. Safari > Chia sẻ > Thêm vào Màn hình chính > Thêm.
6. Mở biểu tượng JVF Agri Map. Sau khi các tài nguyên đã cache thành công,
   dữ liệu và bản đồ ranh giới có thể mở offline.

LƯU Ý QUAN TRỌNG
- iOS không cho cài PWA trực tiếp từ file HTML mở bằng file://. Cần phục vụ
  ứng dụng qua HTTPS ít nhất một lần để cài lên màn hình chính và kích hoạt
  service worker.
- Không có nền ảnh vệ tinh/đường phố trực tuyến; bản đồ dùng ranh giới vector
  và nền màu biển để tránh phụ thuộc tile server.
- Bản đồ ranh giới tỉnh được tải từ GeoVN ở lần khởi tạo đầu và cache lại.
  Cần kiểm tra trạng thái tải thành công trước khi chuyển sang offline.
- Đây là PWA cài từ Safari, không phải file IPA/App Store.
