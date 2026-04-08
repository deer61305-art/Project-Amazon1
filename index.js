let searchInput = document.getElementById("search-input");
let searchButton = document.getElementById("search-btn");

searchButton.addEventListener("click", function () {
    let value = searchInput.value.toLowerCase().trim();
    let sections = document.querySelectorAll(".mini");   

    sections.forEach(section => {

        let heading = section.querySelector("h4").innerText.toLowerCase();
        
        let products = section.querySelectorAll(".product");

        if (heading.includes(value)) {
            section.style.display = "";
            products.forEach(p => p.style.display = "");
        } else {

            let anyMatch = false;

            products.forEach(p => {
                let productName = p.querySelector("p").innerText.toLowerCase();
                if (productName.includes(value)) {
                    p.style.display = "";
                    anyMatch = true;
                } else {
                    p.style.display = "none"; 
                }
            });

            section.style.display = anyMatch ? "" : "none";
        }
    });
});
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchButton.click();
    }
});