// --- 1. LOCALSTORAGE AUTHENTICATION ---
const loginForm = document.getElementById('login-form');
const regForm = document.getElementById('reg-form');

document.getElementById('show-reg').onclick = (e) => {
    e.preventDefault();
    document.getElementById('login-box').style.display = 'none';
    document.getElementById('reg-box').style.display = 'block';
};

document.getElementById('show-login').onclick = (e) => {
    e.preventDefault();
    document.getElementById('reg-box').style.display = 'none';
    document.getElementById('login-box').style.display = 'block';
};

// რეგისტრაციის ლოგიკა
regForm.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('r-name').value;
    const email = document.getElementById('r-email').value;
    const pass = document.getElementById('r-pass').value;
    
    // ვინახავთ ობიექტს LocalStorage-ში
    const user = { name, email, pass };
    localStorage.setItem('user_' + email, JSON.stringify(user));
    alert("რეგისტრაცია წარმატებულია! ახლა შეგიძლიათ შეხვიდეთ.");
    document.getElementById('show-login').click();
};

// ავტორიზაციის ლოგიკა
loginForm.onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById('l-email').value;
    const pass = document.getElementById('l-pass').value;
    
    const storedUser = localStorage.getItem('user_' + email);
    if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.pass === pass) {
            startApp(user.name);
        } else {
            alert("პაროლი არასწორია!");
        }
    } else {
        alert("მომხმარებელი ამ იმეილით არ მოიძებნა!");
    }
};

// --- 2. SPA NAVIGATION SYSTEM ---
function startApp(userName) {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('app-section').style.display = 'block';
    document.body.style.background = '#f8faf9'; // ფონის შეცვლა Dashboard-ისთვის
    document.getElementById('hello-user').textContent = `გამარჯობა, ${userName}!`;
    
    // პროგრეს ბარის ანიმაცია
    setTimeout(() => {
        const bar = document.getElementById('main-progress');
        bar.style.width = '30%';
    }, 500);

    loadTransactions();
}

const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

navLinks.forEach(link => {
    link.onclick = (e) => {
        e.preventDefault();
        const targetPage = link.getAttribute('data-page');
        
        // გვერდების დამალვა
        pages.forEach(p => p.style.display = 'none');
        // არჩეული გვერდის ჩვენება
        document.getElementById(targetPage).style.display = 'block';
        
        // აქტიური კლასის მართვა მენიუში
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // მენიუს დახურვა მობილურზე
        document.getElementById('sidebar').classList.remove('active');
        // სათაურის შეცვლა
        document.getElementById('current-page-title').textContent = link.textContent.trim().split(' ')[1];
    }
});

// --- 3. FETCH API (LIVE DATA) ---
async function loadTransactions() {
    const categories = ["საწვავი", "დაზღვევა", "საკვები", "კომუნალურები"];
    const list = document.getElementById('api-list');
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=4');
        const data = await response.json();
        
        list.innerHTML = data.map((item, index) => `
            <div class="api-item">
                <div>
                    <strong>${categories[index]}</strong>
                    <p style="font-size:11px; color:#aaa">ტრანზაქცია #${item.id}</p>
                </div>
                <div style="text-align:right">
                    <strong style="color:#e74c3c">-${(Math.random() * 100 + 10).toFixed(2)} ₾</strong>
                    <p style="font-size:10px; color:#2ecc71">წარმატებული</p>
                </div>
            </div>
        `).join('');
    } catch (err) {
        list.innerHTML = "<p>მონაცემების ჩატვირთვა ვერ მოხერხდა.</p>";
    }
}

// --- 4. UI INTERACTIVE ELEMENTS ---
// ბურგერ მენიუ
document.getElementById('burger').onclick = () => {
    document.getElementById('sidebar').classList.toggle('active');
};

// გამოსვლა
document.getElementById('logout').onclick = () => {
    if(confirm("ნამდვილად გსურთ გამოსვლა?")) {
        location.reload();
    }
};

// Cookie Banner Logic
if (!localStorage.getItem('cookies_accepted')) {
    setTimeout(() => {
        document.getElementById('cookie-banner').classList.add('show');
    }, 2000);
}
document.getElementById('close-cookie').onclick = () => {
    localStorage.setItem('cookies_accepted', 'true');
    document.getElementById('cookie-banner').classList.remove('show');
};
// ხარჯის დამატების ლოგიკა
const expenseForm = document.getElementById('expense-form');

expenseForm.onsubmit = (e) => {
    e.preventDefault();
    
    const name = document.getElementById('exp-name').value;
    const amount = document.getElementById('exp-amount').value;
    const category = document.getElementById('exp-category').value;
    const list = document.getElementById('api-list');

    // ახალი ელემენტის შექმნა
    const newTransaction = document.createElement('div');
    newTransaction.className = 'api-item';
    newTransaction.style.background = '#fff9f9'; // გამოვყოთ ახალი ჩანაწერი
    newTransaction.innerHTML = `
        <div>
            <strong>${category}</strong>
            <p style="font-size:11px; color:#aaa">${name}</p>
        </div>
        <div style="text-align:right">
            <strong style="color:#e74c3c">-${parseFloat(amount).toFixed(2)} ₾</strong>
            <p style="font-size:10px; color:#555">ახალი</p>
        </div>
    `;

    // სიის დასაწყისში ჩამატება
    list.prepend(newTransaction);

    // ფორმის გასუფთავება
    expenseForm.reset();
    alert("ხარჯი წარმატებით დაემატა!");
};
// --- AI CHAT SIMULATION ---
const chatWindow = document.getElementById('chat-window');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-chat');

const aiResponses = [
    "თქვენი პრობლემა გასაგებია. გირჩევთ, მომდევნო 1 კვირა აწარმოოთ ყველა ხარჯის მკაცრი ჩაწერა.",
    "ფინანსური სტაბილურობისთვის კარგი იქნება, თუ თქვენი შემოსავლის 10%-ს მაშინვე გადადებთ რეზერვში.",
    "კვების ხარჯების შესამცირებლად საუკეთესო გზაა კვირის მენიუს წინასწარ დაგეგმვა.",
    "გირჩევთ გადახედოთ თქვენს გამოწერებს (Subscriptions), ხშირად იქ ბევრი ზედმეტი ხარჯი იმალება.",
    "თუ დიდი შენაძენის გაკეთებას გეგმავთ, გამოიყენეთ '30 დღის წესი' - მოიცადეთ ერთი თვე და ნახეთ, ისევ გინდათ თუ არა ის.",
    "თქვენს შემთხვევაში კარგი იქნება 'კონვერტების მეთოდის' გამოყენება - გაანაწილეთ ნაღდი ფული კატეგორიების მიხედვით."
];

sendBtn.onclick = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    // მომხმარებლის შეტყობინება
    appendMessage(text, 'user-msg');
    chatInput.value = '';

    // AI-ს "ფიქრის" იმიტაცია
    const loadingMsg = appendMessage("AI ფიქრობს...", 'ai-msg');

    setTimeout(() => {
        loadingMsg.remove();
        const randomAdvice = aiResponses[Math.floor(Math.random() * aiResponses.length)];
        appendMessage(randomAdvice, 'ai-msg');
    }, 1500);
};

function appendMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${type}`;
    msgDiv.textContent = text;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return msgDiv;
}