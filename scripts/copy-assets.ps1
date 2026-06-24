# Copies real project/personal assets from Projects/ and Assets/ into public/,
# normalizing inconsistent source filenames (mixed case, spaces, p#/d# numbering)
# into a predictable structure that src/data/projects.js references directly.
# Large source videos (Drone.MOV, bikeRide.MP4, Shell Eco-Marathon presentation.mp4)
# are intentionally NOT copied — they render as placeholder cards on the site instead.

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

function Copy-Asset($src, $dest) {
    $destDir = Split-Path -Parent $dest
    New-Item -ItemType Directory -Force -Path $destDir | Out-Null
    Copy-Item -Path $src -Destination $dest -Force
}

# --- Resume ---
Copy-Asset "Elias Brendon K RESUME.pdf" "public/resume/Elias-Brendon-Kufakunesu-Resume.pdf"

# --- Profile photos ---
Copy-Asset "Assets/Me.jpeg"          "public/assets/profile/me.jpeg"
Copy-Asset "Assets/Me_formal.jpeg"   "public/assets/profile/me-formal.jpeg"
Copy-Asset "Assets/Me_at_Summit.jpeg" "public/assets/profile/me-summit.jpeg"
Copy-Asset "Assets/Me_Hiking.jpeg"   "public/assets/profile/me-hiking.jpeg"

# --- Hobby media (only the small go-kart clip; Drone.MOV / bikeRide.MP4 skipped, too large) ---
Copy-Asset "Assets/GoKart.MP4" "public/assets/hobbies/gokart.mp4"

# =========================================================================
# 1. Dynamic Time Signature Device -> dynamic-time-signature-device
# =========================================================================
$p = "Projects/dynamic-time-signature-device"
$d = "public/assets/projects/dynamic-time-signature-device"
Copy-Asset "$p/images/cover.png" "$d/cover.png"
Copy-Asset "$p/images/d1.png" "$d/gallery-01.png"
Copy-Asset "$p/images/d2.png" "$d/gallery-02.png"
Copy-Asset "$p/images/d3.png" "$d/gallery-03.png"
Copy-Asset "$p/images/d4.png" "$d/gallery-04.png"
Copy-Asset "$p/images/p1.png" "$d/gallery-05.png"
Copy-Asset "$p/images/p2.jpeg" "$d/gallery-06.jpeg"
Copy-Asset "$p/images/p3.jpeg" "$d/gallery-07.jpeg"
Copy-Asset "$p/images/p4.jpeg" "$d/gallery-08.jpeg"
Copy-Asset "$p/images/p5.jpeg" "$d/gallery-09.jpeg"
Copy-Asset "$p/images/p6.png" "$d/gallery-10.png"
Copy-Asset "$p/images/p7.jpeg" "$d/gallery-11.jpeg"
Copy-Asset "$p/images/p8.jpeg" "$d/gallery-12.jpeg"
Copy-Asset "$p/images/p9.jpeg" "$d/gallery-13.jpeg"
Copy-Asset "$p/images/p10.jpeg" "$d/gallery-14.jpeg"
Copy-Asset "$p/images/p11.png" "$d/gallery-15.png"
Copy-Asset "$p/videos/demo.mp4" "$d/demo.mp4"
Copy-Asset "$p/documents/ENG40002 Final Year Project Report.pdf" "$d/report.pdf"

# =========================================================================
# 2. Vision-Guided Robotic Arm (Hand-Eye-Cordination) -> vision-guided-robotic-arm
# =========================================================================
$p = "Projects/Hand-Eye-Cordination"
$d = "public/assets/projects/vision-guided-robotic-arm"
Copy-Asset "$p/images/cover.jpeg" "$d/cover.jpeg"
Copy-Asset "$p/images/p1.jpeg" "$d/gallery-01.jpeg"
Copy-Asset "$p/images/p2.jpeg" "$d/gallery-02.jpeg"
Copy-Asset "$p/images/p3.jpeg" "$d/gallery-03.jpeg"
Copy-Asset "$p/images/p4.mp4" "$d/gallery-video-01.mp4"
Copy-Asset "$p/images/p5.mp4" "$d/gallery-video-02.mp4"
Copy-Asset "$p/images/p6.mp4" "$d/gallery-video-03.mp4"
Copy-Asset "$p/videos/Hand eye coordination.mp4" "$d/demo.mp4"
Copy-Asset "$p/documents/Report.pdf" "$d/report.pdf"

# =========================================================================
# 3. Internship Switchboard Automation (Switch Board Manufacturing) -> switchboard-automation
# =========================================================================
$p = "Projects/Switch Board Manufacturing"
$d = "public/assets/projects/switchboard-automation"
Copy-Asset "$p/images/HMI.png" "$d/cover.png"
Copy-Asset "$p/images/Kroset Pick.png" "$d/gallery-01.png"
Copy-Asset "$p/images/K1.jpg" "$d/gallery-02.jpg"
Copy-Asset "$p/images/f1.jpg" "$d/gallery-03.jpg"
Copy-Asset "$p/images/M1.jpg" "$d/gallery-04.jpg"
Copy-Asset "$p/images/m2.jpg" "$d/gallery-05.jpg"
Copy-Asset "$p/images/S1.jpg" "$d/gallery-06.jpg"
Copy-Asset "$p/images/B2.jpg" "$d/gallery-07.jpg"
Copy-Asset "$p/images/B3.jpg" "$d/gallery-08.jpg"
Copy-Asset "$p/images/BENDIN.jpg" "$d/gallery-09.jpg"
Copy-Asset "$p/images/h.jpg" "$d/gallery-10.jpg"
Copy-Asset "$p/images/kawas.jpg" "$d/gallery-11.jpg"
Copy-Asset "$p/documents/report.pdf" "$d/report.pdf"

