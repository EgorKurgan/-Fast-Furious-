const xhr = new XMLHttpRequest();
        xhr.open('GET', '../xml/data.xml', true);
        
        xhr.onload = function() {
            const xmlDoc = xhr.responseXML;
            const characters = xmlDoc.getElementsByTagName('tarif');
            const tarifplace = document.getElementById('tarif-cards');
            
            for(let i = 0; i < characters.length; i++) {
                const name = characters[i].getElementsByTagName('name')[0].textContent;
                const level = characters[i].getElementsByTagName('level')[0].textContent;
                const firstadv = characters[i].getElementsByTagName('firstadv')[0].textContent;
                const secondadv = characters[i].getElementsByTagName('secondadv')[0].textContent;
                const thirdadv = characters[i].getElementsByTagName('thirdadv')[0].textContent;
                const price = characters[i].getElementsByTagName('price')[0].textContent;
                const state = characters[i].getElementsByTagName('state')[0].textContent;
                
                    tarifplace.innerHTML += `
                    <div class="tarif-card">
                        <h3>${name}</h3>
                        <h5>${level}</h5>
                        <div class="advantages">
                            <ul>
                                <li>${firstadv}</li>
                                <li>${secondadv}</li>
                                <li>${thirdadv}</li>
                            </ul>
                        </div>
                        <h4>${price} РУБ</h4>
                        <button type="button" class="tariff-button"  data-tariff='${state}'">ЗАПИСАТЬСЯ</button>
                    </div>
                `;
            }

            document.querySelectorAll('.tariff-button').forEach(button => {
                button.addEventListener('click', () => {
                    const tariffValue = button.getAttribute('data-tariff');
                    openModalWithTariff(tariffValue);
                });
            });

            const bonuses = xmlDoc.getElementsByTagName('included');
            const infplace = document.getElementById('inf-cards');

            for (let i = 0; i < bonuses.length; i++) {
                const img = bonuses[i].getElementsByTagName('img')[0].textContent;
                const title = bonuses[i].getElementsByTagName('title')[0].textContent;
                const description = bonuses[i].getElementsByTagName('description')[0].textContent;

                infplace.innerHTML += `
                <div class="inf-card">
                    <img src="${img}">
                    <h4>${title}</h4>
                    <p>${description}</p>
                </div>
                `;
            }
        };
        
xhr.send();
 