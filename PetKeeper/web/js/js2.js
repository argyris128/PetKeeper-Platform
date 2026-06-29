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
               document.getElementById("gptbox").style.display = "block";
               document.getElementById("gptbox").style.backgroundColor = "#ADD8E6";
               showBookings(responseData.keeper_id);
           } else if (xhr.status !== 200) {
               document.getElementById("gptbox").style.display = "none";
           }
        };
        xhr.open('GET', 'Login');
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send();
    },100);
}

function showBookings(keeperid) {   
    let xhr = new XMLHttpRequest();
    xhr.onload = function () {
       if (xhr.readyState === 4 && xhr.status === 200) {
           const responseData = JSON.parse(xhr.responseText);
           createTableFromJSONList(JSON.parse(xhr.responseText), keeperid);          
       }
    };
    xhr.open('GET', 'ShowBookings');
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

function createTableFromJSONList(data, keeperid) {
    for (const x in data) {      
        if(keeperid === data[x].keeper_id && data[x].status === "requested") {
            var petowner, pettype, petdescription, petphoto;
            let xhr = new XMLHttpRequest();
            xhr.onload = function () {
                if (xhr.readyState === 4 && xhr.status === 200) {
                    petowner = xhr.responseText;
          
                    xhr = new XMLHttpRequest();
                    xhr.onload = function () {
                        if (xhr.readyState === 4 && xhr.status === 200) {
                            var pet = JSON.parse(xhr.responseText);
                            pettype = pet.type;
                            petdescription = pet.description;
                            petphoto = pet.photo;

                            var table = document.createElement('table');
                            var headerRow = document.createElement('tr');
                            headerRow.innerHTML = '<th>Pet Owner</th><th>Type</th><th>Description</th><th>Photo</th>';
                            table.appendChild(headerRow);

                            var row = document.createElement('tr');

                            var cell1 = document.createElement('td');
                            cell1.textContent = petowner;
                            row.appendChild(cell1);

                            var cell2 = document.createElement('td');
                            cell2.textContent = pettype;
                            row.appendChild(cell2);

                            var cell3 = document.createElement('td');
                            cell3.textContent = petdescription;
                            row.appendChild(cell3);

                            var img = document.createElement("img");
                            img.src = petphoto;
                            img.width = 100;
                            img.height = 100;
                            row.appendChild(img);

                            var row2 = document.createElement('tr');
                            var cell5 = document.createElement('td');
                            var cell6 = document.createElement('td');

                            var accept = document.createElement('button');
                            accept.innerHTML = 'Accept';
                            accept.id = "accept" + x;

                            var reject = document.createElement('button');
                            reject.innerHTML = 'Reject';
                            reject.id = "reject" + x;

                            cell5.appendChild(accept);
                            cell6.appendChild(reject);
                            row2.appendChild(cell5);
                            row2.appendChild(cell6);

                            table.appendChild(row);
                            table.appendChild(row2);

                            var tableContainer = document.getElementById('ajaxContent2');
                            tableContainer.appendChild(table);
                            
                            accept.onclick = changeStatus("accepted", table, data[x].owner_id, data[x].keeper_id);
                            reject.onclick = changeStatus("rejected", table, data[x].owner_id, data[x].keeper_id);
                        }
                    };
                    xhr.open('GET', 'GetPet?ownerid=' + encodeURIComponent(data[x].owner_id));
                    xhr.setRequestHeader('Content-type','application/json');
                    xhr.send(data[x].owner_id);
                }
            };
            xhr.open('GET', 'GetPetOwner?ownerid=' + encodeURIComponent(data[x].owner_id));
            xhr.setRequestHeader('Content-type','application/json');
            xhr.send(data[x].owner_id);
            
        }
    }
}

function changeStatus(status, table, ownerid, keeperid) {
    return function () {
        var xhr = new XMLHttpRequest();
        xhr.onload = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                table.remove();
            } 
        };
        xhr.open('POST', 'ChangeStatus?ownerid=' + encodeURIComponent(ownerid) + '&keeperid=' + encodeURIComponent(keeperid) + '&status=' + encodeURIComponent(status));
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send(ownerid, keeperid, status);
    };
}

function getUser() {
    setTimeout(() => {
        var xhr = new XMLHttpRequest();
        xhr.onload = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                $("#output").html("Successful Login");
                $("#ajaxContent").html(createTableFromJSON(JSON.parse(xhr.responseText)));
                document.getElementById("gptbox").style.display = "block";
                document.getElementById("gptbox").style.backgroundColor = "#ADD8E6";
                keeperValues = JSON.parse(xhr.responseText);
                showBookings(keeperValues.keeper_id);
            } else if (xhr.status !== 200) {
                $("#output").html("User doesnt exist or incorrect password");
                document.getElementById("gptbox").style.display = "none";
            }
        };
        var data = $('#loginForm').serialize();
        xhr.open('GET', 'GetKeeper?'+data);
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send();
    }, 100);
}

function logoutUser() {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            $("#output").html("Successful Logout");
            $("#ajaxContent").html(null);
            $("#ajaxContent2").html(null);
            document.getElementById("gptbox").style.display = "none";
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

function gptSend() {
    var text = document.getElementById("user-input").value;
    var chatMessages = document.getElementById("chat-messages");   
    document.getElementById("user-input").value = null;
    chatMessages.innerHTML += '<div class="message">'+text+'</div>';

    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            chatMessages.innerHTML += '<div class="message" style="color:blue">'+xhr.responseText+'</div>';
        } else if (xhr.status !== 200) {
            chatMessages.innerHTML += '<div class="message" style="color:red">Error Occured</div>';
        }
    };
    
    xhr.open('POST', 'ChatGPT?text=' + encodeURIComponent(text));
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send(text);
}

function fillCare() {
    document.getElementById("user-input").value = "How to take care of a ";
}

function fillBreed() {
    document.getElementById("user-input").value = "Give me information of the breed ";
}
