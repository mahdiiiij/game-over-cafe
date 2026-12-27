const products = [

    // BREAKFAST

    {
        name: "صبحانه ایرانی",
        category: "breakfast",
        label: "صبحانه",
        emoji: "🍳",
        image: "images/irani.jpg"
    },

    {
        name: "املت",
        category: "breakfast",
        label: "صبحانه",
        emoji: "🍳",
        image: "images/omlet.jpg"
    },

    {
        name: "نیمرو",
        category: "breakfast",
        label: "صبحانه",
        emoji: "🍳",
        image: "images/nimro.jpg"
    },

    {
        name: "سوسیس تخم مرغ",
        category: "breakfast",
        label: "صبحانه",
        emoji: "🍳",
        image: "images/sosistokhm.jpg"
    },


    // FAST FOOD

    {
        name: "سوسیس بندری",
        category: "fastfood",
        label: "فست فود",
        emoji: "🍔",
        image: "images/bandari.jpg"
    },

    {
        name: "سوسیس هندی",
        category: "fastfood",
        label: "فست فود",
        emoji: "🌭",
        image: "images/hendi.jpg"
    },

    {
        name: "اسنک",
        category: "fastfood",
        label: "فست فود",
        emoji: "🥪",
        image: "images/snak.jpg"
    },


    // APPETIZER

    {
        name: "سیب زمینی",
        category: "snack",
        label: "پیش غذا",
        emoji: "🍟",
        image: "images/sib.jpg"
    },


    // COFFEE

    {
        name: "اسپرسو تک",
        category: "coffee",
        label: "قهوه",
        emoji: "☕",
        image: "images/spersotak.jpg"
    },

    {
        name: "اسپرسو دوبل",
        category: "coffee",
        label: "قهوه",
        emoji: "☕",
        image: "images/dobl.jpg"
    },

    {
        name: "کاپوچینو",
        category: "coffee",
        label: "قهوه",
        emoji: "☕",
        image: "images/kapo.jpg"
    },

    {
        name: "لاته",
        category: "coffee",
        label: "قهوه",
        emoji: "☕",
        image: "images/late.jpg"
    },


    // HOT DRINKS

    {
        name: "هات چاکلت",
        category: "hot",
        label: "نوشیدنی گرم",
        emoji: "🍫",
        image: "images/hotchaklet.jpg"
    },

    {
        name: "وایت چاکلت",
        category: "hot",
        label: "نوشیدنی گرم",
        emoji: "☕",
        image: "images/waitchaklet.jpg"
    },

    {
        name: "چای ماسالا",
        category: "hot",
        label: "نوشیدنی گرم",
        emoji: "🍵",
        image: "images/masala.jpg"
    },

    {
        name: "چای کرک",
        category: "hot",
        label: "نوشیدنی گرم",
        emoji: "🍵",
        image: "images/kerak.jpg"
    },

    {
        name: "چای ایرانی",
        category: "hot",
        label: "نوشیدنی گرم",
        emoji: "🍵",
        image: "images/chayirani.jpg"
    },

    {
        name: "انواع دمنوش",
        category: "hot",
        label: "نوشیدنی گرم",
        emoji: "🫖",
        image: "images/damnosh.jpg"
    },


    // COLD DRINKS

    {
        name: "آیس لاته",
        category: "cold",
        label: "نوشیدنی سرد",
        emoji: "🧊",
        image: "images/aislate.jpg"
    },

    {
        name: "مانجو",
        category: "cold",
        label: "نوشیدنی سرد",
        emoji: "🥤",
        image: "images/manjo.jpg"
    },

    {
        name: "انواع عرقیات",
        category: "cold",
        label: "نوشیدنی سرد",
        emoji: "🍹",
        image: "images/araghiat.jpg"
    },

    {
        name: "دلستر",
        category: "cold",
        label: "نوشیدنی سرد",
        emoji: "🍺",
        image: "images/delester.jpg"
    },

    {
        name: "رانی",
        category: "cold",
        label: "نوشیدنی سرد",
        emoji: "🧃",
        image: "images/rani.jpg"
    },

    {
        name: "نوشابه",
        category: "cold",
        label: "نوشیدنی سرد",
        emoji: "🥤",
        image: "images/noshabe.jpg"
    },


    // CAKE

    {
        name: "انواع کیک",
        category: "cake",
        label: "کیک",
        emoji: "🍰",
        image: "images/cake.jpg"
    },


    // HOOKAH
    {
        name: "انواع قلیان",
        category: "hookah",
        label: "قلیان",
        emoji: "💨",
        image: "images/ghelyan.jpg"
    }

];


// دریافت عناصر HTML

const productContainer =
    document.getElementById("products");

const searchInput =
    document.getElementById("searchInput");

const categoryButtons =
    document.querySelectorAll(".category-btn");

const emptyMessage =
    document.getElementById("emptyMessage");


// دسته بندی انتخاب شده

let selectedCategory = "all";


// تابع نمایش محصولات

function displayProducts(items) {

    productContainer.innerHTML = "";

    if (items.length === 0) {

        emptyMessage.style.display = "block";

        return;

    }

    emptyMessage.style.display = "none";

    
    items.forEach(function(product) {

        const card =
            document.createElement("div");

        card.classList.add("product-card");

    
        card.innerHTML = `
    
            <div class="product-image">

                <img src="${product.image}"
                     alt="${product.name}">

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.label}</p>

            </div>

       `;


        // اگر عکس وجود نداشت

        const image = card.querySelector("img");

        image.onerror = function() {

            this.parentElement.textContent =
                product.emoji;

        };


        productContainer.appendChild(card);

    });

}


// تابع فیلتر محصولات

function filterProducts() {

    const searchText =
        searchInput.value.trim();

    const filteredProducts =
        products.filter(function(product) {

            const categoryMatch =

                selectedCategory === "all" ||

                product.category === selectedCategory;


            const searchMatch =

                product.name.includes(searchText);


            return categoryMatch && searchMatch;

        });


    displayProducts(filteredProducts);

}


// عملکرد دکمه های دسته بندی

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {


        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        selectedCategory =
            button.dataset.category;


        filterProducts();

    });

});


// عملکرد جستجوی زنده

searchInput.addEventListener(
    "input",
    filterProducts
);


// نمایش اولیه تمام محصولات

displayProducts(products);