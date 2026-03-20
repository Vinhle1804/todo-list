BÁO CÁO SỬ DỤNG AI TRONG DỰ ÁN TASK MANAGEMENT
1.Vấn đề
 Trong quá trình phát triển ứng dụng quản lý công việc,ngoài việc dùng AI để hỗ trợ những công việc nhỏ giúp tăng tốc làm việc thì vấn đề lớn nhất mà em gặp phải là Tối ưu hóa hiệu năng (Performance Optimization).Cụ thể trong trường hợp prj này thì e gặp phải tình trạng cả component bị re-render khi nhập dữ liệu vào thanh search bar, gây lãng phí tài nguyên và ảnh hưởng đến trải nghiệm người dùng
2. Giải pháp
 Sau khi có sự hỗ trợ của AI trong việc phân tích và gợi ý giải pháp e đã áp dụng các kỹ thuật sau để giải quyết tình trạng re-render:
  sử dụng useMemo và React.memo để bao bọc logic lọc/ sắp xếp để đảm bảo hàm này chỉ re-render khi task thay đổi và useCallback để cho các hàm truyền xuống component con giữ nguyên tham chiếu vùng nhớ đồng thời dùng useEffect để settimeout 0.3s mới bắt đầu thực thi logic giúp giảm số lần render 
3. Kết luận  
 Sau khi cùng với AI thực hiện những cải tiến trên thì hiệu năng app đã đc cải thiện, nếu app này cần cải thiện gì nữa thì e nghĩ là cần thêm chức năng để người dùng có thể ứng dụng nhiều hơn vào cuộc sống