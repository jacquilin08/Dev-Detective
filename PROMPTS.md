PROMPTS -- Dev-Detective
This file contains the main prompts and instructions I used while
developing my Dev-Detective GitHub Explorer project.
1. Understanding the Sprint
Prompt:

I need to develop a GitHub Developer Explorer using HTML, CSS and
JavaScript. Help me understand the sprint requirements and divide the
work into the main features that need to be completed.
2. Connecting the GitHub API
Prompt:

Explain how to connect the GitHub REST API with my JavaScript project
using the Fetch API. I want users to enter any GitHub username and get
that user's public profile details dynamically. Do not hardcode a
particular username.

3. Fetching Repositories
Prompt:

Use the repos_url received from the GitHub profile response to fetch
the user's public repositories. Display the five latest updated
repositories with useful details and links to open them on GitHub.
4. Handling Loading and Errors
Prompt:

Add a loading state while the API request is running. Handle invalid
GitHub usernames and API errors properly. Display a clear message
instead of leaving the page blank when a request fails.
5. Implementing Developer Battle
Prompt:

Create a Developer Battle feature where users can enter two GitHub
usernames and compare their total repository stars. Use Promise.all()
to fetch both developers' data and reduce() to calculate the total
stars from their repositories. Display the result and handle equal
scores.
6. Improving the User Interface
Prompt:

Improve the existing UI to make it clean, modern and responsive. Use a
professional dark theme with clear sections for profile search,
repositories and Developer Battle. Preserve the existing HTML IDs and
CSS class names used by JavaScript so that the working functionality is
not affected.

I used these prompts as guidance while planning, implementing and
improving the project. I reviewed the generated suggestions and adjusted
the code to fit my existing project structure.