var http = require('http');

var server = http.createServer(function (req, res) {

    if (req.url == '/') {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.write('<html><head></head><body>');
        res.write('<style>ul li{display: inline-block; float: right; height: 40px;} ul li a{padding: 20px; background:orange; color: white;}</style>');
        res.write('<div><h1>My First Website</h1></div><div><ul><li><a href="/admin">Contact Admin</a></li><li><a href="/student">Student</a></li><li><a href="/home">Home</a></li></ul></div></div>');
        res.write('<div style="background: white; padding: 20px;"><h2>Start Page</h2><p>This is my first webpage hehe!</p><p>Hi everyone</p></div></body></html>');
        res.end();
    }

    else if (req.url == '/home') {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.write('<html><head><style>body{padding-left: 43px; padding-right:43px; background-color:lightyellow;} </style></head><body><p><h1>This is home page</h1></p><h1>Anchal Singh</h1><h3>This page is a brief insight to who I am.</h3>');
        res.write('<nav style="background-color:black; text-align:center;"><ul><li><a href="/">Start Page</a></li><li><a href="/student">Student</a></li><li><a href="/admin">Admin</a></li></ul></nav></body></html>');
        res.end();
    }

    else if (req.url == '/student') {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.write('<html><head><style>body{background-color:pink;}</style><title>Form</title></head><body bgcolor="White" ><h1 align="center">Student Page Form</h1>');
        res.write('<div style="display: inline-block; float: right; height: 40px; padding: 20px;"><ul><li><a href="/home">Home</a></li><li><a href="/">Start Page</a></li><li><a href="/admin">Contact Admin</a></li></ul></div>');
        res.write('<form action="url" method="post"><fieldset><legend>Personal Imformation</legend>');
        res.write('<label><strong>Student Name</strong></label><br/><input type="text" placeholder="Enter Your Name" /><br/>');
        res.write('<label><strong>Email</strong></label><br/><input type="email" placeholder="Enter Your Email Address" /><br/>');
        res.write('<label><strong>Password</strong></label><br/><input type="password" placeholder="Enter Your Password" /><br/>');
        res.write('<label><strong>Gender</strong></label><br/><input type="Radio" name="Gender" value="Male" />Male <input type="Radio" name="Gender" value="FeMale" />FeMale<br/>');
        res.write('<label><strong>Hobbies</strong></label><br/><input type="checkbox" value="Playing Sports" />Playing Sports<br/>');
        res.write('<input type="checkbox" value="Listening Music" />Listening Music<br/>');
        res.write('<input type="checkbox" value="Traveling" />Traveling<br/><input type="checkbox" value="Reading Books" />Reading Books<br/>');
        res.write('<label><strong>Select Your City</strong></label><select name="City">');
        res.write('<option value="Ahemdabad">Ahemdabad</option><option value="Kalol">Kalol</option><option value="Surat">Surat</option><option value="Rajkot">Rajkot</option></select><br/>');
        res.write('<input type="submit" onclick="alert(\'Thanks!\')" value="Submit"/></form></body></html>');
        res.end();
    }

    else if (req.url == '/admin') {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.write('<style>ul li{display: inline-block; float: right; height: 40px;} ul li a{padding: 20px; background:orange; color: white;}</style>');
        res.write('<div><ul><li><a href="/admin">Contact Admin</a></li><li><a href="/student">Student</a></li><li><a href="/home">Home</a></li></ul></div></div><br><br>');
        res.write('<html><head><style>legend{text-align:center;} body{background-color:#faf89a;border: 5px solid darkred;} form{display: inline-block; padding: 20px;} </style></head>');
        res.write('<body><legend><h1><u>Admin Login</u></h1></legend>');
        res.write('<form action="#" method="POST" autocomplete="off">');
        res.write('<div class="input_field"><h3>Username</h3></div><div class="input_field"><input type="text" name="userid" placeholder="Username" required/></div>');
        res.write('<div class="input_field"><h3>Password</h3></div><div class="input_field"><input type="Password" name="pword" placeholder="Password" required/></div>');
        res.write('<button onclick="alert(\'SUCCESS\')" style="border:none; border-radius:5px; padding:15px; background-color:lavender;">LOGIN NOW</button></form></body></html>');
        res.end();
    }

    else {
        res.end('Invalid request');
    }
});

server.listen(9000);
console.log('Node.js web server at port 9000 is running');
