// Main JavaScript file for Clean Q Bins

// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initAccordions();
    initTabs();
    initLightbox();
    initSearchFilter();
    initFadeInAnimations();
    initBookingFormValidation();
    initContactFormValidation();
    initEnquiryForm();
    initLeafletMap();
});

// Mobile hamburger menu toggle
function initMobileMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var navList = document.querySelector("nav ul");

    if (!toggle || !navList) return;

    toggle.addEventListener("click", function () {
        navList.classList.toggle("open");
    });
}

// Accordion expand and collapse
function initAccordions() {
    var headers = document.querySelectorAll(".accordion-header");

    headers.forEach(function (header) {
        header.addEventListener("click", function () {
            var body = this.nextElementSibling;
            var isOpen = body.classList.contains("open");

            // Close all accordion bodies in the same container
            var parent = this.closest(".accordion-group");
            if (parent) {
                parent.querySelectorAll(".accordion-body").forEach(function (b) {
                    b.classList.remove("open");
                });
                parent.querySelectorAll(".accordion-header").forEach(function (h) {
                    h.classList.remove("active");
                });
            }

            // Toggle clicked one
            if (!isOpen) {
                body.classList.add("open");
                this.classList.add("active");
            }
        });
    });
}

// Tab switching
function initTabs() {
    var tabButtons = document.querySelectorAll(".tab-btn");

    tabButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var tabGroup = this.closest(".tab-group");
            if (!tabGroup) return;

            // Remove active from all buttons and content
            tabGroup.querySelectorAll(".tab-btn").forEach(function (b) {
                b.classList.remove("active");
            });
            tabGroup.querySelectorAll(".tab-content").forEach(function (c) {
                c.classList.remove("active");
            });

            // Activate clicked tab
            this.classList.add("active");
            var target = document.getElementById(this.getAttribute("data-tab"));
            if (target) {
                target.classList.add("active");
            }
        });
    });
}

// Image lightbox gallery
function initLightbox() {
    var galleryImages = document.querySelectorAll(".gallery-grid img");
    var overlay = document.getElementById("lightbox-overlay");

    if (!overlay || galleryImages.length === 0) return;

    var lightboxImg = overlay.querySelector("img");
    var closeBtn = overlay.querySelector(".lightbox-close");

    // Open lightbox on image click
    galleryImages.forEach(function (img) {
        img.addEventListener("click", function () {
            lightboxImg.src = this.src;
            lightboxImg.alt = this.alt;
            overlay.classList.add("show");
        });
    });

    // Close on overlay click
    overlay.addEventListener("click", function () {
        overlay.classList.remove("show");
    });

    // Close on button click
    if (closeBtn) {
        closeBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            overlay.classList.remove("show");
        });
    }

    // Close on Escape key
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            overlay.classList.remove("show");
        }
    });
}

// Search filter for services
function initSearchFilter() {
    var searchInput = document.getElementById("service-search");
    if (!searchInput) return;

    searchInput.addEventListener("input", function () {
        var query = this.value.toLowerCase();
        var items = document.querySelectorAll(".searchable-item");

        items.forEach(function (item) {
            var text = item.textContent.toLowerCase();
            if (text.indexOf(query) !== -1) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }
        });
    });
}

// Fade-in on scroll animation
function initFadeInAnimations() {
    var fadeElements = document.querySelectorAll(".fade-in");
    if (fadeElements.length === 0) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(function (el) {
        observer.observe(el);
    });
}

