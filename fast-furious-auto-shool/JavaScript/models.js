const xhr = new XMLHttpRequest();
        xhr.open('GET', '../xml/data.xml', true);
        
        xhr.onload = function() {
            const xmlDoc = xhr.responseXML;
            const characters = xmlDoc.getElementsByTagName('car');
            const autopark = document.getElementById('autopark');
            
            for (let i = 0; i < characters.length; i++) {
                const anchor = characters[i].getElementsByTagName('anchor')[0].textContent;
                const brand = characters[i].getElementsByTagName('brand')[0].textContent;
                const phrase = characters[i].getElementsByTagName('phrase')[0].textContent;
                const power = characters[i].getElementsByTagName('power')[0].textContent;
                const rpm = characters[i].getElementsByTagName('rpm')[0].textContent;
                const volume = characters[i].getElementsByTagName('volume')[0].textContent;
                const time = characters[i].getElementsByTagName('time')[0].textContent;
                const general = characters[i].getElementsByTagName('general')[0].textContent;
                const motor = characters[i].getElementsByTagName('motor')[0].textContent;
                const front = characters[i].getElementsByTagName('front')[0].textContent;
                const back = characters[i].getElementsByTagName('back')[0].textContent;
                const full = characters[i].getElementsByTagName('full')[0].textContent;
                const xmlcolor = characters[i].getElementsByTagName('xmlcolor')[0].textContent;
                
                const isEven = (i + 1) % 2 === 0;

                if (isEven) {
                    autopark.innerHTML += `
                    <div id="${anchor}" class="car-card">
                        <div class="gallery">
                            <div class="two-part" style="margin-top: 100px">
                                <img src="${front}">
                                <img src="${back}">
                            </div>
                            <div class="one-part" style="margin-top: 0">
                                <img src="${general}">
                                <img src="${motor}">
                            </div>
                        </div>
                        <div class="inf-part">
                            <div style="display: flex; justify-content: end">
                                <h2 style="color: ${xmlcolor}; margin-bottom: 6px">${brand}</h2>
                            </div>
                            <p class="phrase" style="text-align: right">${phrase}</p>
                            <div class="inf-block">
                                <div class="information">
                                    <div class="inf">
                                        <h3 style="text-align: right">${power} л. с.</h3>
                                        <p style="text-align: right">Макс. мощность при ${rpm} об/мин</p>
                                    </div>
                                    <div class="inf">
                                        <h3 style="text-align: right">${volume} л</h3>
                                        <p style="text-align: right">Ёмкость топливного бака</p>
                                    </div>
                                    <div class="inf">
                                        <h3 style="text-align: right">${time} сек</h3>
                                        <p style="text-align: right">Разгон до 100 км/ч</p>
                                    </div>
                                </div>
                                <div class="decor">
                                    <div class="point">
                                        <svg height="20" width="20">
                                            <circle cx="10" cy="10" r="10" fill="${xmlcolor}"/>
                                        </svg>
                                    </div>
                                    <div class="string">
                                        <svg width="2" height="100" viewBox="0 0 2 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 0V100" stroke="${xmlcolor}" stroke-width="2"/>
                                        </svg>
                                    </div>
                                    <div class="point">
                                        <svg height="20" width="20">
                                            <circle cx="10" cy="10" r="10" fill="${xmlcolor}"/>
                                        </svg>
                                    </div>
                                    <div class="string">
                                        <svg width="2" height="100" viewBox="0 0 2 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 0V100" stroke="${xmlcolor}" stroke-width="2"/>
                                        </svg>
                                    </div>
                                    <div class="point">
                                        <svg height="20" width="20">
                                            <circle cx="10" cy="10" r="10" fill="${xmlcolor}"/>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="parallax" style="background-image: url(${full})"></div> 
                `;
                } else {
                    autopark.innerHTML += `
                    <div id="${anchor}" class="car-card">
                        <div class="inf-part">
                            <h2 style="color: ${xmlcolor}">${brand}</h2>
                            <p class="phrase">${phrase}</p>
                            <div class="inf-block">
                                <div class="decor">
                                    <div class="point">
                                        <svg height="20" width="20">
                                            <circle cx="10" cy="10" r="10" fill="${xmlcolor}"/>
                                        </svg>
                                    </div>
                                    <div class="string">
                                        <svg width="2" height="100" viewBox="0 0 2 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 0V100" stroke="${xmlcolor}" stroke-width="2"/>
                                        </svg>
                                    </div>
                                    <div class="point">
                                        <svg height="20" width="20">
                                            <circle cx="10" cy="10" r="10" fill="${xmlcolor}"/>
                                        </svg>
                                    </div>
                                    <div class="string">
                                        <svg width="2" height="100" viewBox="0 0 2 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 0V100" stroke="${xmlcolor}" stroke-width="2"/>
                                        </svg>
                                    </div>
                                    <div class="point">
                                        <svg height="20" width="20">
                                            <circle cx="10" cy="10" r="10" fill="${xmlcolor}"/>
                                        </svg>
                                    </div>
                                </div>
                                <div class="information">
                                    <div class="inf">
                                        <h3>${power} л. с.</h3>
                                        <p>Макс. мощность при ${rpm} об/мин</p>
                                    </div>
                                    <div class="inf">
                                        <h3>${volume} л</h3>
                                        <p>Ёмкость топливного бака</p>
                                    </div>
                                    <div class="inf">
                                        <h3>${time} сек</h3>
                                        <p>Разгон до 100 км/ч</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="gallery">
                            <div class="one-part">
                                <img src="${general}">
                                <img src="${motor}">
                            </div>
                            <div class="two-part">
                                <img src="${front}">
                                <img src="${back}">
                            </div>
                        </div>
                    </div>
                    <div class="parallax" style="background-image: url(${full})"></div> 
                `;
                }
                
            }
        };
        
xhr.send();