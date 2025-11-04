# REST Countries API Application

## Overview
This is a web application that fetches and displays country information from the REST Countries API (https://restcountries.com). Users can search for countries by their capital city and view detailed information in a formatted table.

## Project Structure
- `index.html` - Main HTML structure with search form and results table
- `script.js` - JavaScript functions for API fetching and data display
- `style.css` - Responsive styling for the application

## Current State
- **Status**: Fully functional and running
- **Server**: Python HTTP server on port 5000
- **Language**: HTML/CSS/JavaScript (vanilla JavaScript, no frameworks)
- **API**: REST Countries API v3.1

## Features
- **Search by Capital**: Enter a capital city name to find country information
- **Data Display**: Shows Name, Capital, Population, Region, and Subregion in a table
- **Error Handling**: Displays user-friendly error messages for invalid searches or network issues
- **Responsive Design**: Mobile-friendly interface that adapts to different screen sizes
- **Loading Indicators**: Visual feedback during API requests

## Technical Details
- No external dependencies required
- Async/await pattern for API calls
- Proper error handling for 404 and network errors
- Input validation and sanitization
- Clean, modern UI with green color scheme
- Keyboard support (Enter key to search)

## Recent Changes
- 2025-11-04: Replaced previous JavaScript exercises with REST Countries API application
- 2025-11-04: Installed Python 3.11 for HTTP server
- 2025-11-04: Web server configured and running on port 5000

## User Preferences
- Polish language user

## Project Architecture
- Static HTML/CSS/JavaScript application
- Python HTTP server for serving files
- No build process required
- REST API integration with https://restcountries.com

## API Usage
- Endpoint: `https://restcountries.com/v3.1/capital/{capital}`
- Example: `https://restcountries.com/v3.1/capital/Warsaw`
- No API key required (free public API)