// Booking form validation
function initBookingFormValidation() {
    var form = document.getElementById("booking-form");
    if (!form) return;

    // Show or hide payment sections
    var cardRadio = document.getElementById("pay-card");
    var eftRadio = document.getElementById("pay-eft");
    var cardFields = document.getElementById("card-fields");
    var eftFields = document.getElementById("eft-fields");

    function togglePayment() {
        if (!cardFields || !eftFields) return;
        if (cardRadio && cardRadio.checked) {
            cardFields.style.display = "";
            eftFields.style.display = "none";
        } else {
            cardFields.style.display = "none";
            eftFields.style.display = "";
        }
    }

    if (cardRadio) cardRadio.addEventListener("change", togglePayment);
    if (eftRadio) eftRadio.addEventListener("change", togglePayment);
    togglePayment();

    // Validate on submit
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var valid = true;

        // Clear previous errors
        form.querySelectorAll(".error-message").forEach(function (msg) {
            msg.classList.remove("show");
        });
        form.querySelectorAll(".invalid").forEach(function (el) {
            el.classList.remove("invalid");
        });

        // Full name
        var fullName = document.getElementById("full-name");
        if (fullName && fullName.value.trim().length < 2) {
            showError(fullName, "full-name-error");
            valid = false;
        }

        // Email
        var email = document.getElementById("email");
        if (email && !isValidEmail(email.value)) {
            showError(email, "email-error");
            valid = false;
        }

        // Phone
        var phone = document.getElementById("phone");
        if (phone && !isValidPhone(phone.value)) {
            showError(phone, "phone-error");
            valid = false;
        }

        // Address
        var address = document.getElementById("address");
        if (address && address.value.trim().length < 5) {
            showError(address, "address-error");
            valid = false;
        }

        // Package selection
        var packageSelect = form.querySelector("select[name='package']");
        if (packageSelect && packageSelect.value === "") {
            showError(packageSelect, "package-error");
            valid = false;
        }

        // Card validation if card payment selected
        if (cardRadio && cardRadio.checked) {
            var cardNumber = document.getElementById("card-number");
            if (cardNumber && !isValidCardNumber(cardNumber.value)) {
                showError(cardNumber, "card-number-error");
                valid = false;
            }

            var expiry = document.getElementById("expiry");
            if (expiry && !isValidExpiry(expiry.value)) {
                showError(expiry, "expiry-error");
                valid = false;
            }

            var cvv = document.getElementById("cvv");
            if (cvv && !isValidCVV(cvv.value)) {
                showError(cvv, "cvv-error");
                valid = false;
            }
        }

        if (valid) {
            // Show success message
            var success = document.getElementById("booking-success");
            if (success) {
                success.classList.add("show");
                form.style.display = "none";
            }
        }
    });
}

// Contact form validation
function initContactFormValidation() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var valid = true;

        // Clear previous errors
        form.querySelectorAll(".error-message").forEach(function (msg) {
            msg.classList.remove("show");
        });
        form.querySelectorAll(".invalid").forEach(function (el) {
            el.classList.remove("invalid");
        });

        // Name
        var name = document.getElementById("contact-name");
        if (name && name.value.trim().length < 2) {
            showError(name, "contact-name-error");
            valid = false;
        }

        // Email
        var email = document.getElementById("contact-email");
        if (email && !isValidEmail(email.value)) {
            showError(email, "contact-email-error");
            valid = false;
        }

        // Phone
        var phone = document.getElementById("contact-phone");
        if (phone && !isValidPhone(phone.value)) {
            showError(phone, "contact-phone-error");
            valid = false;
        }

        // Subject
        var subject = document.getElementById("contact-subject");
        if (subject && subject.value === "") {
            showError(subject, "contact-subject-error");
            valid = false;
        }

        // Message
        var message = document.getElementById("contact-message");
        if (message && message.value.trim().length < 10) {
            showError(message, "contact-message-error");
            valid = false;
        }

        if (valid) {
            // Build mailto link and open email client
            var subjectText = subject ? subject.options[subject.selectedIndex].text : "";
            var body = "Name: " + name.value + "\n";
            body += "Email: " + email.value + "\n";
            body += "Phone: " + phone.value + "\n\n";
            body += message.value;

            var mailtoLink = "mailto:cleanqbins@gmail.com"
                + "?subject=" + encodeURIComponent(subjectText)
                + "&body=" + encodeURIComponent(body);

            window.location.href = mailtoLink;

            // Show success message
            var success = document.getElementById("contact-success");
            if (success) {
                success.classList.add("show");
            }
        }
    });
}

