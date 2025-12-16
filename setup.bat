@echo off
REM Renkli çıktı ve başlangıç ayarları
setlocal enabledelayedexpansion
color 0B

echo.
echo ========================================
echo 📡 Telekomünikasyon Ağ Optimizasyonu
echo Kurulum Scriptini Hoş Geldiniz
echo ========================================
echo.

REM Node.js kontrol et
echo Checking Node.js version...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ Node.js kurulu değil!
    echo Lütfen şurada indirin: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% kurulu
echo.

REM npm kontrol et
echo npm versiyonu kontrol ediliyor...
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✓ npm %NPM_VERSION% kurulu
echo.

REM Bağımlılıkları yükle
echo Bağımlılıklar yükleniyor...
echo.
call npm install

if errorlevel 1 (
    echo.
    echo ❌ Yükleme başarısız oldu
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo ✓ Kurulum Tamamlandı!
echo ========================================
echo.

echo Projeyi başlatmak için çalıştırın:
echo npm run dev
echo.

echo Daha sonra tarayıcınızda açın:
echo http://localhost:3000
echo.

set /p START="Hemen başlatmak ister misiniz? (evet/hayır): "
if /i "%START%"=="evet" (
    echo.
    echo Sunucu başlatılıyor...
    echo.
    call npm run dev
) else (
    echo.
    echo İyi çalışmalar!
    echo.
    pause
)
