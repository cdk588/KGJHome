// 导航栏切换
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// 关闭移动端菜单当点击链接时
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// 滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
    }
});

// 动态加载案例数据
const portfolioData = [
    {
        title: '科技公司品牌升级',
        category: '品牌策划',
        image: 'images/portfolio1.jpg',
        description: '为某科技公司完成品牌全面升级'
    },
    {
        title: '电商平台开发',
        category: '网站开发',
        image: 'images/portfolio2.jpg',
        description: '开发高性能电商平台解决方案'
    },
    {
        title: '社交媒体营销',
        category: '数字营销',
        image: 'images/portfolio3.jpg',
        description: '社交媒体整合营销方案'
    }
];

function loadPortfolio() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    
    portfolioData.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.innerHTML = `
            <div class="portfolio-card">
                <div class="portfolio-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="portfolio-content">
                    <span class="portfolio-category">${item.category}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `;
        portfolioGrid.appendChild(portfolioItem);
    });
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolio();
    
    // 添加CSS样式用于作品集
    const style = document.createElement('style');
    style.textContent = `
        .portfolio-card {
            background: var(--white);
            border-radius: 10px;
            overflow: hidden;
            box-shadow: var(--shadow);
            transition: var(--transition);
        }
        
        .portfolio-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
        }
        
        .portfolio-image {
            height: 200px;
            overflow: hidden;
        }
        
        .portfolio-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
        }
        
        .portfolio-card:hover .portfolio-image img {
            transform: scale(1.1);
        }
        
        .portfolio-content {
            padding: 20px;
        }
        
        .portfolio-category {
            display: inline-block;
            padding: 4px 12px;
            background-color: #e0f2fe;
            color: var(--primary-color);
            border-radius: 20px;
            font-size: 12px;
            font-weight: 500;
            margin-bottom: 10px;
        }
        
        .portfolio-content h3 {
            font-size: 18px;
            margin-bottom: 10px;
        }
        
        .portfolio-content p {
            color: var(--text-light);
            font-size: 14px;
        }
    `;
    document.head.appendChild(style);
});

// 表单验证（联系页面）
function validateForm() {
    const forms = document.querySelectorAll('.contact-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = form.querySelector('input[name="name"]');
            const email = form.querySelector('input[name="email"]');
            const message = form.querySelector('textarea[name="message"]');
            
            let isValid = true;
            
            // 验证姓名
            if (!name.value.trim()) {
                showError(name, '请输入您的姓名');
                isValid = false;
            } else {
                clearError(name);
            }
            
            // 验证邮箱
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, '请输入您的邮箱');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError(email, '请输入有效的邮箱地址');
                isValid = false;
            } else {
                clearError(email);
            }
            
            // 验证消息
            if (!message.value.trim()) {
                showError(message, '请输入您的消息');
                isValid = false;
            } else {
                clearError(message);
            }
            
            if (isValid) {
                // 这里可以添加表单提交逻辑
                alert('表单提交成功！我们会尽快联系您。');
                form.reset();
            }
        });
    });
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message') || document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = '#ef4444';
    errorElement.style.fontSize = '14px';
    errorElement.style.marginTop = '5px';
    errorElement.textContent = message;
    
    if (!formGroup.querySelector('.error-message')) {
        formGroup.appendChild(errorElement);
    }
    
    input.style.borderColor = '#ef4444';
}

function clearError(input) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    input.style.borderColor = '#d1d5db';
}

// 初始化表单验证
document.addEventListener('DOMContentLoaded', validateForm);