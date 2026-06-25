export function renderPosts(posts) {

    const container =
        document.getElementById(
            "postsContainer"
        );

    container.innerHTML = "";

    posts.forEach(post => {

        container.insertAdjacentHTML(
            "beforeend",
            `
            <div class="post">

                <h2>${post.title}</h2>

                <p>${post.content}</p>

                <button
                    class="editPostButton"
                    data-id="${post.id}">
                    Редагувати
                </button>

                <button
                    class="deletePostButton"
                    data-id="${post.id}">
                    Видалити
                </button>

            </div>
            `
        );

    });

}