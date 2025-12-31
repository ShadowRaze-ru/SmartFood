// Основной JavaScript файл для проекта SmartFood Landing

// Данные для товаров (блюд)
const menuItems = [
    {
        id: 1,
        name: "Овсянка с ягодами и медом",
        description: "Полезный завтрак из овсяных хлопьев с свежими ягодами, медом и орехами",
        price: 320,
        category: "breakfast",
        calories: 280,
        image: "🍓"
    },
    {
        id: 2,
        name: "Салат Цезарь с курицей",
        description: "Классический салат с куриной грудкой, листьями салата, сухариками и соусом цезарь",
        price: 450,
        category: "lunch",
        calories: 350,
        image: "🥗"
    },
    {
        id: 3,
        name: "Лосось на гриле с овощами",
        description: "Филе лосося на гриле с сезонными овощами и лимонным соусом",
        price: 620,
        category: "dinner",
        calories: 420,
        image: "🐟"
    },
    {
        id: 4,
        name: "Киноа с овощами и тофу",
        description: "Вегетарианское блюдо из киноа с тофу, овощами и соевым соусом",
        price: 380,
        category: "vegan",
        calories: 320,
        image: "🌱"
    },
    {
        id: 5,
        name: "Куриная грудка с брокколи",
        description: "Низкоуглеводное блюдо из куриной грудки с брокколи на пару",
        price: 410,
        category: "lowcarb",
        calories: 290,
        image: "🥦"
    },
    {
        id: 6,
        name: "Греческий салат",
        description: "Свежие овощи, сыр фета, оливки и оливковое масло",
        price: 350,
        category: "salad",
        calories: 220,
        image: "🥙"
    },
    {
        id: 7,
        name: "Смузи-боул с фруктами",
        description: "Густой смузи с бананом, ягодами, гранолой и семенами чиа",
        price: 280,
        category: "breakfast",
        calories: 250,
        image: "🍌"
    },
    {
        id: 8,
        name: "Тыквенный суп-пюре",
        description: "Нежный суп-пюре из тыквы с кокосовым молоком и тыквенными семечками",
        price: 320,
        category: "lunch",
        calories: 180,
        image: "🎃"
    },
    {
        id: 9,
        name: "Фитнес-чизкейк",
        description: "Полезный десерт из творога с ягодами без сахара",
        price: 290,
        category: "dessert",
        calories: 210,
        image: "🍰"
    },
    {
        id: 10,
        name: "Омлет с овощами и зеленью",
        description: "Белковый омлет с болгарским перцем, помидорами и свежей зеленью",
        price: 340,
        category: "breakfast",
        calories: 270,
        image: "🍳"
    },
    {
        id: 11,
        name: "Куриный суп с лапшой",
        description: "Ароматный куриный бульон с домашней лапшой и овощами",
        price: 380,
        category: "lunch",
        calories: 240,
        image: "🍜"
    },
    {
        id: 12,
        name: "Творожная запеканка",
        description: "Нежная запеканка из творога с изюмом и ванилью",
        price: 310,
        category: "dessert",
        calories: 230,
        image: "🥧"
    }
];

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация мобильного меню
    initMobileMenu();
    
    // Инициализация фильтра товаров (если на странице меню)
    if (document.querySelector('.menu-filter')) {
        initFilter();
        loadMenuItems();
        
        // Обработка параметров URL для фильтрации по категории
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        if (category) {
            const filterBtn = document.querySelector(`[data-filter="${category}"]`);
            if (filterBtn) {
                filterBtn.click();
            }
        }
    }
    
    // Инициализация FAQ аккордеона (если на странице контактов)
    if (document.querySelector('.faq-item')) {
        initFAQ();
    }
    
    // Загрузка популярных блюд на главной странице
    if (document.querySelector('.dishes-grid')) {
        loadPopularDishes();
    }
    
    // Обработка формы контактов
    if (document.getElementById('contact-form')) {
        initContactForm();
    }
});

// Инициализация мобильного меню
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }
}

