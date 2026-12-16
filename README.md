<<<<<<< HEAD
# LIKEFIX
 Debugging a Broken Like Button
=======

# Case Study No. 40 – LIKEFIX – DEBUGGING A BROKEN LIKE-BUTTON SCRIPT ON A COLLEGE BLOG

## Project Overview

LIKEFIX is a college blog project that contains three articles.
Each article has an independent Like button and Like counter.

The button changes from Like to Liked after clicking.
Clicking again removes the like and decreases the counter.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Visual Studio Code
- Google Chrome

## Project Structure

LIKEFIX/
|
|-- index.html
|-- css/
|   |-- style.css
|-- js/
|   |-- likes.js
|-- screenshots/
|-- README.md

## Bugs Identified and Fixed

1. Script loaded before DOM was ready.
   Fix: Used defer.

2. querySelector selected only one button.
   Fix: Used querySelectorAll.

3. Incorrect getElementById selector.
   Fix: Removed # from the ID argument.

4. Incorrect event name onclick.
   Fix: Used click.

5. handleLike() executed immediately.
   Fix: Passed function reference instead.

6. Counter showed 01 because of string concatenation.
   Fix: Used Number().

7. Incorrect button styling.
   Fix: Used classList.add().

8. Only one counter was selected.
   Fix: Selected the counter inside each article.

9. Unlike functionality was missing.
   Fix: Implemented toggle logic.

## Technical Concepts

### 1. Script Loading
The defer attribute makes JavaScript execute after HTML parsing.

### 2. querySelector
Selects the first matching HTML element.

### 3. querySelectorAll
Selects all matching HTML elements.

### 4. addEventListener
Attaches an event listener to an element.

### 5. textContent vs innerHTML
textContent reads or updates plain text.
innerHTML reads or updates HTML markup.
textContent is safer for updating a simple counter.

### 6. classList
classList.add() adds a CSS class.
classList.remove() removes a CSS class.
classList.contains() checks whether a class exists.

## Analytical Questions

### Q1. Why does querySelector select only one button?
It selects only the first matching element. querySelectorAll handles all matching elements.

### Q2. Why did the counter show 01?
The counter was a string. Number() converts it into a number before addition.

### Q3. Why pass handleLike instead of handleLike()?
handleLike passes the function reference. handleLike() immediately executes the function.

## DOM Ready Methods

1. Using defer in the script tag.
2. Using DOMContentLoaded event.

## Testing Results

- Three independent Like buttons tested.
- First click changes Like to Liked.
- Counter increases by one.
- Second click removes the like.
- Counter decreases by one.
- No JavaScript errors in the working implementation.

## Screenshots

### Working Page
![Working Page](screenshots/working-page.png)

### Console Success
![Console Success](screenshots/console-success.png)

### Original Broken Behaviour
![Broken Error](screenshots/broken-error.png)

## Outcome

All identified Like-button bugs were located and fixed.
The project successfully demonstrates DOM manipulation,
event handling, script loading and independent counters.
>>>>>>> 4711aff (Complete LIKEFIX Case Study 40)
