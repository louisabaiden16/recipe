const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    results.innerHTML = " ";

    if (value === "") return;

    const filtered = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(value)
    );

    filtered.forEach(recipe => {
        const li = document.createElement("li");
        li.textContent = recipe.name;
        li.style.cursor = "pointer";

        li.onclick = () => {
            window.location.href = recipe.page;
        };

        results.appendChild(li);
    });
});
