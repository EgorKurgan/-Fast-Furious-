const xhr = new XMLHttpRequest();
        xhr.open('GET', '../xml/data.xml', true);
        
        xhr.onload = function() {
            const xmlDoc = xhr.responseXML;
            const characters = xmlDoc.getElementsByTagName('instructor');
            const place = document.getElementById('instructors');
            
            for(let i = 0; i < characters.length; i++) {
                const picture = characters[i].getElementsByTagName('picture')[0].textContent;
                const headline = characters[i].getElementsByTagName('headline')[0].textContent;
                const experience = characters[i].getElementsByTagName('experience')[0].textContent;
                const machine = characters[i].getElementsByTagName('machine')[0].textContent;
                const specification = characters[i].getElementsByTagName('specification')[0].textContent;
                const status = characters[i].getElementsByTagName('status')[0].textContent;
                
                    place.innerHTML += `
                    <div class="instructor-card">
                        <img src="${picture}">
                        <h4>${headline}</h4>
                        <p><span>Стаж:</span> ${experience} лет</p>
                        <p class="machine"><span>Машина:</span> ${machine}</p>
                        <p class="spec">${specification}</p>
                        <button type="button" class="inst-button" data-inst="${status}">записаться</button>
                    </div>
                `;
            }

            document.querySelectorAll('.inst-button').forEach(button => {
                button.addEventListener('click', () => {
                    const instValue = button.getAttribute('data-inst');
                    opneWithInstructor(instValue);
                });
            });
        };
        
xhr.send();
        
