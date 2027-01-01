document.addEventListener("DOMContentLoaded", () => {

    // 데이터 배열
    const products = [
        {
            id: 1,
            title: "프랑스 파리 야경 세느강 3코스 크루즈",
            location: "파리",
            category: "티켓",
            price: 62000,
            rating: 4.3,
            reviewCount: 987,
            img: "../assets/images/tour_01.jpg",
            createdAt: "2026-08-10",
        },
        {
            id: 2,
            title: "우메다 스카이 공중정원 전망대 입장권",
            location: "오사카",
            category: "티켓",
            price: 21000,
            rating: 4.7,
            reviewCount: 1543,
            img: "../assets/images/tour_03.jpg",
            createdAt: "2026-08-12",
        },
        {
            id: 3,
            title: "[조인/단독] 나트랑 스노클링 호핑투어",
            location: "나트랑",
            category: "투어",
            price: 45000,
            rating: 4.7,
            reviewCount: 2923,
            img: "../assets/images/tour_04.jpg",
            createdAt: "2026-08-15",
        },
        {
            id: 4,
            title: "[방콕 드림 1호점] 타이 & 스파 이용권",
            location: "방콕",
            category: "티켓",
            price: 25000,
            rating: 4.9,
            reviewCount: 1204,
            img: "../assets/images/tour_02.jpg",
            createdAt: "2026-08-18",
        },
        {
            id: 5,
            title: "프랑스 파리 디즈니랜드 1일 입장권",
            location: "파리",
            category: "티켓",
            price: 112000,
            rating: 4.5,
            reviewCount: 3049,
            img: "../assets/images/tour_05.jpg",
            createdAt: "2026-08-05",
        },
        {
            id: 6,
            title: "파리 루브르 박물관 패스트트랙 티켓",
            location: "파리",
            category: "티켓",
            price: 72000,
            rating: 4.8,
            reviewCount: 1520,
            img: "../assets/images/card_thumb_01.jpg",
            createdAt: "2026-08-14",
        },
        {
            id: 7,
            title: "[1일권] 오사카 유니버셜 스튜디오 재팬 입장권",
            location: "오사카",
            category: "티켓",
            price: 93000,
            rating: 4.8,
            reviewCount: 1234,
            img: "../assets/images/deal_thumb_01.jpg",
            createdAt: "2026-08-10",
        },
        {
            id: 8,
            title: "인천 국내 공항 라운지 이용권",
            location: "인천",
            category: "티켓",
            price: 34000,
            rating: 4.6,
            reviewCount: 523,
            img: "../assets/images/tour_06.jpg",
            createdAt: "2026-08-08",
        },
        {
            id: 9,
            title: "방콕 아유타야 선셋 투어",
            location: "방콕",
            category: "투어",
            price: 52000,
            rating: 4.6,
            reviewCount: 842,
            img: "../assets/images/card_thumb_02.jpg",
            createdAt: "2026-08-05",
        },
        {
            id: 10,
            title: "오사카 난카이 라피트 특급열차 티켓",
            location: "오사카",
            category: "티켓",
            price: 16000,
            rating: 4.8,
            reviewCount: 255,
            img: "../assets/images/tour_07.jpg",
            createdAt: "2026-08-02",
        },
        {
            id: 11,
            title: "서울 경복궁 한복 대여 & 궁궐 투어",
            location: "서울",
            category: "투어",
            price: 21000,
            rating: 4.1,
            reviewCount: 641,
            img: "../assets/images/tour_08.jpg",
            createdAt: "2026-08-14",
        },
        {
            id: 12,
            title: "[시간 선택] 도쿄 스카이트리 전망대 입장권",
            location: "도쿄",
            category: "티켓",
            price: 13000,
            rating: 4.6,
            reviewCount: 321,
            img: "../assets/images/card_thumb_03.jpg",
            createdAt: "2026-08-18",
        },
        {
            id: 13,
            title: "[로마 출발] 이탈리아 남부투어 (나폴리/폼페이/포지타노)",
            location: "로마",
            category: "투어",
            price: 159000,
            rating: 4.8,
            reviewCount: 6530,
            img: "../assets/images/best_01.jpg",
            createdAt: "2026-08-12",
        },
        {
            id: 14,
            title: "[당일투어] 미국 라스베가스 그랜드캐년 + 야경 투어",
            location: "라스베가스",
            category: "투어",
            price: 190000,
            rating: 4.8,
            reviewCount: 3230,
            img: "../assets/images/best_02.jpg",
            createdAt: "2026-08-10",
        },
        {
            id: 15,
            title: "[도쿄·신주쿠 출발] 후지산 하이라이트 포토스팟 일일 버스투어",
            location: "도쿄",
            category: "투어",
            price: 58000,
            rating: 4.9,
            reviewCount: 3021,
            img: "../assets/images/best_03.jpg",
            createdAt: "2026-08-18",
        },
        {
            id: 16,
            title: "[매일 출발] 세부 클럽 호핑투어 (스노클링+바베큐)",
            location: "세부",
            category: "투어",
            price: 107000,
            rating: 4.8,
            reviewCount: 4512,
            img: "../assets/images/best_04.jpg",
            createdAt: "2026-08-07",
        },
        {
            id: 17,
            title: "방콕 야시장 + 디너 크루즈 선셋 투어",
            location: "방콕",
            category: "투어",
            price: 39000,
            rating: 4.5,
            reviewCount: 1204,
            img: "../assets/images/deal_main.jpg",
            createdAt: "2026-08-09",
        },
        {
            id: 18,
            title: "[즉시 확정] 후쿠오카 유후인 버스투어",
            location: "후쿠오카",
            category: "투어",
            price: 52000,
            rating: 4.5,
            reviewCount: 842,
            img: "../assets/images/deal_thumb_04.jpg",
            createdAt: "2026-08-14",
        },
        {
            id: 19,
            title: "[프랑스 정부 승인, 공인 가이드] 파리 루브르박물관 투어",
            location: "파리",
            category: "투어",
            price: 61000,
            rating: 4.8,
            reviewCount: 1520,
            img: "../assets/images/deal_thumb_03.jpg",
            createdAt: "2026-08-06",
        },
    ];


    // DOM 요소
    const grid = document.querySelector("#productGrid");
    const emptyText = document.querySelector("#listEmpty");
    const filterBtns = document.querySelectorAll(".btn--filter");
    const sortSelect = document.querySelector("#sortSelect");
    const keywordText = document.querySelector("#keywordText");

    if (!grid || !sortSelect) return;


    // 처음엔 empty 문구 무조건 숨김 (깜빡임 방지)
    if (emptyText) emptyText.style.display = "none";


    // url에서 search 파라미터 
    const params = new URLSearchParams(window.location.search);
    const searchKeyword = params.get("search");
    const categoryInfo = {
        flight: { title: "항공", hasProducts: false },
        stay: { title: "숙소", hasProducts: false },
        "tour-ticket": { title: "투어·티켓", hasProducts: true },
        package: { title: "패키지", hasProducts: false },
    };
    const requestedCategory = params.get("category") || "tour-ticket";
    const category = categoryInfo[requestedCategory] || categoryInfo["tour-ticket"];
    const titleEl = document.querySelector(".list__title");
    const filterWrap = document.querySelector(".filter");
    const sortWrap = document.querySelector(".sort");
    const listSub = document.querySelector(".list__sub");

    if (titleEl) titleEl.textContent = category.title;
    document.title = `mytripnow│${category.title}`;

    if (!category.hasProducts) {
        if (filterWrap) filterWrap.style.display = "none";
        if (sortWrap) sortWrap.style.display = "none";
        grid.style.display = "none";
        if (listSub) listSub.style.display = "none";
        if (emptyText) {
            emptyText.textContent = `${category.title} 상품은 현재 준비 중입니다.`;
            emptyText.style.display = "block";
        }
        return;
    }

    let currentLocation = searchKeyword ? searchKeyword : "전체";
    let currentSort = sortSelect.value;


    // keywordText 초기 세팅
    if (keywordText) keywordText.textContent = currentLocation;


    // 유틸 함수
    function formatPrice(price) {
        return price.toLocaleString("ko-KR") + "원";
    }

    function updateURL(location) {
        const url = new URL(window.location);

        if (location === "전체") {
            url.searchParams.delete("search");
        } else {
            url.searchParams.set("search", location);
        }

        window.history.replaceState({}, "", url);
    }

    function setActiveFilterButton() {
        filterBtns.forEach((btn) => {
            const isActive = btn.dataset.location === currentLocation;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });
    }

    // 찜 목록 가져오기
    function getWishlist() {
        try {
            const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
            return Array.isArray(wishlist) ? wishlist : [];
        } catch {
            return [];
        }
    }

    // 찜 목록 저장하기
    function setWishlist(arr) {
        try {
            localStorage.setItem("wishlist", JSON.stringify(arr));
        } catch {
            // 저장소를 사용할 수 없는 환경에서는 현재 화면 상태만 유지
        }
    }

    // 카드 리스트
    function renderCards(list) {
        grid.innerHTML = "";

        if (!list.length) {
            if (emptyText) emptyText.style.display = "block";
            return;
        }

        if (emptyText) emptyText.style.display = "none";

        // 현재 찜 목록 불러오기
        const wishlist = getWishlist();

        list.forEach((item) => {
            const li = document.createElement("li");
            li.className = "card";

            // 찜 되어있는지 확인
            const isWished = wishlist.includes(item.id);

            li.innerHTML = `
        <div class="card__thumb">
          <a href="./detail.html?id=${item.id}" class="card__link">
            <img src="${item.img}" alt="${item.title}" />
          </a>
          <button type="button" class="wish__btn ${isWished ? "active" : ""}" data-id="${item.id}" aria-label="${isWished ? "찜 취소" : "찜하기"}" aria-pressed="${isWished}">
            ${isWished ? "❤️" : "🤍"}
          </button>
        </div>

        <a href="./detail.html?id=${item.id}" class="card__link">
          <div class="card__body">
            <p class="card__desc">${item.location} · ${item.category}</p>
            <p class="card__title">${item.title}</p>
            <p class="card__meta">⭐ ${item.rating} (${item.reviewCount.toLocaleString("ko-KR")})</p>
            <p class="card__price"><strong>${formatPrice(item.price)}</strong></p>
          </div>
        </a>
      `;

            const wishBtn = li.querySelector(".wish__btn");

            wishBtn.addEventListener("click", (e) => {
                let wishlist = getWishlist();

                if (wishlist.includes(item.id)) {
                    wishlist = wishlist.filter((id) => id !== item.id);
                    wishBtn.textContent = "🤍";
                    wishBtn.classList.remove("active");
                    wishBtn.setAttribute("aria-label", "찜하기");
                    wishBtn.setAttribute("aria-pressed", "false");
                } else {
                    wishlist.push(item.id);
                    wishBtn.textContent = "❤️";
                    wishBtn.classList.add("active");
                    wishBtn.setAttribute("aria-label", "찜 취소");
                    wishBtn.setAttribute("aria-pressed", "true");
                }

                setWishlist(wishlist);
            });

            grid.appendChild(li);
        });
    }


    function applyFilterAndSort() {
        let filtered = [...products];

        // location filter
        if (currentLocation !== "전체") {
            filtered = filtered.filter((item) => item.location === currentLocation);
        }

        // sort
        if (currentSort === "popular") {
            filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        } else if (currentSort === "latest") {
            filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else if (currentSort === "lowPrice") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (currentSort === "review") {
            filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        }

        renderCards(filtered);
    }


    // 이벤트
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            currentLocation = btn.dataset.location;

            // keywordText 업데이트
            if (keywordText) keywordText.textContent = currentLocation;

            // URL 업데이트
            updateURL(currentLocation);

            setActiveFilterButton();
            applyFilterAndSort();
        });
    });

    sortSelect.addEventListener("change", () => {
        currentSort = sortSelect.value;
        applyFilterAndSort();
    });


    // 초기 실행
    setActiveFilterButton();
    applyFilterAndSort();
});