// Инициализация фильтра товаров
function initFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const resetFiltersBtn = document.getElementById('reset-filters');
    
    let currentFilter = 'all';
    let currentSearch = '';
    let currentSort = 'default';
    
    // Обработка кликов по кнопкам фильтра
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Удаляем активный класс у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Устанавливаем текущий фильтр
            currentFilter = this.getAttribute('data-filter');
            
            // Применяем фильтры
            applyFilters();
        });
    });
    
    // Обработка ввода в поле поиска
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearch = this.value.toLowerCase().trim();
            applyFilters();
        });
    }
    
    // Обработка изменения сортировки
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            applyFilters();
        });
    }
    
    // Обработка кнопки сброса фильтров
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', function() {
            // Сбрасываем фильтры
            filterButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelector('[data-filter="all"]').classList.add('active');
            
            if (searchInput) searchInput.value = '';
            if (sortSelect) sortSelect.value = 'default';
            
            currentFilter = 'all';
            currentSearch = '';
            currentSort = 'default';
            
            applyFilters();
        });
    }
    
    // Функция применения фильтров
    function applyFilters() {
        let filteredItems = [...menuItems];
        
        // Применяем фильтр по категории
        if (currentFilter !== 'all') {
            filteredItems = filteredItems.filter(item => item.category === currentFilter);
        }
        
        // Применяем поиск
        if (currentSearch) {
            filteredItems = filteredItems.filter(item => 
                item.name.toLowerCase().includes(currentSearch) || 
                item.description.toLowerCase().includes(currentSearch)
            );
        }
        
        // Применяем сортировку
        filteredItems = sortItems(filteredItems, currentSort);
        
        // Отображаем отфильтрованные товары
        displayMenuItems(filteredItems);
    }
    
    // Функция сортировки товаров
    function sortItems(items, sortType) {
        const sortedItems = [...items];
        
        switch (sortType) {
            case 'price-asc':
                sortedItems.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sortedItems.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                sortedItems.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                sortedItems.sort((a, b) => b.name.localeCompare(a.name));
                break;
            default:
                // По умолчанию - без сортировки или исходный порядок
                break;
        }
        
        return sortedItems;
    }
}

// Загрузка товаров в меню
function loadMenuItems() {
    displayMenuItems(menuItems);
}

// Отображение товаров в меню
function displayMenuItems(items) {
    const menuGrid = document.getElementById('menu-grid');
    const noResults = document.getElementById('no-results');
    
    if (!menuGrid) return;
    
    // Очищаем контейнер
    menuGrid.innerHTML = '';
    
    // Если товаров нет, показываем сообщение
    if (items.length === 0) {
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    // Скрываем сообщение об отсутствии результатов
    if (noResults) noResults.style.display = 'none';
    
    // Создаем элементы для каждого товара
    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        
        // Формируем название категории для отображения
        const categoryNames = {
            'breakfast': 'Завтрак',
            'lunch': 'Обед',
            'dinner': 'Ужин',
            'vegan': 'Вегетарианское',
            'lowcarb': 'Низкоуглеводное',
            'salad': 'Салат',
            'dessert': 'Десерт'
        };
        
        menuItem.innerHTML = `
            <div class="item-image">${item.image}</div>
            <div class="item-content">
                <div class="item-header">
                    <h3 class="item-title">${item.name}</h3>
                    <div class="item-price">${item.price} ₽</div>
                </div>
                <p class="item-description">${item.description}</p>
                <div class="item-footer">
                    <span class="item-category">${categoryNames[item.category] || item.category}</span>
                    <span class="item-calories"><i class="fas fa-fire"></i> ${item.calories} ккал</span>
                </div>
            </div>
        `;
        
        menuGrid.appendChild(menuItem);
    });
}

// Загрузка популярных блюд на главной странице
function loadPopularDishes() {
    const dishesGrid = document.querySelector('.dishes-grid');
    if (!dishesGrid) return;
    
    // Выбираем 6 случайных блюд для отображения на главной
    const popularDishes = [...menuItems]
        .sort(() => 0.5 - Math.random())
        .slice(0, 6);
    
    // Формируем название категории для отображения
    const categoryNames = {
        'breakfast': 'Завтрак',
        'lunch': 'Обед',
        'dinner': 'Ужин',
        'vegan': 'Вегетарианское',
        'lowcarb': 'Низкоуглеводное',
        'salad': 'Салат',
        'dessert': 'Десерт'
    };
    
    popularDishes.forEach(dish => {
        const dishCard = document.createElement('div');
        dishCard.className = 'dish-card';
        
        dishCard.innerHTML = `
            <div class="dish-image">${dish.image}</div>
            <div class="dish-content">
                <h3 class="dish-title">${dish.name}</h3>
                <p class="dish-description">${dish.description}</p>
                <div class="dish-footer">
                    <div class="dish-price">${dish.price} ₽</div>
                    <span class="dish-category">${categoryNames[dish.category] || dish.category}</span>
                </div>
            </div>
        `;
        
        dishesGrid.appendChild(dishCard);
    });
}

// Инициализация FAQ аккордеона
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Закрываем все открытые элементы
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Переключаем текущий элемент
            item.classList.toggle('active');
        });
    });
}

// Инициализация формы контактов
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем данные формы
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // В реальном проекте здесь был бы AJAX запрос на сервер
            // Для демо просто показываем сообщение об успехе
            alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
            
            // Сбрасываем форму
            contactForm.reset();
        });
    }
}