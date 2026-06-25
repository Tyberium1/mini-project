import {
    getPosts,
    createPost,
    updatePost,
    deletePost
} from "./api.js";

import {
    renderPosts
} from "./render.js";

document
    .getElementById("createPostForm")
    .addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            const title =
                document.getElementById(
                    "titleInput"
                ).value;

            const content =
                document.getElementById(
                    "contentInput"
                ).value;

            await createPost(
                title,
                content
            );

            const posts =
                await getPosts();

            renderPosts(posts);

            event.target.reset();
        }
    );

document.addEventListener(
    "click",
    async event => {

        if (
            event.target.classList.contains(
                "deletePostButton"
            )
        ) {

            const id =
                event.target.dataset.id;

            await deletePost(id);

            const posts =
                await getPosts();

            renderPosts(posts);
        }

        if (
            event.target.classList.contains(
                "editPostButton"
            )
        ) {

            const id =
                event.target.dataset.id;

            const title =
                prompt(
                    "Новий заголовок"
                );

            const content =
                prompt(
                    "Новий текст"
                );

            if (!title || !content)
                return;

            await updatePost(
                id,
                title,
                content
            );

            const posts =
                await getPosts();

            renderPosts(posts);
        }
    }
);

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        async event => {

            const query =
                event.target.value
                    .toLowerCase();

            const posts =
                await getPosts();

            const filtered =
                posts.filter(post =>
                    post.title
                        .toLowerCase()
                        .includes(query)
                    ||
                    post.content
                        .toLowerCase()
                        .includes(query)
                );

            renderPosts(filtered);
        }
    );

async function startApp() {

    const posts =
        await getPosts();

    renderPosts(posts);
}

startApp();