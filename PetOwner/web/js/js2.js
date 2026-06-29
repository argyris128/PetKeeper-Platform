window.onload = isLoggedIn();

function checkpassword(ele) {
	var x = document.getElementById('password').value;
	var count, sym, upper, lower;
	count = x.replace(/[^0-9]/g,"").length;
	
	if(x == "cat" || x == "dog" || x == "gata" || x == "skulos" || x != document.getElementById('confirmpassword').value || count >= x.length/2) {
		document.getElementById("register").disabled = true;	
	} else {
		document.getElementById("register").disabled = false;
	}
	
	if (x == document.getElementById('confirmpassword').value) {
		document.getElementById('message').style.color = 'green';
		document.getElementById('message').innerHTML = 'matching';
	} else {
		document.getElementById('message').style.color = 'red';
		document.getElementById('message').innerHTML = 'not matching';
	}
	
	if(x == null || x == "") {
		document.getElementById('message').innerHTML = null;
		document.getElementById('message2').innerHTML = null;
	}
	
	if(ele.id == "password") {
		count = x.replace(/[^0-9]/g,"").length;
		sym = x.replace(/[^!@#$%^&*+=]/g,"").length;
		upper = x.replace(/[^A-Z]/g,"").length;
		lower = x.replace(/[^a-z]/g,"").length;
		
		if(x.length >= 8 && x.length <= 15) {
			if(count >= x.length/2) {
				document.getElementById('message2').style.color = 'red';
				document.getElementById('message2').innerHTML = 'weak password';
			} else if(count >= 1 && sym >= 1 && upper >= 1 && lower >= 1) {
				document.getElementById('message2').style.color = 'green';
				document.getElementById('message2').innerHTML = 'strong password';
			} else {
				document.getElementById('message2').style.color = '#FFD433';
				document.getElementById('message2').innerHTML = 'medium password';
			}
		} else {
			document.getElementById('message2').innerHTML = null;
		}
	}
}

function showPassword() {
	if (document.getElementById("showpassword").checked) {
		document.getElementById("password").type = "text";
                document.getElementById("confirmpassword").type = "text";
	} else {
		document.getElementById("password").type = "password";
                document.getElementById("confirmpassword").type = "password";
	}
}

function changeRequired() {
	var catkeeper = document.getElementById("catkeeper");
	var dog = document.getElementById("dogkeeper");
	
	if(catkeeper.checked) {
		document.getElementById("catprice").setAttribute("required", "required");          
	} else {
		document.getElementById("catprice").removeAttribute("required");
	}
	
	if(dog.checked) {
		document.getElementById("dogprice").setAttribute("required", "required");
	} else {
		document.getElementById("dogprice").removeAttribute("required");
	}
}

function onlyOutside() {
	var outside = document.getElementById("outside");
	
	if(outside.checked) {
		document.getElementById("catkeeper").disabled = true;
	} else {
		document.getElementById("catkeeper").disabled = false;
	}
}

var position;
var myMap;
var lat, lon;
function searchCountry() {
	var country = document.getElementById("country");
	var countryText = country.options[country.selectedIndex].text;
	var address = document.getElementById("address").value + " " + document.getElementById("city").value + " " + countryText;
	
	var div = document.getElementById("Map");
	div.style.display = "none";
	
	if(myMap) {
		myMap.destroy();
		myMap = null;
	}
	
	const data = null;

	const xhr = new XMLHttpRequest();
	xhr.withCredentials = true;

	xhr.addEventListener('readystatechange', function () {
		if (this.readyState === this.DONE) {
			console.log(this.responseText);

			if(!this.responseText.includes('Heraklion') && this.responseText.length != 2) {
				document.getElementById('message3').style.color = 'red';
				document.getElementById('message3').innerHTML = 'This service is only available in Heraklion';
				document.getElementById("location").disabled = false;
			} else if(this.responseText.length == 2) {
				document.getElementById('message3').style.color = 'red';
				document.getElementById('message3').innerHTML = 'Error: location not found';
				document.getElementById("location").disabled = true;
			} else {
				document.getElementById('message3').style.color = 'green';
				document.getElementById('message3').innerHTML = 'Location found';
				document.getElementById("location").disabled = false;
			}
			
			lat = this.responseText.substring(this.responseText.indexOf('lat') + 6, this.responseText.indexOf('lat') + 25);
			lat = lat.substring(0, lat.indexOf('"'));
			lon = this.responseText.substring(this.responseText.indexOf('lon') + 6, this.responseText.indexOf('lon') + 25);
			lon = lon.substring(0, lon.indexOf('"'));
			
			position = setPosition(lat, lon);
                        
                        document.getElementById("lat").value = lat;
                        document.getElementById("lon").value = lon;
		}
	});
	
	xhr.open('GET', 'https://forward-reverse-geocoding.p.rapidapi.com/v1/search?q=' + encodeURIComponent(address) + '&accept-language=en&polygon_threshold=0.0');
	xhr.setRequestHeader('X-RapidAPI-Key', '1cd50cf43amsh298ad694357829cp11096ajsne53c7b4425d5');
	xhr.setRequestHeader('X-RapidAPI-Host', 'forward-reverse-geocoding.p.rapidapi.com');

	xhr.send(data);
}

function map() {
	myMap = new OpenLayers.Map("Map");
	var mapnik = new OpenLayers.Layer.OSM();
	myMap.addLayer(mapnik);
	
	var div = document.getElementById("Map");
	div.style.display = "block";
	
	myMap.setCenter(position, 11);
	addMarker(position);
}

function setPosition(lat, lon) {
	var fromProjection = new OpenLayers.Projection ("EPSG:4326"); // Transform from WGS 1984
	var toProjection = new OpenLayers.Projection ("EPSG:900913"); // to Spherical Mercator Projection
	var position = new OpenLayers.LonLat(lon , lat).transform(fromProjection, toProjection);
	return position;
}

function handler(position, message) {
	var popup = new OpenLayers.Popup.FramedCloud("Popup", position, null, message, null, true); // <-- true if we want a close (X) button, false otherwise
	myMap.addPopup(popup);
}

function addMarker(position) {
	var markers = new OpenLayers.Layer.Markers("Markers");
	myMap.addLayer(markers);
	
	var mar = new OpenLayers.Marker(position);
	markers.addMarker(mar);
	mar.events.register('mousedown', mar, function(evt) {
		handler(position, document.getElementById("city").value + ', ' + document.getElementById("address").value);}
	);
}

function RegisterPOST() {
    let myForm = document.getElementById('registerForm');
    let formData = new FormData(myForm);
    const data = {};
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            document.getElementById('message4').style.color = 'green';
            document.getElementById('message4').innerHTML = 'Registration successful';
        } else if (xhr.status !== 200) {
            document.getElementById('message4').style.color = 'red';
            document.getElementById('message4').innerHTML = 'Request failed. Returned status of ' + xhr.status;
        }
    };
    formData.forEach((value, key) => (data[key] = value));   
    let jsonData = JSON.stringify(data);
    xhr.open('POST', 'Register');
    xhr.setRequestHeader("Content-type", "application/json");
    xhr.send(jsonData);
}
  
