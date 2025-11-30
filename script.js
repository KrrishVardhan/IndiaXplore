// Global variables
let currentPlaces = []; // Global variable to store places data for readMore function
let currentStateNumber = null; // Global variable to store current state number for readMore function

document.addEventListener('DOMContentLoaded', function () {
    // Dark Theme Toggle Functionality
    const themeToggle = document.getElementById('themeToggle');
    const logo = document.getElementById('logo');
    
    // Function to update logo based on theme
    function updateLogo(isDark) {
        if (logo) {
            if (isDark) {
                logo.src = 'assets/IndiaXplore-logo-dark.png';
            } else {
                logo.src = 'assets/IndiaXplore-logo-light.png';
            }
        }
    }
    
    // Check for saved theme preference or default to current state
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        if (currentTheme === 'light') {
            document.body.classList.remove('dark');
            themeToggle.checked = false;
            updateLogo(false);
        } else {
            document.body.classList.add('dark');
            themeToggle.checked = true;
            updateLogo(true);
        }
    } else {
        // Default to dark theme if no preference is saved
        themeToggle.checked = true;
        updateLogo(true);
    }
    
    themeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            updateLogo(true);
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            updateLogo(false);
        }
    });

    const API_KEY = "add your API key here"; // add ypur API key here
    const API_URL = "add your URL here"; // add the OpenWeather API url here

    // Weather Elements
    const temp = document.querySelector(".temp");
    const img = document.querySelector(".temp div");
    const cityName = document.getElementById("cityName");
    const humidity = document.getElementById("Humidity");
    const wind = document.getElementById("Wind");
    const feels = document.getElementById("Feels");
    const descTemp = document.getElementById("DescriptionTemp");
    const sR = document.getElementById("Sunrise");
    const sS = document.getElementById("Sunset");

    // State Management Variables
    let isLoading = false;

    // State Name to Number Mapping
    const stateMap = {
        "Andhra Pradesh": 1,
        "Arunachal Pradesh": 2,
        "Assam": 3,
        "Bihar": 4,
        "Chhattisgarh": 5,
        "Goa": 6,
        "Gujarat": 7,
        "Haryana": 8,
        "Himachal Pradesh": 9,
        "Jharkhand": 10,
        "Karnataka": 11,
        "Kerala": 12,
        "Madhya Pradesh": 13,
        "Maharashtra": 14,
        "Manipur": 15,
        "Meghalaya": 16,
        "Mizoram": 17,
        "Nagaland": 18,
        "Odisha": 19,
        "Punjab": 20,
        "Rajasthan": 21,
        "Sikkim": 22,
        "Tamil Nadu": 23,
        "Telangana": 24,
        "Tripura": 25,
        "Uttar Pradesh": 26,
        "Uttarakhand": 27,
        "West Bengal": 28,
        "Andaman and Nicobar Islands": 29,
        "Chandigarh": 30,
        "Dadra and Nagar Haveli and Daman and Diu": 31,
        "Delhi": 32,
        "Jammu and Kashmir": 33,
        "Ladakh": 34,
        "Lakshadweep": 35,
        "Puducherry": 36
    };

    // ===========================================
    // WEATHER FUNCTIONALITY
    // ===========================================
    async function checkWeather(city) {
        try {
            const response = await fetch(API_URL + city + `&appid=${API_KEY}`);
            const weatherData = await response.json();

            // Update weather information
            const tempElement = document.querySelector(".temp p");
            if (tempElement) tempElement.innerHTML = weatherData.main.temp + "°c";

            if (cityName) cityName.innerHTML = weatherData.name;
            if (humidity) humidity.innerHTML = weatherData.main.humidity + "%";
            if (wind) wind.innerHTML = weatherData.wind.speed + " km/h";
            if (feels) feels.innerHTML = weatherData.main.feels_like + "°c";
            if (descTemp) descTemp.innerHTML = weatherData.weather[0].description;

            // Convert and display sunrise/sunset times
            const sunRiseTime = new Date(weatherData.sys.sunrise * 1000);
            const sunSetTime = new Date(weatherData.sys.sunset * 1000);
            const timeOptions = { hour: 'numeric', minute: '2-digit', hour12: true };

            if (sR) sR.innerHTML = sunRiseTime.toLocaleTimeString('en-US', timeOptions);
            if (sS) sS.innerHTML = sunSetTime.toLocaleTimeString('en-US', timeOptions);

            // Set weather icon based on description
            updateWeatherIcon(weatherData.weather[0].description);
            if (temp) temp.style.display = "flex";

        } catch (error) {
            console.error("Error fetching weather data:", error);
        }
    }

    function updateWeatherIcon(weatherDescription) {
        if (!img) return;

        const iconMap = {
            "clear sky": '<i class="bi bi-sun-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "few clouds": '<i class="bi bi-cloud-sun-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "scattered clouds": '<i class="bi bi-clouds-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "broken clouds": '<i class="bi bi-cloud-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "overcast clouds": '<i class="bi bi-clouds-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "shower rain": '<i class="bi bi-cloud-rain-heavy-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "rain": '<i class="bi bi-cloud-rain-fill textPrimarye fs-1 p-2 rounded-circle"></i>',
            "light rain": '<i class="bi bi-cloud-rain-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "moderate rain": '<i class="bi bi-cloud-rain-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "thunderstorm": '<i class="bi bi-cloud-lightning-rain-fill text-Primary fs-1 p-2 rounded-circle animate__animated animate__pulse"></i>',
            "snow": '<i class="bi bi-snow text-Primary fs-1 p-2 rounded-circle border border-light"></i>',
            "mist": '<i class="bi bi-cloud-fog-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "haze": '<i class="bi bi-cloud-haze2-fill text-Primary fs-1 p-2 rounded-circle"></i>',
            "smoke": '<i class="bi bi-cloud-fog2-fill text-Primary fs-1 p-2 rounded-circle"></i>'
        };

        img.innerHTML = iconMap[weatherDescription] || '<i class="bi bi-question-circle text-white fs-1 p-2 rounded-circle"></i>';
    }

    // ===========================================
    // RANDOM FACT FUNCTIONALITY
    // ===========================================
    async function loadRandomFact() {
        try {
            const response = await fetch(`./fetching.php?sNO=36`);
            if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);

            const data = await response.json();
            const factElement = document.getElementById("fact");
            const factState = document.getElementById("fState");

            if (data.randomFact?.fact && data.randomFact?.stateName && factElement && factState) {
                factState.innerHTML = `"${data.randomFact.stateName}"`;
                factElement.innerHTML = data.randomFact.fact;
            } else if (factElement) {
                factElement.innerHTML = "No fact found.";
            }
        } catch (error) {
            console.error("Error fetching fact:", error);
            const factElement = document.getElementById("fact");
            if (factElement) factElement.innerHTML = "Error fetching fact.";
        }
    }
    // ===========================================
    // TIMELINE FUNCTIONALITY
    // ===========================================
    function renderTimeline(events) {
        const timeline = document.getElementById("time-line");
        if (!timeline || !events?.length) return;

        timeline.innerHTML = '';

        events.forEach(event => {
            const isRight = event.eventID % 2 === 0;
            const blockClass = isRight ? 'right-block' : 'left-block';
            const arrowClass = isRight ? 'right-arrows' : 'left-arrows';

            const formattedYear = formatYear(event.year);
            const eventHTML = `
                <div class="block ${blockClass} text-navy">
                    <div class="point"></div>
                    <div class="text-box">
                        <h2 class="Title">${event.title}</h2>
                        <small class="year">${formattedYear}</small>
                        <p>${event.description}</p>
                        <span class="${arrowClass}"></span>
                    </div>
                </div>
            `;
            timeline.innerHTML += eventHTML;
        });
    }

    function formatYear(year) {
        if (year < 0) return `${Math.abs(year)} BCE`;
        if (year <= 1500) return `${year} CE`;
        return year;
    }

    // ===========================================
    // STATE DATA LOADING
    // ===========================================
    async function loadData(stateNumber = null, shouldScroll = false) {
        if (isLoading) {
            console.log("Already loading data, please wait...");
            return;
        }

        // Generate random number between 1-36 if no stateNumber provided
        const sNO = stateNumber || Math.floor(Math.random() * 36) + 1;

        if (currentStateNumber === sNO) {
            console.log("Data for this state is already loaded");
            return;
        }

        isLoading = true;
        currentStateNumber = sNO;

        const output = document.getElementById("output");
        if (output) output.innerHTML = "Loading...";

        try {
            const response = await fetch(`./fetching.php?sNO=${sNO}`);
            if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);

            const data = await response.json();
            const { state, places, foods, festivals, randomFact, events } = data;

            // Store places data globally for readMore function
            currentPlaces = places || [];

            // Update random fact
            updateRandomFact(randomFact);

            // Render timeline
            renderTimeline(events);

            // Update weather
            if (state?.Capital) checkWeather(state.Capital);

            // Update state information
            updateStateInformation(state, places, foods, festivals);

            // Update output elements
            updateOutputElements(state);

            // Update Banner Image
            if (state?.banner) updateBanner(state.banner);

            // Update Geography
            const geoTextElement = document.getElementById("geo-text");
            if (geoTextElement) {
                geoTextElement.innerHTML = state.geography;
            }

            // Show the details and timeline sections - pass shouldScroll parameter
            showDetailsAndTimeline(shouldScroll);

            console.log("Data loaded for state:", sNO);

        } catch (error) {
            console.error("Error fetching or processing data:", error);
            const output = document.getElementById("output");
            if (output) output.innerHTML = "Error loading state data";
        } finally {
            isLoading = false;
        }
    }


    function updateRandomFact(randomFact) {
        if (!randomFact?.fact || !randomFact?.stateName) return;

        const factElement = document.getElementById("fact");
        const factState = document.getElementById("fState");

        if (factElement && factState) {
            factState.innerHTML = `"${randomFact.stateName}"`;
            factElement.innerHTML = randomFact.fact;
        }
    }

    function updateBanner(banner) {
        const bannerimg = document.getElementById("banner");
        if (bannerimg) bannerimg.style.backgroundImage = `url("${banner}")`;
    }

    function updateStateInformation(state, places, foods, festivals) {
        if (!state) return;

        // Update population and area data
        const updates = {
            "rural": `${state.Rural}%`,
            "urban": `${state.Urban}%`,
            "total": state.Population,
            "area": state.Area,
        };

        document.getElementById("places").innerHTML = `
    <!-- Desktop/Tablet View - Shows all cards side by side on md+ screens -->
    <div class="d-none d-md-flex justify-content-center gap-3 flex-wrap">
        ${places.map((place, index) => `
            <div class="card bg-Dark text-Primary" style="width: 100%; max-width: 320px; min-width: 280px; border: 1px solid var(--border); border-radius: 0;">
                <img src="${place.place_img}"
                    class="card-img-top" alt="${place.place_name}"
                    style="height: 240px; object-fit: cover; border-radius: 0;">
                <div class="card-body d-flex flex-column bg-Dark">
                    <small style="text-transform: uppercase; letter-spacing: 4px; margin-bottom: 5px; color: var(--muted-foreground);" class="tags">${place.place_type}</small>
                    <h5 class="card-title fw-semibold mb-2" style="color: var(--foreground);">${place.place_name}</h5>
                    <p class="card-text flex-grow-1" style="font-size: 0.9rem; line-height: 1.4; color: var(--muted-foreground);">
                        ${place.description}
                    </p>
                    <button class="btn btn-sm mt-auto py-2" 
                            onclick="readMore(${index})" 
                            style="font-weight: 500; border-radius: 0; background-color: var(--primary); color: var(--primary-foreground); border: 1px solid var(--primary);">
                        Read More
                    </button>
                </div>
            </div>
        `).join('')}
    </div>

    <!-- Mobile View -->
    <div class="d-block d-md-none">
        <div id="placesCarousel" class="carousel slide position-relative" style="max-width: 100%; margin: 0 auto;">
            <div class="carousel-inner">
                ${places.map((place, index) => `
                    <div class="carousel-item ${index === 0 ? 'active' : ''}">
                        <div class="d-flex justify-content-center px-3">
                            <div class="card bg-Dark text-Primary" style="width: 100%; max-width: 320px; border: 1px solid var(--border); border-radius: 0;">
                                <img src="${place.place_img}"
                                    class="card-img-top" alt="${place.place_name}"
                                    style="height: 240px; object-fit: cover; border-radius: 0;">
                                <div class="card-body d-flex flex-column bg-Dark">
                                    <small style="text-transform: uppercase; letter-spacing: 4px; margin-bottom: 5px; color: var(--muted-foreground);">${place.place_type}</small>
                                    <h5 class="card-title fw-semibold mb-2" style="color: var(--foreground);">${place.place_name}</h5>
                                    <p class="card-text flex-grow-1" style="font-size: 0.9rem; line-height: 1.4; color: var(--muted-foreground);">
                                        ${place.description}
                                    </p>
                                    <button class="btn btn-sm mt-auto" 
                                            onclick="readMore(${index})" 
                                            style="font-weight: 500; border-radius: 0; background-color: var(--primary); color: var(--primary-foreground); border: 1px solid var(--primary);">
                                        Read More
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <!-- Navigation arrows -->
            <button class="carousel-control-prev" type="button" data-bs-target="#placesCarousel" data-bs-slide="prev" 
                    style="width: 40px; height: 40px; border-radius: 0; top: 50%; transform: translateY(-50%); left: -15px; border: 1px solid var(--border); background-color: var(--secondary); color: var(--secondary-foreground);">
                <span class="carousel-control-prev-icon" aria-hidden="true" style="width: 16px; height: 16px;"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#placesCarousel" data-bs-slide="next" 
                    style="width: 40px; height: 40px; border-radius: 0; top: 50%; transform: translateY(-50%); right: -15px; border: 1px solid var(--border); background-color: var(--secondary); color: var(--secondary-foreground);">
                <span class="carousel-control-next-icon" aria-hidden="true" style="width: 16px; height: 16px;"></span>
                <span class="visually-hidden">Next</span>
            </button>
            
            <!-- Carousel indicators -->
            <div class="carousel-indicators" style="bottom: -40px;">
                ${places.map((_, index) => `
                    <button type="button" data-bs-target="#placesCarousel" data-bs-slide-to="${index}" 
                            ${index === 0 ? 'class="active" aria-current="true"' : ''} 
                            aria-label="Slide ${index + 1}"
                            style="width: 12px; height: 12px; border-radius: 0; margin: 0 4px; background-color: var(--primary);">
                    </button>
                `).join('')}
            </div>
        </div>
    </div>
`;
        Object.entries(updates).forEach(([id, content]) => {
            const element = document.getElementById(id);
            if (element) element.innerHTML = content;
        });

        // Update foods
        if (foods?.length >= 3) {
            const foodsElement = document.getElementById("Foods");
            if (foodsElement) {
                foodsElement.innerHTML = `
            <div class="d-none d-md-flex justify-content-center gap-4 flex-wrap">
                ${foods.slice(0, 3).map(food => `
                    <div class="card" style="width: 20rem; border: 1px solid var(--border); border-radius: 0;">
                        <img src="${food.image_url || `assets/${food.FoodName}.png`}"
                            class="card-img-top" alt="${food.FoodName}"
                            style="height: 240px; object-fit: cover; border-radius: 0;">
                        <div class="card-body bg-Dark">
                            <h5 class="card-title fw-semibold" style="color: var(--foreground);">${food.FoodName}</h5>
                            <p class="card-text flex-grow-1" style="font-size: 0.9rem; line-height: 1.4; color: var(--muted-foreground);">
                                ${food.Description}
                            </p>
                        </div>
                    </div>
                `).join('')}
            </div>

            <!-- Mobile View  -->
            <div class="d-block d-md-none">
                <div id="foodCarousel" class="carousel slide position-relative">
                    <div class="carousel-inner">
                        ${foods.slice(0, 3).map((food, index) => `
                            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                                <div class="d-flex justify-content-center">
                                    <div class="card bg-Dark" style="width: 20rem; border: 1px solid var(--border); border-radius: 0;">
                                        <img src="${food.image_url || `assets/${food.FoodName}.png`}"
                                            class="card-img-top" alt="${food.FoodName}"
                                            style="height: 240px; object-fit: cover; border-radius: 0;">
                                        <div class="card-body bg-Dark">
                                            <h5 class="card-title fw-semibold" style="color: var(--foreground);">${food.FoodName}</h5>
                                            <p class="card-text flex-grow-1" style="font-size: 0.9rem; line-height: 1.4; color: var(--muted-foreground);">
                                                ${food.Description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <!-- Navigation arrows -->
                    <button class="carousel-control-prev" type="button" data-bs-target="#foodCarousel" data-bs-slide="prev" style="width: 40px; height: 40px; border-radius: 0; top: 50%; transform: translateY(-50%); left: -20px; border: 1px solid var(--border); background-color: var(--secondary); color: var(--secondary-foreground);">
                        <span class="carousel-control-prev-icon" aria-hidden="true" style="width: 16px; height: 16px;"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#foodCarousel" data-bs-slide="next" style="width: 40px; height: 40px; border-radius: 0; top: 50%; transform: translateY(-50%); right: -20px; border: 1px solid var(--border); background-color: var(--secondary); color: var(--secondary-foreground);">
                        <span class="carousel-control-next-icon" aria-hidden="true" style="width: 16px; height: 16px;"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                    
                    <!-- Carousel indicators -->
                    <div class="carousel-indicators">
                        ${foods.slice(0, 3).map((_, index) => `
                            <button type="button" data-bs-target="#foodCarousel" data-bs-slide-to="${index}" 
                                    ${index === 0 ? 'class="active" aria-current="true"' : ''} 
                                    aria-label="Slide ${index + 1}"
                                    style="background-color: var(--primary); border-radius: 0;">
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
            }
        }

        // Update festivals table
        if (festivals?.length > 0) {
            const festivalsElement = document.getElementById("festivals-table");
            if (festivalsElement) {
                festivalsElement.innerHTML = `
                    <div class="table-responsive">
                        <table class="table table-striped table-hover festival-table">
                            <thead class="festival-table-header">
                                <tr>
                                    <th scope="col">S.No</th>
                                    <th scope="col">Festival</th>
                                    <th scope="col">Month</th>
                                    <th scope="col">Description</th>
                                </tr>
                            </thead>
                            <tbody class="festival-table-body">
                                ${festivals.map((festival, index) => `
                                    <tr>
                                        <td class="festival-sno">${index + 1}</td>
                                        <td class="festival-name">${festival.name}</td>
                                        <td class="festival-month">${festival.month}</td>
                                        <td class="festival-description">${festival.description}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
            }
        } else {
            const festivalsElement = document.getElementById("festivals-table");
            if (festivalsElement) {
                festivalsElement.innerHTML = `
                    <div class="text-center py-4" style="color: var(--muted-foreground);">
                        <i class="bi bi-calendar-event fs-1 mb-3"></i>
                        <p>No festivals data available for this state.</p>
                    </div>
                `;
            }
        }

        // Update Wikipedia reference
        const referElement = document.getElementById("refer");
        if (referElement && state.Name) {
            referElement.setAttribute("href", `https://en.wikipedia.org/wiki/${state.Name}`);
        }
    }

    function updateOutputElements(state) {
        if (!state) return;

        const outputElement = document.getElementById("output");
        const outputElement2 = document.getElementById("output2");

        if (outputElement) outputElement.innerHTML = state.Name;
        if (outputElement2) outputElement2.innerHTML = `Historical Timeline of ${state.Name}`;
    }

    // ===========================================
    // STATE DISPLAY FUNCTIONALITY
    // ===========================================
    function displayStateDetails(stateName, stateNumber) {
        if (isLoading) {
            console.log("Please wait, loading in progress...");
            return;
        }

        const output = document.getElementById("output");
        if (output) output.innerHTML = stateName || "Loading...";

        if (stateNumber) {
            // Pass true for shouldScroll since this is a manual user action
            loadData(stateNumber, true);
        }
    }

    function showDetailsAndTimeline(shouldScroll = false) {
        const detailsEl = document.getElementById("Details");
        const banner = document.getElementById("banner");
        const historyEl = document.getElementById("History");

        if (detailsEl) {
            detailsEl.style.display = "block";
            // Only scroll if explicitly requested (when user clicks a state)
            if (shouldScroll && banner) {
                banner.scrollIntoView({ block: "center", behavior: "smooth" });
            }
        }

        if (historyEl) {
            historyEl.style.display = "block";
        }
    }

    // ===========================================
    // EVENT LISTENERS
    // ===========================================

    // Initialize tooltips
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    if (typeof bootstrap !== 'undefined') {
        [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
    }

    // Random fact refresh button
    const refreshFactButton = document.getElementById("refreshFact");
    if (refreshFactButton) refreshFactButton.addEventListener("click", loadRandomFact);

    // Load initial data and fact
    loadData();
    loadRandomFact();

    // State click event listeners
    const states = document.querySelectorAll(".state");
    states.forEach(state => {
        const handleStateClick = (e) => {
            e.preventDefault();
            if (isLoading) return;

            const stateName = state.getAttribute('data-name') || 'Unknown State';
            const stateNumber = state.getAttribute('name');

            if (!stateNumber) {
                console.error("State element missing 'name' attribute");
                return;
            }

            console.log("Clicked state:", stateName, "Number:", stateNumber);
            displayStateDetails(stateName, stateNumber);

            // Visual feedback
            state.style.transform = 'scale(1.05)';
            setTimeout(() => { state.style.transform = ''; }, 200);
        };

        state.addEventListener("click", handleStateClick);
        state.setAttribute('tabindex', '0');
        state.addEventListener("keypress", (e) => {
            if (e.key === 'Enter' || e.key === ' ') handleStateClick(e);
        });
    });

    // Search form event listener
    const searchForm = document.getElementById("search");
    if (searchForm) {
        searchForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const selectedState = document.getElementById("selectedstates")?.value;

            if (selectedState && stateMap[selectedState]) {
                const stateNumber = stateMap[selectedState];
                displayStateDetails(selectedState, stateNumber);
            } else {
                const output = document.getElementById("output");
                if (output) output.innerHTML = "Please select a valid state/UT.";
            }
        });
    }

    // Tabs
    const links = document.querySelectorAll(".tabs");

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            // Get target from href attribute (e.g., "#Status")
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            // Hide all tab contents (now includes History)
            document.querySelectorAll("#Geography, #Culture, #Weather, #History").forEach(content => {
                content.classList.add("d-none");
            });

            // Remove active class from all links
            links.forEach(l => l.classList.remove('active'));

            // Show target element and activate link
            if (targetElement) {
                targetElement.classList.remove("d-none");
            }
            link.classList.add('active');
        });
    });

    // Map zoom functionality
    const mapContainer = document.getElementById('INDIA');
    if (mapContainer && typeof Panzoom !== 'undefined') {
        const panzoom = Panzoom(mapContainer, {
            maxScale: 5,
            minScale: 1,
            contain: 'outside',
        });

        const mapParent = mapContainer.parentElement;
        if (mapParent) mapParent.addEventListener('wheel', panzoom.zoomWithWheel);

        const zoomInButton = document.getElementById('zoom-in');
        const zoomOutButton = document.getElementById('zoom-out');
        const resetButton = document.getElementById('reset');

        if (zoomInButton) zoomInButton.addEventListener('click', () => panzoom.zoomIn());
        if (zoomOutButton) zoomOutButton.addEventListener('click', () => panzoom.zoomOut());
        if (resetButton) resetButton.addEventListener('click', () => panzoom.reset());
    }

    // Footer state links functionality
    const footerStateLinks = document.querySelectorAll('.footer-state-link');

    footerStateLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const stateNumber = this.getAttribute('data-state-number');
            const stateName = this.textContent.trim();

            if (typeof displayStateDetails === 'function') {
                displayStateDetails(stateName, stateNumber);

                // Scroll to top of page smoothly
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });

                // Add visual feedback
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            } else {
                console.error('displayStateDetails function not found');
            }
        });
    });

    // Hero Section Functionality
    const heroBtnPrimary = document.querySelector('.hero-btn-primary');

    // Explore button - scroll to the India map section
    if (heroBtnPrimary) {
        heroBtnPrimary.addEventListener('click', function() {
            const projectSection = document.getElementById('Project');
            if (projectSection) {
                projectSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // ===========================================
    // STICKY OUTPUT FUNCTIONALITY
    // ===========================================
    const outputElement = document.getElementById('output');
    const bannerElement = document.getElementById('banner');
    
    function makeStickyOutput() {
        if (!outputElement || !bannerElement) return;
        
        const handleScroll = () => {
            const bannerRect = bannerElement.getBoundingClientRect();
            
            // Check if banner is scrolled out of view and output has content
            if (bannerRect.bottom <= 0 && outputElement.textContent.trim() !== '') {
                // Make output sticky
                outputElement.classList.add('sticky');
            } else {
                // Remove sticky state
                outputElement.classList.remove('sticky');
            }
        };
        
        window.addEventListener('scroll', handleScroll);
        
        // Initial check
        handleScroll();
    }
    
    // Initialize sticky output functionality
    makeStickyOutput();
});

// Global readMore function to redirect to place details page
function readMore(placeIndex) {
    if (!currentPlaces || currentPlaces.length === 0) {
        console.error('No places data available. Make sure you have selected a state first.');
        alert('Please select a state from the map or search to load places data first.');
        return;
    }
    
    if (placeIndex < 0 || placeIndex >= currentPlaces.length) {
        console.error('Invalid place index:', placeIndex, 'Available places:', currentPlaces.length);
        return;
    }

    const place = currentPlaces[placeIndex];
    
    // Create URL parameters to pass place data including state number
    const params = new URLSearchParams({
        name: place.place_name || '',
        type: place.place_type || '',
        description: place.description || '',
        image: place.place_img || '',
        state: currentStateNumber || ''
    });
    
    // Redirect to place details page with parameters
    window.location.href = `place-details.html?${params.toString()}`;
}
