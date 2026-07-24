var settBtn = document.getElementById('settings-toggle')
var closeBtn = document.getElementById('close-settings')
var changbg = document.getElementById('theme-toggle-button')
var moveCards = document.getElementById('testimonials-carousel')
var next = document.getElementById('next-testimonial')
var prev = document.getElementById('prev-testimonial')
var settingsSidebar = document.getElementById('settings-sidebar')

function openSettings() {
    settBtn.style.right = '20rem'
    settingsSidebar.classList.remove('translate-x-full')
}

function closeSettings() {
    settBtn.style.right = '0rem'
    settingsSidebar.classList.add('translate-x-full')
}

settBtn.addEventListener('click', function (e) {
    e.stopPropagation()
    console.log(e.stopPropagation());
    
    openSettings()
})

closeBtn.addEventListener('click', function (e) {
    e.stopPropagation()
    closeSettings()
})

document.addEventListener('click', function (e) {
    if (!settingsSidebar.classList.contains('translate-x-full') &&
        !settingsSidebar.contains(e.target) &&
        !settBtn.contains(e.target)) {
        closeSettings()
    }
})

changbg.addEventListener('click', function () {
    document.querySelector('html').classList.toggle('dark')
})
var nexAreia = 0;
next.addEventListener('click',nextFun )

function nextFun() {
    nexAreia += 33.333
    if (nexAreia <= 100) {
        moveCards.style.transform = `translateX(${nexAreia}%)`
        
    } else {
        nexAreia = 0;
        moveCards.style.transform =`translateX(${nexAreia}%)`
    }
    activeBtn()
}

prev.addEventListener('click',prevFun)

function prevFun() {
    nexAreia -= 33.333
    if (nexAreia >= 0) {
        moveCards.style.transform =`translateX(${nexAreia}%)`
    } else {
        nexAreia = 99.999;
        moveCards.style.transform =`translateX(${nexAreia}%)`
    }
    activeBtn()
}
activeBtn()
function activeBtn() {
    console.log(nexAreia);
    
    if (nexAreia == 0) {
        document.getElementById('btnOne').classList.replace('bg-slate-400', 'bg-accent')
        document.getElementById('btnTwo').classList.replace('bg-accent','bg-slate-400')
        document.getElementById('btnThree').classList.replace('bg-accent','bg-slate-400')
        document.getElementById('btnFour').classList.replace('bg-accent','bg-slate-400')
    } else if (nexAreia == 33.333) {
        document.getElementById('btnTwo').classList.replace('bg-slate-400','bg-accent')
        document.getElementById('btnOne').classList.replace('bg-accent', 'bg-slate-400')
        document.getElementById('btnThree').classList.replace('bg-accent','bg-slate-400')
        document.getElementById('btnFour').classList.replace('bg-accent','bg-slate-400')
    } else if(nexAreia == 66.666){
        document.getElementById('btnThree').classList.replace('bg-slate-400','bg-accent')
        document.getElementById('btnOne').classList.replace('bg-accent', 'bg-slate-400')
        document.getElementById('btnTwo').classList.replace('bg-accent','bg-slate-400')
        document.getElementById('btnFour').classList.replace('bg-accent','bg-slate-400')
        
    } else {
        document.getElementById('btnFour').classList.replace('bg-slate-400','bg-accent')
        document.getElementById('btnOne').classList.replace('bg-accent', 'bg-slate-400')
        document.getElementById('btnThree').classList.replace('bg-accent','bg-slate-400')
        document.getElementById('btnTwo').classList.replace('bg-accent','bg-slate-400')
    }
}

function jumpBtn(e) {
    console.log(e.id);
    if (e.id == 'btnOne') {
        nexAreia = 0
    } else if (e.id == 'btnTwo') {
        nexAreia = 33.333
    } else if (e.id == 'btnThree') {
        nexAreia = 66.666
    } else if (e.id == 'btnFour') {
        nexAreia = 99.999
    }
    
    moveCards.style.transform =`translateX(${nexAreia}%)`
    activeBtn()
}

// Portfolio filter buttons
var portfolioFilters = document.querySelectorAll('[data-filter]')
var portfolioItems = document.querySelectorAll('.portfolio-item')

var activeFilterClasses = [
    'bg-linear-to-r',
    'from-primary',
    'to-secondary',
    'text-white'
]
var inactiveFilterClasses = [
    'bg-white',
    'dark:bg-slate-800',
    'text-slate-600',
    'dark:text-slate-300'
]

for (var i = 0; i < portfolioFilters.length; i++) {
    var button = portfolioFilters[i]
    button.addEventListener('click', function () {
        console.log(this.getAttribute('data-filter'));
        
        var filter = this.getAttribute('data-filter')
        console.log(filter);
        

        // Mark the clicked button as active and remove active from others
        for (var j = 0; j < portfolioFilters.length; j++) {
            var btn = portfolioFilters[j]
            btn.classList.remove('active')
            btn.classList.remove(...activeFilterClasses)
            btn.classList.add(...inactiveFilterClasses)
            btn.setAttribute('aria-pressed', 'false')
        }

        this.classList.add('active')
        this.classList.add(...activeFilterClasses)
        this.classList.remove(...inactiveFilterClasses)
        this.setAttribute('aria-pressed', 'true')

        // Show or hide cards based on the selected filter
        for (var k = 0; k < portfolioItems.length; k++) {
            var item = portfolioItems[k]
            if (filter === 'all' || item.dataset.category === filter) {
                item.style.display = ''
            } else {
                item.style.display = 'none'
            }
        }
    })
}

//------------------------------------------------------------
var links = document.querySelectorAll('nav a');
var sections = document.querySelectorAll('section')


console.log(links);


window.addEventListener('scroll', changeNav)

function changeNav() {
    var currentId = "";
     for (var i = 0; links.length; i++){
        if (scrollY >= sections[i].offsetTop-100) {
            currentId = sections[i].getAttribute('id')
        }
        for (var j = 0; j < links.length; j++){
            if (links[j].getAttribute('href') == `#${currentId}`) {
                links[j].classList.add('active')
            } else {
                links[j].classList.remove('active')
            }
        }
    } 
}
changeNav()

//---------------------------------------------------------------------
