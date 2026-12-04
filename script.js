
            const data= document.getElementById("msg");
            const btn = document.getElementById("btn");
            const err= document.getElementById("error");
            function getLocation() {
                return new Promise((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(
                        (position) => {
                            resolve({
                            lat: position.coords.latitude,
                            lon: position.coords.longitude
                            });
                        },
                        (error) => {
                            reject(error.message);
                        }
                    );
                });
            }

            btn.addEventListener("click", async e=>{

                err.textContent="";

                let value = data.value.trim();
                if(value!==""){
                    try{
                        let location = await getLocation();

                        let lat = location.lat;
                        let lon = location.lon;

                        await fetch(url, {
                            method: "POST",
                            headers: {
                            "Title": "Web Applic",
                            "Priority": "4",
                            "Tags": "computer"
                            },
                            body: `msg recieved : ${value} My location: ${lat},${lon}        
                            `
                        }
                
                    );
                    }catch(e){
                        console.log(e);
                    }finally{
                        data.value=""
                    }

                }else{
                    err.textContent="Field should not be empty"
                }
            });
        