# =========================================================================
# 4. Dish Collecting Robot -> dish-collecting-robot
# =========================================================================
$p = "Projects/Dish-Collecting-Robot"
$d = "public/assets/projects/dish-collecting-robot"
Copy-Asset "$p/images/cover.png" "$d/cover.png"
Copy-Asset "$p/images/d1.png" "$d/gallery-01.png"
Copy-Asset "$p/images/design 2.png" "$d/gallery-02.png"
Copy-Asset "$p/images/d2.jpg" "$d/gallery-03.jpg"
Copy-Asset "$p/images/g1.jpg" "$d/gallery-04.jpg"
Copy-Asset "$p/images/g2.jpg" "$d/gallery-05.jpg"
Copy-Asset "$p/images/p1.png" "$d/gallery-06.png"
Copy-Asset "$p/images/p3.png" "$d/gallery-07.png"
Copy-Asset "$p/images/p4.png" "$d/gallery-08.png"
Copy-Asset "$p/images/p5.png" "$d/gallery-09.png"
Copy-Asset "$p/images/p6.png" "$d/gallery-10.png"
Copy-Asset "$p/documents/report.pdf" "$d/report.pdf"

# =========================================================================
# 5. PLC Pick-and-Place Automation (Pick-and-Place) -> plc-pick-and-place
# =========================================================================
$p = "Projects/Pick-and-Place"
$d = "public/assets/projects/plc-pick-and-place"
Copy-Asset "$p/images/Cover.jpeg" "$d/cover.jpeg"
Copy-Asset "$p/images/project.jpeg" "$d/gallery-01.jpeg"
Copy-Asset "$p/images/project1.jpeg" "$d/gallery-02.jpeg"
Copy-Asset "$p/images/project2.jpeg" "$d/gallery-03.jpeg"
Copy-Asset "$p/images/project3.jpeg" "$d/gallery-04.jpeg"
Copy-Asset "$p/videos/WhatsApp Video 2026-06-21 at 00.55.35.mp4" "$d/demo-01.mp4"
Copy-Asset "$p/videos/WhatsApp Video 2026-06-21 at 00.55.36.mp4" "$d/demo-02.mp4"
Copy-Asset "$p/documents/report.pdf" "$d/report.pdf"

# =========================================================================
# 6. People Counting Embedded System (Automated-People-Counter) -> people-counting-system
# =========================================================================
$p = "Projects/Automated-People-Counter"
$d = "public/assets/projects/people-counting-system"
Copy-Asset "$p/images/Cover.png" "$d/cover.png"
Copy-Asset "$p/images/p1.png" "$d/gallery-01.png"
Copy-Asset "$p/images/p2.jpg" "$d/gallery-02.jpg"
Copy-Asset "$p/videos/Demonstration.mp4" "$d/demo.mp4"
Copy-Asset "$p/documents/PROJECT REPORT.docx" "$d/report.docx"

# =========================================================================
# 7. Automated Sorting & Assembly (extra) -> automated-sorting-assembly
# =========================================================================
$p = "Projects/Automated-Sorting-Assembly"
$d = "public/assets/projects/automated-sorting-assembly"
Copy-Asset "$p/images/cover.png" "$d/cover.png"
1..8 | ForEach-Object {
    Copy-Asset "$p/images/p$_.png" ("$d/gallery-{0:D2}.png" -f $_)
}
Copy-Asset "$p/documents/Report.pdf" "$d/report.pdf"

# =========================================================================
# 8. AI Structural Defect Detection (Object Detection, extra) -> object-detection
# =========================================================================
$p = "Projects/Object Detection"
$d = "public/assets/projects/object-detection"
Copy-Asset "$p/images/cover.png" "$d/cover.png"
1..3 | ForEach-Object {
    Copy-Asset "$p/images/p$_.png" ("$d/gallery-{0:D2}.png" -f $_)
}
Copy-Asset "$p/documents/COS40007_FINAL REPORT.pdf" "$d/report.pdf"

# =========================================================================
# 9. Shell Eco-Marathon Urban Vehicle Design (extra) -> shell-eco-marathon-vehicle
# =========================================================================
$p = "Projects/Shell-Eco-Marathon-Urban-Vehicle-Design"
$d = "public/assets/projects/shell-eco-marathon-vehicle"
Copy-Asset "$p/images/cover.jpg" "$d/cover.jpg"
Copy-Asset "$p/images/p2.png" "$d/gallery-01.png"
Copy-Asset "$p/images/p3.png" "$d/gallery-02.png"
Copy-Asset "$p/images/p4.png" "$d/gallery-03.png"
Copy-Asset "$p/documents/Fuel Cell .jpg" "$d/gallery-04.jpg"
Copy-Asset "$p/documents/Report.docx" "$d/report.docx"

Write-Host "Asset copy complete." -ForegroundColor Green
