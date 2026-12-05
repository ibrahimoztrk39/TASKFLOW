# TASKFLOW – Görev ve Proje Yönetim Sistemi API

## 1. Proje Hakkında

TASKFLOW, Node.js ve Express.js kullanılarak geliştirilmiş RESTful bir API projesidir. Proje, bir yazılım şirketindeki ekip görevlerinin oluşturulmasını, çalışanlara atanmasını, güncellenmesini, silinmesini ve durumlarının takip edilmesini sağlar.

Sistem kapsamında görevler; başlık, açıklama, sorumlu kişi, öncelik ve durum bilgileriyle yönetilmektedir.

## 2. Projenin Özellikleri

### Temel Özellikler (Zorunlu)

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID üzerinden belirli bir görevi görüntüleme
- Mevcut görevleri güncelleme
- Görev silme
- HTTP isteklerini Logger Middleware ile kayıt altına alma

### Ek Özellikler (İsteğe Bağlı)

- Görevleri durumlarına göre filtreleme
- Görevleri önceliklerine göre filtreleme
- Görevleri sorumlu kişiye göre filtreleme
- Birden fazla filtreyi birlikte kullanma
- Sayfalama (Pagination)
- Görev oluşturma sırasında veri doğrulama (Validation Middleware)

## 3. Kullanılan Teknolojiler

- **Node.js:** Backend çalışma ortamı
- **Express.js:** REST API geliştirme framework'ü
- **JavaScript:** Backend programlama dili
- **Postman:** API endpoint'lerini test etmek için kullanılan araç
- **Git & GitHub:** Versiyon kontrolü ve proje paylaşımı

## 4. Proje Dosya Yapısı

```text
TASKFLOW/
├── screenshots/
│   ├── 01-GET-All-Tasks.png
│   ├── 02-POST-Create-Task.png
│   ├── 03-GET-Task-By-ID.png
│   ├── 04-PUT-Update-Task.png
│   ├── 05-DELETE-Task.png
│   ├── 06-POST-Validation.png
│   ├── 07-GET-Filtering.png
│   └── 08-GET-Pagination.png
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   ├── logger.js
│   │   └── validateTask.js
│   └── data/
│       └── tasks.js
├── .gitignore
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── Proje_Tanitim_Dokumani.docx
```

## 5. Kurulum ve Çalıştırma

### Gereksinimler

- Node.js
- npm

### 1. Projeyi GitHub'dan İndirme

Terminal üzerinden aşağıdaki komutları çalıştırın:

```bash
git clone https://github.com/ibrahimoztrk39/TASKFLOW.git
```

Proje klasörüne girin:

```bash
cd TASKFLOW
```

### 2. Gerekli Bağımlılıkları Yükleme

```bash
npm install
```

### 3. Sunucuyu Başlatma

```bash
node server.js
```

Sunucu başarıyla başlatıldığında aşağıdaki adres üzerinden API'ye erişilebilir:

```text
http://localhost:3000
```

## 6. API Endpoint'leri

Temel API adresi:

`http://localhost:3000/api/tasks`

| HTTP Metodu | Endpoint | Açıklama |
|---|---|---|
| GET | `/api/tasks` | Tüm görevleri listeler |
| POST | `/api/tasks` | Yeni görev oluşturur |
| GET | `/api/tasks/:id` | ID üzerinden belirli bir görevi getirir |
| PUT | `/api/tasks/:id` | Mevcut görevi günceller |
| DELETE | `/api/tasks/:id` | Belirli bir görevi siler |

## 7. Görev Veri Yapısı

Her görev aşağıdaki alanlardan oluşmaktadır:

```json
{
  "id": 1,
  "title": "Build Login API",
  "description": "Develop user authentication",
  "assignee": "Ibrahim",
  "priority": "high",
  "status": "pending"
}
```

**Öncelik değerleri:**

- `low` – Düşük
- `medium` – Orta
- `high` – Yüksek

**Görev durumları:**

- `pending` – Beklemede
- `in_progress` – Devam ediyor
- `completed` – Tamamlandı

## 8. Filtreleme ve Sayfalama

TASKFLOW, görevleri farklı kriterlere göre filtreleme ve sayfalama özelliklerini desteklemektedir.

**Duruma göre filtreleme:**

```text
GET /api/tasks?status=pending
```

**Önceliğe göre filtreleme:**

```text
GET /api/tasks?priority=high
```

**Sorumlu kişiye göre filtreleme:**

```text
GET /api/tasks?assignee=Ibrahim
```

**Birden fazla filtreyi birlikte kullanma:**

```text
GET /api/tasks?status=pending&priority=high
```

**Sayfalama:**

```text
GET /api/tasks?page=1&limit=2
```

Sayfalama yanıtı aşağıdaki bilgileri içerir:

- Toplam görev sayısı (`totalTasks`)
- Mevcut sayfa (`currentPage`)
- Toplam sayfa sayısı (`totalPages`)
- İlgili sayfadaki görevler (`tasks`)

## 9. Middleware Yapısı

### Logger Middleware

Logger middleware, API'ye gelen HTTP isteklerinin metodunu, endpoint bilgisini ve zaman damgasını terminale kaydeder.

### Validation Middleware

Validation middleware, yeni görev oluşturulurken gerekli alanların kontrol edilmesini sağlar.

Kontrol edilen alanlar:

- `title`
- `assignee`
- `priority`

Ayrıca öncelik değerinin `low`, `medium` veya `high` seçeneklerinden biri olup olmadığı kontrol edilir.

Eksik veya geçersiz veri gönderildiğinde API, `400 Bad Request` durum koduyla açıklayıcı bir hata mesajı döndürür.

## 10. Veri Depolama

TASKFLOW, görev verilerini JavaScript dizisi (array) kullanarak bellekte saklamaktadır.

Bu nedenle sunucu yeniden başlatıldığında oluşturulan veya güncellenen görev verileri sıfırlanır. Mevcut proje kapsamında kalıcı bir veritabanı kullanılmamaktadır.

## 11. Test Süreci

API endpoint'leri Postman kullanılarak test edilmiştir.

Gerçekleştirilen testler:

1. GET – Tüm görevleri listeleme
2. POST – Yeni görev oluşturma
3. GET – ID üzerinden görev görüntüleme
4. PUT – Görev güncelleme
5. DELETE – Görev silme
6. POST – Eksik veya geçersiz verilerle validation testi
7. GET – Filtreleme testi
8. GET – Sayfalama testi

Test sonuçlarına ait ekran görüntüleri projenin `screenshots/` klasöründe bulunmaktadır.

## 12. Gelecekte Yapılabilecek Geliştirmeler

- Kalıcı veri saklama için veritabanı entegrasyonu
- Kullanıcı kimlik doğrulama ve yetkilendirme
- Daha kapsamlı veri doğrulama mekanizmaları
- Görev raporlama servisleri
- Gelişmiş arama ve sıralama özellikleri
- Görev yönetimi için kullanıcı arayüzü geliştirilmesi