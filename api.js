const BASE_URL = "http://localhost:3000/posts";

export async function getPosts() {
    try {
        const response = await fetch(BASE_URL);
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function createPost(title, content) {
    try {
        await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                content
            })
        });
    } catch (error) {
        console.error(error);
    }
}

export async function updatePost(id, title, content) {
    try {
        await fetch(`${BASE_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                content
            })
        });
    } catch (error) {
        console.error(error);
    }
}

export async function deletePost(id) {
    try {
        await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        });
    } catch (error) {
        console.error(error);
    }
}