function isLoggedIn() {
    setTimeout(() => {
        let xhr = new XMLHttpRequest();
        xhr.onload = function () {
           if (xhr.readyState === 4 && xhr.status === 200) {
               const responseData = JSON.parse(xhr.responseText);
               $("#output").html("Welcome back " + responseData.username);
               $("#ajaxContent").html(createTableFromJSON(JSON.parse(xhr.responseText)));
               showAvailableKeepers(responseData.owner_id);
           }
        };
        xhr.open('GET', 'Login');
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send();    
    },100);
}

function showAvailableKeepers(ownerid) {   
    let xhr = new XMLHttpRequest();
    xhr.onload = function () {
       if (xhr.readyState === 4 && xhr.status === 200) {
           const responseData = JSON.parse(xhr.responseText);
           createTableFromJSONList(JSON.parse(xhr.responseText), ownerid);
           ManageBookings(ownerid);
       }
    };
    xhr.open('GET', 'ShowAvailableKeepers');
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send();
}


function createTableFromJSON(data) {
    var html = "<table><tr><th>Category</th><th>Value</th></tr>";
    for (const x in data) {
        var category = x;
        var value = data[x];
        html += "<tr><td>" + category + "</td><td>" + value + "</td></tr>";
    }
    html += "</table>";
    return html;

}

