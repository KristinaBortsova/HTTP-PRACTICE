const resultDiv = document.getElementById("result");

// Функция для получения всех постов
async function getAllPosts() {
    // Показываем индикатор загрузки
    resultDiv.innerHTML = '<p class="text-center text-gray-500 animate-pulse">Загрузка постов...</p>';
    
    try {
        // Выполняем GET запрос к API
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error(`HTTP ${res.status}`); // Проверяем успешность запроса
        const posts = await res.json();
        
        // Формируем HTML для первых 10 постов
        let html = "<h3 class='text-xl font-bold mb-4'>Найдено ${posts.length} постов (показываем первые 10)</h3>";
        posts.slice(0, 10).forEach((post) => {
            html +=
                `<div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                    <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                    <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                    <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        userID: ${post.userId} • postID: ${post.id}
                    </div>
                </div>`
        });
        resultDiv.innerHTML = html; // Выводим результат на страницу
        
    } catch (err) {
        // Обрабатываем ошибки (сеть, неверный URL, etc)
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}

// Функция для получения конкретного поста (ID = 5)
async function getPost5() {
    resultDiv.innerHTML = '<p class="text-center text-gray-500 animate-pulse">Загружаем пост #5...</p>';
    
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/5"); // Запрос конкретного поста
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const post = await res.json();
        
        // Отображаем один пост с синей рамкой
        resultDiv.innerHTML = `
            <div class="mb-6 p-5 border border-blue-200 dark:border-blue-800 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <h4 class="text-xl font-bold mb-2">${post.title}</h4>
                <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    userID: ${post.userId} • postID: ${post.id}
                </div>
            </div>
        `;
    } catch (err) {
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}

// Функция для создания нового поста
async function createPost() {
    resultDiv.innerHTML = '<p class="text-center text-gray-500 animate-pulse">Создаём пост...</p>';
    
    try {
        // Отправляем POST запрос с данными нового поста
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: 'POST', // Указываем метод POST
            headers: { 'Content-Type': 'application/json' }, // Говорим, что отправляем JSON
            body: JSON.stringify({ // Превращаем объект в JSON строку
                title: 'Мой новый пост',
                body: 'Содержание моего нового поста',
                userId: 1
            })
        });
        
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const newPost = await res.json(); // Получаем созданный пост с сервера
        
        // Показываем результат создания
        resultDiv.innerHTML = `
            <div class="p-5 border border-purple-200 dark:border-purple-800 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                <h4 class="text-xl font-bold mb-2"> Пост создан (ID: ${newPost.id})</h4>
                <pre class="bg-gray-100 dark:bg-gray-800 p-3 rounded mt-3 text-sm overflow-x-auto">${JSON.stringify(newPost, null, 2)}</pre>
            </div>
        `;
    } catch (err) {
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}

// Навешиваем обработчики событий на кнопки
document.getElementById("getAllPostsBtn").addEventListener("click", getAllPosts);
document.getElementById("getPost5Btn").addEventListener("click", getPost5);
document.getElementById("createPostBtn").addEventListener("click", createPost);