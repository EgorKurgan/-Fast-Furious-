const xhr = new XMLHttpRequest();
xhr.open('GET', '../xml/data.xml', true);
        
xhr.onload = function() {
    const xmlDoc = xhr.responseXML;
    const characters = xmlDoc.getElementsByTagName('advantage');
    const place = document.getElementById('adv-bar');
                
    for(let i = 0; i < characters.length; i++) {
        const icon = characters[i].getElementsByTagName('icon')[0].textContent;
        const heading = characters[i].getElementsByTagName('heading')[0].textContent;
        const depiction = characters[i].getElementsByTagName('depiction')[0].textContent;
                    
                    
        place.innerHTML += `
            <div class="adv-card">
                <img src="${icon}"/>
                <h3>${heading}</h3>
                <p>${depiction}</p>
            </div>
        `;
    }
};
        
xhr.send();

