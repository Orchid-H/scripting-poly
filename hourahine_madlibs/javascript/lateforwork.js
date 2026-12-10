
console.log("Stitch! Per! Inch!");
function write() {
    let temperature = document.getElementById("temperature").value;
    console.log(temperature);
    let yourname = document.getElementById("yourname").value;
    console.log(yourname);
    let colour1 = document.getElementById("colour1").value;
    console.log(colour1);
    let colour2 = document.getElementById("colour2").value;
    console.log(colour2);
    let cereal = document.getElementById("cereal").value;
    console.log(cereal);
    let time = document.getElementById("time").value;
    console.log(time);
    let lspace = document.getElementById("lspace").value;
    console.log(lspace);
    let bird = document.getElementById("bird").value;
    console.log(bird);
    let weather = document.getElementById("weather").value;
    console.log(weather);
    let dWeather = document.getElementById("dWeather").value;
    console.log(dWeather);
    let workplace = document.getElementById("workplace").value;
    console.log(workplace);
    let pronouns1 = ""
    let pronouns2 = ""
    let pronouns3 = ""

    let pronouns = document.querySelector("input[name='pronouns']:checked").value;
    if (pronouns == "she") {
        pronouns1 = "she"
        pronouns2 = "her"
        pronouns3 = "her"
        document.getElementById("prize").innerHTML = '<img src="images/sheher.gif" alt="she her" class="img-fluid">';
        console.log("she");
    } else if (pronouns == "he") {

        pronouns1 = "he"
        pronouns2 = "him"
        pronouns3 = "him"
        document.getElementById("prize").innerHTML = '<img src="images/him.gif" alt="him" class="img-fluid">';
        console.log("he");
    } else if (pronouns == "it") {

        pronouns1 = "it"
        pronouns2 = "its"
        pronouns3 = "its"
        document.getElementById("prize").innerHTML = '<img src="images/itits.gif" alt="its its" class="img-fluid">';
        console.log("it");
    } else if (pronouns == "they") {

        pronouns1 = "they"
        pronouns2 = "them"
        pronouns3 = "their"
        document.getElementById("prize").innerHTML = '<img src="images/theythem.gif" alt="they them" class="img-fluid">';
        console.log("them");
    };



    document.getElementById("finished_product").innerHTML = `<p>It was a/an ${temperature} morning when ${yourname} woke up. ${pronouns1} yawned and stretched, then put on ${pronouns3} ${colour1} shirt and ${colour2} pants before running into the kitchen and grabbing some ${cereal} and shovelling it down as fast as ${pronouns1} could. The clock on the oven said…${time}! Oh no! ${yourname} pulled on ${pronouns3} coat and boots before running out of ${pronouns3} ${lspace}. The bus had just passed! This was horrible! ${yourname} ran down the street waving ${pronouns3} arms, but the bus did not stop. Just as ${yourname} felt completely hopeless, a ${bird} swooped down and lifted ${yourname} into the air! The pair flew through the sky, which was ${weather} and ${dWeather}. The ${bird} dropped ${yourname} in front of ${workplace} and ${pronouns1} ran inside. ${pronouns3} manager came out and looked confused. “${yourname}, you don’t work today?”. ${yourname} then dropped to the floor…then woke up in ${pronouns3} bed at ${time}.</p>`;



}

