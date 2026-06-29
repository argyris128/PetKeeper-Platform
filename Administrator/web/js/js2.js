var owners = 0, keepers = 0;
var keepersProfit = 0, appProfit = 0;

function getUser() {
    setTimeout(() => {
        var username = document.getElementById("username").value;
        var password = document.getElementById("password").value;
        var initdb = document.getElementById("initdb");
        var deletedb = document.getElementById("deletedb");
        var piechart = document.getElementById("piechart");
        var piechart2 = document.getElementById("piechart2");
        var xhr = new XMLHttpRequest();
        xhr.onload = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                $("#output").html("Successful Login");
                initdb.style.display = "block";
                deletedb.style.display = "block";
                piechart.style.display = "block";
                piechart2.style.display = "block";
                CreateKeepers();
                CreateOwners();
                GetBookings();
                setTimeout(() => { drawChart(); drawChart2(); },100);
            } else if (xhr.status !== 200) {
                $("#output").html("Incorrect username or password");
            }
        };
        xhr.open('GET', 'GetAdmin?username=' + encodeURIComponent(username) + '&password=' + encodeURIComponent(password));
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send(username, password);
    }, 100);
}

function logoutUser() {
    var initdb = document.getElementById("initdb");
    var deletedb = document.getElementById("deletedb");
    var piechart = document.getElementById("piechart");
    var piechart2 = document.getElementById("piechart2");
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            $("#output").html("Successful Logout");
            $("#ajaxContent").html(null);
            $("#ajaxContent2").html(null);
            initdb.style.display = "none";
            deletedb.style.display = "none";
            piechart.style.display = "none";
            piechart2.style.display = "none";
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

function CreateKeepers() {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
              const responseData = JSON.parse(xhr.responseText);
              createTableFromJSONKeepers(responseData);
        } else if (xhr.status !== 200) {
             $("#ajaxContent").html("Error Occured");
        }
    };

    xhr.open('GET', 'GetKeeper');
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send();
}

function CreateOwners() {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
              const responseData = JSON.parse(xhr.responseText);
              createTableFromJSONOwners(responseData);
        } else if (xhr.status !== 200) {
             $("#ajaxContent2").html("Error Occured");
        }
    };

    xhr.open('GET', 'GetPetOwner');
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send();
}

function GetBookings() {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
              const responseData = JSON.parse(xhr.responseText);
              
              for (const x in responseData) {
                  if(responseData[x].status === "finished") {
                      keepersProfit += responseData[x].price * 0.85;
                      appProfit += responseData[x].price * 0.15;
                  }
              }
        } else if (xhr.status !== 200) {
             $("#ajaxContent2").html("Error Occured");
        }
    };

    xhr.open('GET', 'GetBookings');
    xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
    xhr.send();
}

function createTableFromJSONKeepers(data) {
    var table = document.createElement('table');
    table.id = 'tablek';

    var headerRow = document.createElement('tr');
    headerRow.innerHTML = '<th>Pet Keeper</th><th>First Name</th><th>Last Name</th>';
    table.appendChild(headerRow);

    for (const x in data) {
        keepers++;
        var petkeeper = data[x].username;
        var firstname = data[x].firstname;
        var lastname = data[x].lastname;

        var row = document.createElement('tr');

        var cell1 = document.createElement('td');
        cell1.textContent = petkeeper;
        row.appendChild(cell1);

        var cell2 = document.createElement('td');
        cell2.textContent = firstname;
        row.appendChild(cell2);

        var cell3 = document.createElement('td');
        cell3.textContent = lastname;
        row.appendChild(cell3);

        var cell5 = document.createElement('td');

        var del = document.createElement('button');
        del.innerHTML = 'Delete';
        del.id = "delk" + x;
        del.class = data[x].keeper_id;
        
        del.onclick = DeleteUser(data[x].keeper_id, data[x].username, row);

        cell5.appendChild(del);
        row.appendChild(cell5);

        table.appendChild(row);
    }
    
    var tableContainer = document.getElementById('ajaxContent');
    tableContainer.appendChild(table);
}

function createTableFromJSONOwners(data) {
    var table = document.createElement('table');
    table.id = 'tableo';

    var headerRow = document.createElement('tr');
    headerRow.innerHTML = '<th>Pet Owner</th><th>First Name</th><th>Last Name</th>';
    table.appendChild(headerRow);
    
    for (const x in data) {
        owners++;
        var petowner = data[x].username;
        var firstname = data[x].firstname;
        var lastname = data[x].lastname;

        var row = document.createElement('tr');

        var cell1 = document.createElement('td');
        cell1.textContent = petowner;
        row.appendChild(cell1);

        var cell2 = document.createElement('td');
        cell2.textContent = firstname;
        row.appendChild(cell2);

        var cell3 = document.createElement('td');
        cell3.textContent = lastname;
        row.appendChild(cell3);

        var cell5 = document.createElement('td');

        var del = document.createElement('button');
        del.innerHTML = 'Delete';
        del.id = "delo" + x;
        del.class = data[x].owner_id;
        
        del.onclick = DeleteUser(data[x].owner_id, data[x].username, row);

        cell5.appendChild(del);
        row.appendChild(cell5);

        table.appendChild(row);
    }
    
    var tableContainer = document.getElementById('ajaxContent2');
    tableContainer.appendChild(table);
}

function DeleteUser(id, username, row) {
    return function() {
        var xhr = new XMLHttpRequest();
        xhr.onload = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                row.innerHTML = "Deleted!";
            }
        };

        xhr.open('DELETE', 'DeleteUser?id=' + encodeURIComponent(id) + '&username=' + encodeURIComponent(username));
        xhr.setRequestHeader('Content-type','application/x-www-form-urlencoded');
        xhr.send(id, username);
    };
}

function drawChart() {
    var data = google.visualization.arrayToDataTable([
      ['User', 'Number'],
      ['Pet Owners',owners],
      ['Pet Keepers',keepers]
    ]);

    var options = {
      title: 'Total Users'
    };

    var chart = new google.visualization.PieChart(document.getElementById('piechart'));

    chart.draw(data, options);
}

function drawChart2() {
    var data = google.visualization.arrayToDataTable([
      ['User', 'Profit'],
      ['Pet Keepers',keepersProfit],
      ['App',appProfit]
    ]);

    var options = {
          title: 'Profit',
          is3D: true,
    };

    var chart = new google.visualization.PieChart(document.getElementById('piechart2'));

    chart.draw(data, options);
}