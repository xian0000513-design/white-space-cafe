
/* White Space Cafe - Website Functions */

document.addEventListener("DOMContentLoaded", async () => {

  // 1. 首頁四張圖片輪播
  const hero = document.querySelector(".hero-slide");
  const heroImage = hero.querySelector("img");
  const dots = document.querySelectorAll(".dot");

  const bannerImages = [
    "assets/images/banner/banner1.jpg",
    "assets/images/banner/banner2.jpg",
    "assets/images/banner/banner3.jpg",
    "assets/images/banner/banner4.jpg"
  ];

  let currentSlide = 0;

  function showSlide(index) {
    currentSlide = index;
    heroImage.src = bannerImages[index];

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  setInterval(() => {
    showSlide((currentSlide + 1) % bannerImages.length);
  }, 5000);

  // 2. 載入品牌資料
  async function loadSiteSettings() {
    try {
      const response = await fetch("data/site.json");
      if (!response.ok) throw new Error("網站資料讀取失敗");

      const site = await response.json();

      if (site.brandName) {
        document.querySelector(".logo span").textContent =
          site.brandName;
        document.querySelector(".hero-content h1").textContent =
          site.brandName;
        document.querySelector(".footer h2").textContent =
          site.brandName;
      }

      if (site.brandChinese) {
        document.querySelector(".logo small").textContent =
          site.brandChinese;
        document.querySelector(".hero-content h2").textContent =
          site.brandChinese;
        document.querySelector(".footer p").textContent =
          site.brandChinese;
      }

      if (site.slogan) {
        document.querySelector(".hero-content p:last-of-type").textContent =
          site.slogan;
      }

      if (site.banners && site.banners.length) {
        site.banners.forEach((image, index) => {
          if (index < bannerImages.length && image) {
            bannerImages[index] = image;
          }
        });
        showSlide(0);
      }

      if (site.aboutImage) {
        document.querySelector(".about-content img").src =
          site.aboutImage;
      }

      if (site.address) {
        document.querySelector("#contact .contact-info")
          .querySelectorAll("p")[3].textContent = "地址｜" + site.address;
      }

      if (site.hours) {
        document.querySelector("#contact .contact-info")
          .querySelectorAll("p")[2].textContent = "營業時間｜" + site.hours;
      }

      if (site.instagram) {
        document.querySelector("#contact .contact-info")
          .querySelectorAll("p")[4].innerHTML =
          'Instagram｜<a href="' +
          site.instagram +
          '" target="_blank" rel="noopener noreferrer">前往社群</a>';
      }

      if (site.aboutText) {
        document.querySelector(".about-text p").textContent =
          site.aboutText;
      }

    } catch (error) {
      console.error("品牌資料載入失敗：", error);
    }
  }

  // 3. 載入商品資料
  async function loadProducts() {
    try {
      const response = await fetch("data/products/index.json");
      if (!response.ok) throw new Error("商品資料讀取失敗");

      const products = await response.json();

      const menuGrid = document.querySelector(".menu-grid");
      const popularGrid = document.querySelector(".popular-grid");

      menuGrid.innerHTML = "";
      popularGrid.innerHTML = "";

      products.forEach(product => {

        if (!product.active) return;

        if (product.category) {
          const card = document.createElement("article");
          card.className = "menu-card";

          card.innerHTML = `
            <img alt="">
            <div class="menu-card-content">
              <h3></h3>
              <p></p>
              <a href="#contact">歡迎前來品嚐 →</a>
            </div>
          `;

          card.querySelector("img").src = product.image;
          card.querySelector("img").alt = product.name;
          card.querySelector("h3").textContent = product.name;
          card.querySelector("p").textContent = product.description || "";

          menuGrid.appendChild(card);
        }

        if (product.popular) {
          const card = document.createElement("article");
          card.className = "product-card";

          card.innerHTML = `
            <span class="product-tag"></span>
            <img alt="">
            <h3></h3>
            <p></p>
            <strong></strong>
          `;

          card.querySelector(".product-tag").textContent =
            "BEST " + String(product.rank || 99).padStart(2, "0");

          card.querySelector("img").src = product.image;
          card.querySelector("img").alt = product.name;
          card.querySelector("h3").textContent = product.name;
          card.querySelector("p").textContent =
            product.description || "";

          card.querySelector("strong").textContent =
            "NT$ " + Number(product.price).toLocaleString("zh-TW");

          popularGrid.appendChild(card);
        }
      });

    } catch (error) {
      console.error("商品資料載入失敗：", error);
    }
  }

  await loadSiteSettings();
  await loadProducts();

});
