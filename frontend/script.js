const API_BASE = 'http://localhost:8000';

// DOM elements
const authSection = document.getElementById('auth-section');
const userSection = document.getElementById('user-section');
const loginForm = document.getElementById('login-form');
const userForm = document.getElementById('user-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const loginBtn = document.getElementById('login-btn');
const submitBtn = document.getElementById('submit-btn');
const logoutBtn = document.getElementById('logout-btn');
const userList = document.getElementById('user-list');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

// Token management
function getToken() {
    return localStorage.getItem('token');
}

function setToken(token) {
    localStorage.setItem('token', token);
}

function removeToken() {
    localStorage.removeItem('token');
}

function isLoggedIn() {
    return !!getToken();
}

// UI management
function showAuth() {
    authSection.classList.remove('hidden');
    userSection.classList.add('hidden');
}

function showUserManagement() {
    authSection.classList.add('hidden');
    userSection.classList.remove('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}

function hideError() {
    errorMessage.classList.add('hidden');
}

function showLoading() {
    loading.classList.remove('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function setLoadingButton(loading) {
    submitBtn.disabled = loading;
    submitBtn.textContent = loading ? 'Adding...' : 'Add User';
}

function setLoginButton(loading) {
    loginBtn.disabled = loading;
    loginBtn.textContent = loading ? 'Logging in...' : 'Login';
}

// API helper
function getHeaders() {
    const token = getToken();
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
}

function handleAuthError(error) {
    if (error.message.includes('401') || error.message.includes('Invalid token')) {
        logout();
        showError('Session expired. Please login again.');
    } else {
        showError(error.message);
    }
}

// API functions
async function login(credentials) {
    try {
        setLoginButton(true);
        hideError();

        console.log('Attempting login with:', credentials);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams(credentials),
            signal: controller.signal
        });

        clearTimeout(timeoutId);
        console.log('Login response status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.log('Login error response:', errorText);
            const errorData = await response.json().catch(() => ({ detail: errorText }));
            throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Login success, token received:', data.access_token ? 'YES' : 'NO');

        if (!data.access_token) {
            throw new Error('No access token received');
        }

        setToken(data.access_token);
        showUserManagement();
        await fetchUsers();
    } catch (error) {
        if (error.name === 'AbortError') {
            console.error('Login request timed out');
            showError('Login request timed out. Please check if backend is running.');
        } else {
            console.error('Login error:', error);
            showError(`Login failed: ${error.message}`);
        }
    } finally {
        setLoginButton(false);
    }
}

async function fetchUsers() {
    try {
        showLoading();
        hideError();

        const response = await fetch(`${API_BASE}/users`, {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        handleAuthError(error);
        console.error('Error fetching users:', error);
    } finally {
        hideLoading();
    }
}

async function createUser(userData) {
    try {
        setLoadingButton(true);
        hideError();

        const response = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
        }

        const newUser = await response.json();
        console.log('User created:', newUser);

        // Clear form
        nameInput.value = '';
        emailInput.value = '';

        // Refresh user list
        await fetchUsers();
    } catch (error) {
        handleAuthError(error);
        console.error('Error creating user:', error);
    } finally {
        setLoadingButton(false);
    }
}

async function deleteUser(userId) {
    try {
        const response = await fetch(`${API_BASE}/users/${userId}`, {
            method: 'DELETE',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        console.log('User deleted:', userId);
        await fetchUsers();
    } catch (error) {
        handleAuthError(error);
        console.error('Error deleting user:', error);
    }
}

function logout() {
    removeToken();
    showAuth();
    // Clear form
    usernameInput.value = '';
    passwordInput.value = '';
    nameInput.value = '';
    emailInput.value = '';
    userList.innerHTML = '';
}

// UI functions
function displayUsers(users) {
    userList.innerHTML = '';

    if (users.length === 0) {
        userList.innerHTML = '<p>No users found.</p>';
        return;
    }

    users.forEach(user => {
        const userDiv = document.createElement('div');
        userDiv.className = 'user-item';

        userDiv.innerHTML = `
            <div>
                <strong>${user.name}</strong><br>
                <span>${user.email}</span>
            </div>
            <button class="delete-btn" onclick="handleDelete(${user.id})">Delete</button>
        `;

        userList.appendChild(userDiv);
    });
}

// Event handlers
async function handleLogin(event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
        showError('Please fill in all fields');
        return;
    }

    await login({ username, password });
}

async function handleSubmit(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !email) {
        showError('Please fill in all fields');
        return;
    }

    await createUser({ name, email });
}

function handleDelete(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        deleteUser(userId);
    }
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        logout();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loginForm.addEventListener('submit', handleLogin);
    userForm.addEventListener('submit', handleSubmit);
    logoutBtn.addEventListener('click', handleLogout);

    // Check if already logged in
    if (isLoggedIn()) {
        showUserManagement();
        fetchUsers();
    } else {
        showAuth();
    }
});