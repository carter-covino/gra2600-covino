// Load a shared HTML file into an element on the page.
function loadInclude(id, url) {
  const target = document.getElementById(id);
  if (!target) return;

  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(url + ' returned ' + response.status);
      }
      return response.text();
    })
    .then(html => {
      target.innerHTML = html;
    })
    .catch(error => {
      console.error('Include failed:', error);
    });
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadInclude('site-header', 'includes/header.html');
  loadInclude('site-footer', 'includes/footer.html');

  
// run on page load
detectColorScheme();

const toggle = document.getElementById('dark-mode-toggle');

if (!toggle) {
  console.error("Button not found in header / header not loaded. sucks to suck!");
  return;
}

toggle.addEventListener('click', () => {
  console.log("hi dude");
	// on click, check localStorage for the dark mode value, use to apply the opposite of what's saved
	localStorage.getItem('theme') === 'light' ? enableDarkMode() : disableDarkMode();
});

// add event listener to the dark mode button toggle
document.getElementById('dark-mode-toggle')
});

// Add this to your javascript file

//
//    The Dark Mode System
//

// helper functions to toggle dark mode
function enableDarkMode() {
	document.body.classList.add('dark-mode');
	localStorage.setItem('theme', 'dark');
}
function disableDarkMode() {
	document.body.classList.remove('dark-mode');
	localStorage.setItem('theme', 'light');
}

// determines a new users dark mode preferences
function detectColorScheme() {
	// default to the light theme
	let theme = 'light';

	// check localStorage for a saved 'theme' variable. if it's there, the user has visited before, so apply the necessary theme choices
	if (localStorage.getItem('theme')) {
		theme = localStorage.getItem('theme');
	}
	// if it's not there, check to see if the user has applied dark mode preferences themselves in the browser
	else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
		theme = 'dark';
	}

	// if there is no preference set, the default of light will be used. apply accordingly
	theme === 'dark' ? enableDarkMode() : disableDarkMode();
}
