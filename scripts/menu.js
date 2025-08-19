function addMenuBarItems(containerId) {
    const menuItems = [
        { name: 'Home', link: 'index.html' },
        { name: 'News', link: 'index.html' },
        { name: 'Sport', link: 'index.html' },
        { name: 'Business', link: 'index.html' },
        { name: 'Music', link: 'index.html' },
    ];

    let html = '';

    menuItems.forEach(item => {
        html += `
            <a class="menu-bar-item" href="${item.link}">${item.name}</a>
        `;
    });

    const menuBarContainer = document.getElementById(containerId);
    menuBarContainer.innerHTML += html;
}

addMenuBarItems('menu-bar-container');

