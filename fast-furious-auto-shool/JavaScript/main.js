document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.head header');
    const mininav = document.querySelector('.head .mininav');
    
    const burgerBtn = document.createElement('div');
    burgerBtn.className = 'burger-btn';
    burgerBtn.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    if (header && !document.querySelector('.burger-btn')) {
        header.appendChild(burgerBtn);
    }
    
    function checkScreenSize() {
        const isTabletOrMobile = window.innerWidth <= 1023;
        
        if (isTabletOrMobile) {
            burgerBtn.style.display = 'flex';
            
            if (mininav) {
                mininav.classList.remove('show');
                burgerBtn.classList.remove('active');
            }
        } else {
            burgerBtn.style.display = 'none';
            if (mininav) {
                mininav.classList.remove('show');
            }
            burgerBtn.classList.remove('active');
        }
    }
 
    if (burgerBtn) {
        burgerBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            if (window.innerWidth <= 1023) {
                burgerBtn.classList.toggle('active');
                mininav.classList.toggle('show');
            }
        });
    }

    if (mininav) {
        const navLinks = mininav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 1023) {
                    mininav.classList.remove('show');
                    burgerBtn.classList.remove('active');
                }
            });
        });
    }

    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 1023) {
            if (mininav && burgerBtn) {
                if (!mininav.contains(e.target) && !burgerBtn.contains(e.target)) {
                    mininav.classList.remove('show');
                    burgerBtn.classList.remove('active');
                }
            }
        }
    });

    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(checkScreenSize, 250);
    });
    
    checkScreenSize();
});

// окно формы

const modal = document.getElementById("modal");
const openBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementById('closeModalBtn');
const tariffSelect = document.getElementById('tarif');
const instSelect = document.getElementById('instructor');

openBtn.addEventListener('click', () => {
    modal.style.display = "flex";
    document.body.style.overflow = 'hidden';
    exit();
})

function openModalWithTariff(tariffValue) {
    tariffSelect.value = tariffValue;
    modal.style.display = "flex";
    document.body.style.overflow = 'hidden';
    exit();
}   

function opneWithInstructor(instVal) {
    instSelect.value = instVal;
    modal.style.display = "flex";
    document.body.style.overflow = 'hidden';
    exit();
}

function exit() {
    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
            document.body.style.overflow = '';
        }
    });

    const sign = document.getElementById('signUp');
    const success = document.getElementById('success');

    sign.addEventListener('submit', (e) => { 
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        
        success.style.display = 'block';
        
        const formData = {
            name: name,
            phone: phone,
            email: document.getElementById('email').value,
            tariff: document.getElementById('tarif').value,
            instructor: document.getElementById('instructor').value
        };
        console.log("Данные формы:", formData);

        setTimeout(() => {
            sign.reset();
            setTimeout(() => {
                success.style.display = 'none';
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }, 1500);
        }, 50);
    });
}
