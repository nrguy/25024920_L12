// Import the Express.js framework
const express = require('express');

//code for body-parser
const bodyParser = require('body-parser');
// Create an instance of the Express application. This app variable will be used to define routes and configure the server.
const app = express();

//Middleware to parse request bodies
app.use(bodyParser.urlencoded({ extended: true }));
// Specify the port for the server to listen on
const port = 3000;

//set EJS as the view engine
app.set('view engine', 'ejs');
// Sets as our temporary database
let studySessions = [
    { id: "1", moduleCode: "C237", duration: 2.5, productivity: 5, topicsCovered: "Built Express routing and nested EJS partial components." },
    { id: "2", moduleCode: "C207", duration: 1.5, productivity: 3, topicsCovered: "Reviewed database normalization rules and primary keys." }
];
// Routes for CRUD operations\

// 1. HOME PAGE: Shows all study sessions and handles the module filter search bar
app.get('/', function(req, res) {
    // Get whatever text the user typed into the search bar
    const searchQuery = req.query.search;
    
    // Create a copy of your sessions list to manipulate safely
    let displaySessions = [...studySessions];

    // If the user typed a query, filter the sessions array by module code
    if (searchQuery && searchQuery.trim() !== "") {
        displaySessions = studySessions.filter(session => 
            // Check if the module code contains the search letters
            session.moduleCode.toLowerCase().includes(searchQuery.trim().toLowerCase())
        );
    }

    // Render index.ejs and pass both the filtered sessions list AND the search term back to the input box
    res.render('index', { 
        studySessions: displaySessions, 
        currentSearch: searchQuery || '' 
    });
});

// Route to get a specific study session by ID
app.get('/sessions/:id', function(req, res) {
    // Extract the 'id' parameter from the URL and convert it to an integer
    const studySessionId = parseInt(req.params.id);    
    
    // Search for a study session in the array using loose equality (==)
    const studySession = studySessions.find((session) => {
        return session.id == studySessionId;
    });

    // If the study session is found, render the details page
    if (studySession) {
        res.render('studySessionInfo', { studySession });
    } else {
        // Show an error message if the ID doesn't exist
        res.status(404).send('Study session record not found.');
    }
});

// 2. ADD PAGE (GET): Shows the blank form to create a new session
app.get('/addsession', function(req, res) {
    //render a view called "addSession"
    res.render('addSession');
});

// 3. ADD ACTION (POST): Saves the form data and adds it to our list
app.post('/sessions', function(req, res) {
    // Pull the input fields out of the submitted form
    const { moduleCode, duration, productivity, topicsCovered } = req.body;
    // Automatically make a new ID number by adding 1 to the last item's ID
    const id = studySessions.length > 0 ? parseInt(studySessions[studySessions.length - 1].id) + 1 : 1;
    // Creates a new object with the new values
    const newSession = { 
        id, 
        moduleCode: moduleCode.trim().toUpperCase(), 
        duration: parseFloat(duration),  // Change duration text into a decimal number
        productivity: parseInt(productivity), // Change productivity text into a whole number
        topicsCovered 
    };
    // Add the new study session to the array
    studySessions.push(newSession);
    // redirect back to index page
    res.redirect('/');
});
// 4. EDIT PAGE (GET): Finds the session we clicked and opens its edit form
app.get('/sessions/:id/update', function(req, res)  {
    // Turn the ID from the URL link into a clear number
    const sessionId = parseInt(req.params.id);
    // Look through the list to find the session that matches this ID
    const updateSession = studySessions.find(function(session) {
        return session.id == sessionId;
    });
// If found, open the update page form with its original data
    if (updateSession) {
        res.render('updateSession', { updateSession });
    } else { // Show an error if the ID doesn't exist
        res.status(404).send('Study session record not found.'); // Show an error if the ID doesn't exist
    }
});
// 5. EDIT ACTION (POST): Saves the updated changes back into the list
app.post('/sessions/:id/update', function(req, res) {
    const sessionId = parseInt(req.params.id);
    const { moduleCode, duration, productivity, topicsCovered } = req.body;
    // Create an object holding all the newly edited values
    const updatedSession = {
        id: sessionId, // Keep the ID as a pure number
        moduleCode: moduleCode.trim().toUpperCase(),
        duration: parseFloat(duration),
        productivity: parseInt(productivity),
        topicsCovered: topicsCovered
    };
    // Loop through the list using .map() to replace the old data with the new edits
    studySessions = studySessions.map(session => {
        
        if (session.id == sessionId) {
          return { ...session, ...updatedSession }; // Overwrite this specific item
        }
        // Keep all other sessions exactly the same
        return session;
    });

    res.redirect('/');
});
// 6. DELETE ACTION: Removes a session from the list when clicked
app.get('/sessions/:id/delete', function(req, res) {
    // Extracting the 'id' parameter from the request parameters and converting it to an integer
    const sessionId = parseInt(req.params.id);

   // Keep every single session EXCEPT the one that matches the deletion ID
    studySessions = studySessions.filter(session => session.id != sessionId);
    
    // Redirect back to index dashboard page after deleting the study session
    res.redirect('/');
});

// Start the server and listen on the specified port
app.listen(port, () => {
  // Log a message when the server is successfully started
  console.log(`Server is running at http://localhost:${port}`);
});