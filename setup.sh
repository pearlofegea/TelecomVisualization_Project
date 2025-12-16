#!/bin/bash

# Renkli çıktı için
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}📡 Telekomünikasyon Ağ Optimizasyonu${NC}"
echo -e "${BLUE}Kurulum Scriptini Hoş Geldiniz${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Node.js kontrol et
echo -e "${YELLOW}Node.js versiyonu kontrol ediliyor...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${BLUE}❌ Node.js kurulu değil!${NC}"
    echo -e "${YELLOW}Lütfen şurada indirin: https://nodejs.org/${NC}"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${GREEN}✓ Node.js $NODE_VERSION kurulu${NC}\n"

# npm kontrol et
echo -e "${YELLOW}npm versiyonu kontrol ediliyor...${NC}"
NPM_VERSION=$(npm -v)
echo -e "${GREEN}✓ npm $NPM_VERSION kurulu${NC}\n"

# Bağımlılıkları yükle
echo -e "${YELLOW}Bağımlılıklar yükleniyor...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Bağımlılıklar başarıyla yüklendi${NC}\n"
else
    echo -e "${BLUE}❌ Yükleme başarısız oldu${NC}"
    exit 1
fi

# Başlangıç mesajı
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✓ Kurulum Tamamlandı!${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "${YELLOW}Projeyi başlatmak için çalıştırın:${NC}"
echo -e "${GREEN}npm run dev${NC}\n"

echo -e "${YELLOW}Daha sonra tarayıcınızda açın:${NC}"
echo -e "${GREEN}http://localhost:3000${NC}\n"

# Otomatik başlat?
read -p "Hemen başlatmak ister misiniz? (evet/hayır): " -n 1 -r
echo
if [[ $REPLY =~ ^[Ee]$ ]]; then
    echo -e "${YELLOW}Sunucu başlatılıyor...${NC}\n"
    npm run dev
fi
