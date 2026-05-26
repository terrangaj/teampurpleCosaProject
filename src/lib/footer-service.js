/*
 Filename:    footer-service.js
 Student:     
 Course:      COSA 195 (Systems Project)
 Date:        2026- ***
 Purpose:     Footer Messages Service
              Contains methods that make RESTful fetch requests to the /footer route on the api server
              translates/adapts the params into a URL query string to the api server
              JSON-SERVER Documentation: https://github.com/typicode/json-server#routes
*/

/**
 *
 * @returns { Messages[] }
 */
export async function getFooterMessages() {
  const result = await fetch(`/api/messages`);
  if (!result.ok) {
    return [];
  }
  return await result.json();
}

// async function 