// Enquiry form with pricing response
function initEnquiryForm() {
    var form = document.getElementById("enquiry-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var valid = true;

        // Clear previous errors
        form.querySelectorAll(".error-message").forEach(function (msg) {
            msg.classList.remove("show");
        });
        form.querySelectorAll(".invalid").forEach(function (el) {
            el.classList.remove("invalid");
        });

        // Name
        var name = document.getElementById("enquiry-name");
        if (name && name.value.trim().length < 2) {
            showError(name, "enquiry-name-error");
            valid = false;
        }

        // Email
        var email = document.getElementById("enquiry-email");
        if (email && !isValidEmail(email.value)) {
            showError(email, "enquiry-email-error");
            valid = false;
        }

        // Phone
        var phone = document.getElementById("enquiry-phone");
        if (phone && !isValidPhone(phone.value)) {
            showError(phone, "enquiry-phone-error");
            valid = false;
        }

        // Service type
        var serviceType = document.getElementById("enquiry-service");
        if (serviceType && serviceType.value === "") {
            showError(serviceType, "enquiry-service-error");
            valid = false;
        }

        // Number of bins
        var bins = document.getElementById("enquiry-bins");
        if (bins && (bins.value < 1 || bins.value === "")) {
            showError(bins, "enquiry-bins-error");
            valid = false;
        }

        if (valid) {
            // Calculate estimated cost
            var prices = {
                "weekly": 130,
                "biweekly": 100,
                "monthly": 70,
                "once-off": 145
            };

            var selectedService = serviceType.value;
            var numBins = parseInt(bins.value);
            var pricePerBin = prices[selectedService] || 0;
            var total = pricePerBin * numBins;

            // Service names for display
            var serviceNames = {
                "weekly": "Weekly Clean (4 cleans per month)",
                "biweekly": "Biweekly Clean (2 cleans per month)",
                "monthly": "Monthly Clean (1 clean per month)",
                "once-off": "Once-off Deep Clean"
            };

            // Show response
            var responseBox = document.getElementById("enquiry-response");
            if (responseBox) {
                var serviceName = serviceNames[selectedService] || selectedService;
                var html = "<h3>Enquiry Summary</h3>";
                html += "<p><strong>Service:</strong> " + serviceName + "</p>";
                html += "<p><strong>Number of bins:</strong> " + numBins + "</p>";
                html += "<p><strong>Price per bin:</strong> R" + pricePerBin + " per month</p>";
                html += "<p><strong>Estimated monthly total:</strong> R" + total + "</p>";
                html += "<hr>";
                html += "<p>Thank you, " + name.value.split(" ")[0] + "! We will be in touch at <strong>" + email.value + "</strong> within 24 hours to confirm availability in your area.</p>";
                html += "<p>You can also <a href='booking.html'>book directly</a> or call us on <a href='tel:+27123456789'>+27 12 345 6789</a>.</p>";

                responseBox.innerHTML = html;
                responseBox.classList.add("show");
            }
        }
    });
}

// Initialise Leaflet map on the contact page
function initLeafletMap() {
    var mapDiv = document.getElementById("leaflet-map");
    if (!mapDiv) return;

    // Check if Leaflet is loaded
    if (typeof L === "undefined") return;

    var map = L.map("leaflet-map").setView([-33.9108, 18.5456], 14);

    // Add OpenStreetMap tiles
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    // Add marker for Clean Q Bins
    L.marker([-33.9108, 18.5456]).addTo(map)
        .bindPopup("<strong>Clean Q Bins</strong><br>123 Clean Q Street<br>Goodwood, 7460")
        .openPopup();
}

// Helper: show error message
function showError(input, errorId) {
    input.classList.add("invalid");
    var errorEl = document.getElementById(errorId);
    if (errorEl) {
        errorEl.classList.add("show");
    }
}

// Helper: validate email format
function isValidEmail(email) {
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// Helper: validate SA phone number
function isValidPhone(phone) {
    var cleaned = phone.replace(/[\s\-()]/g, "");
    return cleaned.length >= 10 && /^[+0-9]+$/.test(cleaned);
}

// Helper: validate card number (basic check)
function isValidCardNumber(number) {
    var cleaned = number.replace(/\s/g, "");
    return cleaned.length >= 13 && cleaned.length <= 19 && /^\d+$/.test(cleaned);
}

// Helper: validate expiry date
function isValidExpiry(expiry) {
    return /^\d{2}\/\d{2}$/.test(expiry);
}

// Helper: validate CVV
function isValidCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
}