function createTableFromJSONList(data, ownerid) {
    let xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var petid = xhr.responseText;
            var table = document.createElement('table');
            table.id = 'bookTable';

            var headerRow = document.createElement('tr');
            headerRow.innerHTML = '<th>Pet Keeper</th><th>Cat Price</th><th>Dog Price</th><th>Total</th>';
            table.appendChild(headerRow);

            for (const x in data) {
                var petkeeper = data[x].username;
                var catprice = data[x].catprice;
                var dogprice = data[x].dogprice;
                var total = catprice + dogprice;

                var row = document.createElement('tr');

                var cell1 = document.createElement('td');
                cell1.textContent = petkeeper;
                row.appendChild(cell1);

                var cell2 = document.createElement('td');
                cell2.textContent = catprice;
                row.appendChild(cell2);

                var cell3 = document.createElement('td');
                cell3.textContent = dogprice;
                row.appendChild(cell3);

                var cell4 = document.createElement('td');
                cell4.textContent = total;
                row.appendChild(cell4);

                var cell5 = document.createElement('td');

                var book = document.createElement('button');
                book.innerHTML = 'Book';
                book.id = "book" + x;
                book.class = data[x].keeper_id;
                
                book.onclick = Request(ownerid, data[x].keeper_id, total, petid, book);

                cell5.appendChild(book);
                row.appendChild(cell5);

                table.appendChild(row);
            }

            var tableContainer = document.getElementById('ajaxContent2');
            tableContainer.appendChild(table);
        }
    };
    xhr.open('GET', 'GetPet?ownerid=' + encodeURIComponent(ownerid));
    xhr.setRequestHeader('Content-type','application/json');
    xhr.send(ownerid);    
}

function Request(ownerid, keeperid, totalprice, petid, book) {
    return function() { 
        if(book.innerHTML === "Book") {
            const data = {  
                owner_id:ownerid, 
                pet_id:petid, 
                keeper_id:keeperid, 
                fromDate:"2023-08-10", 
                toDate:"2023-08-10", 
                status:"requested", 
                price:totalprice
            };
            var xhr = new XMLHttpRequest();
            xhr.onload = function () {
                if (xhr.readyState === 4 && xhr.status === 200) {
                    ManageBookings(ownerid);
                }
            }; 
            let jsonData = JSON.stringify(data);
            xhr.open('POST', 'RequestBook');
            xhr.setRequestHeader("Content-type", "application/json");
            xhr.send(jsonData);
        } else {
            finishBook(ownerid, keeperid);
        }
    };
}

function ManageBookings(ownerid) {
    setTimeout(() => {
        let xhr = new XMLHttpRequest();
        xhr.onload = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                const responseData = JSON.parse(xhr.responseText);
                var disableAll = 0;
                let i = 0;

                for (const x in responseData) {
                    if(responseData[x].owner_id === ownerid) {
                        if(responseData[x].status === "requested" || responseData[x].status === "accepted") {
                            disableAll = 1;
                            break;
                        }
                    }
                }

                while(document.getElementById('book'+ i) !== null) {
                    var button = document.getElementById('book'+ i);
                    for (const x in responseData) {
                        if(button.class === responseData[x].keeper_id && responseData[x].owner_id === ownerid) {
                            if(responseData[x].status === "requested") {
                                button.innerHTML = "Requested";
                                button.disabled = true;
                            } else if (responseData[x].status === "accepted"){
                                button.innerHTML = "Finish";
                                button.disabled = false;
                                disableAll = 2;
                            } else {
                                button.innerHTML = "Book";
                                button.disabled = false;
                            }
                        } else if(responseData[x].keeper_id === button.class) {
                            if(responseData[x].status === "requested" || responseData[x].status === "accepted") {
                                button.innerHTML = "Not Available";
                                button.disabled = true;
                            } else {
                                button.innerHTML = "Book";
                                button.disabled = false;
                            }
                        } else if(button.innerHTML === "Book" && button.disabled === true){
                            button.disabled = false;
                        }
                        if(disableAll === 1)
                            button.disabled = true;
                        else if(disableAll === 2) {
                            button.disabled = true;
                            if(button.class === responseData[x].keeper_id && responseData[x].owner_id === ownerid && responseData[x].status === "accepted")
                                button.disabled = false;
                        }
                    }
                    i++;
                }
            }
        };
        xhr.open('GET', 'GetBookings');
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send();
    },100);   
}

