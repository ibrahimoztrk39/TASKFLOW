# TASKFLOW – Görev ve Proje Yönetim Sistemi API

## 1. Proje Hakkında

TASKFLOW, Node.js ve Express.js kullanılarak geliştirilmiş RESTful bir API projesidir. Görevlerin oluşturulmasını, listelenmesini, güncellenmesini, silinmesini, çalışanlara atanmasını ve durumlarının takip edilmesini sağlar.

Proje kapsamında görev verileri JavaScript dizisi (array) kullanılarak bellekte tutulmaktadır.

## 2. Özellikler

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID üzerinden belirli bir görevi görüntüleme
- Mevcut görevleri güncelleme
- Görev silme
- Görevleri durum, öncelik ve sorumlu kişiye göre filtreleme
- Sayfalama (pagination)
- Gelen görev verilerini doğrulama
- HTTP isteklerini özel middleware kullanarak kayıt altına alma

## 3. Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- Postman (API testleri)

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

Bilgisayarınızda Node.js kurulu olmalıdır.

Proje klasöründe terminali açarak gerekli bağımlılıkları yükleyin:

```bash
npm install
```

Sunucuyu başlatmak için:

```bash
node server.js
```

API aşağıdaki adres üzerinden çalışır:

`http://localhost:3000`

## 6. API Endpoint'leri

Temel URL: `http://localhost:3000/api/tasks`

| HTTP Metodu | Endpoint | Açıklama |
|---|---|---|
| GET | `/` | Tüm görevleri listeler |
| POST | `/` | Yeni görev oluşturur |
| GET | `/:id` | ID üzerinden belirli bir görevi getirir |
| PUT | `/:id` | Mevcut görevi günceller |
| DELETE | `/:id` | Belirli bir görevi siler |

## 7. Görev Veri Yapısı

Her görev aşağıdaki alanlardan oluşur:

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

Görevler URL parametreleri kullanılarak filtrelenebilir.

**Duruma göre filtreleme:**

`GET /api/tasks?status=pending`

**Önceliğe göre filtreleme:**

`GET /api/tasks?priority=high`

**Sorumlu kişiye göre filtreleme:**

`GET /api/tasks?assignee=Ibrahim`

**Birden fazla filtreyi birlikte kullanma:**

`GET /api/tasks?status=pending&priority=high`

**Sayfalama:**

`GET /api/tasks?page=1&limit=2`

Sayfalama yanıtı toplam görev sayısını, mevcut sayfayı, toplam sayfa sayısını ve ilgili sayfadaki görevleri içerir.

## 9. Middleware Yapısı

### Logger Middleware

Logger middleware, API'ye gelen HTTP isteklerinin metodunu, endpoint bilgisini ve zaman damgasını terminale kaydeder.

### Validation Middleware

Validation middleware, yeni görev oluşturulurken `title`, `assignee` ve `priority` alanlarının girilip girilmediğini kontrol eder.

Ayrıca öncelik değerinin geçerli olup olmadığını doğrular. Geçersiz isteklerde `400 Bad Request` yanıtı döndürülür.

## 10. Veri Depolama

TASKFLOW, görev verilerini JavaScript dizisi kullanarak bellekte saklamaktadır.

Bu nedenle sunucu yeniden başlatıldığında oluşturulan veya güncellenen görev verileri sıfırlanır. Verilerin kalıcı olarak saklanması için ileride bir veritabanı entegrasyonu yapılabilir.

## 11. Test Süreci

API endpoint'leri Postman kullanılarak test edilmiştir.

Gerçekleştirilen testler:

- Tüm görevleri listeleme
- Yeni görev oluşturma
- ID üzerinden görev görüntüleme
- Görev güncelleme
- Görev silme
- Eksik veya geçersiz görev verilerini test etme
- Filtreleme işlemlerini test etme
- Sayfalama işlemlerini test etme

Testlere ait ekran görüntüleri `screenshots/` klasöründe bulunmaktadır.

## 12. Gelecekte Yapılabilecek Geliştirmeler

- Kalıcı veri saklama için veritabanı entegrasyonu
- Kullanıcı kimlik doğrulama ve yetkilendirme
- Daha kapsamlı veri doğrulama mekanizmaları
- Gelişmiş görev raporlama özellikleri
- Görev yönetimi için kullanıcı arayüzü geliştirilmesi