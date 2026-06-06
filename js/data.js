const menuData = [
  // Ayam Geprek
  { id: 1, nama: "Ayam Crispy Saus Sachet", kategori: "ayam-geprek", harga: 15000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 2, nama: "Ayam Geprek Fire & Velvet", kategori: "ayam-geprek", harga: 22000, featured: true, badge: "Best Seller", gambar: "assets/images/menu/fire_velvet.png" },
  { id: 3, nama: "Ayam Geprek Sambal Hijau", kategori: "ayam-geprek", harga: 18000, featured: true, gambar: "assets/images/menu/sambal_hijau.png" },
  { id: 4, nama: "Ayam Geprek Saus Bawang Putih", kategori: "ayam-geprek", harga: 20000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 5, nama: "Ayam Geprek Sambal Merah", kategori: "ayam-geprek", harga: 18000, featured: true, gambar: "assets/images/menu/sambal_merah.png" },
  { id: 6, nama: "Ayam Geprek Chili Oil", kategori: "ayam-geprek", harga: 20000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 7, nama: "Ayam Geprek Cheese Spicy Mayo", kategori: "ayam-geprek", harga: 23000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 8, nama: "Ayam Geprek Rose Mayo", kategori: "ayam-geprek", harga: 23000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 9, nama: "Ayam Geprek Keju", kategori: "ayam-geprek", harga: 22000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 10, nama: "Ayam Geprek Mozarella", kategori: "ayam-geprek", harga: 25000, featured: true, badge: "Best Seller", gambar: "assets/images/menu/mozarella.png" },
  { id: 11, nama: "Ayam Geprek Saus Mentai", kategori: "ayam-geprek", harga: 24000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 12, nama: "Ayam Geprek Saus Barbeque", kategori: "ayam-geprek", harga: 21000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 13, nama: "Ayam Geprek Korean Sauce", kategori: "ayam-geprek", harga: 22000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },
  { id: 14, nama: "Ayam Geprek Saus Keju", kategori: "ayam-geprek", harga: 22000, featured: false, gambar: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80" },

  // Mie Pedas
  { id: 15, nama: "Mie Iblis", kategori: "mie", harga: 15000, featured: false, gambar: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=80" },
  { id: 16, nama: "Mie Setan", kategori: "mie", harga: 15000, featured: false, gambar: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=80" },
  { id: 17, nama: "Mie Geprek Keju", kategori: "mie", harga: 20000, featured: false, gambar: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=80" },
  { id: 18, nama: "Mie Geprek Cheese Spicy Mayo", kategori: "mie", harga: 22000, featured: false, gambar: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=80" },
  { id: 19, nama: "Mie Geprek Mozarella", kategori: "mie", harga: 24000, featured: false, gambar: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=80" },

  // Pempek
  { id: 20, nama: "Pempek Komplit Isi 4", kategori: "pempek", harga: 20000, featured: false, gambar: "https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?auto=format&fit=crop&w=500&q=80" },
  { id: 21, nama: "Pempek Kapal Selam", kategori: "pempek", harga: 12000, featured: false, gambar: "https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?auto=format&fit=crop&w=500&q=80" },
  { id: 22, nama: "Pempek Kulit", kategori: "pempek", harga: 3000, featured: false, gambar: "https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?auto=format&fit=crop&w=500&q=80" },
  { id: 23, nama: "Pempek Pentol", kategori: "pempek", harga: 3000, featured: false, gambar: "https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?auto=format&fit=crop&w=500&q=80" },
  { id: 24, nama: "Pempek Lenjer", kategori: "pempek", harga: 3000, featured: false, gambar: "https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?auto=format&fit=crop&w=500&q=80" },

  // Gorengan
  { id: 25, nama: "Gorengan", kategori: "gorengan", harga: 1500, featured: false, gambar: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=500&q=80" }
];
