
// Fetch a random quote
export async function fetchRandomQuote() {

    const response = await fetch(
        "https://dummyjson.com/quotes/random"
    );

    // Check API response
    if (!response.ok) {
        throw new Error("Failed to fetch quote");
    }

    // Convert response into JSON
    const data = await response.json();

    return {
        quote: data.quote,
        author: data.author
    };
}
