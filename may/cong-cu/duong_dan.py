# đọc đường dẫn tư liệu ngoài kho (khung / video / thumbnail / tiếng kênh mẫu, .env) từ may/cau-hinh/duong-dan.local.json
# Tệp .local.json do người dùng tự tạo từ duong-dan.mau.json (git bỏ qua). Không có khoá -> báo rõ cách sửa.
import json, os, sys
GOC_KHO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))   # thư mục gốc kho
CH = os.path.join(GOC_KHO, 'may', 'cau-hinh')

def doc():
    p = os.path.join(CH, 'duong-dan.local.json')
    if not os.path.exists(p): return {}
    return json.load(open(p, encoding='utf-8'))

def lay(khoa, bat_buoc=True):
    v = doc().get(khoa)
    if v and not v.startswith('<'): return v
    if bat_buoc:
        sys.exit(f'Thiếu đường dẫn "{khoa}": chép may/cau-hinh/duong-dan.mau.json thành duong-dan.local.json rồi trỏ khoá "{khoa}" tới thư mục thật trên máy bạn.')
    return None
