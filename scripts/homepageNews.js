class NewsCategory {
    constructor(categoryName, containerId, itemClass, imageClass, news = []) {
        this.categoryName = categoryName;
        this.containerId = containerId;
        this.itemClass = itemClass;
        this.imageClass = imageClass;
        this.news = news;
    }

    addNewsItem(title, image, alt, text) {
        this.news.push({ title, image, alt, text });
    }

    renderNews() {
        const container = document.getElementById(this.containerId);
        let html = this.categoryName !== 'main' ? `<div class="news-category-name">${this.categoryName}</div>` : ''; 

        this.news.forEach(newsItem => {
            html += `
                <div class="${this.itemClass}">
                    <img class="${this.imageClass}" src="${newsItem.image}" alt="${newsItem.alt}">
                    <p>${newsItem.text}</p>
                </div>
            `;
        });

        container.innerHTML += html;
    }
};

const categories = [
     new NewsCategory(
        'main',

        'main-news-container', 
        'main-news-item',
        'main-news-image',
        [
            { title: 'title', image: 'images/main-news.jpg', alt: 'Main news', text: `
                Aliquam condimentum, metus sit amet aliquet volutpat,
                mauris lectus pretium nisl, eu malesuada nisl neque
                augue sem ornare dui, sit amet posuere turpis enim vel
                sem. Maecenas velit urna, dictum at enim finibus, congue
                suscipit felis. Vestibulum vulputate, ex id dictum interdum,
                metus purus ornare magna, dictum pretium dolor eros ut enim.
                eget magna. Nullam aliquam, quam in rhoncus faucibus,
                Maecenas auctor suscipit nibh, sit amet iaculis nunc cursus sed.
            `},
            { title: 'title', image: 'images/main-news.jpg', alt: 'Main news', text: `
                Suspendisse hendrerit arcu non fringilla molestie.
                Proin turpis lacus, consequat aliquam congue in,
                tincidunt vitae neque. Donec ultricies convallis libero vel
                sollicitudin. Nam vulputate consequat massa, ut hendrerit nunc.
                Donec sodales ligula in diam gravida, et dictum nibh facilisis. Nullam.
            `}
        ]
    ),
    new NewsCategory(
        'sport',

        'sports-news-container',
        'sports-news-item',
        'sports-news-image',
        [
            { title: 'title', image: 'images/sports-news.jpg', alt: 'Sports news', text: `
                Aliquam condimentum, metus sit amet aliquet volutpat,
                mauris lectus pretium nisl, eu malesuada nisl neque
                eget magna. Nullam aliquam, quam in rhoncus faucibus,
                augue sem ornare dui, sit amet posuere turpis enim vel
                sem. Maecenas velit urna, dictum at enim finibus, congue
                suscipit felis. Vestibulum vulputate, ex id dictum interdum,
                metus purus ornare magna, dictum pretium dolor eros ut enim.
                Maecenas auctor suscipit nibh, sit amet iaculis nunc cursus sed.
            `},
            { title: 'title', image: 'images/sports-news.jpg', alt: 'Sports news', text: `
                In euismod id ex a vestibulum. Suspendisse lacinia condimentum suscipit. 
                Curabitur diam augue, scelerisque id leo ut, ultricies molestie neque. 
                Vivamus sollicitudin molestie lectus, sed dignissim justo elementum id. 
                Vestibulum venenatis lacus eget magna tempor, quis volutpat elit condimentum. 
                Duis eu iaculis nunc. Morbi ultricies eu libero ac faucibus. Morbi eu porttitor arcu.
                Mauris rutrum eros gravida sodales consectetur. Phasellus nec diam varius, finibus ex vitae, tincidunt sem. 
                Aenean sed nunc congue, vestibulum purus et, tristique nibh. Mauris ac finibus mi, ut blandit nulla. 
                Nulla luctus mauris sit amet molestie lobortis. Ut at est ut libero porttitor lobortis. Aenean orci mauris, iaculis nec enim pharetra, maximus volutpat nunc.
            `}
        ]
    )
];

categories.forEach(category => category.renderNews());

const registerButtonClass = '.register-button';
const registerPage = 'register.html';

document.querySelector(registerButtonClass).onclick = function() {
    location.href = registerPage;
}
