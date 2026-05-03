const data = {
    produtos: [
        {
            "id": 1,
            "nome": "Intel Core i9-14900K",
            "preco": 2899.9,
            "categoria": "Processador",
            "imagem": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSUw-t7mcsV1njOF7-B9MZLhj_rl_-4PQnZ2EqUlGDkAAaYpuHjkMKpOulDXQAPOLrHNrukyCqzlYBtjA2vN2IGawYvoRarGQ",
            "descricao": "Processador Intel de 24 núcleos (8P+16E), clock de até 6.0 GHz, ideal para workstations e jogos exigentes.",
            "emEstoque": true
        },
        {
            "id": 2,
            "nome": "AMD Ryzen 9 7950X",
            "preco": 3299.9,
            "categoria": "Processador",
            "imagem": "https://images.tcdn.com.br/img/img_prod/15959/processador_amd_ryzen_9_7950x_4_5ghz_5_7ghz_turbo_16_core_36_thread_cache_64mb_am5_19119_1_bab39feee9d32439a857e97122fd2340.png",
            "descricao": "Processador AMD com 16 núcleos e 32 threads, arquitetura Zen 4, TDP de 170W, excelente para criação de conteúdo.",
            "emEstoque": true
        },
        {
            "id": 3,
            "nome": "Intel Core i5-13600K",
            "preco": 1499.9,
            "categoria": "Processador",
            "imagem": "https://images.kabum.com.br/produtos/fotos/sync_mirakl/406913/xlarge/Processador-Intel-Core-I5-13600K-2-6GHz-5-1GHz-Max-Turbo-Cache-24MB-20-Threads-LGA-1700-BX8071513600KI_1773864925.jpg",
            "descricao": "Processador Intel 14 núcleos (6P+8E), até 5.1 GHz, ótimo custo-benefício para gamers e usuários avançados.",
            "emEstoque": false
        },
        {
            "id": 4,
            "nome": "Kingston Fury Beast 32GB DDR5",
            "preco": 649.9,
            "categoria": "Memória RAM",
            "imagem": "https://m.media-amazon.com/images/I/715QXNdKxiL._AC_UF894,1000_QL80_.jpg",
            "descricao": "Kit 2x16GB DDR5 6000MHz CL36, compatível com Intel XMP 3.0 e AMD EXPO, dissipador de alumínio.",
            "emEstoque": true
        },
        {
            "id": 5,
            "nome": "Corsair Vengeance 16GB DDR5",
            "preco": 389.9,
            "categoria": "Memória RAM",
            "imagem": "https://m.media-amazon.com/images/I/61EVf-QxpvL.jpg",
            "descricao": "Módulo DDR5 5600MHz CL40, perfil baixo para compatibilidade com coolers grandes, latência otimizada.",
            "emEstoque": true
        },
        {
            "id": 6,
            "nome": "G.Skill Trident Z5 RGB 64GB DDR5",
            "preco": 1349.9,
            "categoria": "Memória RAM",
            "imagem": "https://m.media-amazon.com/images/I/71DiVTefKBL._AC_UF894,1000_QL80_.jpg",
            "descricao": "Kit 2x32GB DDR5 6400MHz CL32 com iluminação RGB endereçável, topo de linha para entusiastas.",
            "emEstoque": false
        },
        {
            "id": 7,
            "nome": "NVIDIA GeForce RTX 4090",
            "preco": 12999.9,
            "categoria": "Placa de Vídeo",
            "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYOEls9CEl_77KMj5IRnMZlj1M9WUH3qW_yA&s",
            "descricao": "GPU NVIDIA Ada Lovelace com 24GB GDDR6X, 16384 CUDA cores, ideal para 4K, ray tracing e IA generativa.",
            "emEstoque": true
        },
        {
            "id": 8,
            "nome": "AMD Radeon RX 7900 XTX",
            "preco": 6799.9,
            "categoria": "Placa de Vídeo",
            "imagem": "https://www.gigabyte.com/FileUpload/Global/KeyFeature/2235/innergigabyteimages/kfimg.png",
            "descricao": "GPU AMD RDNA 3 com 24GB GDDR6, 6144 stream processors, excelente para 4K gaming sem compromissos.",
            "emEstoque": true
        },
        {
            "id": 9,
            "nome": "NVIDIA GeForce RTX 4070 Ti Super",
            "preco": 4299.9,
            "categoria": "Placa de Vídeo",
            "imagem": "https://www.notebookcheck.info/fileadmin/Notebooks/News/_nc4/GeForce-RTX-4070-SUPER-Image.jpg",
            "descricao": "GPU NVIDIA com 16GB GDDR6X, ótima relação desempenho/preço para 1440p e início de 4K gaming.",
            "emEstoque": false
        }
    ]
}

