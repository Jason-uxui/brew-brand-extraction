Đây là một prototype  for brand extraction views and upload area
1. Mục tiêu chín
thiết kế lại luồng brand setup và brand management trong Brew, để:
bỏ trạng thái “no brand”
ép user phải có brand ngay từ onboarding
hỗ trợ cả brand extraction tự động lẫn manual setup
đồng thời cải thiện hệ thống theme và trải nghiệm editor/canvas.⁠⁠⁠⁠
2. Những quyết định quan trọng

Không nên còn lựa chọn “no brand”. Brand sẽ trở thành thành phần bắt buộc trong app.⁠⁠⁠⁠
Onboarding mới sẽ buộc user define brand ngay sau khi tạo organization, thay vì để brand là phần tách rời như hiện tại.⁠⁠⁠⁠
Nếu user bỏ dở onboarding, hệ thống vẫn có thể tạm thời fallback, nhưng khi vào brand page sẽ bị kéo về flow setup brand.⁠⁠⁠⁠
Song song với web extraction, team sẽ thêm manual setup flow cho các khách hàng không có web presence mạnh, đặc biệt để hỗ trợ PDF, markdown files, images, và các asset khác.⁠⁠⁠⁠
Hệ thống theme sẽ đi theo hướng editor-like, lấy cảm hứng từ TweakCN hoặc ShadCN, với các giá trị mặc định có thể chỉnh trực tiếp và phản ánh tức thời trên preview.⁠⁠⁠⁠

----

Đây là prototype đầy đủ cho flow brand setup của Brew. Nó bao gồm 4 màn hình có thể navigate qua lại:
Screen 1 — Domain entry: User nhập domain, chọn "Extract brand" hoặc "Set up manually". Nếu chọn manual sẽ thấy notice bar cảnh báo brand là bắt buộc.
Screen 2 — Brand extraction: Animation progress từng bước (scanning → colors → typography → voice → finalizing), tự chuyển sang màn kết quả sau khi xong.
Screen 3 — Brand result: Grid 2×2 hiển thị logo, màu sắc (swatches), typography, và brand info. Có thể "Edit manually" hoặc "Start creating".
Screen 4 — Manual setup: Sidebar stepper 5 bước (Upload, Theme, Images, Links, Custom), mỗi bước có content riêng. Theme picker có 4 option có thể click chọn.
Flow này enforce brand là bắt buộc như trong decision của bạn — không có trạng thái "no brand", và nếu bỏ qua thì có notice nhắc nhở. Bạn muốn tôi điều chỉnh gì không — ví dụ thêm drag-and-drop upload thật, hay refine phần theme editor theo hướng TweakCN?