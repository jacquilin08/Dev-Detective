Dev Detective

Overview

I created a ‘Dev Detective’ – GitHub developer exploration tool as part
of my API Hunter challenge. This allows users to search for GitHub
developers and see both their profile information and list of
repositories.
I utilised the GitHub REST API to access live information from GitHub.

This allowed me to explore how APIs can be used within JavaScript and
how to work with asynchronous processes.
Features

GitHub Profile
Search for any valid GitHub user.
Show a user’s image, name, username and bio.
Show when a user joined GitHub, along with their portfolio and
number of public repositories and followers.
Whilst a user’s information is loaded, a ‘loading…’ message is shown.
If a user cannot be found and/or there is an issue accessing the
GitHub API then an appropriate error message is shown.

Latest Repositories
Use the repository URL provided by the GitHub profile API to
retrieve a list of repositories.
Show the most recently updated 5 repositories.
For each repository show information and provide a link to open
that repository on GitHub.

Developer Battle
Input two GitHub user names and compare them.
Use Promise.all() to retrieve information for both users.
Use reduce() to determine the sum of stars for each user’s public
repositories.
Show results of the comparison and indicate which user has the
larger number of stars.
Indicate a tie if both users have equal numbers of stars.

Technologies
HTML
CSS
JavaScript
GitHub REST API
Fetch API
Promises and async/await
API
The GitHub Public Users API is used for this project.

Profile:
https://api.github.com/users/{username}
The API returns information regarding a user (amongst other things)
and a repos_url which I use to obtain a list of a user’s public
repositories.
JavaScript
fetch()
async/await
Promises
Promise.all() – to retrieve both users’ information (for the
Developer Battle).
reduce() – to add up the stars across both sets of public
repositories.
Parsing JSON.
Manipulating the Document Object Model (DOM).
Checking for and responding to both non-existent user names and
problems accessing the API.

How To Use
Download/clone the project.
Open the project folder in VS Code.
Either open index.html with the Live Server plugin or open it in
your browser.
Type a GitHub user name into the search field.
Use the Developer Battle to compare two GitHub user names.
No back-end or database is needed for this project.

Project Files

Dev-Detective/
index.html
style.css
script.js
README.md
PROMPTS.md

As mentioned above, this project does not require a personal GitHub
token – the features described here can be accessed without one. However,
unauthenticated requests to the GitHub API are restricted by GitHub’s
rate limiting system.
Also, the sum of stars shown for developers in the Developer Battle
indicates the total number of stars on a developer’s public
repositories. It does not indicate a developer’s coding ability –
merely provides a comparison of the stars on each developer’s
repositories.
What I learnt
I learnt how to link a web front-end to an external API and process
asynchronous API calls. I also learnt how to use the Promise.all()
function to execute two separate API calls at the same time.
