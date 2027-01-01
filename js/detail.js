document.addEventListener("DOMContentLoaded", () => {


    // 상품 데이터
    const products = {
        "12": {
            title: "[시간 선택] 도쿄 스카이트리 전망대 입장권",
            price: 13000,
            rating: 4.6,
            reviewCount: 321,
            tags: [
                { text: "즉시확정", color: "blue" },
                { text: "무료취소", color: "green" },
            ],
            dates: [
                { date: "2026-08-01", price: 13000, soldOut: false },
                { date: "2026-08-02", price: 13000, soldOut: false },
                { date: "2026-08-03", price: 13000, soldOut: false },
                { date: "2026-08-04", price: 13000, soldOut: false },
                { date: "2026-08-05", price: 13000, soldOut: false },
            ],
            times: ["10:00", "14:00", "18:00", "20:00",],
            images: [
                "../assets/images/card_thumb_03.jpg",
                "../assets/images/detail_01.jpg",
                "../assets/images/detail_02.jpg",
                "../assets/images/detail_03.jpg",
            ],
            intro: [
                "일본 최고층에서 만나는 도쿄 파노라마 뷰!",
                "발 아래 펼쳐지는 아찔한 유리 바닥 체험으로 짜릿함을 느껴보세요.",
            ],
            introImages: [
                "../assets/images/detail_02.jpg",
                "../assets/images/detail_03.jpg",
            ],
            includeYes: [
                "템보 데크 입장",
                "템보 스카이 입장",
            ],
            includeNo: [],
            info: [
                "예약 확정 후 모바일 티켓이 발송됩니다. 입장 시 모바일 티켓을 제시해주세요.",
            ],
            reviews: [
                { star: 5, name: "홍*동", text: "정식 가격보다 훨씬 저렴해요!" },
                { star: 4, name: "김*희", text: "모바일 티켓이라 사용하기 편리했어요." },
                { star: 5, name: "박*연", text: "야경이 너무 멋있었어요!" },
            ],
        },
        "13": {
            title: "[로마 출발] 이탈리아 남부투어 (나폴리/폼페이/포지타노)",
            price: 159000,
            rating: 4.8,
            reviewCount: 6530,
            tags: [
                { text: "즉시확정", color: "blue" },
                { text: "가이드포함", color: "gray" },
            ],
            dates: [
                { date: "2026-08-01", price: 159000, soldOut: false },
                { date: "2026-08-02", price: 189000, soldOut: false },
                { date: "2026-08-03", price: 0, soldOut: true },
                { date: "2026-08-04", price: 199000, soldOut: false },
                { date: "2026-08-05", price: 199000, soldOut: false },
            ],
            images: [
                "../assets/images/best_01.jpg",
                "../assets/images/detail_04.jpg",
                "../assets/images/detail_05.jpg",
                "../assets/images/detail_06.jpg",
            ],
            intro: [
                "폼페이와 나폴리, 포지타노까지! 이탈리아 남부의 매력을 경험하는 완벽한 투어입니다.",
                "전문 가이드와 함께 역사와 자연을 동시에 즐겨보세요.",
            ],
            introImages: [
                "../assets/images/detail_04.jpg",
                "../assets/images/detail_05.jpg",
            ],
            includeYes: [
                "전용 차량 이동(로마 도시 진입세, 폼페이 도시 진입세)",
                "한국어 가이드 1명 (인원수에 따라 가이드 추가 배정 가능)",
                "현지 로컬 가이드",
            ],
            includeNo: [
                "폼페이 입장료 : 20유로",
                "수신기 : 3유로",
                "개인 경비",
                "여행자 보험 (만일의 경우에 대비해 보험 가입을 권장합니다.)",
            ],
            info: [
                "미팅 장소: 로마 그랜드 호텔 앞 미팅",
                "미팅 시간: 오전 7시 30분 (시간 엄수 부탁드립니다.)",
                "투어 소요 시간: 약 12시간",
            ],
            reviews: [
                { star: 5, name: "김*지", text: "가이드님이 친절했고 코스가 알찼어요!" },
                { star: 5, name: "정*희", text: "가이드님이 다양한 이야기를 들려주었습니다." },
                { star: 5, name: "이*수", text: "투어가 정말 만족스러웠어요. 서두르지 않고 사진 찍을 시간도 충분히 주었습니다." },
            ],
        },
        "15": {
            title: "[도쿄·신주쿠 출발] 후지산 하이라이트 포토스팟 일일 버스투어",
            price: 58000,
            rating: 4.9,
            reviewCount: 3021,
            tags: [
                { text: "무료취소", color: "green" },
                { text: "소규모", color: "gray" },
            ],
            dates: [
                { date: "2026-08-01", price: 58000, soldOut: false },
                { date: "2026-08-02", price: 58000, soldOut: false },
                { date: "2026-08-03", price: 58000, soldOut: false },
                { date: "2026-08-04", price: 58000, soldOut: false },
                { date: "2026-08-05", price: 58000, soldOut: false },
            ],
            times: ["10:00", "12:00", "14:00", "16:00",],
            images: [
                "../assets/images/best_03.jpg",
                "../assets/images/detail_07.jpg",
                "../assets/images/detail_08.jpg",
                "../assets/images/detail_09.jpg",
            ],
            intro: [
                "도쿄에서 출발하는 후지산 일일 투어!",
                "후지산의 아름다운 풍경과 포토스팟을 전문 가이드와 함께 편안한 버스로 즐겨보세요.",
            ],
            introImages: [
                "../assets/images/detail_08.jpg",
                "../assets/images/detail_09.jpg",
            ],
            includeYes: [
                "왕복 버스 이동",
                "차량 제반 비용 (유류비, 주차비, 기타 제반 비용 포함)",
                "한국인 가이드",
            ],
            includeNo: [
                "식사 비용",
                "개인 경비",
                "여행자 보험 (만일의 경우에 대비해 보험 가입을 권장합니다.)",
            ],
            info: [
                "미팅 장소: 도쿄역 마루노우치 북쪽 출구",
                "미팅 시간: 오전 7시 (시간 엄수 부탁드립니다.)",
                "출발 10분 전까지 출발지에서 대기해주세요. (탑승 시간에 늦으실 경우 노쇼처리 됩니다.)",
                "투어 출발 하루 전, 안내 이메일을 보내드리고 있습니다. 이메일을 받지 못하신 경우, 스팸함을 확인하시거나 고객센터로 문의해주세요.",
            ],
            reviews: [
                { star: 5, name: "최*현", text: "일본 여행 중 가장 기억에 남아요!" },
                { star: 5, name: "염*진", text: "크게 기대하지 않았는데 버스로 편하게 이곳저곳 예쁜 장소를 방문 할 수 있어서 좋았어요." },
                { star: 5, name: "박*은", text: "가이드님 덕분에 후지산의 아름다움을 골고루 만끽할 수 있었어요!" },
            ],
        },
        "16": {
            title: "[매일 출발] 세부 클럽 호핑투어 (스노클링+바베큐)",
            price: 107000,
            rating: 4.8,
            reviewCount: 4512,
            tags: [
                { text: "최저가보장", color: "red" },
                { text: "단독특가", color: "purple" },
            ],
            dates: [
                { date: "2026-08-01", price: 107000, soldOut: true },
                { date: "2026-08-02", price: 107000, soldOut: false },
                { date: "2026-08-03", price: 107000, soldOut: false },
                { date: "2026-08-04", price: 107000, soldOut: false },
                { date: "2026-08-05", price: 107000, soldOut: false },
                { date: "2026-08-06", price: 107000, soldOut: false },
            ],
            images: [
                "../assets/images/best_04.jpg",
                "../assets/images/detail_010.jpg",
                "../assets/images/detail_011.jpg",
                "../assets/images/detail_012.jpg",
            ],
            intro: [
                "신나게 즐길 수 있는 호핑투어!",
                "세부의 아름다운 섬들을 스노클링과 바베큐로 만끽하세요.",
            ],
            introImages: [
                "../assets/images/detail_012.jpg",
                "../assets/images/detail_010.jpg",
            ],
            includeYes: [
                "스노클링 장비, 구명조끼 (안전장비 대여)",
                "중식 (바베큐 세트)",
                "간식 (과일, 음료, 맥주, 물)",
            ],
            includeNo: [
                "매너팁 (1인당 2~3달러 권장)",
                "개인 경비",
                "여행자 보험 (만일의 경우에 대비해 보험 가입을 권장합니다.)",
            ],
            info: [
                "예약 시 픽업 장소를 꼭 알려주세요. 한국인 가이드 요청시에는 추가 비용이 발생합니다. 예약 시 요청사항에 기재해주세요. 아이들의 경우에는 얼굴 사이즈가 모두 다르기 때문에 가급적 물안경을 별도로 챙겨오시는 것이 좋습니다.",
            ],
            reviews: [
                { star: 5, name: "백*진", text: "다른 나라에서도 호핑투어를 해봤지만 너무 알차고 즐거웠어요!" },
                { star: 4, name: "김*연", text: "관광지와 가깝고 전문적으로 관리가 잘 되어있는 느낌이었어요." },
                { star: 5, name: "정*은", text: "수영을 잘 못해서 걱정을 많이 했는데 가이드분 덕분에 편안하게 즐길 수 있었어요!" },
                { star: 5, name: "김*민", text: "잊지 못할 경험이었어요. 아이들도 굉장히 좋아했어요." },
            ],
        },
        "17": {
            title: "방콕 야시장 + 디너 크루즈 선셋 투어",
            price: 39000,
            rating: 4.5,
            reviewCount: 1204,
            tags: [
                { text: "기간한정", color: "red" },
                { text: "가이드포함", color: "gray" },
            ],
            dates: [
                { date: "2026-08-01", price: 39000, soldOut: false },
                { date: "2026-08-02", price: 39000, soldOut: false },
                { date: "2026-08-03", price: 39000, soldOut: false },
                { date: "2026-08-04", price: 39000, soldOut: false },
                { date: "2026-08-05", price: 39000, soldOut: false },
            ],
            times: ["16:00", "17:00", "18:00",],
            images: [
                "../assets/images/deal_main.jpg",
                "../assets/images/detail_013.jpg",
                "../assets/images/detail_014.jpg",
                "../assets/images/detail_015.jpg",
            ],
            intro: [
                "아름다운 강변을 따라 선셋과 함께 태국 역사를 구경하고 카오산 야간 밤거리 관광을 하는 상품입니다.",
                "태국의 다양한 먹거리와 아기자기한 소품을 구경하면서 여행을 마무리해보세요!",
            ],
            introImages: [
                "../assets/images/detail_013.jpg",
                "../assets/images/detail_014.jpg",
            ],
            includeYes: [
                "왕복 픽업 차량",
                "한국인 가이드",
                "선셋 보트",
            ],
            includeNo: [
                "가이드 매너팁 (1인당 50바트)",
                "개인 경비",
                "여행자 보험 (만일의 경우에 대비해 보험 가입을 권장합니다.)",
            ],
            info: [
                "예약 확정 후 바우처가 발송됩니다.",
                "개별적 여행자 보험 가입 후 투어 참여 권장합니다.",
                "현지 방역 수칙을 준수해 주세요.",
            ],
            reviews: [
                { star: 5, name: "윤*영", text: "가이드님 한국말로 의사소통도 편했고 좋았습니다." },
                { star: 4, name: "김*채", text: "방콕에서 가장 만족하는 투어였어요! 노을지는 모습이 너무 예뻤네요." },
                { star: 5, name: "이*연", text: "투어 전날 예약했는데도 빠른 응대 덕분에 좋았습니다. 알차게 잘 다녀왔어요!" },
            ],
        },
    };


    // URL 파라미터
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const product = products[id];

    // 상세 정보가 없는 상품 안내
    if (!product) {
        const detailPageEl = document.getElementById("detailPage");
        detailPageEl.classList.remove("is-loading");
        detailPageEl.innerHTML = `
            <div class="container">
                <section class="detail-unavailable" aria-labelledby="detailUnavailableTitle">
                    <h2 id="detailUnavailableTitle">상품 상세 정보를 준비 중입니다.</h2>
                    <p>아직 상세 정보가 등록되지 않은 상품입니다.</p>
                    <a class="btn btn--primary" href="./list.html?category=tour-ticket">투어·티켓으로 돌아가기</a>
                </section>
            </div>
        `;
        document.title = "mytripnow│상세 정보 준비 중";
        return;
    }


    // 기본 가격 (선택 옵션이 없을 때 표시되는 가격)
    const basePrice = product.price;

    // state (선택 날짜, 수량, 가격)
    const state = {
        date: null,
        time: null,
        quantity: 1,
        selectedPrice: null
    };


    // DOM 요소
    const titleEl = document.getElementById("detailTitle");
    const priceEl = document.getElementById("detailPrice");
    const metaEl = document.getElementById("detailMeta");
    const tagsWrapEl = document.getElementById("detailTags");

    const introTextEl = document.getElementById("introText");
    const introImagesEl = document.getElementById("introImages");
    const includeYesListEl = document.getElementById("includeYesList");
    const includeNoListEl = document.getElementById("includeNoList");
    const infoListEl = document.getElementById("infoList");
    const reviewListEl = document.getElementById("reviewList");

    const mainImageEl = document.getElementById("mainImage");
    const thumbListEl = document.getElementById("thumbList");

    const detailPageEl = document.getElementById("detailPage");
    const detailLoadingEl = document.getElementById("detailLoading");

    const dateWrapEl = document.getElementById("dateWrap");
    const timeWrapEl = document.getElementById("timeWrap");

    const dateListEl = document.getElementById("dateList");
    const timeListEl = document.getElementById("timeList");

    const qtyValueEl = document.getElementById("qtyValue");

    const minusBtn = document.getElementById("minusBtn");
    const plusBtn = document.getElementById("plusBtn");

    const summaryCalcEl = document.getElementById("summaryCalc");
    const summaryTotalEl = document.getElementById("summaryTotal");
    const wishlistBtn = document.getElementById("wishlistBtn");
    const reserveBtns = document.querySelectorAll(".reserve-btn");
    const toastEl = document.querySelector(".detail-toast");

    function getWishlist() {
        try {
            const savedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
            return Array.isArray(savedWishlist) ? savedWishlist : [];
        } catch {
            return [];
        }
    }

    function showToast(message) {
        if (!toastEl) return;

        toastEl.textContent = message;
        toastEl.classList.add("is-visible");
        clearTimeout(showToast.timeoutId);
        showToast.timeoutId = setTimeout(() => {
            toastEl.classList.remove("is-visible");
        }, 2400);
    }

    function updateWishlistButton(isWished) {
        wishlistBtn.setAttribute("aria-pressed", String(isWished));
        wishlistBtn.textContent = isWished ? "찜 취소" : "찜하기";
        wishlistBtn.classList.toggle("is-wished", isWished);
    }

    let wishlist = getWishlist();
    const productId = Number(id);
    updateWishlistButton(wishlist.includes(productId));

    wishlistBtn.addEventListener("click", () => {
        wishlist = getWishlist();
        const isWished = wishlist.includes(productId);

        if (isWished) {
            wishlist = wishlist.filter(savedId => savedId !== productId);
            showToast("찜하기가 취소되었습니다.");
        } else {
            wishlist.push(productId);
            showToast("찜하기가 완료되었습니다.");
        }

        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        updateWishlistButton(!isWished);
    });

    reserveBtns.forEach((button) => {
        button.addEventListener("click", () => {
            showToast("예약 기능은 현재 준비 중입니다.");
        });
    });


    // 상품 기본 정보 렌더링
    titleEl.textContent = product.title;
    metaEl.textContent = `⭐ ${product.rating} (${product.reviewCount.toLocaleString("ko-KR")})`;
    introTextEl.innerHTML = product.intro.join("<br>");

    document.title = `mytripnow | ${product.title}`;

    priceEl.textContent = `${basePrice.toLocaleString()}원`;


    // 태그 렌더링
    tagsWrapEl.innerHTML = "";
    product.tags.forEach(tag => {
        const span = document.createElement("span");
        span.className = `tag tag--${tag.color}`;
        span.textContent = tag.text;
        tagsWrapEl.appendChild(span);
    });


    // 날짜 렌더링
    function renderDates() {
        dateListEl.innerHTML = "";

        product.dates.forEach(item => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option__btn";
            btn.textContent = formatDate(item.date);

            if (item.soldOut) {
                btn.disabled = true;
                btn.classList.add("soldout");
            }

            if (state.date === item.date) {
                btn.classList.add("active");
            }
            btn.setAttribute("aria-pressed", String(state.date === item.date));

            btn.addEventListener("click", () => {
                if (item.soldOut) return;

                state.date = item.date;
                state.selectedPrice = item.price;

                renderDates();
                updateUI();
            });

            dateListEl.appendChild(btn);
        });
    }

    // 날짜 포맷
    function formatDate(dateStr) {
        const d = new Date(dateStr);
        return `${d.getMonth() + 1}/${d.getDate()}`;
    }


    // 시간 렌더링
    function renderTimes() {
        timeListEl.innerHTML = "";

        product.times.forEach((time) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option__btn";
            btn.textContent = time;

            if (state.time === time) {
                btn.classList.add("active");
            }
            btn.setAttribute("aria-pressed", String(state.time === time));

            btn.addEventListener("click", () => {
                state.time = time;
                renderTimes();
            });

            timeListEl.appendChild(btn);
        });
    }


    // 가격 계산
    function updateUI() {
        const pricePerPerson = state.selectedPrice || basePrice;
        const qty = state.quantity;

        const total = pricePerPerson * qty;

        // summary 
        summaryCalcEl.textContent = `${pricePerPerson.toLocaleString()}원 × ${qty}`;

        summaryTotalEl.textContent = `${total.toLocaleString()}원`;

        qtyValueEl.textContent = qty;
    }


    // 수량
    minusBtn.addEventListener("click", () => {
        if (state.quantity > 1) {
            state.quantity--;
            updateUI();
        }
    });

    plusBtn.addEventListener("click", () => {
        state.quantity++;
        updateUI();
    });


    // 이미지 렌더링
    introImagesEl.innerHTML = "";
    product.introImages.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = `${product.title} 상세 이미지`;
        introImagesEl.appendChild(img);
    });

    mainImageEl.src = product.images[0];

    thumbListEl.innerHTML = "";
    product.images.forEach(src => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        const img = document.createElement("img");

        btn.type = "button";
        img.src = src;
        img.alt = `${product.title} 이미지 보기`;

        btn.appendChild(img);
        btn.addEventListener("click", () => {
            mainImageEl.src = src;
        });

        li.appendChild(btn);
        thumbListEl.appendChild(li);
    });


    // 포함/불포함/이용안내 리스트 렌더링
    function renderList(el, arr) {
        el.innerHTML = "";
        arr.forEach(text => {
            const li = document.createElement("li");
            li.textContent = text;
            el.appendChild(li);
        });
    }

    renderList(includeYesListEl, product.includeYes);
    renderList(includeNoListEl, product.includeNo);
    renderList(infoListEl, product.info);


    // 후기 렌더링
    reviewListEl.innerHTML = "";
    product.reviews.forEach(r => {
        const li = document.createElement("li");
        li.innerHTML = `
            <p class="review__meta">${"⭐".repeat(r.star)} / ${r.name}</p>
            <p class="review__text">${r.text}</p>
        `;
        reviewListEl.appendChild(li);
    });


    // 탭 기능
    const tabButtons = document.querySelectorAll(".tabs__btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {

            const targetId = btn.dataset.tab;

            if (!targetId) return;

            tabButtons.forEach(b => {
                const isSelected = b === btn;
                b.classList.toggle("is-active", isSelected);
                b.setAttribute("aria-selected", String(isSelected));
                b.tabIndex = isSelected ? 0 : -1;
            });
            tabPanels.forEach(p => p.classList.remove("is-active"));

            btn.classList.add("is-active");

            const target = document.getElementById(targetId);
            if (target) target.classList.add("is-active");
        });

        btn.addEventListener("keydown", (event) => {
            const currentTabIndex = Array.from(tabButtons).indexOf(btn);
            let nextTabIndex = currentTabIndex;

            if (event.key === "ArrowRight") nextTabIndex = (currentTabIndex + 1) % tabButtons.length;
            else if (event.key === "ArrowLeft") nextTabIndex = (currentTabIndex - 1 + tabButtons.length) % tabButtons.length;
            else if (event.key === "Home") nextTabIndex = 0;
            else if (event.key === "End") nextTabIndex = tabButtons.length - 1;
            else return;

            event.preventDefault();
            tabButtons[nextTabIndex].focus();
            tabButtons[nextTabIndex].click();
        });
    });

    // 로딩 완료 처리
    detailPageEl.classList.remove("is-loading");
    detailLoadingEl.style.display = "none";


    // 초기 실행
    state.selectedPrice = 0;

    updateUI();

    const hasDates = product.dates && product.dates.length > 0;
    const hasTimes = product.times && product.times.length > 0;

    if (hasDates) {
        dateWrapEl.style.display = "block";
        renderDates();
    } else {
        dateWrapEl.style.display = "none";
    }

    if (hasTimes) {
        timeWrapEl.style.display = "block";
        renderTimes();
    } else {
        timeWrapEl.style.display = "none";
    }

});