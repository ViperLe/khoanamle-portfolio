# Kịch bản quay Higgsfield cho phần mở đầu

Trang tua video theo thao tác cuộn, nên thời gian của từng cảnh phải khớp với chữ hiện trên trang.

| Cảnh | Trong video 20 giây | Chữ trang tự đặt lên |
| --- | --- | --- |
| 1. Cảng đêm | 0 đến 6 giây | Tên, giới thiệu, thẻ có ảnh |
| 2. Dọc mạn tàu | 6 đến 14 giây | Top 12, Top 40, 10+, 4.100+ (mỗi mục khoảng 2 giây) |
| 3. Bình minh | 14 đến 20 giây | "Chuyến tới, tôi muốn đi cùng đội của bạn." |

**Không để AI viết chữ trong video.** Tên và con số do trang hiển thị, nên luôn đúng dấu tiếng Việt và đổi được theo ngôn ngữ.

## Bước 1. Ảnh khoá

Model: Cinema Studio Image 2.5 (`cinematic_studio_2_5`), tỉ lệ 16:9, chọn một ảnh ưng nhất.

> Cinematic wide shot of a mid-size container ship moored at a night harbour, seen from low over the water. Deep teal hull with a red waterline, stacks of red, cobalt, teal, white and pink containers. Red gantry cranes on both sides, warm sodium lamps, haze, long reflections on dark teal water, starry sky. Large empty sky in the upper half. Anamorphic lens, film grain. No text, no lettering, no logos, no people.

## Bước 2. Ba cảnh video

Model: Seedance 2.6 (`seedance_2_6`), 16:9, 1080p, tắt âm thanh.
Cảnh 1 dùng ảnh khoá làm `start_image`. Cảnh 2 và 3 dùng khung hình cuối của cảnh trước làm `start_image`, để ba đoạn liền mạch.

**Cảnh 1, 6 giây**

> One continuous shot. The camera starts low over the water facing the ship, then glides slowly to the right toward the bow. Water ripples, lamp reflections shimmer, light haze drifts. Smooth constant speed, no cuts. No text, no lettering, no logos, no people.

**Cảnh 2, 8 giây**

> One continuous lateral tracking shot from bow to stern, close along the ship's side at container height. Four large containers pass one after another: red, white, cobalt blue, pink, all with blank corrugated sides. The harbour slides away behind as the ship gets under way. Dark hull and water fill the lower third. Constant speed, no cuts. No text, no lettering, no logos.

**Cảnh 3, 6 giây**

> The camera pulls back and rises behind the stern as the ship sails into open sea. Night turns to dawn: violet, then coral, then peach. The sun appears on the horizon right of centre. The ship sits in the right half of the frame, the upper left sky stays empty. A long wake trails behind. No cuts. No text, no lettering, no logos, no people.

**Bản dọc cho điện thoại (không bắt buộc):** chạy lại ba cảnh ở 9:16, giữ tàu ở nửa dưới khung hình.
**Phần Liên hệ (không bắt buộc), 8 giây, lặp:**

> Straight-down aerial of the same container ship crossing calm teal sea in morning light, white wake, camera locked to the ship. No text.

## Bước 3. Ghép và nén

Khung khoá dày (`-g 6`) là phần quan trọng nhất: thiếu nó, video sẽ giật khi cuộn.

```bash
printf "file 'canh1.mp4'\nfile 'canh2.mp4'\nfile 'canh3.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -vf "scale=1920:-2,fps=30,format=yuv420p" \
  -c:v libx264 -preset slow -crf 25 -g 6 -keyint_min 6 -sc_threshold 0 \
  -an -movflags +faststart hai-trinh.mp4
```

Nên giữ tệp dưới 20 MB.

## Bước 4. Gắn vào trang

Chép `hai-trinh.mp4` vào `assets/film/`, rồi trong `data.js` điền:

```js
film: {
  hero: "assets/film/hai-trinh.mp4",
  heroMobile: "",
  arrival: ""
}
```

Để trống `hero` thì trang quay lại cảnh 3D. Nếu video lỗi, trang cũng tự chuyển về cảnh 3D.