function formatPrice(preco){
    return "R$ " + preco.toFixed(2);
}

function createProductCard(produto) {
    const card = document.createElement("div");
    card.setAttribute("data-id", String(produto.id));
    card.classList.add("card");

    const titulo = document.createElement("h3");
    titulo.classList.add("data-titulo");
    titulo.textContent = produto.nome;

    const imagem = document.createElement("img");
    imagem.classList.add("data-imagem");
    imagem.setAttribute("src", produto.imagem);
    imagem.setAttribute("alt", produto.nome);

    const categoria = document.createElement("p");
    categoria.classList.add("data-categoria");
    categoria.textContent = produto.categoria;

    const preco = document.createElement("p");
    preco.classList.add("data-preco");
    preco.textContent = formatPrice(produto.preco);

    const acoes = document.createElement("div");
    acoes.classList.add("card-acoes");

    const btnDetails = document.createElement("button");
    btnDetails.classList.add("btn-details");
    btnDetails.textContent = "Ver detalhes";

    const btnHighlight = document.createElement("button");
    btnHighlight.classList.add("btn-highlight");
    btnHighlight.textContent = "Destacar";

    card.appendChild(titulo);
    card.appendChild(imagem);
    card.appendChild(categoria);
    card.appendChild(preco);
    acoes.appendChild(btnDetails);
    acoes.appendChild(btnHighlight);
    card.appendChild(acoes);

    btnDetails.addEventListener("click", function () {
        showProductDetails(produto);
    });

    btnHighlight.addEventListener("click", function () {
        card.classList.toggle("highlight");
    });

    return card;
}

function renderProducts(produtos) {
    const productList = document.getElementById("product-list");
    if (!productList) {
        return;
    }

    const details = document.getElementById("product-details");
    productList.innerHTML = "";

    produtos.forEach(function (produto) {
        productList.appendChild(createProductCard(produto));
    });

    if (details) {
        productList.appendChild(details);
    }

    const cards = document.querySelectorAll(".card");
    cards.forEach(function (card) {
        console.log("Card renderizado com data-id:", card.getAttribute("data-id"));
        card.style.transition = "transform 0.2s ease, box-shadow 0.2s ease";
    });
}

function renderCategories() {
    const categorySelect = document.getElementById("category");
    if (!categorySelect) {
        return;
    }

    const categories = Array.from(
        new Set(
            data.produtos.map(function (produto) {
                return produto.categoria;
            })
        )
    );

    categorySelect.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "todas";
    allOption.textContent = "Todas";
    categorySelect.appendChild(allOption);

    categories.forEach(function (categoria) {
        const option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        categorySelect.appendChild(option);
    });
}

function showProductDetails(produto) {
    const details = document.getElementById("product-details");
    if (!details) {
        return;
    }

    const estoque = produto.emEstoque ? "Em estoque" : "Fora de estoque";

    details.innerHTML = ""
        + "<h2>" + produto.nome + "</h2>"
        + "<p><strong>Preço:</strong> " + formatPrice(produto.preco) + "</p>"
        + "<p><strong>Categoria:</strong> " + produto.categoria + "</p>"
        + "<p><strong>Status:</strong> " + estoque + "</p>"
        + "<p><strong>Descrição:</strong> " + produto.descricao + "</p>";
}

function filterProducts() {
    const searchInput = document.getElementById("search");
    const categorySelect = document.getElementById("category");

    const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedCategory = categorySelect ? categorySelect.value : "todas";

    return data.produtos.filter(function (produto) {
        const matchesName = produto.nome.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "todas" || produto.categoria === selectedCategory;
        return matchesName && matchesCategory;
    });
}

function handleFilterAndRender() {
    const filteredProducts = filterProducts();
    renderProducts(filteredProducts);

    if (filteredProducts.length > 0) {
        showProductDetails(filteredProducts[0]);
        return;
    }

    const details = document.getElementById("product-details");
    if (details) {
        details.innerHTML = "<p>Nenhum produto encontrado.</p>";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    renderCategories();
    renderProducts(data.produtos);

    if (data.produtos.length > 0) {
        showProductDetails(data.produtos[0]);
    }

    const searchInput = document.getElementById("search");
    const categorySelect = document.getElementById("category");
    const btnRender = document.getElementById("btnRender");

    if (searchInput) {
        searchInput.addEventListener("input", handleFilterAndRender);
    }

    if (categorySelect) {
        categorySelect.addEventListener("change", handleFilterAndRender);
    }

    if (btnRender) {
        btnRender.addEventListener("click", handleFilterAndRender);
    }
});