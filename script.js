document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded');

    // Course data (mimicking an API response)
    const courses = [
        {
            id: "1",
            title: "Complete Web Development Bootcamp",
            instructor: "Sarah Johnson",
            instructorTitle: "Senior Full-Stack Developer",
            rating: 4.8,
            students: 15420,
            duration: "24h",
            price: "$79.99",
            image: "https://via.placeholder.com/300x150?text=Web+Development",
            category: "Development",
            description: "Master web development from scratch. Learn HTML, CSS, JavaScript, React, Node.js, and more. Build real-world projects and launch your career as a professional developer.",
            learningPoints: [
                "Build 10+ real-world web applications",
                "Master HTML5, CSS3, and modern JavaScript",
                "Learn React, Node.js, and Express",
                "Understand databases and API development",
                "Deploy applications to production"
            ],
            curriculum: [
                { title: "Introduction to Web Development", lessons: 8, duration: "2h" },
                { title: "HTML & CSS Fundamentals", lessons: 12, duration: "4h" },
                { title: "JavaScript Essentials", lessons: 15, duration: "5h" },
                { title: "React Framework", lessons: 18, duration: "6h" },
                { title: "Backend Development", lessons: 14, duration: "5h" },
                { title: "Final Project", lessons: 5, duration: "2h" }
            ]
        },
        {
            id: "2",
            title: "Data Science & Machine Learning",
            instructor: "Dr. Michael Chen",
            rating: 4.9,
            students: 12350,
            duration: "32h",
            price: "$89.99",
            image: "https://via.placeholder.com/300x150?text=Data+Science",
            category: "Data Science"
        },
        {
            id: "3",
            title: "UI/UX Design Masterclass",
            instructor: "Emma Williams",
            rating: 4.7,
            students: 9840,
            duration: "18h",
            price: "$69.99",
            image: "https://via.placeholder.com/300x150?text=UI/UX+Design",
            category: "Design"
        },
        {
            id: "4",
            title: "Digital Marketing Essentials",
            instructor: "James Miller",
            rating: 4.6,
            students: 8560,
            duration: "16h",
            price: "$59.99",
            image: "https://via.placeholder.com/300x150?text=Marketing",
            category: "Marketing"
        },
        {
            id: "5",
            title: "Advanced JavaScript & TypeScript",
            instructor: "Sarah Johnson",
            rating: 4.9,
            students: 11200,
            duration: "28h",
            price: "$84.99",
            image: "https://via.placeholder.com/300x150?text=JavaScript",
            category: "Development"
        },
        {
            id: "6",
            title: "Python for Data Analysis",
            instructor: "Dr. Michael Chen",
            rating: 4.8,
            students: 10500,
            duration: "26h",
            price: "$79.99",
            image: "https://via.placeholder.com/300x150?text=Python",
            category: "Data Science"
        }
    ];

    // Search functionality for courses.html
    const searchInput = document.getElementById('course-search');
    const courseList = document.getElementById('course-list');
    const noCourses = document.getElementById('no-courses');

    if (searchInput && courseList) {
        console.log('Search initialized');
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            const courseCards = courseList.getElementsByClassName('course-card');
            let visibleCount = 0;

            Array.from(courseCards).forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const instructor = card.querySelector('p:nth-child(2)').textContent.toLowerCase();
                const category = card.dataset.category.toLowerCase();
                const activeTab = document.querySelector('.tab-trigger.active')?.dataset.category || 'all';

                const matchesSearch = title.includes(query) || instructor.includes(query);
                const matchesCategory = activeTab === 'all' || category === activeTab;

                if (matchesSearch && matchesCategory) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            noCourses.style.display = visibleCount === 0 ? 'block' : 'none';
        });
    }

    // Category tabs for courses.html
    const tabTriggers = document.getElementsByClassName('tab-trigger');
    if (tabTriggers.length > 0) {
        console.log('Category tabs initialized');
        Array.from(tabTriggers).forEach(trigger => {
            trigger.addEventListener('click', () => {
                Array.from(tabTriggers).forEach(t => t.classList.remove('active', 'bg-indigo-600', 'text-white'));
                trigger.classList.add('active', 'bg-indigo-600', 'text-white');

                const category = trigger.dataset.category.toLowerCase();
                const courseCards = courseList.getElementsByClassName('course-card');
                let visibleCount = 0;

                Array.from(courseCards).forEach(card => {
                    const cardCategory = card.dataset.category.toLowerCase();
                    const title = card.querySelector('h3').textContent.toLowerCase();
                    const instructor = card.querySelector('p:nth-child(2)').textContent.toLowerCase();
                    const query = searchInput ? searchInput.value.toLowerCase() : '';

                    const matchesCategory = category === 'all' || cardCategory === category;
                    const matchesSearch = !query || title.includes(query) || instructor.includes(query);

                    if (matchesCategory && matchesSearch) {
                        card.style.display = 'block';
                        visibleCount++;
                    } else {
                        card.style.display = 'none';
                    }
                });

                noCourses.style.display = visibleCount === 0 ? 'block' : 'none';
            });
        });
        tabTriggers[0].classList.add('active', 'bg-indigo-600', 'text-white');
    }

    // Course details for course-detail.html
    const courseContainer = document.getElementById('course-detail');
    if (courseContainer) {
        console.log('Course details initialized');
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('id');
        const course = courses.find(c => c.id === courseId) || courses[0];

        courseContainer.innerHTML = `
            <div>
                <span class="inline-block mb-4 bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded">${course.category}</span>
                <h1 class="text-4xl font-bold text-gray-900 mb-4">${course.title}</h1>
                <p class="text-lg text-gray-600 mb-6">${course.description || 'No description available.'}</p>
                <div class="flex flex-wrap gap-6 text-sm">
                    <div class="flex items-center gap-2">
                        <svg class="h-5 w-5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.357 2.44a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.357-2.44a1 1 0 00-1.175 0l-3.357 2.44c-.784.57-1.838-.197-1.54-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.27 8.397c-.784-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.97z"/></svg>
                        <span class="font-medium">${course.rating}</span>
                        <span class="text-gray-600">(2,450 ratings)</span>
                    </div>
                    <div class="flex items-center gap-2 text-gray-600">
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span>${course.students.toLocaleString()} students</span>
                    </div>
                    <div class="flex items-center gap-2 text-gray-600">
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>${course.duration} total</span>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-md">
                <h2 class="text-2xl font-bold mb-4">What You'll Learn</h2>
                <div class="grid sm:grid-cols-2 gap-3">
                    ${course.learningPoints ? course.learningPoints.map(point => `
                        <div class="flex items-start gap-3">
                            <svg class="h-5 w-5 text-indigo-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>${point}</span>
                        </div>
                    `).join('') : '<p>No learning points available.</p>'}
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-md">
                <h2 class="text-2xl font-bold mb-6">Course Curriculum</h2>
                <div class="space-y-4">
                    ${course.curriculum ? course.curriculum.map((section, index) => `
                        <div class="flex items-center justify-between p-4 bg-gray-100 rounded-lg hover:bg-gray-200">
                            <div class="flex items-center gap-4">
                                <div class="bg-indigo-100 text-indigo-600 rounded-full h-10 w-10 flex items-center justify-center font-bold">${index + 1}</div>
                                <div>
                                    <h3 class="font-semibold text-gray-900">${section.title}</h3>
                                    <div class="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                        <span class="flex items-center gap-1">
                                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.2A1 1 0 0010 9.768v4.464a1 1 0 001.555.832l3.197-2.2a1 1 0 000-1.664z" />
                                            </svg>
                                            ${section.lessons} lessons
                                        </span>
                                        <span class="flex items-center gap-1">
                                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            ${section.duration}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('') : '<p>No curriculum available.</p>'}
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-md">
                <h2 class="text-2xl font-bold mb-4">Instructor</h2>
                <div class="flex items-start gap-4">
                    <div class="h-16 w-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white">${course.instructor.charAt(0)}</div>
                    <div>
                        <h3 class="font-bold text-lg text-gray-900">${course.instructor}</h3>
                        <p class="text-gray-600 mb-2">${course.instructorTitle || 'Instructor'}</p>
                        <div class="flex items-center gap-4 text-sm text-gray-600">
                            <span class="flex items-center gap-1">
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                                45K+ students
                            </span>
                            <span class="flex items-center gap-1">
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                15 courses
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const sidebar = document.getElementById('course-sidebar');
        if (sidebar) {
            sidebar.innerHTML = `
                <div class="relative h-48 overflow-hidden rounded-t-lg">
                    <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <svg class="h-16 w-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.2A1 1 0 0010 9.768v4.464a1 1 0 001.555.832l3.197-2.2a1 1 0 000-1.664z" />
                        </svg>
                    </div>
                </div>
                <div class="p-6 space-y-4">
                    <div class="text-center">
                        <span class="text-3xl font-bold text-indigo-600">${course.price}</span>
                    </div>
                    <button class="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Enroll Now</button>
                    <button class="w-full bg-white border border-gray-300 text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-100">Add to Wishlist</button>
                    <div class="space-y-3 pt-4 border-t border-gray-200">
                        <div class="flex items-center justify-between text-sm">
                            <span class="text-gray-600">Duration</span>
                            <span class="font-medium text-gray-900">${course.duration}</span>
                        </div>
                        <div class="flex items-center justify-between text-sm">
                            <span class="text-gray-600">Lectures</span>
                            <span class="font-medium text-gray-900">72 lectures</span>
                        </div>
                        <div class="flex items-center justify-between text-sm">
                            <span class="text-gray-600">Level</span>
                            <span class="font-medium text-gray-900">All Levels</span>
                        </div>
                        <div class="flex items-center justify-between text-sm">
                            <span class="text-gray-600">Certificate</span>
                            <span class="font-medium text-gray-900 flex items-center gap-1">
                                <svg class="h-4 w-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                Yes
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    // Dashboard toggle for mobile
    const dashboardToggle = document.getElementById('dashboard-toggle');
    const dashboard = document.getElementById('dashboard');
    if (dashboardToggle && dashboard) {
        console.log('Dashboard toggle initialized');
        dashboardToggle.addEventListener('click', () => {
            dashboard.classList.toggle('-translate-x-full');
        });
    }

    // Authentication handling
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const authTabs = document.getElementsByClassName('auth-tab');

    // Validation functions
    const validateEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validateName = name => name.trim().length >= 2;
    const validatePassword = password => password.length >= 6;

    // Initialize localStorage
    if (!localStorage.getItem('users')) {
        console.log('Initializing users in localStorage');
        localStorage.setItem('users', JSON.stringify([]));
    }

    // Tab switching
    if (authTabs.length > 0) {
        console.log('Auth tabs found:', authTabs.length);
        Array.from(authTabs).forEach(tab => {
            tab.addEventListener('click', () => {
                console.log(`Switching to ${tab.dataset.tab} tab`);
                Array.from(authTabs).forEach(t => t.classList.remove('bg-indigo-600', 'text-white'));
                tab.classList.add('bg-indigo-600', 'text-white');
                document.getElementById('login-tab').classList.toggle('hidden', tab.dataset.tab !== 'login');
                document.getElementById('signup-tab').classList.toggle('hidden', tab.dataset.tab !== 'signup');
                document.querySelectorAll('.error, .success').forEach(el => el.classList.add('hidden'));
                document.querySelectorAll('input').forEach(input => {
                    input.classList.remove('border-red-500', 'border-green-500');
                    input.value = '';
                });
            });
        });
        authTabs[0].classList.add('bg-indigo-600', 'text-white');
    }

    // Real-time validation
    const setupValidation = (input, errorEl, validator) => {
        input.addEventListener('input', () => {
            console.log(`Validating ${input.id}: ${input.value}`);
            const isValid = validator(input.value);
            input.classList.toggle('border-green-500', isValid);
            input.classList.toggle('border-red-500', !isValid && input.value.length > 0);
            errorEl.classList.toggle('hidden', isValid);
        });
    };

    // Login form
    if (loginForm) {
        console.log('Login form initialized');
        const emailInput = loginForm.querySelector('#login-email');
        const passwordInput = loginForm.querySelector('#login-password');
        const emailError = loginForm.querySelector('#login-email-error');
        const passwordError = loginForm.querySelector('#login-password-error');
        const authError = loginForm.querySelector('#login-auth-error');
        const message = loginForm.querySelector('#login-message');

        setupValidation(emailInput, emailError, validateEmail);
        setupValidation(passwordInput, passwordError, validatePassword);

        loginForm.addEventListener('submit', e => {
            e.preventDefault();
            console.log('Login form submitted');
            const email = emailInput.value;
            const password = passwordInput.value;

            // Reset feedback
            emailError.classList.add('hidden');
            passwordError.classList.add('hidden');
            authError.classList.add('hidden');
            message.classList.add('hidden');
            emailInput.classList.remove('border-red-500', 'border-green-500');
            passwordInput.classList.remove('border-red-500', 'border-green-500');

            // Validate
            let isValid = true;
            if (!validateEmail(email)) {
                console.log('Invalid login email');
                emailError.classList.remove('hidden');
                emailInput.classList.add('border-red-500');
                isValid = false;
            }
            if (!validatePassword(password)) {
                console.log('Invalid login password');
                passwordError.classList.remove('hidden');
                passwordInput.classList.add('border-red-500');
                isValid = false;
            }

            if (!isValid) return;

            // Check credentials
            try {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === email && u.password === password);
                if (user) {
                    console.log('Login successful');
                    localStorage.setItem('currentUser', JSON.stringify({
                        name: user.name,
                        email: user.email,
                        enrolledCourses: user.enrolledCourses || []
                    }));
                    message.classList.remove('hidden');
                    message.classList.add('bg-green-100', 'text-green-800', 'success');
                    message.classList.remove('error');
                    message.textContent = 'Login successful! Redirecting...';
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1000);
                } else {
                    console.log('Login failed: incorrect credentials');
                    authError.classList.remove('hidden');
                    emailInput.classList.add('border-red-500');
                    passwordInput.classList.add('border-red-500');
                }
            } catch (error) {
                console.error('Login error:', error);
                message.classList.remove('hidden');
                message.classList.add('bg-red-100', 'text-red-800', 'error');
                message.classList.remove('success');
                message.textContent = 'An error occurred. Please try again.';
            }
        });
    }

    // Signup form
    if (signupForm) {
        console.log('Signup form initialized');
        const nameInput = signupForm.querySelector('#signup-name');
        const emailInput = signupForm.querySelector('#signup-email');
        const passwordInput = signupForm.querySelector('#signup-password');
        const nameError = signupForm.querySelector('#signup-name-error');
        const emailError = signupForm.querySelector('#signup-email-error');
        const emailTakenError = signupForm.querySelector('#signup-email-taken');
        const passwordError = signupForm.querySelector('#signup-password-error');
        const message = signupForm.querySelector('#signup-message');

        setupValidation(nameInput, nameError, validateName);
        setupValidation(emailInput, emailError, validateEmail);
        setupValidation(passwordInput, passwordError, validatePassword);

        signupForm.addEventListener('submit', e => {
            e.preventDefault();
            console.log('Signup form submitted');
            const name = nameInput.value.trim();
            const email = emailInput.value;
            const password = passwordInput.value;

            // Reset feedback
            nameError.classList.add('hidden');
            emailError.classList.add('hidden');
            emailTakenError.classList.add('hidden');
            passwordError.classList.add('hidden');
            message.classList.add('hidden');
            nameInput.classList.remove('border-red-500', 'border-green-500');
            emailInput.classList.remove('border-red-500', 'border-green-500');
            passwordInput.classList.remove('border-red-500', 'border-green-500');

            // Validate
            let isValid = true;
            if (!validateName(name)) {
                console.log('Invalid name');
                nameError.classList.remove('hidden');
                nameInput.classList.add('border-red-500');
                isValid = false;
            }
            if (!validateEmail(email)) {
                console.log('Invalid email');
                emailError.classList.remove('hidden');
                emailInput.classList.add('border-red-500');
                isValid = false;
            }
            if (!validatePassword(password)) {
                console.log('Invalid password');
                passwordError.classList.remove('hidden');
                passwordInput.classList.add('border-red-500');
                isValid = false;
            }

            // Check email availability
            try {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                if (users.some(u => u.email === email)) {
                    console.log('Email already taken');
                    emailTakenError.classList.remove('hidden');
                    emailInput.classList.add('border-red-500');
                    isValid = false;
                }

                if (!isValid) {
                    console.log('Signup validation failed');
                    return;
                }

                // Save user
                console.log('Saving new user:', { name, email });
                users.push({ name, email, password, enrolledCourses: [] });
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', JSON.stringify({
                    name,
                    email,
                    enrolledCourses: []
                }));
                message.classList.remove('hidden');
                message.classList.add('bg-green-100', 'text-green-800', 'success');
                message.classList.remove('error');
                message.textContent = 'Account created! Redirecting...';
                console.log('Redirecting to dashboard');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } catch (error) {
                console.error('Signup error:', error);
                message.classList.remove('hidden');
                message.classList.add('bg-red-100', 'text-red-800', 'error');
                message.classList.remove('success');
                message.textContent = 'An error occurred. Please try again.';
            }
        });
    }

    // Progress bar animation for dashboard.html
    const progressBars = document.getElementsByClassName('progress-bar');
    if (progressBars.length > 0) {
        console.log('Progress bars initialized');
        Array.from(progressBars).forEach(bar => {
            const percent = parseInt(bar.dataset.progress) || 0;
            let current = 0;
            const interval = setInterval(() => {
                if (current >= percent) {
                    clearInterval(interval);
                } else {
                    current++;
                    bar.style.width = `${current}%`;
                    bar.nextElementSibling.textContent = `${current}% Complete`;
                }
            }, 50);
        });
    }
});