function finishBook(ownerid, keeperid) {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            ManageBookings(ownerid);
            CreateReview(ownerid, keeperid);
        } 
    };
    xhr.open('POST', 'FinishBook?ownerid=' + encodeURIComponent(ownerid) + '&keeperid=' + encodeURIComponent(keeperid));
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send(ownerid, keeperid);
}

function CreateReview(ownerid,keeperid) {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var petkeeper = xhr.responseText;
            var table = document.createElement('table');
            table.id = 'reviewTable';

            var headerRow = document.createElement('tr');
            headerRow.innerHTML = '<th>Submit a review for '+petkeeper+ '</th><th>Score</th>';
            table.appendChild(headerRow);

            var row = document.createElement('tr');

            var cell1 = document.createElement('td');
            var text = document.createElement('input');
            text.type = "text";
            text.id = "text";
            cell1.appendChild(text);
            row.appendChild(cell1);
            
            var cell3 = document.createElement("td");
            var score = document.createElement("select");   
            score.id = "score";
            
            for (var i = 1; i < 6; i++) {
                var option = document.createElement("option");
                option.value = i;
                option.text = i;
                score.appendChild(option);
            }
            cell3.appendChild(score);
            row.appendChild(cell3);

            var row2 = document.createElement('tr');

            var cell2 = document.createElement('td');
            var submit = document.createElement('button');
            submit.innerHTML = 'Submit';
            submit.id = "submitReview";
            cell2.appendChild(submit);
            row2.appendChild(cell2);

            submit.onclick = SubmitReview(ownerid,keeperid);

            table.appendChild(row);
            table.appendChild(row2);

            var tableContainer = document.getElementById('ajaxContent3');
            tableContainer.appendChild(table);
        } 
    };
    xhr.open('GET', 'GetPetKeeper?keeperid=' + encodeURIComponent(keeperid));
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send(keeperid);
}

function SubmitReview(ownerid,keeperid) {
    return function () {
        const data = {  
            owner_id:ownerid, 
            keeper_id:keeperid, 
            reviewText:document.getElementById("text").value, 
            reviewScore:document.getElementById("score").value
        };
        var xhr = new XMLHttpRequest();
        xhr.onload = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                $("#ajaxContent3").html(null);
                $("#ajaxContent3").html("Thank you!");
            }
        }; 
        let jsonData = JSON.stringify(data);
        xhr.open('POST', 'SubmitReview');
        xhr.setRequestHeader("Content-type", "application/json");
        xhr.send(jsonData);
    };
}

function getUser() {
    setTimeout(() => {
        var xhr = new XMLHttpRequest();
        xhr.onload = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                $("#output").html("Successful Login");
                $("#ajaxContent").html(createTableFromJSON(JSON.parse(xhr.responseText)));
                ownerValues = JSON.parse(xhr.responseText);
                showAvailableKeepers(ownerValues.owner_id);
            } else if (xhr.status !== 200) {
                $("#output").html("User doesnt exist or incorrect password");
            }
        };
        var data = $('#loginForm').serialize();
        xhr.open('GET', 'GetOwner?'+data);
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send();
    },100);
}

function logoutUser() {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            $("#output").html("Successful Logout");
            $("#ajaxContent").html(null);
            $("#ajaxContent2").html(null);
            $("#ajaxContent3").html(null);
        } else if (xhr.status !== 200) {
            $("#output").html("Not logged in");
        }
    };
    xhr.open('POST', 'Logout');
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send();
}


function initDB() {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
              $("#ajaxContent").html("Successful Initialization");
        } else if (xhr.status !== 200) {
             $("#ajaxContent").html("Error Occured");
        }
    };

    xhr.open('GET', 'InitDB');
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send();
}

function deleteDB() {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
              $("#ajaxContent").html("Successful Deletion");
        } else if (xhr.status !== 200) {
             $("#ajaxContent").html("Error Occured");
        }
    };

    xhr.open('GET', 'DeleteDB');
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send();
}
