function sortTableClick(n, num) {
  var dir=getCookie("sortByDir");    
  if (dir == "asc") {
    setCookie("sortByDir", "desc");
  } else {
    setCookie("sortByDir", "asc");
  } 

  if (num == 'true') {
    sortTableNum(n);
  } else {
    sortTable(n);
  }
}

function sortTable(n) {    
    var dir=getCookie("sortByDir");    
    var table, rows, switching, i, x, y, shouldSwitch, switchcount = 0;            
    table = document.getElementById("tabelaMestre");
    switching = true;        
    while (switching) {    
      switching = false;
      rows = table.rows;
      for (i = 1; i < (rows.length - 1); i++) {
        shouldSwitch = false;     
        x = rows[i].getElementsByTagName("TD")[n];
        y = rows[i + 1].getElementsByTagName("TD")[n];     
        if (dir == "asc") {
          if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
            shouldSwitch = true;
            break;
          }
        } else if (dir == "desc") {
          if (x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {            
            shouldSwitch = true;
            break;
          }
        }
      }
      if (shouldSwitch) {        
        rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
        switching = true;        
        switchcount ++; 
      } else {        
        if (switchcount == 0 && dir == "asc") {
          dir = "desc";
          switching = true;
        }
      }
    }    
    setCookie("num", "false");
    setCookie("sortBy", n, 30);
    setCookie("sortByDir", dir);
  }

  function sortTableNum(n) {
    var table, rows, switching, i, x, y, shouldSwitch, switchcount = 0;
    var dir=getCookie("sortByDir");
    table = document.getElementById("tabelaMestre");
    switching = true;        
    while (switching) {
      switching = false;
      rows = table.rows;
      for (i = 1; i < (rows.length - 1); i++) {
        shouldSwitch = false;
        x = rows[i].getElementsByTagName("TD")[n];
        y = rows[i + 1].getElementsByTagName("TD")[n];
        if (dir == "asc") {
            if (Number(x.innerHTML) > Number(y.innerHTML)) {
                shouldSwitch = true;
                break;
                }
        } else if (dir == "desc") {
            if (Number(x.innerHTML) < Number(y.innerHTML)) {
            shouldSwitch = true;
            break;
            }
        }
      }
      if (shouldSwitch) {
        rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
        switching = true;
        switchcount ++; 
      } else {
        if (switchcount == 0 && dir == "asc") {
          dir = "desc";
          switching = true;
        }
      }
    }
    setCookie("num", "true");
    setCookie("sortBy", n, 30);
    setCookie("sortByDir", dir);
  }


function setCookie(cname,cvalue,exdays) {
  var d = new Date();
  d.setTime(d.getTime() + (exdays*24*60*60*1000));
  var expires = "expires=" + d.toGMTString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  var name = cname + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var ca = decodedCookie.split(';');
  for(var i = 0; i < ca.length; i++) {
      var c = ca[i];
      while (c.charAt(0) == ' ') {
          c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
          return c.substring(name.length, c.length);
      }
  }
  return "";
}

function checkCookie() {
  var num=getCookie("num");  
  var sortBy=getCookie("sortBy");
  if (num == 'true') {
    sortTableNum(parseInt(sortBy));
  } else {
    sortTable(parseInt(sortBy));
  }
}