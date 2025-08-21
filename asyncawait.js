const searchCountry = async()=>{
    console.log(Country.value);
  const response= await fetch(`https://restcountries.com/v3.1/name/${Country.value}?fullText=true`)
  console.log(response);
  response.json().then((data)=>{
    console.log(data);
    //common name
    let countryName = data[0].name.common
      console.log(countryName);
      //official name
      let official = data[0].name.official
      console.log(official);
      
      
      //capital
      let capital = data[0].capital
      console.log(capital);
      
      //borders
      let borders = data[0].borders
      console.log(borders);
      //area
      let area = data[0].area
      console.log(area);
      //googlemap
      let map = data[0].maps.googleMaps
      console.log(map);
      //population
      let population = data[0].population
      console.log(population);
      //timezone
      let timezone = data[0].timezones
      console.log(timezone);
      //continent
      let continent = data[0].continents
       console.log(continent);
       //png
       let flag = data[0].flags.png
        console.log(flag);
       //languages
       language = []
       for(let lang in data[0].languages){
        console.log(lang);
        language.push(data[0].languages[lang])
        
       }
       console.log(language);

       //currencies
       currency = []
       for(let cur in data[0].currencies){
        console.log(cur);
        currency.push(`${data[0].currencies[cur].symbol}-${data[0].currencies[cur].name}`)
        
       }
       

        result.innerHTML = `
          <div class="card mb-3 mt-5 p-3" style="width: 100%;">
                        <div class="row g-0">
                            <div class="col-md-4">
                                <img src=${flag}
                                    class="img-fluid rounded-start" class="img-fluid rounded-start" alt="flag"
                                    style="width: 100%;">
                                <h5 class="card-title mt-4 text-center">${official}</h5>
                                <ul class="list-group list-group-flush border mt-4">
                                    <li class="list-group-item">${countryName}</li>
                                    <li class="list-group-item">${capital}</li>

                                </ul>
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <ul class="list-group list-group-flush border ">
                                        <li class="list-group-item">Currencies:${currency}</li>
                                        <li class="list-group-item">languages:${language}</li>
                                        <li class="list-group-item">Borders: ${borders}</li>
                                        <li class="list-group-item">Area: ${area}</li>
                                        <li class="list-group-item">Population: ${population}</li>
                                        <li class="list-group-item">Timezone: ${timezone}</li>
                                        <li class="list-group-item">Continent: ${continent}</li>
                                        <li class="list-group-item">Google map:<a href=${map} target="_blank">${map}</a></li>
                                        

                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
        
        
        
        `  
          
  })
  
}